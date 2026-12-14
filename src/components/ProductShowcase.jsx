import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/** A rotating 3D stack of product cards for the Products banner. */
export default function ProductShowcase({ products }) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setFront((i) => (i + 1) % products.length), 3200);
    return () => clearInterval(timer);
  }, [paused, products.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[21rem] sm:h-[26rem]" style={{ perspective: 1200 }}>
        {products.map((product, i) => {
          const depth = (i - front + products.length) % products.length;
          const shown = depth < 3;
          return (
            <motion.div
              key={product.id}
              initial={false}
              animate={{ x: depth * 28, y: depth * -26, scale: 1 - depth * 0.07, rotateY: -9, opacity: shown ? 1 - depth * 0.3 : 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              style={{ zIndex: products.length - depth, pointerEvents: depth === 0 ? 'auto' : 'none' }}
              className="absolute inset-x-0 bottom-0 mr-14 overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-[0_40px_80px_-30px_rgba(0,194,255,0.5)]"
            >
              <Link to={product.link} tabIndex={depth === 0 ? 0 : -1} aria-hidden={depth !== 0}>
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover object-top sm:h-72" />
                <span className="flex items-center justify-between gap-4 bg-white p-4">
                  <span>
                    <span className="block font-poppins font-bold text-primary">{product.name}</span>
                    <span className="block text-xs text-slate-500">{product.category}</span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-dark">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {products.map((product, i) => (
          <button
            key={product.id}
            type="button"
            aria-label={`Show ${product.name}`}
            onClick={() => setFront(i)}
            className={`h-2 rounded-full transition-all ${i === front ? 'w-9 bg-accent' : 'w-2 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>
    </div>
  );
}
