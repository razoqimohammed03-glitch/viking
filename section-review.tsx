'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reviews = [
  { name: 'Anna L.', photo: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'Fantastiskt resultat! Soffan ser ut som ny.' },
  { name: 'Johan S.', photo: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Smidig bokning och väldigt professionella.' },
  { name: 'Maria K.', photo: 'https://randomuser.me/api/portraits/women/68.jpg', text: 'Alla fläckar borta, rekommenderas varmt.' },
];

export function Reviews() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p === 0 ? reviews.length - 1 : p - 1));
  const next = () => setActive((p) => (p === reviews.length - 1 ? 0 : p + 1));

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Vad våra kunder säger
        </motion.h2>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col items-center"
            >
              <img
                src={reviews[active].photo}
                alt={reviews[active].name}
                className="w-20 h-20 rounded-full object-cover mb-4"
              />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-lg italic text-gray-600 mb-4">“{reviews[active].text}”</p>
              <p className="font-semibold">{reviews[active].name}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="sm" onClick={prev}><ChevronLeft /></Button>
            <Button variant="outline" size="sm" onClick={next}><ChevronRight /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}