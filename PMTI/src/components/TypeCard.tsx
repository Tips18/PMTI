import { Link } from 'react-router-dom';
import type { PersonaDefinition } from '../types/quiz';

export interface TypeCardProps {
  persona: PersonaDefinition;
  compact?: boolean;
}

// Renders a persona card for the homepage preview and the public types index.
export function TypeCard({ persona, compact = false }: TypeCardProps): JSX.Element {
  return (
    <Link className={compact ? 'type-card type-card--compact' : 'type-card'} to={`/types/${persona.code}`}>
      <div className="type-card__meta">
        <span>{persona.code}</span>
        <strong>{persona.name}</strong>
      </div>
      <p className="type-card__summary">{persona.oneLiner}</p>
      <p className="type-card__description">{persona.headline}</p>
    </Link>
  );
}