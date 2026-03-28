'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useEffect } from 'react';

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    // Clear cart upon successful order arrival in the atmosphere
    clearCart();
  }, [clearCart]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] gap-12 px-6 text-center bg-aether-bg">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-white p-16 rounded-full text-emerald-500 shadow-lg relative"
      >
        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping opacity-20"></div>
        <CheckCircle2 size={120} strokeWidth={1} />
      </motion.div>

      <div className="flex flex-col gap-4">
        <span className="text-xs font-bold uppercase-tracked text-emerald-600 tracking-widest bg-emerald-50 px-6 py-2 rounded-pill mx-auto">ORDER SECURED</span>
        <h1 className="text-4xl md:text-6xl font-bold text-aether-primary font-serif italic">Your journey begins.</h1>
        <p className="text-aether-muted max-w-lg mx-auto leading-relaxed text-lg font-light">
          Your cloud-curated essentials are being prepared for their atmosphere transition. Check your email for tracking details.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 w-full max-w-lg">
        <Link 
          href="/profile/orders" 
          className="flex-1 bg-aether-primary text-white px-10 py-5 rounded-pill font-bold shadow-soft hover:bg-aether-accent hover:scale-[1.02] transition-all uppercase-tracked text-xs"
        >
          View My Orders
        </Link>
        <Link 
          href="/" 
          className="flex-1 bg-white border border-aether-muted/20 text-aether-primary px-10 py-5 rounded-pill font-bold shadow-soft hover:bg-aether-bg hover:scale-[1.02] transition-all uppercase-tracked text-xs flex items-center justify-center gap-2"
        >
          Return Home <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex flex-col gap-2 opacity-50">
        <p className="text-[10px] text-aether-muted uppercase-tracked tracking-widest leading-loose">
          DIGITAL RECEIPT AE-94821 SENT TO YOUR CLOUD VAULT • ATMOSPHERE SECURE
        </p>
      </div>
    </div>
  );
}
