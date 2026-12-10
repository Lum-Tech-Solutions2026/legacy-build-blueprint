-- Reliability hardening for CRM mutations and external automation.
-- This migration is additive and does not alter or delete existing business data.

CREATE TABLE IF NOT EXISTS public.automation_claims (
  scope_key text PRIMARY KEY,
  entity_id uuid NOT NULL,
  step text NOT NULL,
  channel text,
  status text NOT NULL DEFAULT 'processing' CHECK (status IN ('processing', 'sent', 'skipped', 'failed')),
  attempts integer NOT NULL DEFAULT 1,
  locked_until timestamptz NOT NULL DEFAULT (now() + interval '10 minutes'),
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_automation_claims_entity
  ON public.automation_claims(entity_id, step);

ALTER TABLE public.automation_claims ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.automation_claims TO service_role;

CREATE OR REPLACE FUNCTION public.claim_automation_step(
  p_scope_key text,
  p_entity_id uuid,
  p_step text,
  p_channel text DEFAULT NULL,
  p_lease_seconds integer DEFAULT 600
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_claim public.automation_claims;
BEGIN
  IF p_scope_key IS NULL OR length(trim(p_scope_key)) = 0 THEN
    RAISE EXCEPTION 'scope key is required';
  END IF;

  INSERT INTO public.automation_claims(scope_key, entity_id, step, channel, locked_until)
  VALUES (p_scope_key, p_entity_id, p_step, p_channel, now() + make_interval(secs => greatest(p_lease_seconds, 30)))
  ON CONFLICT (scope_key) DO NOTHING;

  SELECT * INTO current_claim
  FROM public.automation_claims
  WHERE scope_key = p_scope_key
  FOR UPDATE;

  IF current_claim.status IN ('sent', 'skipped') THEN
    RETURN current_claim.status;
  END IF;

  IF current_claim.status = 'processing' AND current_claim.locked_until > now() THEN
    RETURN 'busy';
  END IF;

  UPDATE public.automation_claims
  SET status = 'processing',
      attempts = attempts + 1,
      locked_until = now() + make_interval(secs => greatest(p_lease_seconds, 30)),
      last_error = NULL,
      updated_at = now()
  WHERE scope_key = p_scope_key;

  RETURN 'claimed';
END;
$$;

CREATE OR REPLACE FUNCTION public.complete_automation_step(
  p_scope_key text,
  p_status text,
  p_detail text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_status NOT IN ('sent', 'skipped', 'failed') THEN
    RAISE EXCEPTION 'invalid automation status';
  END IF;

  UPDATE public.automation_claims
  SET status = p_status,
      last_error = CASE WHEN p_status = 'failed' THEN p_detail ELSE NULL END,
      locked_until = now(),
      updated_at = now()
  WHERE scope_key = p_scope_key;

  RETURN FOUND;
END;
$$;

CREATE OR REPLACE FUNCTION public.convert_lead_to_client_project(
  p_lead_id uuid,
  p_budget numeric DEFAULT 0
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_lead public.leads;
  new_client public.clients;
  new_project public.projects;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'admin role required';
  END IF;

  SELECT * INTO target_lead FROM public.leads WHERE id = p_lead_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'lead not found'; END IF;
  IF target_lead.client_id IS NOT NULL THEN RAISE EXCEPTION 'lead already converted'; END IF;

  INSERT INTO public.clients(name, email, phone)
  VALUES (target_lead.name, target_lead.email, target_lead.phone)
  RETURNING * INTO new_client;

  INSERT INTO public.projects(client_id, title, description, status, budget)
  VALUES (new_client.id, COALESCE(target_lead.project_type, 'New Project'), target_lead.message, 'quoted', COALESCE(p_budget, 0))
  RETURNING * INTO new_project;

  UPDATE public.leads
  SET status = 'won', client_id = new_client.id, updated_at = now()
  WHERE id = target_lead.id;

  RETURN jsonb_build_object(
    'client', to_jsonb(new_client),
    'project', to_jsonb(new_project),
    'lead_id', target_lead.id
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.create_quote_with_items(
  p_client_id uuid,
  p_project_id uuid,
  p_description text,
  p_status text,
  p_expiry_date date,
  p_amount numeric,
  p_items jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_quote public.quotes;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'admin role required';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.clients WHERE id = p_client_id) THEN
    RAISE EXCEPTION 'client not found';
  END IF;
  IF p_project_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.projects WHERE id = p_project_id AND client_id = p_client_id
  ) THEN
    RAISE EXCEPTION 'project does not belong to client';
  END IF;
  IF jsonb_typeof(p_items) <> 'array' OR jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'at least one quote item is required';
  END IF;

  INSERT INTO public.quotes(client_id, project_id, description, status, expiry_date, amount)
  VALUES (p_client_id, p_project_id, NULLIF(p_description, ''), p_status, p_expiry_date, COALESCE(p_amount, 0))
  RETURNING * INTO new_quote;

  INSERT INTO public.quote_items(quote_id, description, quantity, unit_price, sort_order)
  SELECT new_quote.id,
         item->>'description',
         COALESCE((item->>'quantity')::numeric, 1),
         COALESCE((item->>'unit_price')::numeric, 0),
         ordinality - 1
  FROM jsonb_array_elements(p_items) WITH ORDINALITY AS rows(item, ordinality);

  RETURN to_jsonb(new_quote);
END;
$$;

CREATE OR REPLACE FUNCTION public.create_invoice_with_items(
  p_project_id uuid,
  p_status text,
  p_due_date date,
  p_amount numeric,
  p_vat numeric,
  p_items jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_invoice public.invoices;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'admin role required';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE id = p_project_id) THEN
    RAISE EXCEPTION 'project not found';
  END IF;
  IF jsonb_typeof(p_items) <> 'array' OR jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'at least one invoice item is required';
  END IF;

  INSERT INTO public.invoices(project_id, status, due_date, amount, vat)
  VALUES (p_project_id, p_status, p_due_date, COALESCE(p_amount, 0), COALESCE(p_vat, 0))
  RETURNING * INTO new_invoice;

  INSERT INTO public.invoice_items(invoice_id, description, quantity, unit_price, sort_order)
  SELECT new_invoice.id,
         item->>'description',
         COALESCE((item->>'quantity')::numeric, 1),
         COALESCE((item->>'unit_price')::numeric, 0),
         ordinality - 1
  FROM jsonb_array_elements(p_items) WITH ORDINALITY AS rows(item, ordinality);

  RETURN to_jsonb(new_invoice);
END;
$$;

REVOKE ALL ON FUNCTION public.claim_automation_step(text, uuid, text, text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.complete_automation_step(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_automation_step(text, uuid, text, text, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.complete_automation_step(text, text, text) TO service_role;

REVOKE ALL ON FUNCTION public.convert_lead_to_client_project(uuid, numeric) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.create_quote_with_items(uuid, uuid, text, text, date, numeric, jsonb) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.create_invoice_with_items(uuid, text, date, numeric, numeric, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.convert_lead_to_client_project(uuid, numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.create_quote_with_items(uuid, uuid, text, text, date, numeric, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.create_invoice_with_items(uuid, text, date, numeric, numeric, jsonb) TO authenticated;
