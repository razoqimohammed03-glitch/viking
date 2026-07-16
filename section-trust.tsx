'use client';

import { motion } from 'framer-motion';
import { Shield, Leaf, Banknote, CheckCircle, Star, HeartHandshake } from 'lucide-react';

const items = [
  { icon: Shield, text: 'Professionella tekniker' },
  { icon: Leaf, text: 'Miljövänliga produkter' },
  { icon: Banknote, text: 'Fast pris' },
  { icon: CheckCircle, text: 'Försäkrade' },
  { icon: Star, text: '5‑stjärnig service' },
  { icon: HeartHandshake, text: 'Nöjd‑kund‑garanti' },
];

export function Trust() {
  return (
    <section className="py-24 bg-brand-light">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          Därför väljer du oss
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-brand-primary" />
              </div>
              <p className="font-medium">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}