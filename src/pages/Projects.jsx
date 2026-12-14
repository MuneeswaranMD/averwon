import React from 'react';
import useSEO from '../hooks/useSEO';
import PageHero from '../components/Common/PageHero';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';

const Projects = () => {
  useSEO({
    title: 'Our Work | Software & AI Projects — Averqon',
    description:
      'Explore Averqon\'s portfolio of custom software, web applications, SaaS platforms, and AI solutions built for businesses across India.',
    canonical: 'https://www.averqon.in/projects',
    breadcrumbs: [{ name: 'Projects', path: '/projects' }],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': 'https://www.averqon.in/projects#webpage',
      url: 'https://www.averqon.in/projects',
      name: 'Our Work | Software & AI Projects — Averqon',
      description:
        'Portfolio of custom software, web applications, SaaS platforms, and AI solutions built by Averqon.',
      isPartOf: { '@id': 'https://averqon.in/#organization' },
    },
  });

  return (
    <div className="overflow-x-hidden pt-20">
      <PageHero eyebrow="Our Work" title="Featured" highlight="Projects">
        Explore how we've helped businesses across industries build transformative digital products.
      </PageHero>

      <PortfolioSection isPage />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Projects;
