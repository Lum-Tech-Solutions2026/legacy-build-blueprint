import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useAdminManifest } from "@/hooks/useAdminManifest";
import InstallAdminApp from "@/components/InstallAdminApp";
import logo from "@/assets/lumtech-logo.png";

type AuthMode = "sign-in" | "forgot" | "reset";

// Admin-only sign-in. There is intentionally no public sign-up here —
// admin accounts are created directly in Supabase (see ADMIN_SETUP.md).
const Auth = () => {
  useAdminManifest();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mode, setMode] = useState<AuthMode>(() => searchParams.get("mode") === "reset" ? "reset" : "sign-in");
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (searchParams.get("mode") === "reset") setMode("reset");

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setMode("reset");
    });

    return () => subscription.unsubscribe();
  }, [searchParams]);

  useEffect(() => {
    if (!loading && user && mode !== "reset") navigate("/admin");
  }, [user, loading, mode, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast({ title: "Welcome back" });
    } catch (err) {
      toast({ title: "Authentication error", description: err instanceof Error ? err.message : "Unable to sign in.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Always send production recovery emails to the public admin URL.
      // Using window.location.origin here can generate localhost links when
      // the reset request is made from a local development build.
      const redirectTo = "https://building.lumtechsolutions.co.za/auth?mode=reset";
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      setResetSent(true);
    } catch (err) {
      toast({ title: "Could not send reset email", description: err instanceof Error ? err.message : "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast({ title: "Password is too short", description: "Use at least 8 characters.", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Passwords do not match", description: "Enter the same password in both fields.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast({ title: "Password updated", description: "Your admin password has been changed." });
      setNewPassword("");
      setConfirmPassword("");
      await supabase.auth.signOut();
      setMode("sign-in");
    } catch (err) {
      toast({ title: "Could not update password", description: err instanceof Error ? err.message : "Your recovery link may have expired.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const heading = mode === "forgot" ? "Reset Admin Password" : mode === "reset" ? "Set a New Password" : "Admin Sign In";
  const description = mode === "forgot"
    ? "Enter your admin email and we’ll send a secure password-reset link."
    : mode === "reset"
      ? "Choose a new password for your Lum Tech admin account."
      : "Restricted access for authorized Lum Tech Building Solutions staff only";

  return (
    <div className="min-h-screen flex items-center justify-center bg-construction-light px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <Link to="/" className="flex justify-center mb-6">
          <img src={logo} alt="Lum Tech Building Solutions logo" className="h-14 w-auto" />
        </Link>
        <h1 className="text-2xl font-poppins font-bold text-primary text-center mb-1 text-balance">{heading}</h1>
        <p className="text-center text-gray-500 font-open-sans text-sm mb-6">{description}</p>

        {mode === "forgot" && resetSent ? (
          <div className="text-center space-y-4">
            <CheckCircle2 className="h-12 w-12 text-accent mx-auto" />
            <p className="text-sm text-gray-600 font-open-sans">If an authorized admin account uses that email, a password-reset link has been sent. Check your inbox and spam folder.</p>
            <Button type="button" variant="outline" className="w-full" onClick={() => { setResetSent(false); setMode("sign-in"); }}>Back to sign in</Button>
          </div>
        ) : mode === "sign-in" ? (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></div>
            <div><div className="flex items-center justify-between"><Label htmlFor="password">Password</Label><button type="button" className="text-xs text-accent hover:underline" onClick={() => setMode("forgot")}>Forgot password?</button></div><Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="current-password" /></div>
            <Button type="submit" disabled={submitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-semibold">{submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Sign In</Button>
          </form>
        ) : mode === "forgot" ? (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div><Label htmlFor="reset-email">Admin Email</Label><Input id="reset-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" placeholder="admin@example.com" /></div>
            <Button type="submit" disabled={submitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-semibold">{submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Send Reset Link</Button>
            <button type="button" className="w-full inline-flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-primary" onClick={() => setMode("sign-in")}><ArrowLeft className="h-4 w-4" />Back to sign in</button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div><Label htmlFor="new-password">New Password</Label><Input id="new-password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={8} autoComplete="new-password" /></div>
            <div><Label htmlFor="confirm-password">Confirm New Password</Label><Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={8} autoComplete="new-password" /></div>
            <p className="text-xs text-gray-500">Use at least 8 characters. Your existing admin access remains unchanged.</p>
            <Button type="submit" disabled={submitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-poppins font-semibold">{submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Update Password</Button>
          </form>
        )}

        {mode === "sign-in" && <p className="text-center text-xs text-gray-400 mt-6 font-open-sans">Don't have access? Contact the site administrator.</p>}
        <InstallAdminApp />
      </div>
    </div>
  );
};

export default Auth;
