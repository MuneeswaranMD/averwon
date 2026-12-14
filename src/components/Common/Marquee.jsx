import React from 'react';

/** Endless horizontal ticker. The list is doubled so the loop has no seam. */
export default function Marquee({ items, className = '' }) {
  return (
    <div className={`marquee overflow-hidden py-5 ${className}`}>
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
            {items.map((item) => (
              <li key={item} className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-primary shadow-sm">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
