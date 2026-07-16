'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    title: 'Sofftvätt',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    desc: 'Djuprengöring av alla typer av soffor.',
    price: 'Från 995 kr',
    link: '/shop?category=soffor',
  },
  {
    title: 'Mattvätt',
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80',
    desc: 'Vi tvättar både stora och små mattor.',
    price: 'Från 1295 kr',
    link: '/shop?category=mattor',
  },
  {
    title: 'Madrasser',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    desc: 'Sanering och allergibekämpning.',
    price: 'Från 895 kr',
    link: '/shop?category=madrasser',
  },
  {
    title: 'Fåtöljer',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
    desc: 'Fåtöljerna blir som nya.',
    price: 'Från 695 kr',
    link: '/shop?category=fatoljer',
  },
];

export function Categories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Våra tjänster
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="group overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="text-center">
                  <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{cat.desc}</p>
                  <p className="text-lg font-bold text-brand-primary mb-4">{cat.price}</p>
                  <Link href={cat.link}>
                    <Button variant="outline" className="w-full gap-2">
                      Boka nu <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}