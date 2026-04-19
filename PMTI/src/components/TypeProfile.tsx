import type { PersonaDefinition } from '../types/quiz';

export interface TypeProfileProps {
  persona: PersonaDefinition;
}

// Renders the shared PMTI persona detail sections used by both detail and result pages.
export function TypeProfile({ persona }: TypeProfileProps): JSX.Element {
  return (
    <section className="type-profile">
      <article className="profile-card profile-card--summary">
        <div>
          <p className="section-eyebrow">一句话概括</p>
          <h2>{persona.oneLiner}</h2>
        </div>
        <div className="profile-quote">
          <p>{persona.headline}</p>
          <p>{persona.description}</p>
        </div>
      </article>

      <div className="profile-grid">
        <article className="profile-card">
          <h2>高频口头禅</h2>
          <ul>
            {persona.catchphrases?.map((catchphrase) => (
              <li key={catchphrase}>{catchphrase}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card">
          <h2>优势时刻</h2>
          <ul>
            {persona.strengths?.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card">
          <h2>翻车风险</h2>
          <ul>
            {persona.risks?.map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card">
          <h2>适合搭配</h2>
          <ul>
            {persona.bestWith?.map((bestWith) => (
              <li key={bestWith}>{bestWith}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card">
          <h2>容易冲突</h2>
          <ul>
            {persona.worstWith?.map((worstWith) => (
              <li key={worstWith}>{worstWith}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card profile-card--share">
          <h2>分享文案</h2>
          <p>{persona.shareText}</p>
        </article>
      </div>
    </section>
  );
}