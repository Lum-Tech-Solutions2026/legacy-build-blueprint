import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

const RouteAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.pathname.startsWith("/admin") && location.pathname !== "/auth") {
      trackEvent("page_view", `${location.pathname}${location.search}`);
    }
  }, [location.pathname, location.search]);

  return null;
};

export default RouteAnalytics;
