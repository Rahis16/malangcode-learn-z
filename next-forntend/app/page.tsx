"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useThemeStore } from "../store/themeStore";
import {
  Rocket,
  ShieldCheck,
  Zap,
  Palette,
  ArrowRight,
  Sparkles,
  Moon,
  Sun,
  Layers,
  Laptop,
} from "lucide-react";

const PublicHeader = () => {
  const { theme, setTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-border transition-colors duration-300">
      <div className="flex items-center gap-2">
        <Rocket className="w-6 h-6 text-primary animate-pulse" />
        <span className="font-extrabold text-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          SaaS Core
        </span>
      </div>
      <div className="flex items-center gap-4">
        {mounted && (
          <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
            {(["light", "dark"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  theme === t
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
        <Link
          href="/login"
          className="px-5 py-2 text-sm font-semibold text-foreground bg-primary hover:opacity-90 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Sign In
        </Link>
      </div>
    </header>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300 pt-20">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

      <PublicHeader />

      <main className="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center text-center z-10">
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-muted border border-border text-primary text-xs font-mono uppercase tracking-wider mb-6 animate-fade-in-down">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen Developer Console</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-3xl leading-tight">
          Supercharge Your Workflow with{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            SaaS Core Console
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          The ultimate control center for developers, makers, and innovators.
          Organize, sync, and deploy with top-tier aesthetics.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link
            href="/login"
            className="px-8 py-4 text-base font-bold text-foreground bg-primary hover:opacity-90 rounded-2xl shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href="#features"
            className="px-8 py-4 text-base font-semibold text-foreground bg-card border border-border hover:bg-muted rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Learn More
          </a>
        </div>

        {/* Feature Grid */}
        <section
          id="features"
          className="grid md:grid-cols-3 gap-8 w-full text-left mt-8"
        >
          <div className="p-8 rounded-3xl bg-card border border-border shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Supabase Secure Auth</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              State-of-the-art secure Google OAuth flow with HttpOnly cookies
              preventing any XSS vulnerabilities.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card border border-border shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Fast Prisma Sync</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Database schema updates synchronized directly to Postgres with
              Prisma. Instant profile details hydration.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card border border-border shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-6">
              <Palette className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Classic UI Themes</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Switch seamlessly between Light (Google AI Studio style) and Dark (Amazing indigo accent) themes.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
