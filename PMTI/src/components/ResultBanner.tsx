import { Link } from 'react-router-dom';
import type { PersonaDefinition } from '../types/quiz';

export interface ResultBannerProps {
  persona: PersonaDefinition;
  runnerUpPersona: PersonaDefinition | null;
  hiddenTriggered: PersonaDefinition | null;
  feedback: string;
  onDownloadPoster: () => Promise<void>;
  onCopyShare: () => Promise<void>;
  onRestart: () => void;
}

// Renders the result-state header, action buttons, and hidden-persona notice.
export function ResultBanner({
  persona,
  runnerUpPersona,
  hiddenTriggered,
  feedback,
  onDownloadPoster,
  onCopyShare,
  onRestart,
}: ResultBannerProps): JSX.Element {
  return (
    <section className="result-banner">
      <div className="result-banner__copy">
        <p className="section-eyebrow">PMTI / Result</p>
        <h1>测试结果</h1>
        <p className="result-banner__identity">你测出了 {persona.code}｜{persona.name}</p>
        <p className="result-banner__lead">{persona.oneLiner}</p>
        <p className="result-banner__runner-up">你差点测成 {runnerUpPersona ? `${runnerUpPersona.code}｜${runnerUpPersona.name}` : '另一个工位怪物'}。</p>
        {hiddenTriggered ? (
          <p className="result-banner__hidden">隐藏人格已触发：{hiddenTriggered.code}｜{hiddenTriggered.name}</p>
        ) : null}
      </div>
      <div className="result-banner__actions">
        <div className="button-row">
          <button className="button button--primary" onClick={() => void onDownloadPoster()} type="button">
            保存人格海报
          </button>
          <button className="button button--secondary" onClick={() => void onCopyShare()} type="button">
            复制结果文案
          </button>
          <button className="button button--secondary" onClick={onRestart} type="button">
            重新测试
          </button>
          <Link className="button button--secondary" to="/types">
            查看人格总览
          </Link>
        </div>
        <p aria-live="polite" className="result-banner__feedback">
          {feedback}
        </p>
      </div>
    </section>
  );
}