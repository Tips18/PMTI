import { describe, expect, it } from 'vitest';
import { questions } from './questions';

describe('PMTI question bank', () => {
  it('uses the new 28-question set with the expected group distribution', () => {
    expect(questions).toHaveLength(28);
    expect(questions.filter((question) => question.group === 'opening')).toHaveLength(6);
    expect(questions.filter((question) => question.group === 'collaboration')).toHaveLength(8);
    expect(questions.filter((question) => question.group === 'product')).toHaveLength(8);
    expect(questions.filter((question) => question.group === 'extreme')).toHaveLength(6);
  });

  it('matches the replacement prompts provided for each section', () => {
    expect(questions.map((question) => question.prompt)).toEqual([
      '新项目 kickoff，老板刚说完“这个要做成今年重点”。',
      '老板补了一句“整体再高级一点”。',
      '第一次需求评审，场面已经开始发虚。',
      '提测前你看着页面，总觉得还差一口气。',
      '方案刚有雏形，你最先想补的是：',
      '群里消息 99+，离提测还有三天。',
      '研发看完方案后说：“你这需求又变了。”',
      '设计说排不开，测试说也插不进。',
      '老板下午 5 点突然说要加一个“顺手就能做”的需求。',
      '评审会上，研发、运营、老板三个人各说各的。',
      '测试抛来一串边界 case，研发脸已经黑了。',
      '运营半夜来一句：“明天活动就上，文案和流程能不能顺便改下？”',
      '研发说“这个交互实现成本太高，不如砍了”。',
      '线上刚出事故，群里已经开始互相甩锅。',
      '项目拖了两周，所有人都开始装死。',
      '某个按钮点击率很低，你更信哪种判断方式：',
      '一个核心功能还不完整，但市场窗口快关了。',
      '你发现一个小需求背后能顺手牵出整套系统升级。',
      '老板问你“这功能到底有什么战略意义”。',
      '用户吐槽流程麻烦，但内部有人说“这是必要操作”。',
      '你在做新版本范围裁剪时，最容易犯的毛病是：',
      '老板抛来一句：“要有行业领先感。”',
      '新功能上线三天后，群里出现几条负反馈。',
      '复盘时你最容易忍不住强调的是：',
      '如果项目群里只能保留你一句口头禅，你更可能留下：',
      '如果项目只能靠一种力量活下去，你更信：',
      '给你一个没人打扰的整天，你最可能干的事是：',
      '提测前最后半小时，你最像哪句台词：',
    ]);
  });

  it('uses the new kickoff and deadline options verbatim', () => {
    expect(questions[0]?.options.map((option) => option.label)).toEqual([
      '“我先讲讲这事为什么不只是个功能，它可能是下一阶段增长叙事。”',
      '“先把季度位置、里程碑和后面两版路线挂出来，大家才知道今天在干嘛。”',
    ]);
    expect(questions[27]?.options.map((option) => option.label)).toEqual([
      '“等等，我灵魂刚上线，现在补还来得及。”',
      '“算了别分你我了，缺的我先全兜上。”',
    ]);
  });
});