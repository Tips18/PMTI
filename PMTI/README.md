# PMTI

PMTI 是一个仿照 SBTI 产品骨架制作的娱乐向产品经理人格测试站。项目使用 `React + Vite + TypeScript` 构建，提供长信息流首页、28 题答题流程、结果详情页、公开人格总览与人格详情页，以及本地导出人格海报的能力。

## 功能概览

- `首页`：浅色信息站结构，包含公告条、导航、主首屏、PMTI 方法说明、关于测试、公开人格预览与 FAQ。
- `答题页`：共 28 题，分为开局判断、协作冲突、产品判断、极端倾向四组，一题一屏双选。
- `结果页`：本地计算人格结果，展示结果横幅、差点测成谁、隐藏人格提示、人格详情与海报导出按钮。
- `人格总览`：只公开 14 种基础人格，不暴露 2 个隐藏人格。
- `人格详情`：每种公开人格都可单独查看完整介绍、口头禅、优势、风险和搭配关系。
- `隐藏人格`：`SYNC｜共识法王` 与 `SAVE｜补天圣手` 通过特定组合和标签阈值触发。

## 技术栈

- React 18
- React Router DOM 6
- Vite 5
- Vitest + Testing Library
- `html-to-image` 导出结果海报

## 本地运行

```bash
npm install
npm run dev
```

开发服务器默认由 Vite 启动。

## 构建与测试

```bash
npm test
npm run build
```

## 项目结构

```text
src/
  assets/posters/      静态人格海报 SVG
  components/          共享展示组件与结果模块
  content/             人格定义、题库、首页说明内容
  lib/                 评分、存储、海报导出等逻辑
  pages/               首页、答题、结果、人格总览、人格详情、旧图鉴重定向
  test/                Vitest 测试初始化
  types/               公共类型定义
```

## 路由说明

- `/`：长信息流首页
- `/quiz`：答题流程
- `/result`：结果页，没有已完成会话时自动回首页
- `/types`：公开人格总览
- `/types/:code`：公开人格详情
- `/atlas`：旧图鉴地址，自动重定向到 `/types`

## 前端结构摘要

- `AnnouncementBar`：顶部公告条
- `SiteHeader`：极简导航
- `HeroSection`：首页首屏
- `InfoSection`：首页文档式说明模块容器
- `TypeCard`：人格预览卡，首页与总览页复用
- `TypeProfile`：人格详情主体，详情页与结果页复用
- `ResultBanner`：结果页顶部动作区
- `QuizShell`：浅色答题容器
- `PosterCard`：结果页次级分享模块

## 评分规则摘要

- 每个选项固定为 `主人格 3 分 + 副人格 2 分 + 弱相关人格 1 分`。
- 新版 28 题会尽量均衡覆盖 14 个基础人格；当前题库中 `LOOP` 与 `DDL!` 各有 3 次主加分，其余基础人格为 4 次或以上。
- 常规结果按 `总分 -> 主命中次数 -> 极端题得分 -> 预设顺序` 排名。
- 隐藏人格不参与普通排名，只在满足标签数和三人格总分阈值时覆盖普通结果。

## 文档

- [产品文档](docs/product/pmti-product.md)
- [技术细节文档](docs/technical/pmti-technical.md)