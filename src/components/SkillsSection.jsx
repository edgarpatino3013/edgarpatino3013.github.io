import { motion, useReducedMotion } from 'framer-motion';
import { skills } from '../data/skills';
import Section from './Section';
import Reveal from './Reveal';
import TechIcon from './TechIcon';

const SkillsSection = () => {
  const reduce = useReducedMotion();

  return (
    <Section
      id="skills"
      eyebrow="Tech stack"
      title="Skills & Tools"
      subtitle="Technologies I reach for to build full-stack web applications."
      className="bg-surface/40"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, gi) => (
          <Reveal
            key={group.category}
            delay={gi * 0.08}
            className="rounded-2xl border border-border bg-surface/60 p-6 shadow-card"
          >
            <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <motion.li
                  key={item.name}
                  whileHover={reduce ? undefined : { y: -2 }}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-3 py-1.5 text-sm font-medium text-content transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <TechIcon name={item.icon} size={16} />
                  {item.name}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default SkillsSection;
