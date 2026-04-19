import { describe, expect, it } from 'vitest';
import { resolveQuizResult } from './scoring';

const basePersonas = [
  { code: 'MEET', name: '会议鬼', hidden: false },
  { code: 'BRIF', name: '圣意翻译官', hidden: false },
  { code: 'ROAD', name: '蓝图祭司', hidden: false },
  { code: 'COPE', name: '兜底侠', hidden: false },
  { code: 'BUGG', name: '灭火器', hidden: false },
  { code: 'PUSH', name: '催命官', hidden: false },
  { code: 'MVP!', name: '先上派', hidden: false },
  { code: 'DASH', name: '数据香客', hidden: false },
  { code: 'SYNC', name: '共识法王', hidden: true },
  { code: 'SAVE', name: '补天圣手', hidden: true },
];

const syncQuestions = [
  {
    id: 'q1',
    group: 'opening',
    prompt: '老板需求模糊，你先？',
    options: [
      {
        id: 'a',
        label: '先拉会对齐',
        scores: [
          { code: 'MEET', value: 3 },
          { code: 'BRIF', value: 2 },
          { code: 'ROAD', value: 1 },
        ],
        hiddenTags: ['sync'],
      },
      {
        id: 'b',
        label: '直接先做 MVP',
        scores: [{ code: 'MVP!', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'q2',
    group: 'collaboration',
    prompt: '方案争执不下，你会？',
    options: [
      {
        id: 'a',
        label: '先同步口径',
        scores: [
          { code: 'BRIF', value: 3 },
          { code: 'ROAD', value: 2 },
          { code: 'MEET', value: 1 },
        ],
        hiddenTags: ['sync'],
      },
      {
        id: 'b',
        label: '上数据再说',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'q3',
    group: 'extreme',
    prompt: '排期紧张时，你选择？',
    options: [
      {
        id: 'a',
        label: '再做一次共识同步',
        scores: [
          { code: 'ROAD', value: 3 },
          { code: 'MEET', value: 2 },
          { code: 'BRIF', value: 1 },
        ],
        hiddenTags: ['sync'],
      },
      {
        id: 'b',
        label: '自己补锅推进',
        scores: [{ code: 'COPE', value: 3 }],
        hiddenTags: ['save'],
      },
    ],
  },
  {
    id: 'q4',
    group: 'extreme',
    prompt: '团队犹豫不决时，你说？',
    options: [
      {
        id: 'a',
        label: '我们再统一一轮认知',
        scores: [
          { code: 'MEET', value: 3 },
          { code: 'ROAD', value: 2 },
          { code: 'BRIF', value: 1 },
        ],
        hiddenTags: ['sync'],
      },
      {
        id: 'b',
        label: '先发版补救',
        scores: [{ code: 'BUGG', value: 3 }],
        hiddenTags: ['save'],
      },
    ],
  },
];

const saveQuestions = [
  {
    id: 's1',
    group: 'collaboration',
    prompt: '线上冒烟，你先？',
    options: [
      {
        id: 'a',
        label: '我先救火',
        scores: [
          { code: 'BUGG', value: 3 },
          { code: 'COPE', value: 2 },
          { code: 'PUSH', value: 1 },
        ],
        hiddenTags: ['save'],
      },
      {
        id: 'b',
        label: '先补会议信息',
        scores: [{ code: 'MEET', value: 3 }],
        hiddenTags: ['sync'],
      },
    ],
  },
  {
    id: 's2',
    group: 'product',
    prompt: '没人接需求尾巴时，你会？',
    options: [
      {
        id: 'a',
        label: '我来兜底收尾',
        scores: [
          { code: 'COPE', value: 3 },
          { code: 'PUSH', value: 2 },
          { code: 'BUGG', value: 1 },
        ],
        hiddenTags: ['save'],
      },
      {
        id: 'b',
        label: '还是先想长期路线',
        scores: [{ code: 'ROAD', value: 3 }],
        hiddenTags: ['sync'],
      },
    ],
  },
  {
    id: 's3',
    group: 'extreme',
    prompt: '提测前 30 分钟缺东西时？',
    options: [
      {
        id: 'a',
        label: '我先补齐再说',
        scores: [
          { code: 'PUSH', value: 3 },
          { code: 'BUGG', value: 2 },
          { code: 'COPE', value: 1 },
        ],
        hiddenTags: ['save'],
      },
      {
        id: 'b',
        label: '先对齐风险口径',
        scores: [{ code: 'BRIF', value: 3 }],
        hiddenTags: ['sync'],
      },
    ],
  },
  {
    id: 's4',
    group: 'extreme',
    prompt: '同事都在互相甩锅时？',
    options: [
      {
        id: 'a',
        label: '锅先给我，我来补洞',
        scores: [
          { code: 'COPE', value: 3 },
          { code: 'PUSH', value: 2 },
          { code: 'BUGG', value: 1 },
        ],
        hiddenTags: ['save'],
      },
      {
        id: 'b',
        label: '我们再开一个同步会',
        scores: [{ code: 'MEET', value: 3 }],
        hiddenTags: ['sync'],
      },
    ],
  },
];

const tieBreakerQuestions = [
  {
    id: 't1',
    group: 'opening',
    prompt: '问题不清时？',
    options: [
      {
        id: 'a',
        label: '先写个能上的版本',
        scores: [{ code: 'MVP!', value: 3 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '先看数据',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 't2',
    group: 'product',
    prompt: '方案争议时？',
    options: [
      {
        id: 'a',
        label: '先上线再收反馈',
        scores: [
          { code: 'MVP!', value: 2 },
          { code: 'DASH', value: 1 },
        ],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '先补报表',
        scores: [
          { code: 'DASH', value: 2 },
          { code: 'MVP!', value: 1 },
        ],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 't3',
    group: 'extreme',
    prompt: '今晚必须做决定时？',
    options: [
      {
        id: 'a',
        label: '先开船',
        scores: [{ code: 'MVP!', value: 2 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '继续看数',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
];

const primaryHitTieQuestions = [
  {
    id: 'p1',
    group: 'opening',
    prompt: '老板催方向时？',
    options: [
      {
        id: 'a',
        label: '先活下来',
        scores: [{ code: 'MVP!', value: 3 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '先补看板',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'p2',
    group: 'product',
    prompt: '需求争议时？',
    options: [
      {
        id: 'a',
        label: '还是上数',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '还是先上',
        scores: [{ code: 'MVP!', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'p3',
    group: 'product',
    prompt: '小问题先怎么处理？',
    options: [
      {
        id: 'a',
        label: '补一点数据口径',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '顺手发掉',
        scores: [{ code: 'MVP!', value: 2 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'p4',
    group: 'extreme',
    prompt: '最后半小时谁先出手？',
    options: [
      {
        id: 'a',
        label: '我先把按钮放出来',
        scores: [{ code: 'MVP!', value: 2 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '我先把报表补上',
        scores: [{ code: 'DASH', value: 2 }],
        hiddenTags: [],
      },
    ],
  },
  {
    id: 'p5',
    group: 'product',
    prompt: '收尾小修先怎么做？',
    options: [
      {
        id: 'a',
        label: '先把能发的发掉',
        scores: [{ code: 'MVP!', value: 1 }],
        hiddenTags: [],
      },
      {
        id: 'b',
        label: '先把口径再看一遍',
        scores: [{ code: 'DASH', value: 3 }],
        hiddenTags: [],
      },
    ],
  },
];

// Creates a complete answer map for a question list.
function buildAnswerMap(questions: typeof syncQuestions, optionId: string): Record<string, string> {
  return Object.fromEntries(questions.map((question) => [question.id, optionId]));
}

describe('resolveQuizResult', () => {
  it('returns the highest-scoring regular persona and the runner-up', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: tieBreakerQuestions,
      answers: {
        t1: 'a',
        t2: 'a',
        t3: 'b',
      },
    });

    expect(result.primaryPersona.code).toBe('MVP!');
    expect(result.runnerUpPersona?.code).toBe('DASH');
    expect(result.hiddenTriggered).toBeNull();
  });

  it('uses primary hits before extreme points when totals tie', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: primaryHitTieQuestions,
      answers: {
        p1: 'a',
        p2: 'a',
        p3: 'a',
        p4: 'a',
        p5: 'a',
      },
    });

    expect(result.scoreBoard['MVP!'].total).toBe(result.scoreBoard.DASH.total);
    expect(result.primaryPersona.code).toBe('DASH');
  });

  it('promotes SYNC when the consensus trio and sync tags are heavily selected', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: syncQuestions,
      answers: buildAnswerMap(syncQuestions, 'a'),
    });

    expect(result.primaryPersona.code).toBe('SYNC');
    expect(result.hiddenTriggered?.code).toBe('SYNC');
    expect(result.runnerUpPersona?.code).toBe('MEET');
  });

  it('promotes SAVE when the rescue trio and save tags are heavily selected', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: saveQuestions,
      answers: buildAnswerMap(saveQuestions, 'a'),
    });

    expect(result.primaryPersona.code).toBe('SAVE');
    expect(result.hiddenTriggered?.code).toBe('SAVE');
    expect(result.runnerUpPersona?.code).toBe('COPE');
  });

  it('does not trigger hidden personas without enough matching signals', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: syncQuestions,
      answers: {
        q1: 'a',
        q2: 'a',
        q3: 'b',
        q4: 'b',
      },
    });

    expect(result.hiddenTriggered).toBeNull();
    expect(result.primaryPersona.hidden).toBe(false);
  });

  it('builds a share copy that includes the final persona name', () => {
    const result = resolveQuizResult({
      personas: basePersonas,
      questions: saveQuestions,
      answers: buildAnswerMap(saveQuestions, 'a'),
    });

    expect(result.shareCopy).toContain('补天圣手');
    expect(result.shareCopy).toContain('PMTI');
  });
});