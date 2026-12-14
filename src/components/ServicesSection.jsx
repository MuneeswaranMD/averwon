import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Smartphone, 
  Palette, 
  Brain, 
  Cloud, 
  ShoppingCart,
  Database, 
  Search,
  ArrowRight,
  TrendingUp,
  Factory
} from 'lucide-react';

const coreServices = [
  {
    id: 'website-development',
    title: 'Website Development',
    description: 'High-performance, responsive corporate websites and landing pages built with React and Next.js.',
    link: '/website-development',
    icon: Globe
  },
  {
    id: 'software-development',
    title: 'Custom Software Development',
    description: 'Bespoke software architecture, API microservices, and internal workflow automation.',
    link: '/software-development',
    icon: Database
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    description: 'Reactive single-page web applications, SaaS multi-tenant portals, and real-time dashboards.',
    link: '/web-application-development',
    icon: Globe
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    description: 'High-converting online stores with Indian payment gateways (Razorpay, UPI) and GST invoicing.',
    link: '/ecommerce-development',
    icon: ShoppingCart
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description: 'Cross-platform iOS and Android mobile apps with offline synchronization and biometric auth.',
    link: '/mobile-app-development',
    icon: Smartphone
  },
  {
    id: 'ai-development',
    title: 'AI Development & Automation',
    description: 'Intelligent document parsing, private enterprise knowledge bases, and conversational AI.',
    link: '/ai-development',
    icon: Brain
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Engineering',
    description: 'Automated CI/CD pipelines, Docker containerization, AWS/GCP architecture, and 24/7 uptime.',
    link: '/cloud-devops',
    icon: Cloud
  },
  {
    id: 'custom-erp-development',
    title: 'Custom ERP Development',
    description: 'Tailored enterprise resource planning for manufacturing, multi-warehouse stock, and GST.',
    link: '/custom-erp-development',
    icon: Factory
  },
  {
    id: 'seo-services',
    title: 'SEO & Organic Growth',
    description: 'Technical SEO audits, Core Web Vitals, schema markup, and long-term search engine rankings.',
    link: '/seo-services',
    icon: Search
  },
  {
    id: 'digital-marketing',
    title: 'Performance Digital Marketing',
    description: 'Data-driven Google Ads and Meta advertising campaigns generating verified commercial enquiries.',
    link: '/digital-marketing',
    icon: TrendingUp
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Systems',
    description: 'Human-centred wireframes, interactive Figma prototypes, and developer-ready component design.',
    link: '/ui-ux-design',
    icon: Palette
  }
];

const process = [
  { title: 'Discover', text: 'We learn how your business works and agree what success looks like.' },
  { title: 'Design', text: 'Wireframes and prototypes you can try before any code is written.' },
  { title: 'Build', text: 'Short cycles with working software to review as it grows.' },
  { title: 'Launch & support', text: 'We release, monitor and keep improving with you.' },
];

/** `showProcess` adds the delivery timeline used on the Services page. */
export default function ServicesSection({ showProcess = false }) {
  return (
    <section id="services" className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What We Offer</p>
          <h2 className="mt-3 font-poppins text-3xl font-bold text-primary sm:text-5xl">Our Engineering Services</h2>
          <p className="mt-4 text-lg text-slate-600">
            Technology solutions designed to move your business forward at every digital touchpoint.
          </p>
        </div>

        {/* 11 services plus one wide tile fill every row of four */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map(({ id, title, description, link, icon: Icon }, index) => {
            const feature = index === 0;
            return (
              <Link
                key={id}
                to={link}
                className={`spotlight group flex flex-col rounded-3xl border p-7 ${feature ? 'border-primary bg-primary sm:col-span-2' : 'border-slate-200 bg-white'}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${feature ? 'bg-accent text-dark' : 'bg-light text-primary'}`}>
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className={`mt-6 font-poppins text-xl font-bold ${feature ? 'text-white' : 'text-primary'}`}>{title}</h3>
                <p className={`mt-3 flex-grow text-sm leading-6 ${feature ? 'text-slate-200' : 'text-slate-600'}`}>{description}</p>
                <span className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${feature ? 'text-accent' : 'text-primary'}`}>
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        {showProcess && (
          <div className="mt-24">
            <h2 className="text-center font-poppins text-3xl font-bold text-primary sm:text-4xl">How we work</h2>
            <div className="relative mt-12">
              <div className="draw-line absolute left-0 right-0 top-7 hidden h-0.5 md:block" />
              <ol className="relative grid gap-8 md:grid-cols-4">
                {process.map((step, i) => (
                  <li key={step.title} className="text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-50 bg-primary font-poppins text-lg font-black text-white">{i + 1}</span>
                    <h3 className="mt-4 text-lg font-bold text-primary">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
