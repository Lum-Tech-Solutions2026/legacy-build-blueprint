import { useEffect } from "react";

// Swaps the manifest link + iOS title to the admin versions while an admin
// page (login or /admin/*) is mounted, so installing from there creates a
// "Lum Tech Admin" app that opens straight into the dashboard.
export function useAdminManifest() {
  useEffect(() => {
    const link = document.querySelector('link[rel="manifest"]') as HTMLLinkElement | null;
    const title = document.querySelector('meta[name="apple-mobile-web-app-title"]') as HTMLMetaElement | null;
    const origHref = link?.getAttribute("href") ?? "/manifest.webmanifest";
    const origTitle = title?.getAttribute("content") ?? "Lum Tech";
    link?.setAttribute("href", "/admin-manifest.webmanifest");
    title?.setAttribute("content", "Lum Tech Admin");
    return () => {
      link?.setAttribute("href", origHref);
      title?.setAttribute("content", origTitle);
    };
  }, []);
}
