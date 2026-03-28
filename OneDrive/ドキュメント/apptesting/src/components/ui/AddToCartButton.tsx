'use client';

import { useCartStore } from '@/store/useCartStore';

export function AddToCartButton({ product }: { product: any }) {
  const addItem = useCartStore((state) => state.addItem);
  
  return (
    <button
      onClick={() => addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: product.variants[0],
        quantity: 1
      })}
      className="w-full bg-aether-primary text-white py-4 rounded-pill font-bold shadow-soft hover:bg-aether-accent hover:scale-[1.02] transition-all uppercase-tracked text-sm"
    >
      Add to Bag
    </button>
  );
}
