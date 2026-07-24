import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

export const csrfGuard = (req: Request, res: Response, next: NextFunction) => {
  // ⚡ The Fix: Completely bypass security checks for preflight requests 
  if (req.method === 'OPTIONS') {
    return next();
  }

  // Safe methods do not mutate state, so they do not require anti-CSRF measures
  if (['GET', 'HEAD'].includes(req.method)) {
    return next();
  }

  // Look for our custom React app client signature header
  const csrfHeader = req.headers['x-requested-with'];

  if (!csrfHeader || csrfHeader !== 'XMLHttpRequest') {
    return next(new AppError(403, 'CSRF security violation detected. Request blocked.'));
  }

  next();
};