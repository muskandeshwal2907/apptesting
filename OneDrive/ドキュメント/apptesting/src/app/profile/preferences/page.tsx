'use client';

import { motion } from 'framer-motion';
import { Settings, ChevronLeft, Bell, Globe, Sun, Moon } from 'lucide-react';
import Link from 'next/link';

export default function PreferencesPage() {
  const preferences = [
    { icon: Bell, label: 'Notifications', sub: 'Receive updates on new collection drops', toggle: true },
    { icon: Globe, label: 'Standard Language', sub: 'Select your regional atmosphere format', toggle: false, val: 'English (US)' },
    { icon: Sun, label: 'Light Mode', sub: 'Switch to a soft daylight aesthetic', toggle: true },
    { icon: Moon, label: 'Dark Mode', sub: 'Enable a serene night atmosphere', toggle: false }
  ];

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-4xl mx-auto min-h-screen">
      <Link href="/profile" className="flex items-center gap-2 text-aether-muted hover:text-aether-primary transition-all uppercase-tracked text-xs font-bold">
        <ChevronLeft size={16} /> Back to Profile
      </Link>

      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-bold text-aether-primary font-serif italic">Preferences</h1>
        <p className="text-aether-muted max-w-xl leading-relaxed">Customize your AETHER experience to match your digital living style.</p>
      </div>

      <div className="flex flex-col gap-4">
        {preferences.map((pref, i) => (
          <motion.div 
            key={pref.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-8 bg-white rounded-card shadow-soft border border-aether-muted/10"
          >
            <div className="flex items-center gap-6">
              <div className="p-4 bg-aether-badge rounded-2xl text-aether-primary shadow-sm">
                <pref.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-aether-primary font-serif">{pref.label}</span>
                <span className="text-sm text-aether-muted leading-relaxed font-light">{pref.sub}</span>
              </div>
            </div>
            {pref.toggle ? (
              <div className="w-14 h-8 bg-aether-primary rounded-pill relative cursor-pointer shadow-inner">
                <div className="absolute right-1 top-1 w-6 h-6 bg-white rounded-full shadow-md"></div>
              </div>
            ) : (
              <span className="text-sm font-bold text-aether-primary bg-aether-badge px-6 py-2 rounded-pill uppercase-tracked text-[10px] cursor-pointer hover:bg-aether-primary hover:text-white transition-all">
                {pref.val || 'OFF'}
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
