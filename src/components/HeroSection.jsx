import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import headshotWebp from '../assets/images/headshot.webp';
import headshotPng from '../assets/images/headshot.png';
import { site } from '../data/site';
import SocialLinks from './SocialLinks';

const HeroSection = () => {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-dots"
    >
      {/* Ambient accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px] animate-pulse-glow"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-12 px-6 py-28 md:flex-row md:justify-between"
      >
        {/* Text */}
        <div className="max-w-xl text-center md:text-left">
          <motion.p
            variants={item}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/50 px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="h-2 w-2 rounded-full bg-accent shadow-glow-sm" />
            Available for SWE roles
          </motion.p>

          <motion.h1
            variants={item}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I'm <span className="text-gradient">{site.name}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-3 text-lg font-medium text-muted">
            {site.role}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-md text-base leading-relaxed text-muted">
            {site.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg shadow-glow transition-transform hover:-translate-y-0.5"
            >
              View My Work <FiArrowDown />
            </button>
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/40 px-5 py-3 font-semibold text-content transition-colors hover:border-accent/60 hover:text-accent"
            >
              <FiDownload /> Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex justify-center md:justify-start">
            <SocialLinks />
          </motion.div>
        </div>

        {/* Headshot */}
        <motion.div variants={item} className="relative shrink-0">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-accent/40 to-transparent blur-2xl"
          />
          <motion.picture
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative block"
          >
            <source srcSet={headshotWebp} type="image/webp" />
            <img
              src={headshotPng}
              alt="Edgar Patino"
              width="288"
              height="288"
              loading="eager"
              fetchpriority="high"
              className="h-56 w-56 rounded-2xl border border-border object-cover shadow-card sm:h-72 sm:w-72"
            />
          </motion.picture>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('about');
        }}
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-accent sm:block"
      >
        <FiArrowDown className="animate-bounce" size={22} />
      </a>
    </section>
  );
};

export default HeroSection;
