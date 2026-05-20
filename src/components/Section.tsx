import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  /** Background variant. */
  variant?: 'default' | 'alt' | 'navy';
  id?: string;
  className?: string;
  /** Set the landmark element. Defaults to <section>. */
  as?: 'section' | 'div';
  ariaLabelledby?: string;
  ariaLabel?: string;
}

export default function Section({
  children,
  variant = 'default',
  id,
  className,
  as: Tag = 'section',
  ariaLabelledby,
  ariaLabel,
}: SectionProps) {
  const variantClass =
    variant === 'alt' ? ' section--alt' : variant === 'navy' ? ' section--navy' : '';
  return (
    <Tag
      id={id}
      className={`section${variantClass}${className ? ` ${className}` : ''}`}
      aria-labelledby={ariaLabelledby}
      aria-label={ariaLabel}
    >
      <div className="container">{children}</div>
    </Tag>
  );
}
