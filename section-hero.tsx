'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { validateSwedishPostcode } from '@/lib/utils';

export function Hero() {
  const [zip, setZip] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = zip.trim();
    if (!validateSwedishPostcode(trimmed)) {
      setError('Ange ett giltigt svenskt postnummer (t.ex. 12345).');
      return;
    }
    setError('');
    router.push(`/shop?zip=${trimmed.replace(/\s/g, '')}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1600&q=80"
          alt="Skandinaviskt vardagsrum"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-3xl mx-auto text-center px-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-brand-dark mb-6">
          Beställ professionell textilvård lika enkelt som att handla online.
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Ange ditt postnummer för att se priser och tjänster i ditt område.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <div className="w-full sm:w-auto flex-1 max-w-xs">
            <Input
              placeholder="Skriv postnummer"
              value={zip}
              onChange={(e) => { setZip(e.target.value); setError(''); }}
              aria-label="Postnummer"
              className="h-14 text-center"
            />
            {error && <p className="text-red-600 text-sm mt-2 text-left">{error}</p>}
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto gap-2">
            Visa produkter <Search className="w-5 h-5" />
          </Button>
        </form>

        <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-700">
          {['Pris direkt', 'Onlinebokning', 'Miljövänligt', 'Nöjd‑kund‑garanti'].map((text) => (
            <span key={text} className="flex items-center gap-1">
              <Check className="w-4 h-4 text-brand-accent" /> {text}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}