'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Clock, Plus } from 'lucide-react';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/cart-context';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <Card className="group h-full flex flex-col">
      <Link href={`/shop/${product.slug}`}>
        <div className="h-56 overflow-hidden rounded-t-2xl">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="flex flex-col flex-1">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="text-xl font-semibold hover:text-brand-primary transition-colors">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" /> {product.duration}
        </div>
        <p className="text-2xl font-bold text-brand-primary mt-4">{formatPrice(product.startingPrice)}</p>
        <Button
          className="mt-4 gap-2"
          onClick={() => addItem(product, 1, [])}
        >
          Lägg till <Plus className="w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
}