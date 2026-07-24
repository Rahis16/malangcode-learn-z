import { Request, Response, NextFunction } from 'express';
import { createClient } from '@supabase/supabase-js';
import { AppError } from '../middleware/errorHandler';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

// Initialize Supabase Client
// Initialize Supabase Client with explicit backend options
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    flowType: 'pkce',
    persistSession: false,
    autoRefreshToken: false,   // 🚫 Prevents Supabase from spinning up background token timers on boot
    detectSessionInUrl: false   // 🚫 Stops it from trying to read browser window URLs on a backend server
  }
});

/**
 * 1. Initiates Google OAuth and redirects the browser
 */
export const loginWithGoogle = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'http://localhost:5000/api/auth/callback', 
      },
    });

    if (error) throw new AppError(400, error.message);
    if (!data.url) throw new AppError(500, 'Could not generate OAuth URL');

    res.redirect(data.url);
  } catch (error) {
    next(error);
  }
};
/**
 * 2. Handles the callback from Google/Supabase
 */
export const oauthCallback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const code = req.query.code as string;
    const nextUrl = (req.query.next as string) || '/'; // Default page on frontend

    if (!code) {
      throw new AppError(400, 'Authorization code is missing from callback');
    }

    // 1. Exchange the temporary auth code for an active user session
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) throw new AppError(400, error.message);

    const { session } = data;
    if (!session) throw new AppError(500, 'Failed to extract session details');

    // 2. Set the Access Token in HttpOnly Cookies securely
    res.cookie('access_token', session.access_token, {
      httpOnly: true,                         // Prevents cross-site scripting (XSS) attacks
      secure: process.env.NODE_ENV === 'production', // true in production (requires HTTPS)
      sameSite: 'lax',                        // Required for cross-site navigation handling
      maxAge: session.expires_in * 1000       // Match Supabase's expiry window (usually 1 hour)
    });

    // 3. Set the Refresh Token in Cookies
    res.cookie('refresh_token', session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000        // Keep alive for 30 days
    });

    // 4. Redirect the user back to your React frontend completely clean!
    // No messy tokens hanging out in the browser address bar anymore
    const frontendRedirectUrl = `${process.env.CLIENT_URL}${nextUrl}`;
    
    return res.redirect(frontendRedirectUrl);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. Silent Refresh Token Endpoint
 * Called automatically by frontend interceptors when the access token expires
 */
export const refreshTokens = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const currentRefreshToken = req.cookies['refresh_token'];

    if (!currentRefreshToken) {
      throw new AppError(401, 'No refresh token available. Please log in again.');
    }

    // Ask Supabase for a new pair of tokens using our secure token string
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token: currentRefreshToken,
    });

    if (error || !data.session) {
      // If the refresh token was revoked or expired, clear invalid jars
      res.clearCookie('access_token');
      res.clearCookie('refresh_token');
      throw new AppError(401, 'Session expired. Please log in again.');
    }

    const { session } = data;

    // Bake the fresh new token parameters back into the browser storage
    res.cookie('access_token', session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: session.expires_in * 1000,
    });

    res.cookie('refresh_token', session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      status: 'success',
      message: 'Tokens refreshed successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 4. Logout Endpoint
 * Clears the HttpOnly access and refresh token cookies from the browser
 */
export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.clearCookie('access_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
    res.clearCookie('refresh_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};
