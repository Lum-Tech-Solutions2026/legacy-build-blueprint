const SESSION_KEY = "lumtech-analytics-session";
const EVENT_NAMES = ["page_view", "quote_request", "whatsapp_click"] as const;
type AnalyticsEventName = (typeof EVENT_NAMES)[number];

const getAnonymousSessionId = () => {
  try {
    const existing = window.localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, next);
    return next;
  } catch {
    return undefined;
  }
};

const getReferrerSource = () => {
  try {
    const referrer = document.referrer;
    if (!referrer) return "direct";
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (host === window.location.hostname) return "internal";
    if (host.includes("google.")) return "google";
    if (host.includes("facebook.")) return "facebook";
    if (host.includes("instagram.")) return "instagram";
    if (host.includes("tiktok.")) return "tiktok";
    return "referral";
  } catch {
    return "unknown";
  }
};

export const trackEvent = (eventName: AnalyticsEventName, pathname = window.location.pathname) => {
  if (!EVENT_NAMES.includes(eventName)) return;

  void import("@/integrations/supabase/client").then(({ supabase }) =>
    supabase.from("analytics_events").insert({
      event_name: eventName,
      session_id: getAnonymousSessionId() ?? null,
      pathname: pathname || "/",
      referrer_source: getReferrerSource(),
    })
  ).then(({ error }) => {
    // Analytics must never interrupt the visitor experience.
    if (error) console.debug("Analytics event was not recorded", error.message);
  }).catch((error: unknown) => {
    console.debug("Analytics client was not loaded", error);
  });
};
