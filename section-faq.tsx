'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const faqs = [
  { q: 'Hur lång tid tar det?', a: 'En vanlig soffa tar cirka 90 minuter. Större möbler kan ta upp till 2 timmar.' },
  { q: 'Torkar soffan direkt?', a: 'Den är fuktig men inte blöt. Full torktid är 4‑6 timmar, men du kan sitta direkt.' },
  { q: 'Kommer ni hem till mig?', a: 'Ja, vi kommer hem till dig i hela Storstockholm och fler orter.' },
  { q: 'Vad kostar det?', a: 'Priser från 695 kr. Slutpris ser du efter postnummer.' },
  { q: 'Vilka betalningsmetoder finns?', a: 'Swish, kort eller faktura.' },
];

export function Faq() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Vanliga frågor
        </motion.h2>
        <Accordion type="single" collapsible>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}