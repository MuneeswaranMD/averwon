import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Boxes, Mic, Receipt, Sparkles, Store } from 'lucide-react';

const highlights = [
  { icon: Receipt, label: 'POS billing & invoices' },
  { icon: Boxes, label: 'Stock & purchasing' },
  { icon: Store, label: 'Multi-shop & branches' },
  { icon: BarChart3, label: 'Reports with CSV / PDF' },
];

/** Illustrative billing screen, drawn in code. Sample figures only. */
export function AvoraMock() {
  const rows = [
    ['Basmati Rice 5kg', '2', '₹ 1,180'],
    ['Sunflower Oil 1L', '3', '₹ 435'],
    ['Toor Dal 1kg', '1', '₹ 165'],
  ];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="animate-float rounded-[28px] border border-white/10 bg-white p-5 text-slate-900 shadow-[0_40px_90px_-30px_rgba(0,194,255,0.45)] sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <img src="/avora-logo.png" alt="Avora logo" width="44" height="44" className="h-11 w-11 rounded-xl object-cover" />
            <div>
              <p className="font-poppins font-extrabold text-primary">Avora POS</p>
              <p className="text-xs font-semibold text-slate-500">New bill · sample</p>
            </div>
          </div>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-primary">Preview</span>
        </div>

        <ul className="py-2">
          {rows.map(([item, qty, amount], index) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.25 }}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <span className="font-semibold">{item}</span>
              <span className="text-slate-400">× {qty}</span>
              <span className="w-20 text-right font-bold">{amount}</span>
            </motion.li>
          ))}
        </ul>

        <div className="flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-white">
          <span className="text-sm font-semibold text-slate-200">Total</span>
          <span className="font-poppins text-2xl font-extrabold">₹ 1,780</span>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-primary">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/25" />
            <Mic size={17} aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-slate-600">“Add two packets of rice”</p>
        </div>
      </div>
    </div>
  );
}

export default function AvoraSection() {
  return (
    <section id="avora" className="relative isolate overflow-hidden bg-dark px-6 py-20 lg:py-28">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="animate-blob absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-primary blur-3xl" />
      <div className="animate-blob delay-1000 absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-accent">
            <Sparkles size={14} aria-hidden="true" />
            Our product · Avora by Averqon
          </p>
          <h2 className="font-poppins text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            Your business. Your voice. <span className="text-gradient">Your intelligence.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
            Avora is AI-powered billing and business management for shops: sell at the counter, keep stock
            accurate and see how each branch is doing, all in one place.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                <Icon size={19} className="shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm font-bold text-white">{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products/avora"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-bold text-dark transition-transform hover:-translate-y-0.5"
            >
              Explore Avora
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
            >
              Request a demo
            </Link>
          </div>
        </div>

        <AvoraMock />
      </div>
    </section>
  );
}
