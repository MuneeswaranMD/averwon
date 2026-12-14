import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PageHero from '../components/Common/PageHero';
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Tag,
  BookOpen,
  Sparkles,
  User,
  ArrowUpRight
} from 'lucide-react';
import useSEO from '../hooks/useSEO';
import { blogArticlesData, companyInfo } from '../data/seoData';

const categories = [
  'All Guides',
  'Retail & POS',
  'Hospitality',
  'Education & ERP',
  'Software Engineering',
  'Digital Marketing & SEO',
  'E-commerce & Web',
  'Inventory & Retail',
  'Artificial Intelligence'
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All Guides');
  const [searchQuery, setSearchQuery] = useState('');

  const articles = useMemo(() => Object.values(blogArticlesData), []);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All Guides' || article.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.metaDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  useSEO({
    title: 'Technology & Software Engineering Blog | Averqon',
    description:
      'In-depth engineering guides, retail POS comparisons, ERP architectures, and practical digital growth strategies by the Averqon technical team.',
    canonical: `${companyInfo.siteUrl}/blog`,
    breadcrumbs: [{ name: 'Blog', path: '/blog' }],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Averqon Technology & Engineering Blog',
      description:
        'In-depth engineering guides, retail POS comparisons, ERP architectures, and practical digital growth strategies.',
      url: `${companyInfo.siteUrl}/blog`,
      publisher: {
        '@type': 'Organization',
        name: companyInfo.name,
        url: companyInfo.siteUrl,
        logo: companyInfo.logo
      }
    }
  });

  return (
    <div className="overflow-x-hidden pt-20 bg-white">
      <PageHero
        eyebrow="Averqon Knowledge Base"
        title="Engineering Insights &"
        highlight="Business Technology Guides"
        icons={[BookOpen, Tag, Sparkles, Search]}
        actions={(
          <div className="relative mx-auto max-w-xl">
            <Search size={18} className="absolute left-5 top-4 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search articles"
              placeholder="Search articles on POS, ERP, Custom Software, SEO..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-white/20 bg-white/10 py-4 pl-12 pr-5 text-sm text-white placeholder-slate-400 transition-all focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        )}
      >
        Practical guides on software, retail billing and digital growth for Indian businesses.
      </PageHero>

      {/* Category Pills Filter */}
      <section className="py-6 bg-slate-50 border-b border-slate-200/80 px-6 sticky top-16 z-20 backdrop-blur-md bg-slate-50/90">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none whitespace-nowrap">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    isActive ? 'text-white' : 'border border-slate-200 bg-white text-slate-600 hover:text-primary'
                  }`}
                >
                  {isActive && <motion.span layoutId="blog-pill" className="absolute inset-0 rounded-full bg-primary" />}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-700">No articles match your search</h3>
              <p className="text-sm text-slate-500 mt-2">Try clearing your search query or selecting a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Guides');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 bg-primary text-white text-xs font-semibold rounded-full"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredArticles.map((article, index) => {
                  const lead = index === 0;
                  return (
                    <motion.article
                      layout
                      key={article.slug}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35 }}
                      className={`spotlight group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white ${lead ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''}`}
                    >
                      <div className={`relative isolate flex items-end overflow-hidden bg-[linear-gradient(135deg,#0A192F,#003366)] p-6 ${lead ? 'min-h-64 lg:w-1/2' : 'h-40'}`}>
                        <div className="hero-grid absolute inset-0 -z-10" />
                        <BookOpen aria-hidden="true" className="absolute -right-4 -top-4 h-32 w-32 text-accent/20 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-125" />
                        <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-dark">
                          {lead ? `Featured · ${article.category}` : article.category}
                        </span>
                      </div>

                      <div className={`flex flex-1 flex-col p-7 ${lead ? 'justify-center lg:p-10' : ''}`}>
                        <p className="flex items-center gap-4 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1.5"><Calendar size={13} aria-hidden="true" />{article.publishDate}</span>
                          <span className="inline-flex items-center gap-1.5"><Clock size={13} aria-hidden="true" />{article.readTime}</span>
                        </p>
                        <h2 className={`mt-3 font-poppins font-bold leading-snug text-primary ${lead ? 'text-2xl sm:text-3xl' : 'line-clamp-2 text-xl'}`}>
                          <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                        </h2>
                        <p className={`mt-3 line-clamp-3 text-sm leading-6 text-slate-600 ${lead ? '' : 'flex-1'}`}>{article.excerpt}</p>
                        <Link to={`/blog/${article.slug}`} aria-label={`Read guide: ${article.title}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
                          Read Guide <ArrowRight size={15} className="transition-transform group-hover:translate-x-2" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Internal Linking: Featured Services Banner */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Need Expert Implementation?</p>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-primary">From Strategy to Production Code</h3>
            <p className="text-slate-500 text-sm mt-2">
              Our engineering team turns these insights into reliable, customized business software.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/software-development"
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-secondary hover:shadow-md transition-all text-center block group"
            >
              <span className="font-bold text-sm text-slate-900 group-hover:text-primary transition-colors block">
                Custom Software
              </span>
              <span className="text-xs text-slate-500 mt-1 block">Bespoke Engineering</span>
            </Link>

            <Link
              to="/products/crackers-pos"
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-secondary hover:shadow-md transition-all text-center block group"
            >
              <span className="font-bold text-sm text-slate-900 group-hover:text-primary transition-colors block">
                Crackers POS
              </span>
              <span className="text-xs text-slate-500 mt-1 block">Diwali Billing Software</span>
            </Link>

            <Link
              to="/custom-erp-development"
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-secondary hover:shadow-md transition-all text-center block group"
            >
              <span className="font-bold text-sm text-slate-900 group-hover:text-primary transition-colors block">
                Custom ERP
              </span>
              <span className="text-xs text-slate-500 mt-1 block">Enterprise Management</span>
            </Link>

            <Link
              to="/seo-services"
              className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-secondary hover:shadow-md transition-all text-center block group"
            >
              <span className="font-bold text-sm text-slate-900 group-hover:text-primary transition-colors block">
                SEO Services
              </span>
              <span className="text-xs text-slate-500 mt-1 block">Organic Search Growth</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

