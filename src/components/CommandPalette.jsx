import { useEffect } from 'react';
import { Command } from 'cmdk';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiCopy,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMoon,
  FiSun,
} from 'react-icons/fi';
import { navItems } from '../data/navigation';
import { site } from '../data/site';
import { useTheme } from '../context/ThemeContext';

const CommandPalette = ({ open, setOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const reduce = useReducedMotion();
  const hasEmail = site.email && !site.email.startsWith('TODO');

  // Global ⌘K / Ctrl+K toggle.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setOpen]);

  const run = (fn) => () => {
    setOpen(false);
    // Defer so the dialog can close before we scroll/navigate.
    setTimeout(fn, 80);
  };

  const goTo = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const openUrl = (url) => () => window.open(url, '_blank', 'noopener');
  const copyEmail = () => navigator.clipboard?.writeText(site.email);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-lg"
          >
            <Command
              label="Command palette"
              className="glass overflow-hidden rounded-xl shadow-card"
            >
              <Command.Input
                autoFocus
                placeholder="Type a command or search…"
                className="w-full border-b border-border bg-transparent px-4 py-4 text-content placeholder:text-muted focus:outline-none"
              />
              <Command.List className="max-h-[50vh] overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
                  No results found.
                </Command.Empty>

                <Command.Group
                  heading="Navigate"
                  className="px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted [&_[cmdk-group-items]]:mt-1"
                >
                  {navItems.map((item) => (
                    <Item key={item.id} onSelect={run(goTo(item.id))} icon={<FiArrowRight />}>
                      Go to {item.label}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="mt-2 px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted [&_[cmdk-group-items]]:mt-1"
                >
                  <Item onSelect={run(openUrl(site.resumeUrl))} icon={<FiFileText />}>
                    Open résumé
                  </Item>
                  <Item onSelect={run(openUrl(site.socials.github))} icon={<FiGithub />}>
                    Open GitHub
                  </Item>
                  <Item onSelect={run(openUrl(site.socials.linkedin))} icon={<FiLinkedin />}>
                    Open LinkedIn
                  </Item>
                  {hasEmail && (
                    <Item onSelect={run(copyEmail)} icon={<FiCopy />}>
                      Copy email address
                    </Item>
                  )}
                  <Item
                    onSelect={run(toggleTheme)}
                    icon={theme === 'dark' ? <FiSun /> : <FiMoon />}
                  >
                    Switch to {theme === 'dark' ? 'light' : 'dark'} mode
                  </Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Item = ({ children, onSelect, icon }) => (
  <Command.Item
    onSelect={onSelect}
    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-content aria-selected:bg-accent/15 aria-selected:text-accent"
  >
    <span className="text-muted">{icon}</span>
    {children}
  </Command.Item>
);

export default CommandPalette;
