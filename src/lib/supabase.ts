import { createClient } from "@supabase/supabase-js";

/**
 * Optional backend client. Safe to ship: the anon key only has the
 * permissions you grant via Row Level Security policies.
 *
 * Set PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY in your .env
 * (and in Netlify env vars) before using this.
 */
const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && key);

export const supabase =
  isSupabaseConfigured ? createClient(url, key) : null;
