import { Link } from 'react-router-dom';

// Renders the long-form landing hero with the primary PMTI entry points.
export function HeroSection(): JSX.Element {
  return (
    <section className="hero-section">
      <div className="hero-section__body">
        <p className="section-eyebrow">PMTI / Product Manager Type Indicator</p>
        <h1>PMTI 产品经理人格测试</h1>
        <p className="hero-section__lead">
          通过 28 个产品协作场景，测出你最像哪种产品经理人格。它不负责科学，只负责把你的工位气味翻译成一张好传播、够扎心的结果页。
        </p>
        <div className="hero-section__actions">
          <Link className="button button--primary" to="/quiz">
            开始测试
          </Link>
          <Link className="button button--secondary" to="/types">
            浏览公开人格
          </Link>
        </div>
      </div>
      <aside className="hero-section__aside" aria-label="测试摘要">
        <div className="stat-card">
          <span>题库规模</span>
          <strong>28 题</strong>
          <p>开局判断、协作冲突、产品判断、极端倾向四组连续完成。</p>
        </div>
        <div className="stat-card">
          <span>结果形态</span>
          <strong>14 + 2</strong>
          <p>14 种公开人格加 2 种隐藏彩蛋，全部在本地实时计算。</p>
        </div>
      </aside>
    </section>
  );
}