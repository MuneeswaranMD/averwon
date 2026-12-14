import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Boxes, ChevronDown, Flame, LayoutGrid, Menu, Receipt, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products', menu: true },
  { name: 'Projects', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Careers', path: '/careers' },
];

const productLinks = [
  { name: 'Crackers POS', text: 'Fireworks retail billing', path: '/products/crackers-pos', icon: Flame },
  { name: 'Restaurant POS', text: 'Tables, KOT and billing', path: '/products/restaurant-pos', icon: UtensilsCrossed },
  { name: 'Billing Software', text: 'GST invoicing', path: '/products/billing-software', icon: Receipt },
  { name: 'Inventory', text: 'Stock and warehouses', path: '/products/inventory-management', icon: Boxes },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (path) => (path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-accent/20 bg-dark/90 shadow-[0_14px_40px_rgba(10,25,47,0.45)] backdrop-blur-xl'
          : 'border-white/10 bg-dark'
      }`}
    >
      <div className={`mx-auto flex w-full max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-6 lg:px-8 ${scrolled ? 'h-16' : 'h-20'}`}>
        <Link to="/" className="group flex items-center gap-3" aria-label="Averqon home">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white transition-transform duration-300 group-hover:rotate-6">
            <img src="/logo.png" alt="Averqon Logo" className="h-8 w-8 object-contain" />
          </span>
          <span className="font-poppins text-2xl font-extrabold tracking-tight text-white">Averqon</span>
        </Link>

        <nav className="hidden h-full items-center gap-1 xl:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative flex h-full items-center"
              onMouseEnter={link.menu ? () => setMenuOpen(true) : undefined}
              onMouseLeave={link.menu ? () => setMenuOpen(false) : undefined}
            >
              <Link
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${isActive(link.path) ? 'text-white' : 'text-slate-300 hover:text-white'}`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.span layoutId="nav-line" className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-accent shadow-[0_0_14px_#00c2ff]" />
                )}
              </Link>

              {link.menu && (
                <>
                  <button
                    type="button"
                    aria-label="Show products menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                    className="-ml-2.5 p-1 text-slate-300 hover:text-white"
                  >
                    <ChevronDown size={15} className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[36rem] -translate-x-1/2 pt-2"
                      >
                        <div className="grid grid-cols-[1.1fr_1fr] gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl">
                          <Link to="/products/avora" className="group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-dark p-5">
                            <span className="animate-blob absolute -right-8 -top-8 -z-10 h-32 w-32 rounded-full bg-accent/30 blur-2xl" />
                            <span className="flex items-center gap-3">
                              <img src="/avora-logo.png" alt="" className="h-11 w-11 rounded-xl object-cover" />
                              <span className="font-poppins text-xl font-bold text-white">Avora</span>
                              <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-black uppercase text-dark">New</span>
                            </span>
                            <span className="mt-5 text-sm leading-6 text-slate-300">AI-powered billing and business management.</span>
                            <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-accent">
                              Explore Avora <ArrowRight size={15} className="transition-transform group-hover:translate-x-1.5" />
                            </span>
                          </Link>

                          <ul>
                            {productLinks.map(({ name, text, path, icon: Icon }) => (
                              <li key={path}>
                                <Link to={path} className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-light">
                                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                    <Icon size={17} aria-hidden="true" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-bold text-primary">{name}</span>
                                    <span className="block text-xs text-slate-500">{text}</span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link to="/products" className="mt-1 flex items-center gap-2 px-2.5 py-2 text-xs font-bold text-primary hover:underline">
                                <LayoutGrid size={14} aria-hidden="true" /> All products
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <Link to="/support" className={`text-sm font-semibold transition-colors ${isActive('/support') ? 'text-accent' : 'text-slate-300 hover:text-white'}`}>
            Support
          </Link>
          <Link to="/contact" className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-dark transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,194,255,0.45)]">
            Start a Project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden bg-dark xl:hidden"
          >
            <div className="grid max-h-[calc(100vh-5rem)] gap-1 overflow-y-auto border-t border-white/10 px-5 py-4">
              {[...navLinks, { name: 'Avora', path: '/products/avora' }, { name: 'Support', path: '/support' }].map((link, i) => (
                <motion.div key={link.name} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.035 }}>
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-bold ${pathname === link.path ? 'bg-accent text-dark' : 'text-slate-200 hover:bg-white/5'}`}
                  >
                    <span className="flex items-center gap-2">
                      {link.name}
                      {link.name === 'Avora' && <Sparkles size={15} aria-hidden="true" />}
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
              <Link to="/contact" className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-accent font-bold text-dark">
                Start a Project <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
