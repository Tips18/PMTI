import { Link } from 'react-router-dom';

export interface QuizShellProps {
  currentIndex: number;
  totalQuestions: number;
  groupLabel: string;
  prompt: string;
  optionALabel: string;
  optionBLabel: string;
  onAnswer: (optionId: string) => void;
}

// Renders the light quiz layout while keeping the existing answer flow intact.
export function QuizShell({
  currentIndex,
  totalQuestions,
  groupLabel,
  prompt,
  optionALabel,
  optionBLabel,
  onAnswer,
}: QuizShellProps): JSX.Element {
  const progress = `${((currentIndex + 1) / totalQuestions) * 100}%`;

  return (
    <section className="quiz-shell">
      <div className="quiz-shell__intro">
        <Link className="text-link" to="/">
          返回首页
        </Link>
        <p className="section-eyebrow">PMTI / 进行中</p>
        <h1>第 {currentIndex + 1} / {totalQuestions} 题</h1>
        <p className="section-description">别选体面答案，选你在项目现场最容易脱口而出的那句。</p>
        <div aria-hidden="true" className="quiz-progress">
          <span style={{ width: progress }} />
        </div>
      </div>

      <article className="quiz-panel">
        <p className="quiz-panel__group">{groupLabel}</p>
        <h2>{prompt}</h2>
        <div className="quiz-panel__options">
          <button className="answer-option" data-testid="option-a" onClick={() => onAnswer('a')} type="button">
            <span className="answer-option__badge">A</span>
            <span>{optionALabel}</span>
          </button>
          <button className="answer-option" data-testid="option-b" onClick={() => onAnswer('b')} type="button">
            <span className="answer-option__badge">B</span>
            <span>{optionBLabel}</span>
          </button>
        </div>
      </article>
    </section>
  );
}