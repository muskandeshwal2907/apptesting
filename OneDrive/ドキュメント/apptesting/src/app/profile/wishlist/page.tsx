'use client';

import { motion } from 'framer-motion';
import { Heart, ChevronLeft, Trash2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import products from '@/data/products.json';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';

export default function WishlistPage() {
  const wishlistItems = products.slice(0, 3); // Demo wishlist
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-4xl mx-auto min-h-screen">
      <Link href="/profile" className="flex items-center gap-2 text-aether-muted hover:text-aether-primary transition-all uppercase-tracked text-xs font-bold">
        <ChevronLeft size={16} /> Back to Profile
      </Link>

      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl md:text-5xl font-bold text-aether-primary font-serif italic">Wishlist</h1>
          <p className="text-aether-muted max-w-xl leading-relaxed">Your curated essentials, saved for your next atmospheric evolution.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {wishlistItems.map((product, i) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex flex-col gap-4 bg-white p-6 rounded-card shadow-soft hover:shadow-lg transition-all"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-aether-badge">
              <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-all duration-700" />
              <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm">
                <Trash2 size={16} />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase-tracked font-bold text-aether-muted">{product.category}</span>
              <h3 className="font-bold text-lg text-aether-primary font-serif">{product.name}</h3>
              <span className="text-sm font-bold text-aether-primary/60">{formatPrice(product.price)}</span>
            </div>
            <button 
              onClick={() => addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                variant: product.variants[0],
                quantity: 1
              })}
              className="flex items-center justify-center gap-2 w-full mt-4 bg-aether-primary text-white py-3 rounded-pill text-[10px] font-bold uppercase-tracked hover:bg-aether-accent transition-all shadow-md group-hover:scale-105"
            >
              <ShoppingBag size={14} /> Add to Bag
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
