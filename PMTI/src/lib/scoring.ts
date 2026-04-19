import {
  type HiddenTag,
  type PersonaDefinition,
  type QuestionDefinition,
  type QuizResult,
  type ResolveQuizInput,
  type ScoreBoardEntry,
} from '../types/quiz';

const SYNC_CODES = ['MEET', 'BRIF', 'ROAD'];
const SAVE_CODES = ['COPE', 'BUGG', 'PUSH'];

// Builds an empty scoreboard for all visible personas before scoring starts.
function createScoreBoard(personas: PersonaDefinition[]): Record<string, ScoreBoardEntry> {
  return personas.reduce<Record<string, ScoreBoardEntry>>((scoreBoard, persona) => {
    if (!persona.hidden) {
      scoreBoard[persona.code] = {
        code: persona.code,
        total: 0,
        primaryHits: 0,
        extremePoints: 0,
      };
    }

    return scoreBoard;
  }, {});
}

// Counts how many hidden trigger tags were selected during the quiz.
function createHiddenTagCounter(): Record<HiddenTag, number> {
  return {
    sync: 0,
    save: 0,
  };
}

// Locates a question option safely from the question and answer maps.
function findSelectedOption(
  questionsById: Map<string, QuestionDefinition>,
  questionId: string,
  optionId: string,
) {
  const question = questionsById.get(questionId);

  if (!question) {
    return null;
  }

  const option = question.options.find((item) => item.id === optionId);

  if (!option) {
    return null;
  }

  return {
    question,
    option,
  };
}

// Adds score contributions from one selected option into the aggregate scoreboard.
function applyOptionScores(
  scoreBoard: Record<string, ScoreBoardEntry>,
  question: QuestionDefinition,
  option: QuestionDefinition['options'][number],
): void {
  option.scores.forEach((scoreRule) => {
    const entry = scoreBoard[scoreRule.code];

    if (!entry) {
      return;
    }

    entry.total += scoreRule.value;

    if (scoreRule.value === 3) {
      entry.primaryHits += 1;
    }

    if (question.group === 'extreme') {
      entry.extremePoints += scoreRule.value;
    }
  });
}

// Compares two visible personas with the agreed deterministic tiebreak order.
function compareRankedPersonas(
  left: PersonaDefinition,
  right: PersonaDefinition,
  scoreBoard: Record<string, ScoreBoardEntry>,
  personaOrder: Map<string, number>,
): number {
  const leftScore = scoreBoard[left.code];
  const rightScore = scoreBoard[right.code];

  if (leftScore.total !== rightScore.total) {
    return rightScore.total - leftScore.total;
  }

  if (leftScore.primaryHits !== rightScore.primaryHits) {
    return rightScore.primaryHits - leftScore.primaryHits;
  }

  if (leftScore.extremePoints !== rightScore.extremePoints) {
    return rightScore.extremePoints - leftScore.extremePoints;
  }

  return (personaOrder.get(left.code) ?? Number.MAX_SAFE_INTEGER) - (personaOrder.get(right.code) ?? Number.MAX_SAFE_INTEGER);
}

// Sums the current totals for a hidden trio candidate.
function sumTrioScores(scoreBoard: Record<string, ScoreBoardEntry>, trioCodes: string[]): number {
  return trioCodes.reduce((total, code) => total + (scoreBoard[code]?.total ?? 0), 0);
}

// Checks whether every member in a hidden trio has earned a meaningful score.
function hasBalancedTrio(scoreBoard: Record<string, ScoreBoardEntry>, trioCodes: string[]): boolean {
  return trioCodes.every((code) => (scoreBoard[code]?.total ?? 0) >= 3);
}

// Returns the hidden persona code that should override the base winner when thresholds are met.
function detectHiddenPersona(
  personasByCode: Map<string, PersonaDefinition>,
  scoreBoard: Record<string, ScoreBoardEntry>,
  hiddenTagCounter: Record<HiddenTag, number>,
): PersonaDefinition | null {
  const syncTotal = sumTrioScores(scoreBoard, SYNC_CODES);
  const saveTotal = sumTrioScores(scoreBoard, SAVE_CODES);
  const syncReady = hiddenTagCounter.sync >= 4 && syncTotal >= 18 && hasBalancedTrio(scoreBoard, SYNC_CODES);
  const saveReady = hiddenTagCounter.save >= 4 && saveTotal >= 18 && hasBalancedTrio(scoreBoard, SAVE_CODES);

  if (!syncReady && !saveReady) {
    return null;
  }

  if (syncReady && !saveReady) {
    return personasByCode.get('SYNC') ?? null;
  }

  if (saveReady && !syncReady) {
    return personasByCode.get('SAVE') ?? null;
  }

  return syncTotal >= saveTotal ? (personasByCode.get('SYNC') ?? null) : (personasByCode.get('SAVE') ?? null);
}

// Builds the default share copy for a resolved persona result.
function buildShareCopy(persona: PersonaDefinition): string {
  if (persona.shareText) {
    return persona.shareText;
  }

  return `我刚在 PMTI 测出了 ${persona.name}（${persona.code}），这工位味儿也太重了。`;
}

// Resolves the final PMTI result from personas, questions, and recorded answers.
export function resolveQuizResult({ personas, questions, answers }: ResolveQuizInput): QuizResult {
  const visiblePersonas = personas.filter((persona) => !persona.hidden);
  const scoreBoard = createScoreBoard(personas);
  const hiddenTagCounter = createHiddenTagCounter();
  const questionsById = new Map(questions.map((question) => [question.id, question]));
  const personasByCode = new Map(personas.map((persona) => [persona.code, persona]));
  const personaOrder = new Map(visiblePersonas.map((persona, index) => [persona.code, index]));

  Object.entries(answers).forEach(([questionId, optionId]) => {
    const selected = findSelectedOption(questionsById, questionId, optionId);

    if (!selected) {
      return;
    }

    applyOptionScores(scoreBoard, selected.question, selected.option);
    selected.option.hiddenTags.forEach((hiddenTag) => {
      hiddenTagCounter[hiddenTag] += 1;
    });
  });

  const rankedBasePersonas = [...visiblePersonas].sort((left, right) =>
    compareRankedPersonas(left, right, scoreBoard, personaOrder),
  );
  const baseWinner = rankedBasePersonas[0];
  const hiddenTriggered = detectHiddenPersona(personasByCode, scoreBoard, hiddenTagCounter);
  const primaryPersona = hiddenTriggered ?? baseWinner;
  const runnerUpPersona = hiddenTriggered ? baseWinner : (rankedBasePersonas[1] ?? null);

  return {
    primaryPersona,
    runnerUpPersona,
    scoreBoard,
    hiddenTriggered,
    shareCopy: buildShareCopy(primaryPersona),
  };
}