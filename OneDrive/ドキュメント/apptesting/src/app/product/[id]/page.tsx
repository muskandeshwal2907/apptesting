import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Star, Heart } from 'lucide-react';
import { AddToCartButton } from '@/components/ui/AddToCartButton';
import products from '@/data/products.json';
import { formatPrice } from '@/lib/utils';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-aether-bg">
      {/* Mobile-first Header */}
      <div className="px-6 py-4 flex items-center justify-between glass-morphism sticky top-0 z-40">
        <Link href="/collection" className="p-2 -ml-2 text-aether-primary">
          <ArrowLeft size={24} />
        </Link>
        <span className="text-xl font-bold tracking-widest text-aether-primary uppercase leading-none">AETHER</span>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-64px)]">
        {/* Hero Image Section */}
        <div className="relative w-full aspect-square lg:aspect-auto lg:w-3/5 bg-aether-primary overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
          />
          {product.badge && (
            <div className="absolute bottom-6 left-6 glass-morphism px-4 py-2 rounded-pill">
              <span className="text-xs font-bold uppercase-tracked text-aether-primary">{product.badge}</span>
            </div>
          )}
          <button className="absolute bottom-6 right-6 bg-white w-12 h-12 rounded-full flex items-center justify-center text-aether-primary shadow-lg hover:scale-110 transition-transform">
            <Heart size={22} />
          </button>
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-8 p-8 lg:p-16 lg:w-2/5 overflow-y-auto no-scrollbar">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase-tracked text-aether-muted">{product.collection}</span>
            <div className="flex justify-between items-start">
              <h1 className="text-4xl font-bold text-aether-primary font-serif">{product.name}</h1>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-2xl font-bold text-aether-primary">{formatPrice(product.price)}</span>
              <span className="text-xs text-aether-muted">Incl. VAT & Shipping</span>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                <Star size={16} fill="currentColor" />
              </div>
              <span className="text-sm font-bold text-aether-primary">{product.rating}</span>
              <span className="text-sm text-aether-muted">({product.reviews} Reviews)</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase-tracked text-aether-primary">Select Variant</h3>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant}
                  className="px-6 py-3 rounded-pill border-2 border-aether-muted/20 text-sm font-medium hover:border-aether-primary hover:text-aether-primary transition-all focus:border-aether-primary focus:bg-aether-badge"
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-aether-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-auto pt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
