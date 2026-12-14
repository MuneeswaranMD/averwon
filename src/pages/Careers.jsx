import React from 'react';
import { Code, HeartHandshake, Rocket, Users } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import PageHero from '../components/Common/PageHero';
import CareersSection from '../components/CareersSection';
import CTASection from '../components/CTASection';
import { companyInfo } from '../data/seoData';

export default function Careers() {
  useSEO({
    title: 'Careers at Averqon | Software Engineering & Tech Jobs Chennai',
    description:
      'Join Averqon and build innovative custom software, POS engines, and enterprise ERP solutions. Explore open positions for developers and designers in Chennai, India.',
    canonical: `${companyInfo.siteUrl}/careers`,
    breadcrumbs: [{ name: 'Careers', path: '/careers' }],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${companyInfo.siteUrl}/careers#webpage`,
      url: `${companyInfo.siteUrl}/careers`,
      name: 'Careers at Averqon | Software Engineering & Tech Jobs Chennai',
      description:
        'Open technology roles at Averqon — Full-Stack Engineers, Frontend Developers, DevOps Specialists, and UI/UX Designers in Chennai, India.',
      isPartOf: { '@id': `${companyInfo.siteUrl}/#organization` },
    },
  });

  return (
    <div className="overflow-x-hidden pt-20 bg-white">
      <PageHero icons={[Code, Rocket, Users, HeartHandshake]} actions={<a href="#openings" className="inline-flex rounded-full bg-accent px-8 py-4 font-bold text-dark transition-transform hover:-translate-y-1">See open positions</a>} eyebrow="Join the Engineering Team" title="Build Software That Moves" highlight="Businesses Forward">
        We are engineering the future of retail billing, supply chain automation, and enterprise software. Join a team focused on craftsmanship, high agency, and tangible business impact.
      </PageHero>

      <CareersSection />
      <CTASection />
    </div>
  );
}
