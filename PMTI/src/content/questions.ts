import type { HiddenTag, QuestionDefinition } from '../types/quiz';

const secondaryPersonaMap: Record<string, [string, string]> = {
  PPTA: ['ROAD', 'BRIF'],
  TODO: ['USER', 'LOOP'],
  MEET: ['BRIF', 'ROAD'],
  'PRD!': ['LOOP', 'DASH'],
  USER: ['TODO', 'COPE'],
  BRIF: ['ROAD', 'MEET'],
  LOOP: ['PRD!', 'TODO'],
  'DDL!': ['BUGG', 'MVP!'],
  DASH: ['USER', 'PRD!'],
  BUGG: ['COPE', 'PUSH'],
  PUSH: ['BUGG', 'DDL!'],
  'MVP!': ['DDL!', 'BUGG'],
  ROAD: ['PPTA', 'BRIF'],
  COPE: ['BUGG', 'PUSH'],
};

const hiddenTagMap: Partial<Record<string, HiddenTag[]>> = {
  MEET: ['sync'],
  BRIF: ['sync'],
  ROAD: ['sync'],
  BUGG: ['save'],
  PUSH: ['save'],
  COPE: ['save'],
};

const questionBlueprints = [
  {
    id: 'q01',
    group: 'opening',
    prompt: '新项目 kickoff，老板刚说完“这个要做成今年重点”。',
    options: [
      { id: 'a', label: '“我先讲讲这事为什么不只是个功能，它可能是下一阶段增长叙事。”', primary: 'PPTA' },
      { id: 'b', label: '“先把季度位置、里程碑和后面两版路线挂出来，大家才知道今天在干嘛。”', primary: 'ROAD' },
    ],
  },
  {
    id: 'q02',
    group: 'opening',
    prompt: '老板补了一句“整体再高级一点”。',
    options: [
      { id: 'a', label: '“收到，我来把这句圣意翻译成页面、字段、状态和排期。”', primary: 'BRIF' },
      { id: 'b', label: '“先别急着高级，我先补一轮用户视角，不然最后只会高级给自己看。”', primary: 'USER' },
    ],
  },
  {
    id: 'q03',
    group: 'opening',
    prompt: '第一次需求评审，场面已经开始发虚。',
    options: [
      { id: 'a', label: '“先别散，我再拉个会把认知对齐完，不然今天谁都别想回去。”', primary: 'MEET' },
      { id: 'b', label: '“我今晚补版完整 PRD，主流程、异常流、埋点一次写透。”', primary: 'PRD!' },
    ],
  },
  {
    id: 'q04',
    group: 'opening',
    prompt: '提测前你看着页面，总觉得还差一口气。',
    options: [
      { id: 'a', label: '“就再改一个小点，真的是最后一个小点。”', primary: 'LOOP' },
      { id: 'b', label: '“先提，能活最重要，审美等活下来再说。”', primary: 'MVP!' },
    ],
  },
  {
    id: 'q05',
    group: 'opening',
    prompt: '方案刚有雏形，你最先想补的是：',
    options: [
      { id: 'a', label: '“先把数据口径和漏斗埋了，不然大家后面只能靠感觉吵架。”', primary: 'DASH' },
      { id: 'b', label: '“顺手把周边链路也补了吧，不然这个功能上线了还是半残。”', primary: 'TODO' },
    ],
  },
  {
    id: 'q06',
    group: 'opening',
    prompt: '群里消息 99+，离提测还有三天。',
    options: [
      { id: 'a', label: '“我先把关键依赖一个个催出来，别等它们发酵成事故。”', primary: 'PUSH' },
      { id: 'b', label: '“三天很久，等真到提测前半小时我灵魂会自己上线。”', primary: 'DDL!' },
    ],
  },
  {
    id: 'q07',
    group: 'collaboration',
    prompt: '研发看完方案后说：“你这需求又变了。”',
    options: [
      { id: 'a', label: '“变得对，总比稳定地错强。这个地方再顺一下才完整。”', primary: 'LOOP' },
      { id: 'b', label: '“别吵了，我把变更原因、影响范围和兜底方案补齐，你们继续。”', primary: 'COPE' },
    ],
  },
  {
    id: 'q08',
    group: 'collaboration',
    prompt: '设计说排不开，测试说也插不进。',
    options: [
      { id: 'a', label: '“我不听解释，我只看时间点，谁卡住我就盯谁。”', primary: 'PUSH' },
      { id: 'b', label: '“先把最危险那段救出来，其他口子我边跑边补。”', primary: 'BUGG' },
    ],
  },
  {
    id: 'q09',
    group: 'collaboration',
    prompt: '老板下午 5 点突然说要加一个“顺手就能做”的需求。',
    options: [
      { id: 'a', label: '“我先把这句抽象话拆成明确范围，至少别让大家各自理解。”', primary: 'BRIF' },
      { id: 'b', label: '“先别问工作量，我得先把这事讲成一个值得做的故事。”', primary: 'PPTA' },
    ],
  },
  {
    id: 'q10',
    group: 'collaboration',
    prompt: '评审会上，研发、运营、老板三个人各说各的。',
    options: [
      { id: 'a', label: '“先拉个二次对齐会，把分歧单独拎出来逐个同步。”', primary: 'MEET' },
      { id: 'b', label: '“别绕，我现在把老板那句话翻成人话版本，大家按这个收敛。”', primary: 'BRIF' },
    ],
  },
  {
    id: 'q11',
    group: 'collaboration',
    prompt: '测试抛来一串边界 case，研发脸已经黑了。',
    options: [
      { id: 'a', label: '“都要补进文档，异常流没写到就不算设计完。”', primary: 'PRD!' },
      { id: 'b', label: '“能挡上线的先修，剩下的列后续，版本先活着。”', primary: 'MVP!' },
    ],
  },
  {
    id: 'q12',
    group: 'collaboration',
    prompt: '运营半夜来一句：“明天活动就上，文案和流程能不能顺便改下？”',
    options: [
      { id: 'a', label: '“行，我先把缺的补上，最怕半套东西明天一起翻车。”', primary: 'COPE' },
      { id: 'b', label: '“没事，明早最后一小时我统一起死回生。”', primary: 'DDL!' },
    ],
  },
  {
    id: 'q13',
    group: 'collaboration',
    prompt: '研发说“这个交互实现成本太高，不如砍了”。',
    options: [
      { id: 'a', label: '“那就砍到能上线，先让用户点到再说。”', primary: 'MVP!' },
      { id: 'b', label: '“不行，这里再抠一下，不然前面都白做。”', primary: 'LOOP' },
    ],
  },
  {
    id: 'q14',
    group: 'collaboration',
    prompt: '线上刚出事故，群里已经开始互相甩锅。',
    options: [
      { id: 'a', label: '“先止血，谁能回滚、谁能补开关，现在就定。”', primary: 'BUGG' },
      { id: 'b', label: '“先看数据和异常路径，别靠群情激愤定位问题。”', primary: 'DASH' },
    ],
  },
  {
    id: 'q15',
    group: 'product',
    prompt: '项目拖了两周，所有人都开始装死。',
    options: [
      { id: 'a', label: '“我今天就把每个依赖的时间点敲出来，谁晚谁解释。”', primary: 'PUSH' },
      { id: 'b', label: '“这样吧，我们开个进度同步会，把拖延重新组织成秩序。”', primary: 'MEET' },
    ],
  },
  {
    id: 'q16',
    group: 'product',
    prompt: '某个按钮点击率很低，你更信哪种判断方式：',
    options: [
      { id: 'a', label: '“先拉漏斗、分层、样本量，别拿体感装洞察。”', primary: 'DASH' },
      { id: 'b', label: '“先看第一次用的人是不是根本没看懂，用户不欠我们理解力。”', primary: 'USER' },
    ],
  },
  {
    id: 'q17',
    group: 'product',
    prompt: '一个核心功能还不完整，但市场窗口快关了。',
    options: [
      { id: 'a', label: '“先上可用版，哪怕只有一颗能点的按钮。”', primary: 'MVP!' },
      { id: 'b', label: '“再补一版长期路线，不然这功能活着也没未来。”', primary: 'ROAD' },
    ],
  },
  {
    id: 'q18',
    group: 'product',
    prompt: '你发现一个小需求背后能顺手牵出整套系统升级。',
    options: [
      { id: 'a', label: '“既然都动了，不如把整条链路一起超度。”', primary: 'TODO' },
      { id: 'b', label: '“今天先把眼前这个洞补上，别让项目继续漏风。”', primary: 'COPE' },
    ],
  },
  {
    id: 'q19',
    group: 'product',
    prompt: '老板问你“这功能到底有什么战略意义”。',
    options: [
      { id: 'a', label: '“我给你接到季度路线、北极星和明年节奏里。”', primary: 'ROAD' },
      { id: 'b', label: '“我给你翻译成今年能落的结果，不讲玄学讲动作。”', primary: 'BRIF' },
    ],
  },
  {
    id: 'q20',
    group: 'product',
    prompt: '用户吐槽流程麻烦，但内部有人说“这是必要操作”。',
    options: [
      { id: 'a', label: '“如果普通人会卡住，那这就不是用户的问题。”', primary: 'USER' },
      { id: 'b', label: '“先拿数据证明确实卡，再决定要不要动大手术。”', primary: 'DASH' },
    ],
  },
  {
    id: 'q21',
    group: 'product',
    prompt: '你在做新版本范围裁剪时，最容易犯的毛病是：',
    options: [
      { id: 'a', label: '“边界条件也得补、埋点也得补、备注也得补，不然我不踏实。”', primary: 'PRD!' },
      { id: 'b', label: '“都做到这了，把相邻两个模块一起升个级也不过分吧。”', primary: 'TODO' },
    ],
  },
  {
    id: 'q22',
    group: 'product',
    prompt: '老板抛来一句：“要有行业领先感。”',
    options: [
      { id: 'a', label: '“我先拆成体验层、功能层、表达层，各自对应什么动作。”', primary: 'BRIF' },
      { id: 'b', label: '“我先讲清楚这事为什么会成为下一阶段的叙事抓手。”', primary: 'PPTA' },
    ],
  },
  {
    id: 'q23',
    group: 'extreme',
    prompt: '新功能上线三天后，群里出现几条负反馈。',
    options: [
      { id: 'a', label: '“先看数据，确认是个别叫声大还是普遍真有坑。”', primary: 'DASH' },
      { id: 'b', label: '“先把现场顶住，能热修热修，别让小坑烧成群事故。”', primary: 'BUGG' },
    ],
  },
  {
    id: 'q24',
    group: 'extreme',
    prompt: '复盘时你最容易忍不住强调的是：',
    options: [
      { id: 'a', label: '“这次虽然做得累，但至少我们把故事讲到了未来。”', primary: 'PPTA' },
      { id: 'b', label: '“这次最值钱的是我们终于替不会说话的用户挨了一刀。”', primary: 'USER' },
    ],
  },
  {
    id: 'q25',
    group: 'extreme',
    prompt: '如果项目群里只能保留你一句口头禅，你更可能留下：',
    options: [
      { id: 'a', label: '“再拉个会，我们把这事彻底对齐。”', primary: 'MEET' },
      { id: 'b', label: '“我先补文档，你们别在空气里开发。”', primary: 'PRD!' },
    ],
  },
  {
    id: 'q26',
    group: 'extreme',
    prompt: '如果项目只能靠一种力量活下去，你更信：',
    options: [
      { id: 'a', label: '“一顿猛催，所有人都会被 deadline 教做人。”', primary: 'PUSH' },
      { id: 'b', label: '“出事别怕，先救火，救完再说谁点的。”', primary: 'BUGG' },
    ],
  },
  {
    id: 'q27',
    group: 'extreme',
    prompt: '给你一个没人打扰的整天，你最可能干的事是：',
    options: [
      { id: 'a', label: '“把明后两个季度的路线、命名和故事一次铺完。”', primary: 'ROAD' },
      { id: 'b', label: '“把 backlog 从 20 条扩写成 80 条，顺手替世界还愿。”', primary: 'TODO' },
    ],
  },
  {
    id: 'q28',
    group: 'extreme',
    prompt: '提测前最后半小时，你最像哪句台词：',
    options: [
      { id: 'a', label: '“等等，我灵魂刚上线，现在补还来得及。”', primary: 'DDL!' },
      { id: 'b', label: '“算了别分你我了，缺的我先全兜上。”', primary: 'COPE' },
    ],
  },
] as const;

// Builds the weighted score list for a single persona-first option.
function createScores(primaryCode: string) {
  const [secondaryCode, tertiaryCode] = secondaryPersonaMap[primaryCode];

  return [
    { code: primaryCode, value: 3 as const },
    { code: secondaryCode, value: 2 as const },
    { code: tertiaryCode, value: 1 as const },
  ];
}

// Returns hidden trigger tags for personas that feed a hidden archetype.
function createHiddenTags(primaryCode: string): HiddenTag[] {
  return hiddenTagMap[primaryCode] ?? [];
}

// Expands a compact blueprint into the final question data structure.
function createQuestionDefinition(
  blueprint: (typeof questionBlueprints)[number],
): QuestionDefinition {
  return {
    id: blueprint.id,
    group: blueprint.group,
    prompt: blueprint.prompt,
    options: blueprint.options.map((option) => ({
      id: option.id,
      label: option.label,
      scores: createScores(option.primary),
      hiddenTags: createHiddenTags(option.primary),
    })),
  };
}

export const questions: QuestionDefinition[] = questionBlueprints.map(createQuestionDefinition);