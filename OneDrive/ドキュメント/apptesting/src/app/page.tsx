'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import productsData from '@/data/products.json';
import { cn } from '@/lib/utils';
import { ArrowRight, Sparkles, Globe, Cloud } from 'lucide-react';

export default function Home() {
  const categories = ['All Essentials', 'Cloud Glass', 'Sky', 'Terra'];
  const featured = productsData.slice(0, 4);
  const trending = productsData.slice(4, 7);

  return (
    <div className="flex flex-col gap-20 px-6 lg:px-12 py-8 bg-aether-bg overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-card overflow-hidden bg-aether-accent group shadow-lg">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop"
          alt="VOLUME 01: ATMOSPHERE"
          fill
          priority
          className="object-cover opacity-80 transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aether-primary/70 via-aether-primary/10 to-transparent flex flex-col justify-end p-8 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-4 max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-white uppercase-tracked text-xs font-bold tracking-[0.2em] px-4 py-1.5 glass-morphism rounded-pill">
                VOLUME 01: ATMOSPHERE
              </span>
            </div>
            <h1 className="text-4xl md:text-8xl font-bold text-white font-serif leading-tight drop-shadow-md">
              Curated by <br /> the <span className="italic font-light opacity-80 underline-offset-[12px] decoration-1">Elements</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-xl font-sans mt-4 leading-relaxed font-light italic">
              "Every piece is a dialogue between form and atmosphere."
            </p>
            <Link 
              href="/collection" 
              className="mt-8 bg-white text-aether-primary px-12 py-5 rounded-pill font-bold shadow-soft hover:bg-aether-bg hover:scale-105 transition-all w-fit uppercase-tracked text-xs group flex items-center gap-3"
            >
              Explore New Arrivals
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Values / Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 py-10">
        {[
          { icon: Globe, label: "Pure Origin", desc: "Materials sourced from across the globe, selected for purity." },
          { icon: Cloud, label: "Cloud Sync", desc: "Secure digital integration for all tech-enabled essentials." },
          { icon: Sparkles, label: "Everlasting Craft", desc: "Built for purpose, intended to transcend generations." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-4 items-center text-center p-8 glass-morphism rounded-card border-white/5"
          >
            <div className="p-4 bg-white rounded-full text-aether-primary shadow-soft">
              <item.icon size={28} />
            </div>
            <h3 className="text-sm font-bold uppercase-tracked text-aether-primary mt-2">{item.label}</h3>
            <p className="text-sm text-aether-muted leading-relaxed font-light">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Categories Section */}
      <section className="flex flex-col gap-8">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase-tracked text-aether-muted">CATEGORIES</span>
            <h2 className="text-4xl font-bold text-aether-primary font-serif">Living Aesthetics</h2>
          </div>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 -mx-6 px-6">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={cn(
                "whitespace-nowrap px-10 py-4 rounded-pill text-xs font-bold transition-all duration-300 uppercase-tracked",
                i === 0 
                  ? "bg-aether-primary text-white shadow-soft scale-105" 
                  : "border border-aether-muted/20 text-aether-muted hover:border-aether-primary hover:text-aether-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Grid */}
      <section className="flex flex-col gap-10">
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase-tracked text-aether-muted">ESSENTIALS</span>
            <h2 className="text-4xl font-bold text-aether-primary font-serif">Featured Selection</h2>
          </div>
          <Link href="/collection" className="text-aether-muted hover:text-aether-primary text-sm font-medium border-b border-aether-muted/30 transition-all uppercase-tracked group flex items-center gap-2">
            View All Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {featured.map((product) => (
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
      </section>

      {/* Editorial Section / Banners */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 h-fit lg:h-[700px]">
        <motion.div 
          whileHover={{ scale: 0.99 }}
          className="lg:col-span-3 relative rounded-card overflow-hidden min-h-[400px]"
        >
          <Image 
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1500&auto=format&fit=crop" 
            alt="Terra Series"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-aether-primary/30 p-12 flex flex-col justify-end text-white">
            <h3 className="text-sm font-bold uppercase-tracked mb-2">TERRA SERIES</h3>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold italic leading-tight mb-8">Grounding your digital existence.</h2>
            <Link href="/collection" className="w-fit border-b-2 border-white pb-1 font-bold italic uppercase-tracked text-xs">Explore Series</Link>
          </div>
        </motion.div>
        
        <div className="lg:col-span-2 grid grid-rows-2 gap-8">
          {trending.map((p, i) => (
            <motion.div 
              key={p.id}
              whileHover={{ x: -8 }}
              className="relative p-8 rounded-card bg-white shadow-soft flex gap-8 items-center"
            >
              <div className="relative w-32 h-32 rounded-card overflow-hidden">
                <Image src={p.image} fill alt={p.name} className="object-cover" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase-tracked text-aether-muted font-sans">{p.category}</span>
                <h3 className="text-xl font-bold font-serif text-aether-primary">{p.name}</h3>
                <span className="text-sm font-bold text-aether-primary/60 italic">From $ {p.price}</span>
                <Link href={`/product/${p.id}`} className="mt-2 text-xs font-bold uppercase-tracked text-aether-primary hover:translate-x-1 transition-all">Details ↗</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="mt-10 py-20 border-t border-aether-muted/10 items-center justify-center flex flex-col text-center gap-6">
        <h2 className="text-sm font-bold uppercase-tracked text-aether-muted">STAY CONNECTED</h2>
        <h3 className="text-3xl md:text-5xl font-serif font-bold text-aether-primary italic leading-tight">Join the Aether Studio.</h3>
        <p className="text-aether-muted max-w-sm font-light leading-relaxed italic italic -mt-2">"Receive curated drops, editorial stories, and atmosphere updates directly in your mailbox."</p>
        <div className="flex flex-col md:flex-row gap-4 mt-4 w-full max-w-lg">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 bg-white border border-aether-muted/20 px-8 py-4 rounded-pill focus:outline-none focus:border-aether-primary transition-all font-light"
          />
          <button className="bg-aether-primary text-white px-10 py-4 rounded-pill font-bold shadow-soft hover:bg-aether-accent transition-all uppercase-tracked text-xs">Subscribe</button>
        </div>
        <p className="text-[10px] text-aether-muted/50 uppercase-tracked mt-4">By subscribing you agree to our digital privacy atmosphere.</p>
      </section>
    </div>
  );
}
