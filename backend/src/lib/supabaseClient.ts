import { createClient, SupabaseClient, } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

let supabase: SupabaseClient | null = null;

const getSupabaseClient = () => {
  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        flowType: 'pkce',
        persistSession: false,
        autoRefreshToken: false, 
        detectSessionInUrl: false
      }
    });
  }
  return supabase;
};


export default getSupabaseClient;