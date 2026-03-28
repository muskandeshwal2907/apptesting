'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const router = useRouter();

  const handleCheckout = () => {
    // Logic for cloud-linked checkout atmosphere transition
    router.push('/checkout/success');
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 px-6 text-center">
        <div className="bg-aether-badge p-10 rounded-full text-aether-muted animate-pulse">
          <ShoppingBag size={80} strokeWidth={1} />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-aether-primary font-serif italic">Your selection.</h1>
          <p className="text-aether-muted max-w-sm mx-auto leading-relaxed">
            Items curated for your cloud-living lifestyle, selected for purity and form.
          </p>
        </div>
        <Link 
          href="/collection" 
          className="mt-6 bg-aether-primary text-white px-10 py-4 rounded-pill font-bold shadow-soft hover:bg-aether-accent hover:scale-[1.02] transition-all uppercase-tracked text-sm"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-6xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold uppercase-tracked text-aether-muted">SHOPPING BAG</span>
        <h1 className="text-5xl font-bold text-aether-primary font-serif italic">Your selection.</h1>
        <p className="text-aether-muted max-w-xl leading-relaxed mt-2">
          Items curated for your cloud-living lifestyle, selected for purity and form.
        </p>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-16">
        {/* Cart Items List */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={`${item.id}-${item.variant}`}
                layout
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                className="flex items-center gap-6 p-8 rounded-card bg-white shadow-soft transition-all border border-aether-muted/10 group"
              >
                <div className="relative w-32 h-32 bg-aether-badge rounded-card overflow-hidden flex-shrink-0 shadow-sm transition-transform group-hover:scale-105 duration-500">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex flex-col gap-4 flex-grow">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <h3 className="text-xl font-bold text-aether-primary font-serif italic">{item.name}</h3>
                      <span className="text-[10px] font-bold uppercase-tracked text-aether-muted mt-1">{item.variant}</span>
                    </div>
                    <span className="text-xl font-bold text-aether-primary">{formatPrice(item.price)}</span>
                  </div>

                  <div className="flex justify-between items-center mt-auto">
                    <div className="flex items-center gap-4 bg-aether-bg px-5 py-2 rounded-pill border border-aether-muted/10 shadow-inner">
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant, -1)}
                        className="text-aether-primary hover:text-aether-muted transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.variant, 1)}
                        className="text-aether-primary hover:text-aether-muted transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id, item.variant)}
                      className="text-aether-muted hover:text-red-500 transition-colors p-2 -mr-2 flex items-center gap-2 group/del"
                      aria-label="Remove item"
                    >
                      <span className="text-[10px] uppercase-tracked font-bold opacity-0 group-hover/del:opacity-100 transition-opacity">Remove</span>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-32 h-fit flex flex-col gap-8">
          <div className="bg-aether-primary text-white p-10 rounded-card shadow-lg flex flex-col gap-8 border border-white/10">
            <h2 className="text-2xl font-bold font-serif italic border-b border-white/20 pb-6 uppercase tracking-widest text-[14px]">ORDER SUMMARY</h2>
            
            <div className="flex flex-col gap-5 text-sm font-medium tracking-wide">
              <div className="flex justify-between opacity-70">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between opacity-70">
                <span>Atmospheric Shipping</span>
                <span className="text-emerald-400 font-bold">Free</span>
              </div>
              <div className="flex justify-between text-2xl font-bold mt-4 pt-8 border-t border-white/20 font-serif">
                <span className="italic">Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-white text-aether-primary py-6 rounded-pill font-bold shadow-soft hover:bg-aether-bg hover:scale-[1.03] transition-all flex items-center justify-center gap-3 mt-4 group uppercase-tracked text-[11px] tracking-[0.2em]"
            >
              Proceed to Checkout
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>

          <div className="flex flex-col gap-3 px-4 text-center">
            <p className="text-[9px] text-aether-muted opacity-60 uppercase-tracked leading-loose tracking-[0.3em]">
              SECURE CLOUD-LINKED CHECKOUT • GLOBAL ATMOSPHERE SHIPPING • 30-DAY PURITY GUARANTEE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
