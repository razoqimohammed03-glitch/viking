'use client';

import { useState } from 'react';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

export function CartSummary() {
  const { subtotal, vat, total, applyDiscount } = useCart();
  const [code, setCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApply = () => {
    if (code.trim().toUpperCase() === 'REN10') {
      applyDiscount('REN10');
      setDiscountApplied(true);
    }
  };

  return (
    <div className="p-6 border rounded-2xl bg-white h-fit sticky top-28">
      <h3 className="text-lg font-semibold mb-4">Sammanfattning</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Delsumma</span> <span>{formatPrice(subtotal)}</span>
        </div>
        {discountApplied && (
          <div className="flex justify-between text-brand-accent">
            <span>Rabatt (10%)</span> <span>-{formatPrice(subtotal * 0.1)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Moms (25%)</span> <span>{formatPrice(vat)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg pt-2 border-t">
          <span>Totalt</span> <span>{formatPrice(total)}</span>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Input
          placeholder="Rabattkod"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="h-10"
        />
        <Button size="sm" variant="outline" onClick={handleApply}>Lägg till</Button>
      </div>
      <Link href="/checkout">
        <Button className="w-full mt-6" size="lg">Gå till kassan</Button>
      </Link>
    </div>
  );
}