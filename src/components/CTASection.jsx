import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const CTASection = () => (
  <section className="bg-white px-6 py-20">
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="animate-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(120deg,#0A192F,#003366,#0A192F)] px-6 py-16 text-center sm:px-12"
    >
      <div className="hero-grid absolute inset-0" />
      <div className="animate-blob absolute -right-16 -top-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
      <div className="relative">
        <h2 className="font-poppins text-3xl font-bold leading-tight text-white sm:text-5xl">
          Ready to <span className="text-gradient">transform</span> your digital future?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Partner with Averqon to build scalable, AI-driven solutions for your business.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-bold text-dark transition-transform hover:-translate-y-1">
            Start a Conversation <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a href="https://calendly.com/muneeswaranmd2004/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-bold text-white transition-colors hover:bg-white/10">
            <Calendar size={18} aria-hidden="true" /> Book a Strategy Call
          </a>
        </div>
      </div>
    </motion.div>
  </section>
);

export default CTASection;
