import type { ReactNode } from 'react';

export interface InfoSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}

// Wraps documentation-style homepage sections with a shared heading pattern.
export function InfoSection({ id, eyebrow, title, description, children }: InfoSectionProps): JSX.Element {
  return (
    <section className="info-section" id={id}>
      <div className="info-section__heading">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
      <div className="info-section__body">{children}</div>
    </section>
  );
}