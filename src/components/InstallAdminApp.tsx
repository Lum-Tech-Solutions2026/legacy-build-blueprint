import { useEffect, useState } from "react";
import { Download, Share } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BIPEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);

const InstallAdminApp = () => {
  const [prompt, setPrompt] = useState<BIPEvent | null>(null);
  const [installed, setInstalled] = useState(isStandalone());
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setPrompt(e as BIPEvent); };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  const install = async () => {
    if (prompt) {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") setInstalled(true);
      setPrompt(null);
    } else {
      setShowHelp((v) => !v); // iOS, or browser without a ready prompt
    }
  };

  return (
    <div className="mt-6">
      <Button type="button" variant="outline" onClick={install}
        className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-white font-poppins font-medium">
        <Download className="h-4 w-4" /> Install Admin App on This Device
      </Button>
      {showHelp && (
        <div className="mt-3 bg-construction-light rounded-lg p-4 text-sm text-gray-600 font-open-sans flex gap-3">
          <Share className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <p>
            {isIOS()
              ? <>In Safari tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.</>
              : <>Open your browser menu (⋮) and tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</>}
          </p>
        </div>
      )}
    </div>
  );
};

export default InstallAdminApp;
