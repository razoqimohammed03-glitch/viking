'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';
import type { CartItem as CartItemType } from '@/context/cart-context';

export function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCart();
  const { product, quantity, selectedAddons } = item;
  const addonPrice = selectedAddons.reduce((s, a) => s + a.price, 0);
  const lineTotal = (product.startingPrice + addonPrice) * quantity;

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 border rounded-2xl bg-white">
      <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
        <img src={product.images[0]} className="w-full h-full object-cover" alt={product.title} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold">{product.title}</h3>
        {selectedAddons.length > 0 && (
          <p className="text-xs text-gray-500 mt-1">
            Tillval: {selectedAddons.map((a) => a.name).join(', ')}
          </p>
        )}
        <div className="flex items-center gap-4 mt-3">
          <Button size="sm" variant="outline" onClick={() => updateQuantity(product.slug, quantity - 1)}><Minus className="w-4 h-4" /></Button>
          <span className="w-6 text-center">{quantity}</span>
          <Button size="sm" variant="outline" onClick={() => updateQuantity(product.slug, quantity + 1)}><Plus className="w-4 h-4" /></Button>
          <Button size="sm" variant="ghost" className="text-red-500 ml-auto" onClick={() => removeItem(product.slug)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="text-right font-bold">{formatPrice(lineTotal)}</div>
    </div>
  );
}