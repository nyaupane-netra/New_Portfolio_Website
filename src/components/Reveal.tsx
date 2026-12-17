import { motion } from 'motion/react';
import type { MouseEventHandler, ReactElement, ReactNode } from 'react';

// The project has no @types/react, so key must be declared for mapped use.
type Props = { key?: string; children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'article'; onMouseMove?: MouseEventHandler<HTMLElement> };

/** Fades and lifts its children in once they scroll into view. Reduced motion is handled by MotionConfig. */
export default function Reveal({ children, delay = 0, y = 24, className, as = 'div', onMouseMove }: Props) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      onMouseMove={onMouseMove}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
