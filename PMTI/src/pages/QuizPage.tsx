import { useState } from 'react';
import { QuizShell } from '../components/QuizShell';
import { SiteHeader } from '../components/SiteHeader';
import { personas } from '../content/personas';
import { questions } from '../content/questions';
import { resolveQuizResult } from '../lib/scoring';
import {
  completeQuizSession,
  ensureActiveQuizSession,
  getCurrentQuestionIndex,
  recordQuizAnswer,
} from '../lib/storage';
import type { QuizSession } from '../types/quiz';
import { useNavigate } from 'react-router-dom';

// Renders one PMTI question at a time and advances the persisted quiz session.
export function QuizPage(): JSX.Element {
  const navigate = useNavigate();
  const [session, setSession] = useState<QuizSession>(() => ensureActiveQuizSession());
  const currentQuestionIndex = getCurrentQuestionIndex(session);
  const currentQuestion = questions[currentQuestionIndex] ?? null;

  // Records the selected answer, persists progress, and navigates to the result when finished.
  function handleAnswer(optionId: string): void {
    if (!currentQuestion) {
      return;
    }

    const nextSession = recordQuizAnswer(session, currentQuestion.id, optionId);
    const nextIndex = getCurrentQuestionIndex(nextSession);

    if (nextIndex === -1) {
      const result = resolveQuizResult({
        personas,
        questions,
        answers: nextSession.answers,
      });
      completeQuizSession(nextSession, result.primaryPersona.code);
      navigate('/result');
      return;
    }

    setSession(nextSession);
  }

  if (!currentQuestion) {
    const result = resolveQuizResult({
      personas,
      questions,
      answers: session.answers,
    });
    completeQuizSession(session, result.primaryPersona.code);
    navigate('/result');

    return <main className="site-shell site-shell--narrow">正在整理测试结果…</main>;
  }

  return (
    <main className="site-shell site-shell--narrow">
      <SiteHeader />
      <QuizShell
        currentIndex={currentQuestionIndex}
        groupLabel={groupLabels[currentQuestion.group]}
        onAnswer={handleAnswer}
        optionALabel={currentQuestion.options[0].label}
        optionBLabel={currentQuestion.options[1].label}
        prompt={currentQuestion.prompt}
        totalQuestions={questions.length}
      />
    </main>
  );
}

const groupLabels = {
  opening: '开局判断',
  collaboration: '协作冲突',
  product: '产品判断',
  extreme: '极端倾向',
};