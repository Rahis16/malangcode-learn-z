'use client';

import React from 'react';
import Link from 'next/link';
import { useAuthStore } from '../../store/authStore';
import { 
  Award, 
  Heart, 
  Phone, 
  Terminal, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function ConsoleHome() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Banner */}
      <div className="relative p-8 rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl">
        <div className="relative z-10 max-w-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-mono mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>Active Session Recovered</span>
          </div>
          <h2 className="text-3xl font-black mb-3">Welcome back, {user?.name || 'Builder'}!</h2>
          <p className="text-slate-100 text-sm leading-relaxed mb-6 opacity-90">
            You're currently connected with the database. Manage your posts, update your hobbies, or switch themes using the sidebar dashboard console.
          </p>
          <Link
            href="/dashboard/settings"
            className="px-6 py-2.5 bg-white text-indigo-700 font-extrabold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 inline-flex items-center gap-2 text-sm"
          >
            Customize Profile <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 text-white select-none translate-x-8 translate-y-8 animate-pulse">
          <Sparkles className="w-96 h-96" />
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider block">
                Workspace Level
              </span>
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-500">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-primary font-mono">{user?.level || 'Beginner'}</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground mt-4 block">Current system access role</span>
        </div>

        <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider block">
                Hobbies Registered
              </span>
              <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-500">
                <Heart className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-purple-500 font-mono">{user?.hobbies?.length || 0}</span>
              <span className="text-xs text-muted-foreground">Interests</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground mt-4 block">Topics linked to your profile</span>
        </div>

        <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider block">
                Contact Detail
              </span>
              <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-500">
                <Phone className="w-4 h-4" />
              </div>
            </div>
            <p className="text-sm font-bold truncate text-pink-500 mt-2 font-mono">
              {user?.contact || 'None registered'}
            </p>
          </div>
          <span className="text-xs text-muted-foreground mt-4 block">Primary callback phone number</span>
        </div>
      </div>
    </div>
  );
}
