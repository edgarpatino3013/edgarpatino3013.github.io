import { FiGithub } from 'react-icons/fi';
import { projects } from '../data/projects';
import { site } from '../data/site';
import Section from './Section';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';

const ProjectsSection = () => {
  // Featured projects first, preserving authored order within each group.
  const ordered = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  );

  return (
    <Section
      id="projects"
      eyebrow="My work"
      title="Featured Projects"
      subtitle="A selection of things I've built. More on my GitHub."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 0.08}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 text-center">
        <a
          href={site.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/40 px-5 py-3 font-semibold text-content transition-colors hover:border-accent/60 hover:text-accent"
        >
          <FiGithub /> View more on GitHub
        </a>
      </Reveal>
    </Section>
  );
};

export default ProjectsSection;
