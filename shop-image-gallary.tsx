'use client';
import { useState } from 'react';

export function ImageGallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div>
      <div className="rounded-2xl overflow-hidden h-80 md:h-96">
        <img src={images[selected]} className="w-full h-full object-cover" alt="Produktbild" />
      </div>
      <div className="flex gap-3 mt-4">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)}
            className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
              idx === selected ? 'border-brand-primary' : 'border-transparent'
            }`}
          >
            <img src={img} className="w-full h-full object-cover" alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}