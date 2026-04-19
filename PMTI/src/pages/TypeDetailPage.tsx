import { Navigate, useParams } from 'react-router-dom';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { SiteHeader } from '../components/SiteHeader';
import { TypeProfile } from '../components/TypeProfile';
import { personaMap } from '../content/personas';

// Renders the persona detail page for one public PMTI type.
export function TypeDetailPage(): JSX.Element {
  const { code = '' } = useParams();
  const persona = personaMap[code.toUpperCase()];

  if (!persona || persona.hidden) {
    return <Navigate replace to="/types" />;
  }

  return (
    <main className="site-shell">
      <AnnouncementBar />
      <SiteHeader />
      <section className="page-hero page-hero--detail">
        <p className="section-eyebrow">Type Profile</p>
        <h1>{persona.code}｜{persona.name}</h1>
        <p className="section-description">{persona.oneLiner}</p>
      </section>
      <TypeProfile persona={persona} />
    </main>
  );
}