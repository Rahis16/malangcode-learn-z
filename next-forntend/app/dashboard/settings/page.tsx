'use client';

import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../../../store/authStore';
import { 
  User, 
  Save, 
  Plus, 
  X, 
  Check, 
  Sprout, 
  Rocket, 
  Crown, 
  CheckCircle, 
  AlertCircle 
} from 'lucide-react';

const SkeletonLoader = () => (
  <div className="animate-pulse space-y-8">
    <div className="h-8 bg-muted rounded-lg w-1/3"></div>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-2.5">
        <div className="h-4 bg-muted rounded w-1/4"></div>
        <div className="h-12 bg-muted rounded-2xl"></div>
      </div>
      <div className="space-y-2.5">
        <div className="h-4 bg-muted rounded w-1/4"></div>
        <div className="h-12 bg-muted rounded-2xl"></div>
      </div>
    </div>
    <div className="space-y-4">
      <div className="h-4 bg-muted rounded w-1/4"></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="h-28 bg-muted rounded-3xl"></div>
        <div className="h-28 bg-muted rounded-3xl"></div>
        <div className="h-28 bg-muted rounded-3xl"></div>
      </div>
    </div>
    <div className="space-y-2.5">
      <div className="h-4 bg-muted rounded w-1/4"></div>
      <div className="h-12 bg-muted rounded-2xl"></div>
    </div>
    <div className="h-12 bg-muted rounded-2xl w-32"></div>
  </div>
);

export default function ProfileSettings() {
  const { user, updateProfile } = useAuthStore();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [level, setLevel] = useState('');
  const [hobbies, setHobbies] = useState<string[]>([]);
  const [newHobby, setNewHobby] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isLoadingForm, setIsLoadingForm] = useState(true);

  // Hydrate form states on boot with skeleton animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setName(user?.name || '');
      setContact(user?.contact || '');
      setLevel(user?.level || 'Beginner');
      setHobbies(user?.hobbies || []);
      setIsLoadingForm(false);
    }, 1000); // Artificial delay to display skeleton loading

    return () => clearTimeout(timer);
  }, [user]);

  const handleAddHobby = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHobby.trim() && !hobbies.includes(newHobby.trim())) {
      setHobbies([...hobbies, newHobby.trim()]);
      setNewHobby('');
    }
  };

  const handleRemoveHobby = (hobbyToRemove: string) => {
    setHobbies(hobbies.filter((h) => h !== hobbyToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setToast(null);
    try {
      await updateProfile({
        name,
        contact,
        hobbies,
        level,
      });
      setToast({ type: 'success', message: 'Profile updated successfully!' });
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to update profile details.' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingForm) {
    return <SkeletonLoader />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 text-primary rounded-xl">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black mb-1">Extended Profile</h2>
          <p className="text-muted-foreground text-sm">
            Customize your builder information across the workspace.
          </p>
        </div>
      </div>

      {toast && (
        <div
          className={`p-4 rounded-2xl flex items-center justify-between border ${
            toast.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
          } animate-bounce`}
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            {toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-500" />
            )}
            <span>{toast.message}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-sm font-bold hover:scale-110 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Name and Contact Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold font-mono text-muted-foreground uppercase tracking-wider block">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold font-mono text-muted-foreground uppercase tracking-wider block">Contact Number</label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="e.g. +1 555-0199"
              className="w-full px-4 py-3 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
            />
          </div>
        </div>

        {/* Level selection cards */}
        <div className="space-y-3">
          <label className="text-xs font-bold font-mono text-muted-foreground uppercase tracking-wider block">Experience Level</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { id: 'Beginner', label: 'Beginner', icon: Sprout, desc: 'Getting started in the ecosystem.' },
              { id: 'Intermediate', label: 'Intermediate', icon: Rocket, desc: 'Building active SaaS apps.' },
              { id: 'Advanced', label: 'Advanced', icon: Crown, desc: 'Scaling high performance nodes.' }
            ].map((lvl) => {
              const Icon = lvl.icon;
              const isSelected = level === lvl.id;

              return (
                <div
                  key={lvl.id}
                  onClick={() => setLevel(lvl.id)}
                  className={`p-5 rounded-3xl border cursor-pointer select-none transition-all duration-300 transform hover:-translate-y-0.5 flex flex-col gap-2 ${
                    isSelected
                      ? 'bg-primary/10 border-primary shadow-md'
                      : 'bg-card border-border hover:border-muted-foreground/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-xl ${isSelected ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm mt-2">{lvl.label}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{lvl.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hobbies tag input */}
        <div className="space-y-3">
          <label className="text-xs font-bold font-mono text-muted-foreground uppercase tracking-wider block">Hobbies & Interests</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newHobby}
              onChange={(e) => setNewHobby(e.target.value)}
              placeholder="e.g. Coding, Chess, Hiking"
              className="flex-1 px-4 py-3 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddHobby(e);
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddHobby}
              className="px-5 py-3 bg-muted hover:bg-border text-foreground font-bold rounded-2xl text-sm transition-all duration-200 cursor-pointer flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>

          {/* Tags list */}
          <div className="flex flex-wrap gap-2 pt-2">
            {hobbies.length === 0 ? (
              <span className="text-xs text-muted-foreground italic">No hobbies added yet.</span>
            ) : (
              hobbies.map((hobby) => (
                <span
                  key={hobby}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted border border-border text-xs font-semibold hover:border-red-500/40 hover:text-red-500 transition-all duration-200 group cursor-pointer"
                  onClick={() => handleRemoveHobby(hobby)}
                >
                  {hobby}
                  <X className="w-3 h-3 text-muted-foreground group-hover:text-red-500 transition-colors" />
                </span>
              ))
            )}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSaving}
          className="px-8 py-3.5 bg-primary text-primary-foreground font-extrabold rounded-2xl shadow-xl hover:opacity-90 transition-all duration-300 transform active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
        >
          {isSaving ? (
            <svg className="animate-spin h-5 w-5 text-primary-foreground" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? 'Saving Changes...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
