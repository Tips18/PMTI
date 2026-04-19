export interface MethodSection {
  title: string;
  description: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export const methodSections: MethodSection[] = [
  {
    title: '开局判断',
    description: '看你在需求模糊、老板一句话、方向还未成形时，第一反应会先抓愿景、翻译口径，还是直接催人进场。',
  },
  {
    title: '协作冲突',
    description: '看你面对延期、返工、救火和跨团队阻塞时，更像会议组织者、推进者，还是那个自动跳出来兜底的人。',
  },
  {
    title: '产品判断',
    description: '看你遇到体验、范围、数据和上线时，到底更相信用户、文档、报表，还是先把船开出去。',
  },
  {
    title: '极端倾向',
    description: '故意把场景推到更极端的位置，用来识别你最容易放大的工作习惯，以及隐藏人格是否会被触发。',
  },
];

export const aboutPoints: string[] = [
  'PMTI 是娱乐向测试，不是能力排名，也不代表真实绩效结论。',
  '结果更像一张工作方式快照，反映你在高频项目场景里的典型反应。',
  '28 道题全部在前端本地计算，不需要登录，也不会上传答题数据。',
  '隐藏人格来自特定组合倾向，只有在极端路径明显时才会出现。',
];

export const faqEntries: FAQEntry[] = [
  {
    question: 'PMTI 和 MBTI 有什么关系？',
    answer: '没有学术映射关系。PMTI 只是借用了熟悉的测试壳子，把内容改写成产品经理职场场景。',
  },
  {
    question: '为什么我测出来的人格听起来很夸张？',
    answer: '因为结果不是在描述你的一生，而是在放大你在项目现场最有辨识度的一面。',
  },
  {
    question: '结果是怎么计算出来的？',
    answer: '每个选项都会给 1 到 3 个基础人格加权计分，最后按总分、主命中次数和极端题得分决出结果。',
  },
  {
    question: '为什么会出现隐藏人格？',
    answer: '当“对齐同步”或“救火兜底”这类倾向被连续放大，系统会判定你已经跨过普通人格阈值，触发彩蛋结果。',
  },
  {
    question: '同一个人多测几次会一样吗？',
    answer: '不一定。PMTI 测的是你在具体项目语境下的反应，所以不同阶段和不同代入方式都可能导致结果轻微漂移。',
  },
  {
    question: '这个测试适合谁？',
    answer: '适合做产品、经常跟产品合作，或者已经被产品经理语录折磨出工位 PTSD 的人。',
  },
];