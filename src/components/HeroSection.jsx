import React from 'react';
import { ArrowRight, Cloud, Code2, Database, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero3D from './Common/Hero3D';

const capabilities = [
  { icon: Code2, label: 'Product Engineering', place: 'left-0 top-[8%]' },
  { icon: Cloud, label: 'Cloud Platforms', place: 'right-0 top-[18%]' },
  { icon: Database, label: 'Data Systems', place: 'left-[2%] bottom-[18%]' },
  { icon: ShieldCheck, label: 'Secure Delivery', place: 'right-[3%] bottom-[8%]' },
];

const proofPoints = [
  { value: '50+', label: 'Projects shipped' },
  { value: '20+', label: 'Client teams' },
  { value: '5+', label: 'Years building' },
];

const headline = [
  { words: 'Build the digital backbone your' },
  { words: 'business deserves.', accent: true },
];

// Text arrives fast and blurred, then snaps into focus.
const blurIn = (delay) => ({
  initial: { opacity: 0, x: -48, filter: 'blur(14px)' },
  animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const HeroSection = () => {
  let wordIndex = 0;

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden bg-dark pt-28 sm:pt-32 lg:pt-36">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="animate-blob absolute -right-32 top-10 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary blur-3xl" />
      <div className="animate-blob delay-1000 absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      {/* Fast blue light streaks */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {[18, 37, 64, 82].map((top, i) => (
          <span key={top} className="hero-streak" style={{ top: `${top}%`, animationDelay: `${i * 1.3}s` }} />
        ))}
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-9rem)] w-full max-w-7xl items-center gap-10 px-5 pb-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <motion.div
            {...blurIn(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-bold text-accent"
          >
            <Sparkles size={16} aria-hidden="true" />
            Software, automation, and AI for growing teams
          </motion.div>

          <h1 className="font-poppins text-5xl font-extrabold leading-[1.08] text-white sm:text-6xl">
            {headline.map((line) => line.words.split(' ').map((word) => {
              const delay = 0.1 + wordIndex++ * 0.07;
              return (
                <React.Fragment key={word}>
                  <motion.span {...blurIn(delay)} className={`inline-block ${line.accent ? 'text-accent' : ''}`}>
                    {word}
                  </motion.span>{' '}
                </React.Fragment>
              );
            }))}
          </h1>

          <motion.p {...blurIn(0.6)} className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Averqon designs and ships reliable web platforms, mobile apps, dashboards, and
            automation systems that help teams move faster without losing control.
          </motion.p>

          <motion.div {...blurIn(0.75)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 text-base font-bold text-dark shadow-[0_18px_42px_rgba(0,194,255,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Start Your Project
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/25 px-7 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              View Services
            </Link>
          </motion.div>

          <motion.div {...blurIn(0.9)} className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5">
            {proofPoints.map((item) => (
              <div key={item.label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                <div className="font-poppins text-2xl font-extrabold text-white sm:text-3xl">{item.value}</div>
                <div className="mt-1 text-xs font-bold uppercase text-slate-400">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative h-[420px] sm:h-[520px] lg:h-[600px]"
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Hero3D className="h-full w-full" />
          {capabilities.map(({ icon: Icon, label, place }, i) => (
            <div
              key={label}
              className={`animate-float absolute hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white backdrop-blur-md sm:flex ${place}`}
              style={{ animationDelay: `${i * -1.4}s` }}
            >
              <Icon size={18} className="text-accent" aria-hidden="true" />
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
