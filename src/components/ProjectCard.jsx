import { motion, useReducedMotion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

// Deterministic gradient placeholder when a project has no image.
const PLACEHOLDER_GRADIENTS = [
  'from-accent/30 via-surface-2 to-surface',
  'from-emerald-500/25 via-surface-2 to-surface',
  'from-teal-500/25 via-surface-2 to-surface',
];

const ProjectCard = ({ project, index = 0 }) => {
  const reduce = useReducedMotion();
  const { title, description, tech, image, links } = project;
  const gradient = PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length];
  const hasLive = links?.live;
  const hasGithub = links?.github;

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-card transition-colors hover:border-accent/50"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}
          >
            <span className="font-mono text-3xl font-bold text-content/30">
              {title
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 3)}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold">{title}</h3>
          <div className="flex shrink-0 items-center gap-2 text-muted">
            {hasGithub && (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} source on GitHub`}
                className="transition-colors hover:text-accent"
              >
                <FiGithub size={18} />
              </a>
            )}
            {hasLive && (
              <a
                href={links.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} live demo`}
                className="transition-colors hover:text-accent"
              >
                <FiExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">{description}</p>

        <ul className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-border bg-surface-2/60 px-2 py-1 font-mono text-xs text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
