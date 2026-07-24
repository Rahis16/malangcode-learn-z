'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore, ThemeType } from '../../store/themeStore';
import { 
  Terminal, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Sparkles, 
  Layers, 
  ChevronDown, 
  Check 
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const pathname = usePathname();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    
    // Close dropdown on outside click
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsThemeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => pathname === path;

  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard Console';
    if (pathname === '/dashboard/settings') return 'Profile Customizer';
    return 'Console Control';
  };

  const themesList = [
    { id: 'light' as ThemeType, label: 'Light System', desc: 'Google AI Studio & ElevenLabs', icon: Sun },
    { id: 'dark' as ThemeType, label: 'Dark Navy Purple', desc: 'Navy base, purple accents', icon: Moon },
    { id: 'brand' as ThemeType, label: 'MalangCode Indigo', desc: 'Black base, indigo accents', icon: Sparkles },
    { id: 'glass' as ThemeType, label: 'Light Glassmorphic', desc: 'Translucent modern light UI', icon: Layers },
  ];

  const ActiveThemeIcon = () => {
    const matched = themesList.find((t) => t.id === theme);
    if (!matched) return <Moon className="w-4 h-4 text-primary" />;
    const IconComponent = matched.icon;
    return <IconComponent className="w-4 h-4 text-primary" />;
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground transition-colors duration-300">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-card border-r border-border p-6 transition-all duration-300">
        {/* Brand */}
        <div className="flex items-center gap-2.5 mb-10">
          <Terminal className="w-6 h-6 text-primary animate-pulse" />
          <span className="font-black text-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            SaaS Core
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <Link
            href="/dashboard"
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
              isActive('/dashboard')
                ? 'bg-primary/10 text-primary border-l-2 border-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Terminal className="w-4 h-4" /> Console Home
          </Link>
          <Link
            href="/dashboard/settings"
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
              isActive('/dashboard/settings')
                ? 'bg-primary/10 text-primary border-l-2 border-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <User className="w-4 h-4" /> Profile Settings
          </Link>
        </nav>

        {/* Footer info & Logout */}
        <div className="mt-auto pt-6 border-t border-border flex flex-col gap-4">
          <div className="flex items-center gap-3">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="Avatar" className="w-10 h-10 rounded-full ring-2 ring-primary/30" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate leading-tight">{user?.name || 'SaaS Builder'}</p>
              <span className="text-xs text-muted-foreground font-mono truncate block">
                {user?.level || 'Beginner'} Level
              </span>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="w-full py-3 px-4 flex items-center justify-center gap-2 rounded-2xl border border-red-500/20 text-red-500 hover:bg-red-500/10 active:scale-95 transition-all duration-200 font-semibold text-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header bar */}
        <header className="flex items-center justify-between px-6 py-4 bg-card border-b border-border transition-colors duration-300">
          <div className="flex items-center gap-4">
            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-border hover:bg-muted cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg md:text-xl font-extrabold tracking-tight">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Premium Theme Dropdown */}
            {mounted && (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted border border-border text-xs font-semibold hover:bg-border transition-all duration-200 cursor-pointer"
                >
                  <ActiveThemeIcon />
                  <span className="capitalize">{theme} Theme</span>
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                </button>

                {isThemeDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-card border border-border rounded-2xl shadow-xl z-50 py-2 animate-fade-in">
                    <div className="px-4 py-2 border-b border-border">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Select Global Theme</span>
                    </div>
                    <div className="space-y-1 p-1">
                      {themesList.map((t) => {
                        const Icon = t.icon;
                        const isSelected = theme === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setTheme(t.id);
                              setIsThemeDropdownOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all duration-150 hover:bg-muted cursor-pointer ${
                              isSelected ? 'bg-primary/5 text-primary' : 'text-foreground'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-bold capitalize leading-none mb-1">{t.label}</p>
                                <p className="text-[10px] text-muted-foreground leading-none">{t.desc}</p>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-primary" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Email info */}
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-bold">{user?.name || user?.email}</span>
              <span className="text-xs text-muted-foreground font-mono">{user?.email}</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-5xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-slate-950/40 backdrop-blur-sm">
          <aside className="w-64 bg-card p-6 flex flex-col animate-slide-in">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="font-extrabold text-base bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  SaaS Core
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-xl border border-border"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive('/dashboard') ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
                }`}
              >
                <Terminal className="w-4 h-4" /> Console Home
              </Link>
              <Link
                href="/dashboard/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive('/dashboard/settings') ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
                }`}
              >
                <User className="w-4 h-4" /> Profile Settings
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-border flex flex-col gap-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="w-full py-3 rounded-2xl bg-red-500/10 text-red-500 font-semibold text-sm cursor-pointer"
              >
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
