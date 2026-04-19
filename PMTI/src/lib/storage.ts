import { questions } from '../content/questions';
import type { QuizSession } from '../types/quiz';

export const QUIZ_STORAGE_KEY = 'pmti-session/v1';
export const QUIZ_SESSION_VERSION = 'pmti-v1';

// Creates a brand-new quiz session before any answers are recorded.
export function createEmptyQuizSession(): QuizSession {
  return {
    version: QUIZ_SESSION_VERSION,
    answers: {},
    startedAt: new Date().toISOString(),
    completedAt: null,
    resultCode: null,
  };
}

// Safely loads the saved quiz session from localStorage when available.
export function loadQuizSession(): QuizSession | null {
  const rawValue = localStorage.getItem(QUIZ_STORAGE_KEY);

  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue) as QuizSession;

    if (parsed.version !== QUIZ_SESSION_VERSION || typeof parsed.answers !== 'object') {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

// Persists a quiz session snapshot to localStorage.
export function saveQuizSession(session: QuizSession): void {
  localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(session));
}

// Creates and stores a fresh quiz session, replacing any stale state.
export function startNewQuizSession(): QuizSession {
  const session = createEmptyQuizSession();
  saveQuizSession(session);

  return session;
}

// Returns an active in-progress session, or creates one when needed.
export function ensureActiveQuizSession(): QuizSession {
  const session = loadQuizSession();

  if (!session || session.completedAt) {
    return startNewQuizSession();
  }

  return session;
}

// Saves a single answer into the current quiz session.
export function recordQuizAnswer(session: QuizSession, questionId: string, optionId: string): QuizSession {
  const nextSession: QuizSession = {
    ...session,
    answers: {
      ...session.answers,
      [questionId]: optionId,
    },
  };

  saveQuizSession(nextSession);

  return nextSession;
}

// Marks a quiz session as completed with its resolved result code.
export function completeQuizSession(session: QuizSession, resultCode: string): QuizSession {
  const nextSession: QuizSession = {
    ...session,
    completedAt: new Date().toISOString(),
    resultCode,
  };

  saveQuizSession(nextSession);

  return nextSession;
}

// Clears the persisted quiz session entirely.
export function clearQuizSession(): void {
  localStorage.removeItem(QUIZ_STORAGE_KEY);
}

// Finds the next unanswered question index in the canonical quiz order.
export function getCurrentQuestionIndex(session: QuizSession): number {
  return questions.findIndex((question) => !session.answers[question.id]);
}