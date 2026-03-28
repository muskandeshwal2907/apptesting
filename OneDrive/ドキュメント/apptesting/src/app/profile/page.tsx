'use client';

import { motion } from 'framer-motion';
import { User, Settings, Package, Heart, LogOut, ChevronRight, Mail, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProfilePage() {
  const user = {
    name: 'Muskan Aether',
    email: 'muskan@aether.studio',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
    tier: 'Platinum Member',
    joined: 'March 2024'
  };

  const sections = [
    { icon: Package, label: 'My Orders', sub: 'Track, return, or buy again', href: '/profile/orders' },
    { icon: Heart, label: 'Wishlist', sub: 'Your curated essentials', href: '/profile/wishlist' },
    { icon: Settings, label: 'Preferences', sub: 'Design and delivery settings', href: '/profile/preferences' },
    { icon: ShieldCheck, label: 'Security', sub: 'Authentication and cloud-link', href: '/profile/security' }
  ];

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-4xl mx-auto">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-center gap-8 bg-white p-10 rounded-card shadow-soft">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-aether-badge shadow-lg">
          <Image
            src={user.avatar}
            alt={user.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-aether-primary font-serif">{user.name}</h1>
            <span className="bg-aether-primary text-white text-[10px] font-bold px-3 py-1 rounded-pill uppercase-tracked">
              {user.tier}
            </span>
          </div>
          <div className="flex items-center gap-2 text-aether-muted text-sm border-b border-aether-muted/20 pb-1">
            <Mail size={14} />
            {user.email}
          </div>
          <p className="text-xs text-aether-muted uppercase-tracked mt-2">Member since {user.joined}</p>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, i) => (
          <Link key={section.label} href={section.href}>
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              className="flex items-center justify-between p-6 bg-white rounded-card shadow-soft hover:shadow-lg transition-all group text-left h-full cursor-pointer"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-aether-badge rounded-2xl text-aether-primary group-hover:bg-aether-primary group-hover:text-white transition-colors duration-300">
                  <section.icon size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg text-aether-primary font-serif">{section.label}</span>
                  <span className="text-sm text-aether-muted">{section.sub}</span>
                </div>
              </div>
              <ChevronRight size={20} className="text-aether-muted group-hover:text-aether-primary group-hover:translate-x-1 transition-all" />
            </motion.div>
          </Link>
        ))}
      </section>

      {/* Logout */}
      <button className="flex items-center justify-center gap-3 w-full py-5 rounded-pill border-2 border-red-100 text-red-500 font-bold uppercase-tracked text-xs hover:bg-red-50 transition-all mt-6 shadow-sm">
        <LogOut size={18} />
        Disconnect Session
      </button>
    </div>
  );
}
