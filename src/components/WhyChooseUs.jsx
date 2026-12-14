import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Users, Award, HeadphonesIcon, Rocket, Code, HeartHandshake } from 'lucide-react';
import { stats } from '../data/mock';

const iconMap = {
  0: Rocket,
  1: Users,
  2: Code,
  3: HeartHandshake
};

const Counter = ({ target, suffix, isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, isVisible]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const benefits = [
    { title: 'Expert Team', description: 'Engineers who build and look after real business software.', icon: Users },
    { title: 'Proven Success', description: 'Projects delivered across several tech stacks and industries.', icon: Award },
    { title: 'Client Centric', description: 'Dedicated support and clear communication at every step.', icon: HeadphonesIcon },
  ];

  return (
    <section ref={sectionRef} id="solutions" className="relative isolate overflow-hidden bg-dark py-20 lg:py-28">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="animate-blob absolute -right-20 top-0 -z-10 h-96 w-96 rounded-full bg-primary blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">Our Track Record</p>
          <h2 className="mt-3 font-poppins text-3xl font-bold text-white sm:text-5xl">
            Why Choose <span className="text-gradient">Averqon</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = iconMap[index] || CheckCircle2;
            return (
              <div key={stat.id} className="spotlight rounded-3xl border border-white/10 bg-white/5 p-7 text-center">
                <Icon className="mx-auto h-7 w-7 text-accent" aria-hidden="true" />
                <div className="mt-4 font-poppins text-4xl font-black text-white md:text-5xl">
                  <Counter target={stat.value} suffix={stat.suffix} isVisible={isVisible} />
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {benefits.map(({ title, description, icon: Icon }) => (
            <div key={title} className="spotlight flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-dark">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
