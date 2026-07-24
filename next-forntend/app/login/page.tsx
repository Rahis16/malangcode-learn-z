'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useThemeStore } from '../../store/themeStore';
import { Rocket } from 'lucide-react';

export default function LoginPage() {
  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/login';
  };

  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden transition-colors duration-300 px-4">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

      {/* Floating Theme Selector */}
      <div className="absolute top-6 right-6">
        {mounted && (
          <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
            {(['light', 'dark', 'brand', 'glass'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  theme === t
                    ? 'bg-primary text-primary-foreground shadow'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Glassmorphic Login Card */}
      <div className="w-full max-w-md p-8 rounded-3xl bg-card border border-border shadow-2xl relative z-10 transition-all duration-300 animate-fade-in">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary/20 animate-bounce">
            <Rocket className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold mb-2 tracking-tight">Welcome Back</h2>
          <p className="text-muted-foreground text-sm">
            Sign in to access your dashboard and configure your profile.
          </p>
        </div>

        {/* Google Authentication Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3.5 px-5 rounded-2xl bg-card hover:bg-muted border border-border shadow-md text-foreground font-bold transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          {/* SVG Google Icon */}
          <svg className="w-5 h-5" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
            <g transform="matrix(1, 0, 0, 1, 0, 0)">
              <path d="M21.35,11.1H12v2.7h5.38c-0.24,1.28 -0.96,2.37 -2.04,3.1v2.58h3.3c1.93,-1.78 3.04,-4.4 3.04,-7.48C21.68,11.78 21.56,11.4 21.35,11.1z" fill="#4285F4" />
              <path d="M12,20.58c2.59,0 4.77,-0.86 6.36,-2.3l-3.3,-2.58c-0.92,0.62 -2.1,0.98 -3.06,0.98c-2.36,0 -4.36,-1.6 -5.07,-3.74H3.45v2.66C5.07,16.88 8.28,20.58 12,20.58z" fill="#34A853" />
              <path d="M6.93,12.94c-0.18,-0.54 -0.28,-1.12 -0.28,-1.72s0.1,-1.18 0.28,-1.72V6.84H3.45c-0.62,1.24 -0.97,2.64 -0.97,4.1s0.35,2.86 0.97,4.1L6.93,12.94z" fill="#FBBC05" />
              <path d="M12,6.16c1.41,0 2.68,0.49 3.68,1.44l2.76,-2.76C16.77,3.31 14.59,2.46 12,2.46c-3.72,0 -6.93,3.7 -8.55,7.04l3.48,2.66C7.64,10.02 9.64,6.16 12,6.16z" fill="#EA4335" />
            </g>
          </svg>
          Continue with Google
        </button>

        {/* Footer Link */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          By signing in, you agree to our terms and privacy policy.{' '}
          <Link href="/" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
