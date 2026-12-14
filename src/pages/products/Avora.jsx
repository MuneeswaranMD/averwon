import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Boxes, Factory, FileText, Mic, Receipt, ShieldCheck, Store, Truck,
} from 'lucide-react';
import useSEO from '../../hooks/useSEO';
import { AvoraMock } from '../../components/AvoraSection';
import CTASection from '../../components/CTASection';
import { companyInfo } from '../../data/seoData';

const features = [
  { icon: Receipt, title: 'POS billing', text: 'Ring up a sale, record how it was paid and issue the invoice in one step.' },
  { icon: Mic, title: 'Voice assistance', text: 'Speak an order at the counter and let Avora help turn it into bill items.' },
  { icon: Boxes, title: 'Inventory', text: 'Stock balances by location, with a ledger that shows every movement.' },
  { icon: Truck, title: 'Purchasing', text: 'Manage suppliers, raise purchase orders and record goods received.' },
  { icon: Store, title: 'Shops & branches', text: 'Run several shops and branches, each with its own data and team.' },
  { icon: ShieldCheck, title: 'Roles & permissions', text: 'Built-in and custom roles decide who can see and change what.' },
  { icon: BarChart3, title: 'Reports', text: 'Sales figures and branch comparison, exported to CSV or PDF.' },
  { icon: FileText, title: 'Estimates & invoices', text: 'Send estimates, create customer invoices and record payments.' },
];

const steps = [
  { title: 'Tell us about your business', text: 'Share what you sell, how many counters and which branches you run.' },
  { title: 'See Avora with your workflow', text: 'We walk you through billing, stock and reports using your kind of products.' },
  { title: 'Set up and go live', text: 'We load your products and users, then support your team as they start billing.' },
];

const heading = 'font-poppins text-3xl font-black text-primary sm:text-4xl';

/** Pick a feature, or let it step through them on its own. */
function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const { icon: Icon, title, text } = features[active];

  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % features.length), 3500);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {features.map((feature, i) => (
          <li key={feature.title}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => { setActive(i); setPaused(true); }}
              className={`relative flex w-full items-center gap-3 rounded-2xl px-5 py-3.5 text-left font-bold transition-colors ${i === active ? 'text-white' : 'bg-slate-50 text-primary hover:bg-light'}`}
            >
              {i === active && <motion.span layoutId="avora-feature" className="absolute inset-0 rounded-2xl bg-primary" />}
              <feature.icon size={18} className={`relative ${i === active ? 'text-accent' : ''}`} aria-hidden="true" />
              <span className="relative">{feature.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="relative isolate flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[2.5rem] bg-dark p-8 text-center">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="animate-blob absolute -right-10 -top-10 -z-10 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
            transition={{ duration: 0.3 }}
          >
            <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-accent text-dark shadow-[0_20px_60px_rgba(0,194,255,0.45)]">
              <Icon size={44} aria-hidden="true" />
            </span>
            <h3 className="mt-8 font-poppins text-3xl font-bold text-white">{title}</h3>
            <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-slate-300">{text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Avora() {
  const url = `${companyInfo.siteUrl}/products/avora`;
  const description =
    'Avora by Averqon is AI-powered billing and business management: POS billing, inventory, purchasing, multi-branch control and reports.';

  useSEO({
    title: 'Avora | AI-Powered Billing & POS Software by Averqon',
    description,
    canonical: url,
    breadcrumbs: [
      { name: 'Products', path: '/products' },
      { name: 'Avora', path: '/products/avora' },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Avora',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description,
      url,
      author: { '@type': 'Organization', name: companyInfo.name, url: companyInfo.siteUrl },
    },
  });

  return (
    <div className="overflow-x-hidden bg-white pt-20">
      <section className="relative isolate overflow-hidden bg-dark">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="animate-blob absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-primary blur-3xl" />
        <div className="animate-blob delay-1000 absolute -right-20 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-10 lg:grid-cols-2 lg:pt-16">
          <div>
            <p className="blur-in inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-2 pr-5 text-sm font-bold text-white">
              <img src="/avora-logo.png" alt="" className="h-8 w-8 rounded-full object-cover" />
              Avora by Averqon
            </p>
            <h1 className="blur-in mt-7 font-poppins text-4xl font-black leading-[1.08] text-white sm:text-6xl" style={{ animationDelay: '0.1s' }}>
              AI-powered billing and <span className="text-gradient">business management</span>
            </h1>
            <p className="blur-in mt-6 max-w-xl text-lg leading-8 text-slate-300" style={{ animationDelay: '0.2s' }}>
              Your Business. Your Voice. Your Intelligence. One system for the counter, the stock room and the owner.
            </p>
            <div className="blur-in mt-9 flex flex-wrap gap-4" style={{ animationDelay: '0.3s' }}>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-bold text-dark transition-transform hover:-translate-y-0.5">
                Request a demo <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#features" className="inline-flex items-center rounded-full border border-white/25 px-8 py-4 font-bold text-white transition-colors hover:bg-white/10">
                See features
              </a>
            </div>
          </div>
          <div className="blur-in" style={{ animationDelay: '0.25s' }}>
            <AvoraMock />
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className={`${heading} text-center`}>Everything a busy shop needs</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
            Avora brings daily selling and back-office work together, so figures match without re-typing.
          </p>
          <FeatureExplorer />
        </div>
      </section>

      <section className="bg-light px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
              <Factory size={26} aria-hidden="true" />
            </span>
            <h2 className={`${heading} mt-6`}>Avora Manufacturing</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              A companion ERP for production units, covering the factory floor from raw material to dispatch,
              with a factory assistant in English, Tamil and Hindi.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {['Factories & warehouses', 'Production orders', 'Purchases & transfers', 'Attendance & salary'].map((item) => (
              <li key={item} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-bold text-primary">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className={`${heading} text-center`}>Getting started</h2>
          <div className="draw-line mt-10 h-0.5" />
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="spotlight rounded-3xl border border-slate-200 p-7">
                <span className="font-poppins text-4xl font-black text-accent">0{index + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
