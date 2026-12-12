import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import type { QuoteFormProps } from "./QuoteForm";

const QuoteForm = lazy(() => import("./QuoteForm"));

const LazyQuoteForm = (props: QuoteFormProps) => (
  <Suspense
    fallback={
      <div className="flex min-h-40 items-center justify-center" aria-label="Loading quote form">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
      </div>
    }
  >
    <QuoteForm {...props} />
  </Suspense>
);

export default LazyQuoteForm;
