'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { GripVertical } from 'lucide-react';

export function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPos(percent);
    },
    []
  );

  const onMouseDown = () => { dragging.current = true; };
  const onMouseUp = () => { dragging.current = false; };
  const onMouseMove = (e: MouseEvent) => { if (dragging.current) handleMove(e.clientX); };
  const onTouchMove = (e: TouchEvent) => { if (dragging.current) handleMove(e.touches[0].clientX); };

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, []);

  return (
    <section className="py-24 bg-brand-light">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Före & Efter</h2>
          <p className="text-lg text-gray-600 mt-4">
            97% av alla vanliga fläckar försvinner
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden select-none"
          onMouseDown={onMouseDown}
          onTouchStart={onMouseDown}
        >
          {/* After image (full width) */}
          <img
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80"
            alt="Ren soffa"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Before image clipped */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=70"
              alt="Smutsig soffa"
              className="absolute top-0 left-0 h-full w-[100vw] object-cover"
              style={{ width: containerRef.current?.offsetWidth ?? '100%' }}
            />
          </div>
          {/* Slider handle */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center">
              <GripVertical className="w-5 h-5 text-gray-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}