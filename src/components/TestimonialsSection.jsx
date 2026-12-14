import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const SECONDS_PER_STORY = 7;

function Avatar({ item, className }) {
  if (item.image) {
    return <img src={item.image} alt="" loading="lazy" decoding="async" className={`${className} shrink-0 rounded-2xl object-cover`} />;
  }
  return (
    <span aria-hidden="true" className={`${className} flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-primary font-poppins font-black text-white`}>
      {item.name ? item.name.replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, '').charAt(0) : 'A'}
    </span>
  );
}

function Notice({ title, children }) {
  return (
    <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-white/10 bg-white/5 px-8 py-12 text-center">
      <Quote size={40} className="mx-auto mb-4 text-accent" aria-hidden="true" />
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{children}</p>
    </div>
  );
}

const TestimonialsSection = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplay] = useState(() => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    let isMounted = true;
    fetch('/api/testimonials')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load testimonials');
        return res.json();
      })
      .then((data) => {
        if (isMounted) setItems(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.warn('Testimonial API error:', err);
        if (isMounted) setFailed(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  const step = (by) => setCurrent((i) => (i + by + items.length) % items.length);
  const story = items[current];

  return (
    <section id="testimonials" className="relative isolate overflow-hidden bg-dark py-24">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="animate-blob absolute -left-40 top-10 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary blur-3xl" />
      <div className="animate-blob delay-1000 absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent">
            Success Stories
          </p>
          <h2 className="mt-5 font-poppins text-4xl font-black text-white sm:text-5xl">
            Trusted by <span className="text-gradient">ambitious</span> teams
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-slate-300">
            In our clients&rsquo; own words: what changed after working with Averqon.
          </p>
        </div>

        {loading && (
          <div className="mt-16 flex justify-center" role="status" aria-label="Loading success stories">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-accent" />
          </div>
        )}

        {!loading && failed && <Notice title="Unable to load success stories">Please refresh or check back shortly.</Notice>}

        {!loading && !failed && items.length === 0 && (
          <Notice title="Client testimonial verification in progress">
            We publish testimonials only after the client approves them. Verified stories will appear here.
          </Notice>
        )}

        {story && (
          <div
            className="mt-14 grid gap-6 lg:grid-cols-[22rem_1fr]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {items.length > 1 && (
              <ul className="order-2 flex min-w-0 gap-3 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {items.map((item, i) => {
                  const active = i === current;
                  return (
                    <li key={item.id || i} className="w-64 shrink-0 lg:w-auto">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCurrent(i)}
                        className={`relative flex h-full w-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                          active ? 'border-accent/40 bg-white/10 lg:translate-x-2' : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                        }`}
                      >
                        <Avatar item={item} className="h-11 w-11" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-white">{item.name}</span>
                          <span className="block truncate text-xs text-slate-400">{item.project || item.company}</span>
                        </span>
                        {active && autoplay && (
                          <span
                            className="story-progress absolute inset-x-0 bottom-0 h-[3px] bg-accent"
                            style={{ animationDuration: `${SECONDS_PER_STORY}s`, animationPlayState: paused ? 'paused' : 'running' }}
                            onAnimationEnd={() => step(1)}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <figure className={`relative order-1 flex min-h-[26rem] min-w-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-8 shadow-[0_40px_90px_-30px_rgba(0,194,255,0.45)] sm:p-12 lg:order-2 ${items.length === 1 ? 'lg:col-span-2' : ''}`}>
              <Quote size={180} aria-hidden="true" className="animate-float absolute -right-4 -top-4 text-light" />

              <div key={current} className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  {story.project && (
                    <span className="blur-in rounded-full bg-light px-4 py-1.5 text-xs font-bold text-primary">{story.project}</span>
                  )}
                  {story.rating ? (
                    <span className="flex gap-1" aria-label={`${story.rating} out of 5 stars`}>
                      {Array.from({ length: Math.min(5, story.rating) }, (_, i) => (
                        <Star key={i} size={18} aria-hidden="true" className="fill-accent text-accent" />
                      ))}
                    </span>
                  ) : null}
                </div>

                <blockquote className="mt-8 font-poppins text-xl font-medium leading-relaxed text-dark sm:text-2xl">
                  {story.feedback.split(/\s+/).map((word, i) => (
                    <React.Fragment key={`${current}-${i}`}>
                      <span className="blur-in inline-block" style={{ animationDelay: `${i * 0.018}s` }}>{word}</span>{' '}
                    </React.Fragment>
                  ))}
                </blockquote>
              </div>

              <figcaption className="relative mt-10 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-7">
                <Avatar item={story} className="h-14 w-14 text-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block font-poppins text-lg font-bold text-primary">{story.name}</span>
                  <span className="block text-sm text-slate-500">
                    {[story.designation, story.company !== story.name && story.company].filter(Boolean).join(' · ')}
                  </span>
                </span>
                {items.length > 1 && (
                  <span className="flex gap-2">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous testimonial" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-primary transition-colors hover:bg-light">
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next testimonial" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-110">
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </span>
                )}
              </figcaption>
            </figure>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
