import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-bold mb-4">Viking Textilvård</h3>
          <p className="text-gray-300 text-sm">
            Professionell textilvård för hem och företag. Boka enkelt online.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Länkar</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><Link href="/shop" className="hover:text-white">Alla tjänster</Link></li>
            <li><Link href="/shop?category=soffor" className="hover:text-white">Sofftvätt</Link></li>
            <li><Link href="/shop?category=mattor" className="hover:text-white">Mattvätt</Link></li>
            <li><Link href="/" className="hover:text-white">Vanliga frågor</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Kontakt</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex items-center gap-2"><Phone size={16} /> 08‑123 456 78</div>
            <div className="flex items-center gap-2"><Mail size={16} /> hej@vikingtextilvard.se</div>
            <div className="flex gap-4 mt-4">
              <Facebook className="w-5 h-5 hover:text-brand-primary cursor-pointer" />
              <Instagram className="w-5 h-5 hover:text-brand-primary cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Viking Textilvård. Alla rättigheter förbehållna.
      </div>
    </footer>
  );
}