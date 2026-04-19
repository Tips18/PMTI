import { Link } from 'react-router-dom';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { HeroSection } from '../components/HeroSection';
import { InfoSection } from '../components/InfoSection';
import { SiteHeader } from '../components/SiteHeader';
import { TypeCard } from '../components/TypeCard';
import { publicPersonas } from '../content/personas';
import { aboutPoints, faqEntries, methodSections } from '../content/site';

// Renders the light long-form PMTI homepage inspired by the SBTI information architecture.
export function HomePage(): JSX.Element {
  return (
    <main className="site-shell">
      <AnnouncementBar />
      <SiteHeader />
      <HeroSection />

      <div className="section-stack">
        <InfoSection
          description="PMTI 不是在判断你是好 PM 还是坏 PM，而是在提取你最稳定、最容易被同事记住的推进方式。"
          eyebrow="Method"
          id="about"
          title="PMTI 是什么？"
        >
          <div className="method-grid">
            {methodSections.map((section) => (
              <article className="info-card" key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </article>
            ))}
          </div>
        </InfoSection>

        <InfoSection
          description="它保留了测试站的轻入口和强结果分享，但把内容全部换成产品经理语境，不做人格学，不装科学。"
          eyebrow="About"
          title="关于这份测试"
        >
          <div className="fact-list">
            {aboutPoints.map((point) => (
              <article className="fact-item" key={point}>
                <span className="fact-item__index">0{aboutPoints.indexOf(point) + 1}</span>
                <p>{point}</p>
              </article>
            ))}
          </div>
        </InfoSection>

        <InfoSection
          description="这里公开展示 14 种基础人格。隐藏人格只会在结果页被触发，不会直接出现在总览里。"
          eyebrow="Types"
          title="先看一眼公开人格"
        >
          <div className="type-grid type-grid--preview">
            {publicPersonas.map((persona) => (
              <TypeCard compact key={persona.code} persona={persona} />
            ))}
          </div>
          <div className="section-actions">
            <Link className="button button--secondary" to="/types">
              人格总览
            </Link>
          </div>
        </InfoSection>

        <InfoSection eyebrow="FAQ" id="faq" title="常见问题">
          <div className="faq-list">
            {faqEntries.map((entry) => (
              <article className="faq-item" key={entry.question}>
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
              </article>
            ))}
          </div>
        </InfoSection>
      </div>

      <footer className="site-footer">
        <p>PMTI 仅供职场娱乐。结果适合截图，不适合拿去做绩效、晋升或背锅归因。</p>
      </footer>
    </main>
  );
}