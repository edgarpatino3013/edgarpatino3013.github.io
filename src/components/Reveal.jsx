import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-reveal wrapper. Fades + slides children up when they enter the
 * viewport (once). Collapses to a no-op when the user prefers reduced motion.
 */
const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div' }) => {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
};

/**
 * Staggered container — use with <Reveal> children that read `index` via
 * their own delay, or wrap motion children. Kept simple: a grid/flex parent
 * can just give incremental delays to each Reveal.
 */
export default Reveal;
