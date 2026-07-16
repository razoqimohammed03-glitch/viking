'use client';

import { motion } from 'framer-motion';
import { Star, Clock, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';

export function FeaturedServices() {
  const { addItem } = useCart();

  return (
    <section className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Populära tjänster
        </motion.h2>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {products.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[300px] md:min-w-[350px] snap-start"
            >
              <Card className="h-full flex flex-col">
                <div className="h-52 overflow-hidden rounded-t-2xl">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="flex flex-col flex-1">
                  <h3 className="text-xl font-semibold">{product.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{product.shortDescription}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${idx < Math.round(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}