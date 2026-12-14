import React from 'react';

// CSS animation (not JS) so the headline always finishes, even on a busy or background tab.
const blurIn = (delay) => ({ animationDelay: `${delay}s` });

/**
 * Shared animated banner for inner pages.
 * `icons` are lucide components that float around the title; `actions` renders under the text.
 */
export default function PageHero({ eyebrow, title, highlight, icons = [], actions, children }) {
  const spots = ['left-[8%] top-[22%]', 'right-[9%] top-[18%]', 'left-[14%] bottom-[16%]', 'right-[13%] bottom-[20%]'];
  const words = `${title} ${highlight}`.split(' ');
  const firstAccent = title.split(' ').length;

  return (
    <div className="relative isolate overflow-hidden bg-dark px-6 py-20 text-center sm:py-28">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="animate-blob absolute -top-24 left-[10%] -z-10 h-72 w-72 rounded-full bg-primary blur-3xl" />
      <div className="animate-blob delay-1000 absolute -bottom-32 right-[10%] -z-10 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <span className="hero-streak" style={{ top: '24%' }} />
        <span className="hero-streak" style={{ top: '76%', animationDelay: '2.4s' }} />
      </div>

      {icons.slice(0, 4).map((Icon, i) => (
        <span
          key={spots[i]}
          aria-hidden="true"
          className={`animate-float absolute hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-accent backdrop-blur-md lg:flex ${spots[i]}`}
          style={{ animationDelay: `${i * -1.5}s` }}
        >
          <Icon size={24} />
        </span>
      ))}

      <p style={blurIn(0)} className="blur-in mb-5 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent">
        {eyebrow}
      </p>
      <h1 className="mx-auto mb-6 max-w-4xl font-poppins text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
        {words.map((word, i) => (
          <React.Fragment key={`${word}-${i}`}>
            <span style={blurIn(0.08 + i * 0.06)} className={`blur-in inline-block ${i >= firstAccent ? 'text-accent' : ''}`}>
              {word}
            </span>{' '}
          </React.Fragment>
        ))}
      </h1>
      <p style={blurIn(0.35)} className="blur-in mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
        {children}
      </p>
      {actions && <div style={blurIn(0.5)} className="blur-in mt-9">{actions}</div>}
    </div>
  );
}
