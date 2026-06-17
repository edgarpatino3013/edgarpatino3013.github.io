import Reveal from './Reveal';

/**
 * Consistent section wrapper: anchor id, vertical rhythm, max width, and an
 * optional eyebrow + heading that reveal on scroll.
 */
const Section = ({ id, eyebrow, title, subtitle, children, className = '' }) => {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-heading` : undefined}
      className={`scroll-mt-20 py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        {(eyebrow || title) && (
          <Reveal className="mb-12 text-center">
            {eyebrow && (
              <p className="mb-3 font-mono text-sm font-medium uppercase tracking-[0.2em] text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={`${id}-heading`}
                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
                {subtitle}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
