import { useState, useEffect } from "react";
import { supabase, isSupabaseEnabled } from "../services/supabaseClient";

/**
 * useAdminAuth — Admin authentication strictly backed by Supabase Auth.
 * Admin privileges are verified from the authenticated Supabase user's
 * app_metadata.role === "admin" or the allowlisted admin email.
 */

const ADMIN_EMAILS = ["skonetechsupport@gmail.com"];

export function useAdminAuth() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const checkAdminRole = (authUser) => {
    if (!authUser) return false;
    if (authUser.app_metadata?.role === "admin") return true;
    if (
      ADMIN_EMAILS.includes(authUser.email?.toLowerCase()) &&
      Boolean(authUser.email_confirmed_at)
    ) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    // Clean up any legacy insecure sessionStorage admin session
    try {
      sessionStorage.removeItem("admin_session");
    } catch (_) {}

    if (!isSupabaseEnabled || !supabase) {
      setLoading(false);
      return;
    }

    const initAuth = async () => {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();

        if (authUser && checkAdminRole(authUser)) {
          setUser(authUser);
          setIsAdmin(true);
        } else {
          setUser(null);
          setIsAdmin(false);
        }
      } catch (err) {
        console.error("Admin auth check failed:", err);
        setUser(null);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const authUser = session?.user ?? null;
      if (authUser && checkAdminRole(authUser)) {
        setUser(authUser);
        setIsAdmin(true);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => subscription?.unsubscribe();
  }, []);

  const signIn = async (email, password) => {
    setError("");
    setLoading(true);

    const normalizedEmail = (email || "").trim().toLowerCase();

    if (!isSupabaseEnabled || !supabase) {
      setError("Authentication service is not configured.");
      setLoading(false);
      return false;
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });

      if (authError) {
        setError(authError.message || "Invalid login credentials.");
        setLoading(false);
        return false;
      }

      const authUser = data?.user;
      if (!authUser) {
        setError("Authentication failed. Please try again.");
        setLoading(false);
        return false;
      }

      if (!checkAdminRole(authUser)) {
        await supabase.auth.signOut();
        setError("Access denied. This account does not have admin privileges.");
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return false;
      }

      setUser(authUser);
      setIsAdmin(true);
      setError("");
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
      setLoading(false);
      return false;
    }
  };

  const signOut = async () => {
    if (isSupabaseEnabled && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (_) {}
    }
    setUser(null);
    setIsAdmin(false);
  };

  return { user, isAdmin, loading, error, signIn, signOut };
}
