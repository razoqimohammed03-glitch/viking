'use client';
import { motion } from 'framer-motion';
import { MapPin, ShoppingBag, Calendar, Truck, ArrowRight } from 'lucide-react';

const steps = [
  { icon: MapPin, title: 'Ange postnummer', desc: 'Se priser direkt' },
  { icon: ShoppingBag, title: 'Välj produkter', desc: 'Lägg i varukorgen' },
  { icon: Calendar, title: 'Boka tid', desc: 'Välj datum & tid' },
  { icon: Truck, title: 'Vi kommer till dig', desc: 'Klar på plats' },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          Så fungerar det
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center mb-4">
                <step.icon className="w-8 h-8 text-brand-primary" />
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{step.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute top-8 -right-4 text-gray-300 w-6 h-6" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}