# PMTI 技术细节文档

## 1. 工程概览

项目采用 `React + Vite + TypeScript` 构建，测试使用 `Vitest + Testing Library`。整个站点为纯前端实现，不依赖后端接口，题库、评分、本地存储与海报导出都在浏览器内完成。

## 2. 核心目录

- `src/content/personas.ts`：16 个人格定义，包含 14 个基础人格和 2 个隐藏人格。
- `src/content/questions.ts`：28 道题的题库定义。
- `src/content/site.ts`：首页方法说明、FAQ 与测试说明文案。
- `src/lib/scoring.ts`：结果计算、隐藏人格判定、分享文案生成。
- `src/lib/storage.ts`：会话创建、读取、持久化与恢复。
- `src/lib/poster.ts`：基于 `html-to-image` 的 PNG 导出。
- `src/components/*.tsx`：公告条、导航、首页 section 容器、结果横幅、人格详情等共享展示组件。
- `src/pages/*.tsx`：首页、答题页、结果页、人格总览页、人格详情页与旧图鉴重定向页。
- `src/assets/posters/`：每个人格对应一张静态 SVG 海报插图。

## 3. 路由与页面职责

### `/`

首页，采用长信息流结构，负责承接世界观、测试说明、公开人格预览与 FAQ。

### `/quiz`

答题页。页面初始化时通过 `ensureActiveQuizSession()` 恢复本地会话，如果不存在会话或上一次已经完成，则自动创建新会话。

### `/result`

结果页。通过 `loadQuizSession()` 读取本地已完成会话；如果没有已完成会话，则返回首页。页面由 `ResultBanner + PosterCard + TypeProfile` 组成。

### `/types`

公开人格总览页，只展示 `publicPersonas`。

### `/types/:code`

公开人格详情页，根据 `code` 查找人格数据并复用 `TypeProfile` 组件；隐藏人格和未知编码都会重定向回 `/types`。

### `/atlas`

兼容旧入口，直接重定向到 `/types`。

## 4. 展示层组件

### `AnnouncementBar`

首页、人格页、结果页顶部的轻量公告条。

### `SiteHeader`

全站统一导航，提供首页、答题、类型总览和锚点入口。

### `HeroSection`

首页首屏，包含主标题、说明文案和主 CTA。

### `InfoSection`

首页通用 section 容器，统一方法说明、关于测试和 FAQ 的标题结构。

### `TypeCard`

人格卡片组件，首页预览与 `/types` 总览页复用。

### `TypeProfile`

人格详情主体，`/types/:code` 与 `/result` 共用。

### `ResultBanner`

结果页顶部横幅，承载结果标题、差点测成谁、隐藏人格提示和分享动作。

### `QuizShell`

答题页浅色布局容器，统一题号、进度条、题目和双选按钮。

### `PosterCard`

结果页次级分享模块，保留静态英雄图 + 文本叠字的海报导出方案。

## 5. 类型设计

### `PersonaDefinition`

关键字段：

- `code`
- `name`
- `hidden`
- `headline`
- `oneLiner`
- `description`
- `catchphrases`
- `strengths`
- `risks`
- `bestWith`
- `worstWith`
- `shareText`
- `posterTheme`
- `posterAsset`

### `QuestionDefinition`

关键字段：

- `id`
- `group`
- `prompt`
- `options`

### `QuestionOption`

关键字段：

- `id`
- `label`
- `scores`
- `hiddenTags`

### `QuizSession`

关键字段：

- `version`
- `answers`
- `startedAt`
- `completedAt`
- `resultCode`

## 6. 评分实现

### 基础加权

`questions.ts` 中每个选项通过 `createScores(primaryCode)` 生成三段加权：

- 主人格：3 分
- 副人格：2 分
- 弱相关人格：1 分

### 人格曝光分布

新版题库仍维持 14 个基础人格的广覆盖。当前 56 个选项中，`LOOP` 与 `DDL!` 各出现 3 次主加分，其他基础人格均出现 4 次或以上。

### 排名规则

`resolveQuizResult()` 的基础排名顺序：

1. `total`
2. `primaryHits`
3. `extremePoints`
4. 人格定义顺序

### 隐藏人格判定

#### `SYNC`

- 标签 `sync >= 4`
- `MEET + BRIF + ROAD` 总分 `>= 18`
- 三者都至少获得 3 分

#### `SAVE`

- 标签 `save >= 4`
- `COPE + BUGG + PUSH` 总分 `>= 18`
- 三者都至少获得 3 分

当两个隐藏人格同时满足时，比较三人格总分，分高者获胜。

## 7. 本地存储

### 存储键

- `QUIZ_STORAGE_KEY = pmti-session/v1`
- `QUIZ_SESSION_VERSION = pmti-v1`

### 会话流程

- `createEmptyQuizSession()`：创建空会话
- `startNewQuizSession()`：创建并持久化新会话
- `ensureActiveQuizSession()`：恢复进行中会话或新建
- `recordQuizAnswer()`：记录单题答案并持久化
- `completeQuizSession()`：标记完成并写入结果码
- `getCurrentQuestionIndex()`：根据标准题序找到下一题

## 8. 海报导出

结果页通过 `PosterCard` 组件渲染可截图海报，`downloadPoster()` 使用 `html-to-image` 将 DOM 节点转成 PNG。静态海报底图为本地 SVG，因此不依赖运行时图像生成服务。

## 9. 测试策略

### 单元测试

`src/lib/scoring.test.ts` 覆盖：

- 普通最高分判定
- 同分 tie-break
- `SYNC` 隐藏人格触发
- `SAVE` 隐藏人格触发
- 不误触发隐藏人格
- 分享文案包含最终人格

### 内容测试

`src/content/questions.test.ts` 覆盖：

- 28 题总数与四组题量
- 新版 28 题 prompt 替换是否完整
- 开场题和死线题的关键选项文案是否已更新

### 集成测试

`src/App.test.tsx` 覆盖：

- 首页显示新标题、方法说明、FAQ 和人格总览入口
- `/quiz` 能完成 28 题并进入 `/result`
- 从本地存储恢复答题进度
- 没有已完成会话时访问 `/result` 自动回首页
- `/types` 不展示隐藏人格
- `/types/:code` 能正确渲染公开人格详情
- `/atlas` 自动重定向到 `/types`