import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

// Elements that rise into view as the visitor scrolls, on every public page.
const TARGETS = 'main section h2, main section h2 + p, main .grid > *';

/**
 * Site-wide scroll reveal + progress bar.
 * Content is never hidden by CSS: only elements still below the fold are
 * animated (Web Animations API), so a failure here cannot blank a page.
 */
export default function SiteMotion() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const glow = (event) => {
      const card = event.target.closest?.('.spotlight');
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - box.left}px`);
      card.style.setProperty('--my', `${event.clientY - box.top}px`);
    };
    window.addEventListener('pointermove', glow, { passive: true });
    return () => window.removeEventListener('pointermove', glow);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const seen = new WeakSet();

    const reveal = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal.unobserve(entry.target);
        entry.target.animate(
          [
            { opacity: 0, translate: '0 32px' },
            { opacity: 1, translate: '0 0' },
          ],
          {
            duration: 700,
            delay: Math.min(order++, 6) * 90,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'backwards',
          },
        );
      });
    }, { threshold: 0.12 });

    const collect = () => {
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top > window.innerHeight) reveal.observe(el);
      });
    };

    // Pages are lazy-loaded, so watch for content arriving after navigation.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(collect);
    });
    const main = document.querySelector('main');
    if (main) mutations.observe(main, { childList: true, subtree: true });
    collect();

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      reveal.disconnect();
    };
  }, [pathname]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#003366,#00c2ff)]"
    />
  );
}
