import { AnnouncementBar } from '../components/AnnouncementBar';
import { SiteHeader } from '../components/SiteHeader';
import { TypeCard } from '../components/TypeCard';
import { publicPersonas } from '../content/personas';

// Renders the public PMTI types index for all non-hidden personas.
export function TypesPage(): JSX.Element {
  return (
    <main className="site-shell">
      <AnnouncementBar />
      <SiteHeader />
      <section className="page-hero">
        <p className="section-eyebrow">Public Types</p>
        <h1>人格总览</h1>
        <p className="section-description">
          这里展示 14 种基础人格。每一类都来自同一套 28 题加权计分，但隐藏彩蛋不会直接在这个索引页里公开展示。
        </p>
      </section>
      <section className="type-grid type-grid--index">
        {publicPersonas.map((persona) => (
          <TypeCard key={persona.code} persona={persona} />
        ))}
      </section>
    </main>
  );
}