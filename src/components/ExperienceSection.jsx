import { FiDownload } from 'react-icons/fi';
import { experience } from '../data/experience';
import { site } from '../data/site';
import Section from './Section';
import Reveal from './Reveal';
import TimelineItem from './TimelineItem';

const ExperienceSection = () => {
  return (
    <Section
      id="experience"
      eyebrow="Where I've been"
      title="Experience & Education"
      className="bg-surface/40"
    >
      <div className="relative mx-auto max-w-3xl">
        {/* Vertical line */}
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-border"
        />

        <div className="space-y-8">
          {experience.map((item, i) => (
            <Reveal key={`${item.company}-${i}`} delay={i * 0.08}>
              <TimelineItem item={item} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-12 text-center">
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-bg shadow-glow transition-transform hover:-translate-y-0.5"
        >
          <FiDownload /> Download Resume
        </a>
      </Reveal>
    </Section>
  );
};

export default ExperienceSection;
