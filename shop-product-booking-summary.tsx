'use client';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { Clock, ShoppingCart } from 'lucide-react';

interface BookingSummaryProps {
  price: number;
  duration: string;
  onAddToCart: () => void;
}

export function BookingSummary({ price, duration, onAddToCart }: BookingSummaryProps) {
  return (
    <div className="mt-8 p-6 bg-white border rounded-2xl shadow-soft sticky top-28">
      <div className="flex justify-between items-center mb-4">
        <span className="text-lg font-semibold">Totalt</span>
        <span className="text-2xl font-bold text-brand-primary">{formatPrice(price)}</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Clock className="w-4 h-4" /> {duration}
      </div>
      <Button className="w-full gap-2" size="lg" onClick={onAddToCart}>
        <ShoppingCart className="w-5 h-5" /> Lägg i varukorg
      </Button>
      <p className="text-xs text-gray-400 mt-3 text-center">Du kan välja datum i kassan</p>
    </div>
  );
}