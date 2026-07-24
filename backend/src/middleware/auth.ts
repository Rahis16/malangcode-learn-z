import { Request, Response, NextFunction } from 'express';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { AppError } from './errorHandler';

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

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // ⚡ CHANGED: Read from our newly configured cookies instead of the Authorization header
    const token = req.cookies['access_token'];

    if (!token) {
      return next(new AppError(401, 'Access Denied: No authentication token provided'));
    }

    const client = getSupabaseClient();
    const { data: { user }, error } = await client.auth.getUser(token);

    if (error || !user) {
      return next(new AppError(401, 'Access Denied: Token is invalid or expired'));
    }

    req.user = user;
    next();
  } catch (error) {
    return next(new AppError(500, 'Internal Authentication Error'));
  }
};