'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Search', href: '/search' },
    { icon: ShoppingBag, label: 'Cart', href: '/cart', badge: itemCount },
    { icon: User, label: 'Profile', href: '/profile' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-6 left-6 right-6 z-50 glass-morphism rounded-pill px-8 py-3 flex items-center justify-between shadow-soft">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "relative p-2 transition-all duration-300 rounded-full",
              isActive ? "bg-aether-primary text-white scale-110" : "text-aether-muted hover:text-aether-primary"
            )}
            aria-label={item.label}
          >
            <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            {item.badge !== undefined && item.badge > 0 && !isActive && (
              <span className="absolute top-0 right-0 bg-aether-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
