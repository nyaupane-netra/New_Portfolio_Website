import type { ReactElement, ReactNode } from 'react';

// The project has no @types/react, so key must be declared for mapped use.
type Props = { key?: string; children: ReactNode; className?: string; as?: 'div' | 'li' | 'article' };

/**
 * Rises in as it scrolls into view, driven by CSS scroll timelines (`.reveal` in index.css).
 * Visible by default: no script decides whether the content shows, and reduced motion keeps it still.
 */
export default function Reveal({ children, className, as = 'div' }: Props): ReactElement {
  const Tag = as;
  return <Tag className={className ? `reveal ${className}` : 'reveal'}>{children}</Tag>;
}
