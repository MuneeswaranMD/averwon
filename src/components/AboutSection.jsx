import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Award, ArrowRight } from 'lucide-react';
import { aboutImages } from '../data/mock';
import Marquee from './Common/Marquee';

const stack = ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'Firebase', 'Docker', 'AWS', 'Tailwind CSS', 'AI Automation'];

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission',
      description: 'To empower businesses through innovative technology solutions that drive digital transformation and sustainable growth.'
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'To be the leading technology partner for enterprises seeking cutting-edge solutions in AI, cloud, and digital innovation.'
    },
    {
      icon: Award,
      title: 'Core Values',
      description: 'Innovation, integrity, excellence, and customer-centricity form the foundation of everything we do.'
    }
  ];

  return (
    <section id="about" className="overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="eyebrow">About Averqon</p>
            <h2 className="mt-3 font-poppins text-3xl font-bold leading-tight text-primary sm:text-5xl">
              Building the Future of Technology
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              At Averqon, we deliver scalable solutions that drive measurable results. Our team of developers,
              designers, and consultants is dedicated to bridging the gap between business goals and technical excellence.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              From AI-powered automation to cloud platforms, our services help businesses stay ahead.
              We don't just build software, we build partnerships.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5">
              Work with us <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative isolate pb-10 pr-6 sm:pr-10"
          >
            <div className="absolute -left-4 -top-4 -z-10 h-full w-full rounded-[2rem] bg-light" />
            <img src={aboutImages.team} alt="Averqon team working together on customer software" loading="lazy" decoding="async" width="600" height="420" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl" />
            <img src={aboutImages.office} alt="Averqon workspace" loading="lazy" decoding="async" width="260" height="190" className="animate-float absolute bottom-0 right-0 w-44 rounded-2xl border-4 border-white object-cover shadow-xl sm:w-60" />
          </motion.div>
        </div>
      </div>

      <Marquee items={stack} className="mt-16 border-y border-slate-100 bg-slate-50" />

      <div className="mx-auto mt-16 grid max-w-7xl gap-6 px-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, description }, index) => (
          <article key={title} className="spotlight rounded-3xl border border-slate-200 bg-white p-9">
            <span className="font-poppins text-5xl font-black text-accent/30">0{index + 1}</span>
            <Icon className="mt-5 h-9 w-9 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold text-primary">{title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
