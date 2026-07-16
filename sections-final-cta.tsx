'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function FinalCta() {
  return (
    <section className="py-24 bg-brand-primary text-white text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto px-6"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Redo att fräscha upp ditt hem?</h2>
        <p className="text-lg text-red-100 mb-8">Boka enkelt – vi gör jobbet.</p>
        <Link href="/shop">
          <Button size="lg" variant="outline" className="bg-white text-brand-primary hover:bg-gray-100 border-white">
            Se alla tjänster
          </Button>
        </Link>
      </motion.div>
    </section>
  );
}