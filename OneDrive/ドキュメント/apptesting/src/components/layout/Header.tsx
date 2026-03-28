'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export function Header() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-50 w-full glass-morphism px-6 py-4 flex items-center justify-between">
      <button className="lg:hidden p-2 -ml-2 text-aether-primary" aria-label="Menu">
        <Menu size={24} />
      </button>

      <div className="hidden lg:flex gap-8 items-center text-sm font-medium uppercase-tracked text-aether-muted">
        <Link href="/" className={pathname === '/' ? 'text-aether-primary' : 'hover:text-aether-primary transition-colors'}>Home</Link>
        <Link href="/collection" className={pathname === '/collection' ? 'text-aether-primary' : 'hover:text-aether-primary transition-colors'}>Collection</Link>
      </div>

      <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-widest text-aether-primary uppercase leading-none">
        AETHER
      </Link>

      <div className="flex gap-4 items-center">
        <div className="hidden lg:flex gap-8 items-center text-sm font-medium uppercase-tracked text-aether-muted mr-8">
          <Link href="/search" className={pathname === '/search' ? 'text-aether-primary' : 'hover:text-aether-primary transition-colors'}>Search</Link>
          <Link href="/profile" className={pathname === '/profile' ? 'text-aether-primary' : 'hover:text-aether-primary transition-colors'}>Profile</Link>
        </div>
        
        <Link href="/cart" className="relative p-2 text-aether-primary" aria-label="Shopping Cart">
          <ShoppingBag size={24} />
          {itemCount > 0 && (
            <span className="absolute top-0 right-0 bg-aether-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
