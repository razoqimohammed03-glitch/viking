'use client';

import { notFound } from 'next/navigation';
import { products, ProductAddon } from '@/data/products';
import { useState } from 'react';
import { ImageGallery } from '@/components/product/image-gallery';
import { BeforeAfterSlider } from '@/components/product/before-after-slider';
import { BookingSummary } from '@/components/product/booking-summary';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';
import { Minus, Plus, Check } from 'lucide-react';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<ProductAddon[]>([]);
  const { addItem } = useCart();

  const toggleAddon = (addon: ProductAddon) => {
    setSelectedAddons((prev) =>
      prev.find((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const handleAddToCart = () => {
    addItem(product, quantity, selectedAddons);
  };

  const totalPrice = (product.startingPrice + selectedAddons.reduce((s, a) => s + a.price, 0)) * quantity;

  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <ImageGallery images={product.images} />
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Före & Efter</h2>
            <BeforeAfterSlider before={product.beforeImage} after={product.afterImage} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
          <p className="text-gray-600 mt-4 text-lg">{product.description}</p>
          <div className="mt-6 space-y-3">
            <p className="font-semibold">Ingår:</p>
            <ul className="space-y-1">
              {product.included.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-brand-accent" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Addons */}
          {product.addons.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Tillval</h3>
              <div className="space-y-3">
                {product.addons.map((addon) => (
                  <label key={addon.id} className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-brand-light">
                    <input
                      type="checkbox"
                      checked={selectedAddons.some((a) => a.id === addon.id)}
                      onChange={() => toggleAddon(addon)}
                      className="h-5 w-5 accent-brand-primary"
                    />
                    <span className="flex-1">{addon.name}</span>
                    <span className="font-medium">{formatPrice(addon.price)}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-8 flex items-center gap-4">
            <span className="font-medium">Antal:</span>
            <Button size="sm" variant="outline" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="w-4 h-4" /></Button>
            <span className="w-8 text-center">{quantity}</span>
            <Button size="sm" variant="outline" onClick={() => setQuantity(quantity + 1)}><Plus className="w-4 h-4" /></Button>
          </div>

          {/* Sticky summary on mobile becomes static; desktop sticky handled by BookingSummary */}
          <BookingSummary
            price={totalPrice}
            duration={product.duration}
            onAddToCart={handleAddToCart}
          />
        </div>
      </div>
    </div>
  );
}