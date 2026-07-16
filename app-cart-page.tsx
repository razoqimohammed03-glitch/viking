'use client';

import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { CartItem } from '@/components/cart/cart-item';
import { CartSummary } from '@/components/cart/cart-summary';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { state } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h1 className="text-2xl font-bold mb-4">Varukorgen är tom</h1>
        <Link href="/shop">
          <Button>Fortsätt handla</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-32">
      <h1 className="text-3xl font-bold mb-8">Varukorg</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {state.items.map((item) => (
            <CartItem key={item.product.slug} item={item} />
          ))}
        </div>
        <CartSummary />
      </div>
    </div>
  );
}