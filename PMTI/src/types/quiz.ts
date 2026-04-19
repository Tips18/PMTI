export type QuestionGroup = 'opening' | 'collaboration' | 'product' | 'extreme';

export type HiddenTag = 'sync' | 'save';

export interface ScoreRule {
  code: string;
  value: 1 | 2 | 3;
}

export interface QuestionOption {
  id: string;
  label: string;
  scores: ScoreRule[];
  hiddenTags: HiddenTag[];
}

export interface QuestionDefinition {
  id: string;
  group: QuestionGroup;
  prompt: string;
  options: QuestionOption[];
}

export interface PosterTheme {
  accent: string;
  glow: string;
  symbol: string;
}

export interface PersonaDefinition {
  code: string;
  name: string;
  hidden: boolean;
  headline?: string;
  oneLiner?: string;
  description?: string;
  catchphrases?: string[];
  strengths?: string[];
  risks?: string[];
  bestWith?: string[];
  worstWith?: string[];
  shareText?: string;
  posterTheme?: PosterTheme;
  posterAsset?: string;
}

export interface QuizSession {
  version: string;
  answers: Record<string, string>;
  startedAt: string;
  completedAt: string | null;
  resultCode: string | null;
}

export interface ScoreBoardEntry {
  code: string;
  total: number;
  primaryHits: number;
  extremePoints: number;
}

export interface QuizResult {
  primaryPersona: PersonaDefinition;
  runnerUpPersona: PersonaDefinition | null;
  scoreBoard: Record<string, ScoreBoardEntry>;
  hiddenTriggered: PersonaDefinition | null;
  shareCopy: string;
}

export interface ResolveQuizInput {
  personas: PersonaDefinition[];
  questions: QuestionDefinition[];
  answers: Record<string, string>;
}