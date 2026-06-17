import { FiArrowUp } from 'react-icons/fi';
import { site } from '../data/site';
import SocialLinks from './SocialLinks';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-mono text-lg font-bold">
            <span className="text-gradient">{site.name}</span>
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            © {year} {site.name}. Built with React, Vite &amp; Tailwind.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-surface-2/50 text-content transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <FiArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
