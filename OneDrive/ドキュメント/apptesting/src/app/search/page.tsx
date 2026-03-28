'use client';

import { useState, useMemo } from 'react';
import { Search as SearchIcon, X, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const recentSearches = ['Atmosphere', 'Nimbus', 'Tech Essentials', 'Glassware'];

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerms = query.toLowerCase().split(' ');
    return products.filter((p) => {
      const fields = [p.name, p.category, p.description].map(f => f.toLowerCase());
      return searchTerms.every(term => fields.some(f => f.includes(term)));
    });
  }, [query]);

  return (
    <div className="flex flex-col gap-12 px-6 lg:px-12 py-12 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col gap-8">
        <div className="relative group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the AETHER collection..."
            className="w-full bg-transparent border-b-2 border-aether-muted/20 py-8 text-3xl md:text-5xl font-serif text-aether-primary placeholder:text-aether-muted/30 focus:outline-none focus:border-aether-primary transition-all duration-500"
          />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-4">
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="p-3 bg-aether-badge rounded-full text-aether-primary hover:bg-aether-muted/20 transition-all"
              >
                <X size={24} />
              </button>
            )}
            <SearchIcon size={32} className="text-aether-muted/30 group-focus-within:text-aether-primary transition-colors" />
          </div>
        </div>

        {!query && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <h3 className="text-xs font-bold uppercase-tracked text-aether-muted tracking-widest">Recent Searches</h3>
            <div className="flex flex-wrap gap-3">
              {recentSearches.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-2.5 rounded-pill bg-aether-badge text-sm font-medium text-aether-primary hover:bg-aether-muted/20 hover:scale-105 transition-all shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {query && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-aether-muted/10 mt-8">
              <h2 className="text-xl font-bold flex items-center gap-2 font-serif uppercase tracking-wider">
                RESULTS <span className="text-aether-muted font-normal text-sm font-sans tracking-normal ml-2">({results.length} CURATED ITEMS)</span>
              </h2>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                {results.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    badge={product.badge}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
                <span className="text-aether-muted uppercase-tracked text-sm">NO RESULTS FOUND IN THIS ATMOSPHERE</span>
                <p className="text-aether-muted max-w-sm -mt-2">Try searching for broader terms like "tech" or "nimbus".</p>
                <button 
                  onClick={() => setQuery('')}
                  className="flex items-center gap-2 text-aether-primary font-bold border-b border-aether-primary pb-1 group hover:gap-4 transition-all uppercase-tracked text-xs"
                >
                  Clear search <ArrowRight size={16} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
