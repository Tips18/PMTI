import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { PosterCard } from '../components/PosterCard';
import { ResultBanner } from '../components/ResultBanner';
import { SiteHeader } from '../components/SiteHeader';
import { TypeProfile } from '../components/TypeProfile';
import { personas } from '../content/personas';
import { questions } from '../content/questions';
import { downloadPoster } from '../lib/poster';
import { resolveQuizResult } from '../lib/scoring';
import { clearQuizSession, loadQuizSession } from '../lib/storage';

// Renders the resolved PMTI persona result as a detail-first page with share actions.
export function ResultPage(): JSX.Element {
  const navigate = useNavigate();
  const posterRef = useRef<HTMLDivElement>(null);
  const [feedback, setFeedback] = useState('分享动作都会在本地完成，不需要登录，也不会离开当前页面。');
  const session = loadQuizSession();

  if (!session || !session.completedAt) {
    return <Navigate replace to="/" />;
  }

  const result = resolveQuizResult({
    personas,
    questions,
    answers: session.answers,
  });
  const persona = result.primaryPersona;

  // Copies the ready-made PMTI share copy to the clipboard when possible.
  async function handleCopyShare(): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(result.shareCopy);
      } else {
        throw new Error('Clipboard unavailable');
      }
      setFeedback('结果文案已复制，可以直接丢进群聊或朋友圈。');
    } catch {
      setFeedback('当前环境不支持自动复制，但分享文案已经展示在详情区里。');
    }
  }

  // Exports the poster card as a PNG image.
  async function handleDownloadPoster(): Promise<void> {
    if (!posterRef.current) {
      return;
    }

    try {
      await downloadPoster(posterRef.current, `pmti-${persona.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`);
      setFeedback('人格海报已导出为 PNG。');
    } catch {
      setFeedback('海报导出失败了，但结果页内容仍然完整可读。');
    }
  }

  // Clears the old session and restarts the quiz flow from question one.
  function handleRestart(): void {
    clearQuizSession();
    navigate('/quiz');
  }

  return (
    <main className="site-shell">
      <AnnouncementBar />
      <SiteHeader />
      <ResultBanner
        feedback={feedback}
        hiddenTriggered={result.hiddenTriggered}
        onCopyShare={handleCopyShare}
        onDownloadPoster={handleDownloadPoster}
        onRestart={handleRestart}
        persona={persona}
        runnerUpPersona={result.runnerUpPersona}
      />
      <div className="result-layout">
        <section className="result-poster-panel">
          <div className="result-poster-panel__sticky" ref={posterRef}>
            <PosterCard caption={result.shareCopy} persona={persona} subtitle={persona.oneLiner ?? ''} />
          </div>
        </section>
        <TypeProfile persona={persona} />
      </div>
    </main>
  );
}