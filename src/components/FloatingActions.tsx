import { useEffect, useState } from "react";
import { MessageCircle, ClipboardList, X } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import LazyQuoteForm from "@/components/LazyQuoteForm";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";

const COOKIE_KEY = "lumtech_cookie_consent";
const cookieIsPending = () => {
  try { return localStorage.getItem(COOKIE_KEY) === null; } catch { return true; }
};

const WHATSAPP_BANNER_DISMISSED = "lumtech-whatsapp-banner-dismissed";

const FloatingActions = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [whatsappBannerOpen, setWhatsappBannerOpen] = useState(false);
  const [cookiePending, setCookiePending] = useState(cookieIsPending());
  const { pathname } = useLocation();
  // Not shown inside the admin app or on the login page.
  const hidden = pathname.startsWith("/admin") || pathname === "/auth";

  useEffect(() => {
    const done = () => setCookiePending(false);
    window.addEventListener("lumtech-cookie-decided", done);
    return () => window.removeEventListener("lumtech-cookie-decided", done);
  }, []);

  useEffect(() => {
    if (hidden || cookiePending) return;
    try {
      if (sessionStorage.getItem(WHATSAPP_BANNER_DISMISSED) !== "true") {
        const timer = window.setTimeout(() => setWhatsappBannerOpen(true), 3500);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // If browser storage is unavailable, still show the contact prompt.
      const timer = window.setTimeout(() => setWhatsappBannerOpen(true), 3500);
      return () => window.clearTimeout(timer);
    }
  }, [hidden, cookiePending]);

  const dismissWhatsappBanner = () => {
    setWhatsappBannerOpen(false);
    try {
      sessionStorage.setItem(WHATSAPP_BANNER_DISMISSED, "true");
    } catch {
      // Dismissal remains effective for the current render.
    }
  };

  if (hidden) return null;

  return (
    <>
      {whatsappBannerOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-24 z-[69] sm:w-[360px] rounded-2xl bg-white border border-[#25D366]/30 shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <button
            type="button"
            onClick={dismissWhatsappBanner}
            aria-label="Dismiss WhatsApp prompt"
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3 pr-5">
            <div className="h-10 w-10 rounded-full bg-[#25D366]/10 text-[#1ebe57] flex items-center justify-center shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="font-poppins font-semibold text-primary leading-tight">Need help planning your build?</p>
              <p className="mt-1 text-sm text-gray-600 font-open-sans leading-relaxed">
                Chat with our team on WhatsApp for a quick answer or a free quote.
              </p>
            </div>
          </div>
          <a
            href={whatsappUrl()}
            onClick={() => trackEvent("whatsapp_click")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1ebe57] text-white px-4 py-2.5 font-poppins font-semibold text-sm transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      )}

      <div className={`fixed right-6 z-[70] flex flex-col items-end gap-3 transition-all ${cookiePending ? "bottom-52 sm:bottom-28" : "bottom-6"}`}>
        {expanded && (
          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <button
              onClick={() => setQuoteOpen(true)}
              className="flex items-center gap-2 bg-gradient-accent hover:opacity-90 text-accent-foreground pl-4 pr-5 py-3 rounded-full shadow-gold-glow font-poppins font-semibold text-sm transition-transform hover:scale-105"
            >
              <ClipboardList className="h-5 w-5" />
              Get a Free Quote
            </button>
            <a
              href={whatsappUrl()}
              onClick={() => trackEvent("whatsapp_click")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white pl-4 pr-5 py-3 rounded-full shadow-lg font-poppins font-semibold text-sm transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>
        )}
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Close quick actions" : "Open quick actions"}
          className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          {expanded ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>

      <Dialog open={quoteOpen} onOpenChange={setQuoteOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-poppins text-2xl text-primary">Get a Free Quote</DialogTitle>
          </DialogHeader>
          <LazyQuoteForm source="floating_cta" onSuccess={() => setTimeout(() => setQuoteOpen(false), 2500)} />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FloatingActions;
