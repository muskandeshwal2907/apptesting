'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import { cn } from '@/lib/utils';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState('ALL PRODUCTS');
  const categories = ['ALL PRODUCTS', 'TECH', 'HOME'];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => 
      activeCategory === 'ALL PRODUCTS' || p.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4 text-center lg:text-left">
        <h1 className="text-5xl lg:text-7xl font-bold text-aether-primary font-serif">The Collection</h1>
        <p className="text-aether-muted max-w-xl self-center lg:self-start leading-relaxed text-lg">
          Curated essentials designed for clarity and purpose in the digital age.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-center gap-8 py-8 border-y border-aether-muted/10 sticky top-[72px] bg-aether-bg z-30">
        <div className="flex bg-aether-badge/50 p-1.5 rounded-pill shadow-inner self-stretch lg:self-auto overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-pill text-xs font-bold transition-all uppercase-tracked whitespace-nowrap",
                activeCategory === cat 
                  ? "bg-aether-primary text-white shadow-soft" 
                  : "text-aether-muted hover:text-aether-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-3 px-8 py-3 rounded-pill border border-aether-muted/30 text-aether-primary text-sm font-bold uppercase-tracked hover:border-aether-primary transition-all shadow-sm">
          <SlidersHorizontal size={18} />
          FILTERS
          <ChevronDown size={14} className="opacity-50" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            >
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                badge={product.badge}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
