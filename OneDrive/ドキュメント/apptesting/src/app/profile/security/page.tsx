'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, ChevronLeft, Fingerprint, Lock, Key, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function SecurityPage() {
  const securitySettings = [
    { icon: Fingerprint, label: 'Cloud Biometrics', sub: 'Enable fingerprint or face unlock for fast access', active: true },
    { icon: Lock, label: 'Two-Factor Authentication', sub: 'Always keep your Aether profile secure', active: false },
    { icon: Key, label: 'Session Keys', sub: 'Manage single-use access for public devices', active: true },
    { icon: RefreshCcw, label: 'Recent History', sub: 'View all logins in your cloud ecosystem', active: false }
  ];

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-4xl mx-auto min-h-screen">
      <Link href="/profile" className="flex items-center gap-2 text-aether-muted hover:text-aether-primary transition-all uppercase-tracked text-xs font-bold">
        <ChevronLeft size={16} /> Back to Profile
      </Link>

      <div className="flex flex-col gap-4">
        <h1 className="text-4xl md:text-5xl font-bold text-aether-primary font-serif italic">Security</h1>
        <p className="text-aether-muted max-w-xl leading-relaxed">Protect your curated existence and cloud-link credentials.</p>
      </div>

      <div className="flex flex-col gap-6">
        {securitySettings.map((setting, i) => (
          <motion.div 
            key={setting.label}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col md:flex-row items-center justify-between p-8 bg-white rounded-card shadow-soft border border-aether-muted/10"
          >
            <div className="flex items-center gap-6">
              <div className="p-4 bg-aether-badge rounded-2xl text-aether-primary shadow-sm hover:scale-105 transition-all">
                <setting.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-aether-primary font-serif">{setting.label}</span>
                <span className="text-sm text-aether-muted leading-relaxed font-light">{setting.sub}</span>
              </div>
            </div>
            <button className={`mt-4 md:mt-0 px-8 py-3 rounded-pill text-[10px] font-bold uppercase-tracked transition-all border-2 ${
              setting.active 
              ? 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100' 
              : 'bg-aether-badge text-aether-primary border-aether-muted/10 hover:bg-aether-primary hover:text-white'
            }`}>
              {setting.active ? 'ACTIVE' : 'ENABLE'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
