import { Request, Response, NextFunction } from 'express';
import { User } from '@supabase/supabase-js';
import { AppError } from './errorHandler';
import getSupabaseClient from '../lib/supabaseClient';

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