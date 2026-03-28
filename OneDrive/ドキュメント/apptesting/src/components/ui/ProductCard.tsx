'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
}

export function ProductCard({ id, name, price, image, badge }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="group relative flex flex-col gap-3"
    >
      <Link href={`/product/${id}`} className="block relative aspect-[4/5] rounded-card overflow-hidden bg-aether-badge shadow-soft group-hover:shadow-lg transition-shadow duration-300">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        {badge && (
          <div className="absolute top-4 left-4 glass-morphism px-3 py-1 rounded-pill">
            <span className="text-[10px] font-bold uppercase-tracked text-aether-primary">{badge}</span>
          </div>
        )}
      </Link>
      
      <div className="flex justify-between items-start px-2">
        <div className="flex flex-col">
          <Link href={`/product/${id}`}>
            <h3 className="text-lg font-bold text-aether-primary font-serif md:text-xl leading-tight hover:text-aether-accent transition-colors">
              {name}
            </h3>
          </Link>
        </div>
        <span className="text-lg font-bold text-aether-primary">{formatPrice(price)}</span>
      </div>
    </motion.div>
  );
}
