import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQSection = () => {
  const faqs = [
    {
      question: "What services does Averqon offer?",
      answer: "Averqon offers a comprehensive suite of technology solutions including Web & Mobile Development, AI & Machine Learning, Cloud Services, Blockchain, ERP/CRM implementations, and Strategic Software Consulting."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary depending on complexity. A standard web application typically takes 8-12 weeks, while larger enterprise systems might take 4-6 months. We follow agile methodologies to deliver value incrementally."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes, we provide 24/7 premium support and dedicated maintenance plans for all our projects to ensure your systems remain secure, updated, and performant."
    },
    {
      question: "What technologies do you work with?",
      answer: "We specialize in modern stacks including React, Node.js, Python/Django, Spring Boot, AWS/Azure, Solidity for Blockchain, and TensorFlow for AI solutions."
    },
    {
      question: "Can you handle enterprise-level projects?",
      answer: "Absolutely. We have extensive experience building scalable, high-availability systems for both fast-growing startups and established global enterprises."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="self-start lg:sticky lg:top-32">
          <p className="eyebrow">Support &amp; Help</p>
          <h2 className="mt-3 font-poppins text-3xl font-bold text-primary sm:text-5xl">Got questions? We have answers.</h2>
          <p className="mt-4 text-lg text-slate-600">Quick answers about our services, process and partnership model.</p>
          <Link to="/contact" className="mt-8 inline-flex rounded-full bg-primary px-7 py-3.5 font-bold text-white">
            Ask us something else
          </Link>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const open = activeIndex === index;
            return (
              <div key={faq.question} className={`rounded-3xl border transition-colors duration-300 ${open ? 'border-accent bg-light' : 'border-slate-200 bg-white hover:border-primary/30'}`}>
                <button type="button" aria-expanded={open} onClick={() => setActiveIndex(open ? null : index)} className="flex w-full items-center justify-between gap-5 p-6 text-left sm:p-7">
                  <span className="text-lg font-bold text-primary">{faq.question}</span>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-primary text-white' : 'bg-slate-100 text-primary'}`}>
                    <Plus size={20} aria-hidden="true" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-7 leading-7 text-slate-600 sm:px-7">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
