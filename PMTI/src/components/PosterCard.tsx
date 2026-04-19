import type { PersonaDefinition } from '../types/quiz';

interface PosterCardProps {
  persona: PersonaDefinition;
  subtitle: string;
  caption: string;
}

// Renders the shareable PMTI poster with the persona art and text overlay.
export function PosterCard({ persona, subtitle, caption }: PosterCardProps): JSX.Element {
  return (
    <article className="poster-card" aria-label={`${persona.code} ${persona.name} 海报`}>
      <img className="poster-card__image" src={persona.posterAsset} alt={`${persona.name} 海报插图`} />
      <div className="poster-card__veil" />
      <div className="poster-card__content">
        <p className="poster-card__code">{persona.code}</p>
        <h3>{persona.name}</h3>
        <p className="poster-card__headline">{persona.headline}</p>
        <p className="poster-card__subtitle">{subtitle}</p>
        <p className="poster-card__caption">{caption}</p>
      </div>
    </article>
  );
}