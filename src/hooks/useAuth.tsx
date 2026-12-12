import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import type { Session, User } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isAdmin: boolean;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  isAdmin: false,
  loading: true,
  signOut: async () => {},
});

type SupabaseClient = typeof import("@/integrations/supabase/client").supabase;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAdmin = (supabase: SupabaseClient, userId: string) => {
    // Defer the Supabase call to avoid deadlocks inside the auth callback.
    setTimeout(async () => {
      const { data } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      setIsAdmin(!!data);
    }, 0);
  };

  useEffect(() => {
    const needsAuth = pathname.startsWith("/admin") || pathname === "/auth";
    if (!needsAuth) {
      setLoading(false);
      return;
    }

    let active = true;
    let unsubscribe = () => {};
    setLoading(true);

    void import("@/integrations/supabase/client").then(({ supabase }) => {
      if (!active) return;

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);
        if (newSession?.user) {
          checkAdmin(supabase, newSession.user.id);
        } else {
          setIsAdmin(false);
        }
        setLoading(false);
      });
      unsubscribe = () => subscription.unsubscribe();

      void supabase.auth.getSession().then(({ data: { session: existing } }) => {
        if (!active) return;
        setSession(existing);
        setUser(existing?.user ?? null);
        if (existing?.user) checkAdmin(supabase, existing.user.id);
        setLoading(false);
      });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [pathname]);

  const signOut = async () => {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.signOut();
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, session, isAdmin, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
