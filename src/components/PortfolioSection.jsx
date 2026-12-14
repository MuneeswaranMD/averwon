import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { projects as mockProjects } from '../data/mock';
import { API_ENDPOINTS } from '../api-config';

const AUTOPLAY_MS = 4500;

const techList = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') return value.split(',').map((t) => t.trim()).filter(Boolean);
  return [];
};

const ProjectImage = ({ project, index, className }) => (
  project.image ? (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      decoding="async"
      width="800"
      height="500"
      className={className}
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = mockProjects[index % mockProjects.length]?.image;
      }}
    />
  ) : (
    <div className={`flex items-center justify-center bg-primary px-6 text-center text-2xl font-bold text-white ${className}`}>
      {project.title}
    </div>
  )
);

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    {project.liveUrl ? (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-dark transition-transform hover:-translate-y-0.5"
      >
        View live project <ExternalLink size={16} aria-hidden="true" />
      </a>
    ) : (
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-dark transition-transform hover:-translate-y-0.5"
      >
        Discuss a similar project <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    )}
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
      >
        <Github size={16} aria-hidden="true" /> Code
      </a>
    )}
  </div>
);

/** `isPage` is the /projects view: no repeated heading, plus a grid of every project. */
const PortfolioSection = ({ isPage = false }) => {
  const [projects, setProjects] = useState(mockProjects);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const swiperRef = useRef(null);

  useEffect(() => {
    fetch(API_ENDPOINTS.PORTFOLIO_PROJECTS)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setProjects(data);
      })
      .catch((err) => console.warn('Failed to fetch live projects, using fallback:', err));
  }, []);

  // A looping coverflow needs enough slides to fill both sides.
  const copies = Math.max(1, Math.ceil(7 / projects.length));
  const slides = Array.from({ length: copies }, () => projects).flat();
  const current = projects[active % projects.length];

  const togglePlay = () => {
    const autoplay = swiperRef.current?.autoplay;
    if (!autoplay) return;
    if (playing) autoplay.stop();
    else autoplay.start();
    setPlaying(!playing);
  };

  const control = 'flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-accent hover:bg-accent hover:text-dark';

  return (
    <>
      <section id="projects" className="relative isolate overflow-hidden bg-dark py-20 lg:py-28">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="animate-blob absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-primary blur-3xl" />
        <div className="animate-blob delay-1000 absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

        {!isPage && (
          <div className="mx-auto mb-12 max-w-2xl px-6 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">Our Work</p>
            <h2 className="font-poppins text-4xl font-bold text-white md:text-5xl">
              Engineering <span className="text-gradient">Excellence</span>
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Digital products we have designed and built. Swipe, drag or use the arrows.
            </p>
          </div>
        )}

        <Swiper
          key={slides.length}
          modules={[Autoplay, EffectCoverflow, Keyboard]}
          effect="coverflow"
          coverflowEffect={{ rotate: 28, stretch: 0, depth: 180, modifier: 1, slideShadows: false }}
          centeredSlides
          loop
          grabCursor
          slideToClickedSlide
          keyboard={{ enabled: true, onlyInViewport: true }}
          speed={800}
          autoplay={playing ? { delay: AUTOPLAY_MS, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
          slidesPerView={1.2}
          spaceBetween={14}
          breakpoints={{ 768: { slidesPerView: 1.8 }, 1200: { slidesPerView: 2.4 } }}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          className="project-carousel !py-6"
        >
          {slides.map((project, index) => (
            <SwiperSlide key={`${project._id || project.id || project.title}-${index}`}>
              <div className="project-card relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 bg-slate-800">
                <ProjectImage project={project} index={index} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-5 font-poppins text-lg font-bold text-white sm:text-2xl">
                  {project.title}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mx-auto mt-4 min-h-[12rem] max-w-3xl px-6 text-center" aria-live={playing ? 'off' : 'polite'}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex flex-wrap justify-center gap-2">
                {techList(current.technologies).map((tech) => (
                  <span key={tech} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mx-auto mb-6 max-w-2xl text-base leading-7 text-slate-300">{current.description}</p>
              <ProjectLinks project={current} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" className={control} onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous project">
            <ArrowLeft size={19} />
          </button>
          <div className="flex items-center gap-2">
            {projects.map((project, i) => (
              <button
                key={project.title}
                type="button"
                onClick={() => swiperRef.current?.slideToLoop(i)}
                aria-label={`Show ${project.title}`}
                aria-current={i === active % projects.length}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${i === active % projects.length ? 'w-10 bg-white/25' : 'w-2 bg-white/35 hover:bg-white/60'}`}
              >
                {i === active % projects.length && <span className="absolute inset-0 rounded-full bg-accent" />}
              </button>
            ))}
          </div>
          <button type="button" className={control} onClick={() => swiperRef.current?.slideNext()} aria-label="Next project">
            <ArrowRight size={19} />
          </button>
          <button type="button" className={control} onClick={togglePlay} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>

        {!isPage && (
          <div className="mt-10 text-center">
            <Link to="/projects" className="inline-flex items-center gap-2 font-bold text-accent hover:underline">
              View all projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {isPage && (
        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-center font-poppins text-3xl font-bold text-primary md:text-4xl">All projects</h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <article key={project._id || project.id || project.title} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
                  <div className="aspect-[16/10] overflow-hidden">
                    <ProjectImage project={project} index={index} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                      {techList(project.technologies).join(' · ')}
                    </p>
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                        View live project <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PortfolioSection;
