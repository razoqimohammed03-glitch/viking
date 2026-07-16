'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-brand-primary tracking-tight">
          Viking Textilvård
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-dark">
          <Link href="/shop" className="hover:text-brand-primary transition-colors">Tjänster</Link>
          <Link href="/shop?category=soffor" className="hover:text-brand-primary transition-colors">Sofftvätt</Link>
          <Link href="/shop?category=mattor" className="hover:text-brand-primary transition-colors">Mattvätt</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative" aria-label={`Varukorg, ${totalItems} artiklar`}>
            <ShoppingCart className="w-6 h-6 text-brand-dark hover:text-brand-primary transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary text-white text-xs font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Öppna meny"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-border overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              <Link href="/shop" onClick={() => setMobileOpen(false)} className="text-lg font-medium">Alla tjänster</Link>
              <Link href="/shop?category=soffor" onClick={() => setMobileOpen(false)} className="text-lg font-medium">Sofftvätt</Link>
              <Link href="/shop?category=mattor" onClick={() => setMobileOpen(false)} className="text-lg font-medium">Mattvätt</Link>
              <Link href="/cart" onClick={() => setMobileOpen(false)} className="text-lg font-medium">Varukorg</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}