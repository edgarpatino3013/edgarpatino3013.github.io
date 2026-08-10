import Section from './Section';
import Reveal from './Reveal';

const Accent = ({ children }) => (
  <span className="font-semibold text-content">{children}</span>
);

const AboutSection = () => {
  return (
    <Section id="about" eyebrow="Get to know me" title="A Little About Me">
      <div className="mx-auto max-w-3xl space-y-10 text-center">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">
            Hello! My name is <Accent>Edgar Patino</Accent>, a first-gen Latino from NYC and
            a graduate of <Accent>USC 🎓✌🏽</Accent>. I started off studying{' '}
            <Accent>Business Administration</Accent>, but my love for the{' '}
            <Accent>problem-solving</Accent> aspect of coding led me to add{' '}
            <Accent>Computer Science</Accent> to my degree. That blend of skills helped me
            launch my career as a <Accent>full-stack software engineer</Accent>. Today I'm a{' '}
            <Accent>Software Engineer I on the LoopNet team at CoStar Group</Accent>,
            building AI developer tooling, scalable data pipelines, and full-stack features.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h3 className="mb-3 text-xl font-bold">
            <span className="text-accent">☀️</span> Outside of Code
          </h3>
          <p className="text-lg leading-relaxed text-muted">
            When I'm not coding, you can catch me hooping with friends, binge-watching TV
            shows, or <Accent>hunting down must-try restaurants</Accent> from TikTok. I also
            enjoy watching <Accent>professional wrestling</Accent>, and I'm always up for a
            conversation about <Accent>basketball, fitness, or the best hidden gems in NYC &amp; LA</Accent>.
            I value time outdoors, whether I'm taking a long drive, hiking, or walking around the
            city. Music is also a big part of my life, both{' '}
            <Accent>English and Spanish across all genres</Accent> 🎶.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-3 text-xl font-bold">
            <span className="text-accent">🌍</span> Goals &amp; Future
          </h3>
          <p className="text-lg leading-relaxed text-muted">
            My goal is to keep growing as a <Accent>full-stack engineer</Accent>, building
            scalable web applications that bridge <Accent>frontend and backend</Accent>. I'm
            currently expanding my skillset with <Accent>Google Cloud and AWS</Accent> to
            deepen my understanding of cloud infrastructure and deployment. Eventually I'd
            love to move into <Accent>a leadership role</Accent>, possibly pursuing an{' '}
            <Accent>MBA</Accent> along the way. Long term, I want to{' '}
            <Accent>give back</Accent> through mentoring and helping low-income, first-gen
            students like myself break into tech.
          </p>
        </Reveal>
      </div>
    </Section>
  );
};

export default AboutSection;
