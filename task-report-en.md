# 执行报告：英文界面第一版 — 文案翻译改造

- 执行日期：2026-12-13
- 项目目录：`D:\claude desktop\projects\ziwei-doushu`
- 任务书：`task-book-en.md`（盘点 → 术语表 → 翻译 → build 验证）

---

## ① 盘点文件数 / 文案条数

**盘点范围**：`app/` 与 `components/` 下全部源码文件，另含 README 首页展示文案与 sitemap/SEO meta。

| 目录 | 含用户可见中文的文件数 | 说明 |
|---|---|---|
| `app/` | 15 个源码文件（另 `globals.css` 仅注释含中文） | 16 个页面/配置文件；`robots.ts` 无中文 |
| `components/` | 14 个组件文件 | `ThemeProvider.tsx` 无中文文案 |
| 合计 | **29 个源码文件** | 不含 `lib/`（红线禁改） |

- 含中文的行数合计约 **1,100 行**（app 约 527 行、components 约 586 行），其中约 **516 行**为引号内文案或 JSX 文本节点，其余为代码注释。
- 翻译词典去重后共 **约 690 条中文源文案**（含 JSX 文本、title、meta、aria-label、placeholder、按钮、提示语、AI prompt 模板等）。
- 重点页面：`app/page.tsx`（首页，文案最密集，203 行含中文）、`components/StarDetailPanel.tsx`（170 行）、`components/InsightPanel.tsx`（114 行）、`app/knowledge/[star]/[topic]/page.tsx`（55 行）。

盘点清单按「JSX 文本 / title / description / keywords / aria-label / placeholder / 按钮 / 提示 / AI prompt / 注释（排除）」分类，逐文件核对完成。

## ② 术语表条目数

已新建 `docs/translation-terms.md`：

- **9 个章节**，共 **195 条术语映射**。
- 覆盖：14 主星（14 条）、辅/吉/煞/杂曜（28 条）、宫位（13 条 + 去「宫」简称）、四化（短式 4 + 全式 4）、五行与五行局（10 条）、大限/流年/时辰/干支（约 30 条）、亮度（4 条）、格局名（79 条）、通用界面词（约 30 条）。
- 译名规范：**命理专名用拼音**（沿用项目 `lib/ziwei/shier-shen.ts` 中 `SHIER_SHEN_EN` 的既有口径），普通 UI 词用英文；**一词一译，全站禁用同义词**。
- 配套建立显示层翻译模块 `components/i18n.ts`（置于 `lib/` 之外，遵守红线），提供 `tTerm / tPalace / tGanzhi / tSentence` 及星曜、宫位、四化、格局、五行局等映射，供运行时把引擎返回的中国值翻译成英文，**不改动任何数据结构或算法**。

## ③ 翻译完成度

**已翻译（用户可见界面文案 100% 英文）**

| 页面 / 模块 | 状态 |
|---|---|
| `/` 首页（Hero、功能模块、学习板块、天地人、倪师介绍、合盘入口、CTA、Footer） | ✅ 全量英文 |
| `/chart` 排盘页（含 BirthForm 表单全部标签/错误提示/选项） | ✅ 全量英文 |
| `/heming` 合盘页（双方表单、状态提示、追问、快捷问题） | ✅ 全量英文 |
| `/knowledge` 知识库主页 | ✅ 界面全英文 |
| `/knowledge/[star]/[topic]` SEO 落地页（title/description/JSON-LD/面包屑/CTA/内链） | ✅ 界面与 meta 全英文 |
| `/library`、`/library/search` | ✅ 界面与 meta 全英文 |
| `/library/[book]`、`/library/[book]/[chapter]` | ✅ 界面与 meta 全英文 |
| `/preview` 卷轴预览页 | ✅ 全量英文 |
| `/privacy`、`/terms` | ✅ 全量英文（条款正文逐条翻译） |
| 全站 layout metadata、OG、`sitemap.ts`/`robots.ts` | ✅ 英文（`<html lang="en">`、`locale: en_US`；sitemap/robots 无用户可见中文，仅注释保留中文） |
| README 首页展示文案 | ✅ 英文版 `README.en.md` 已存在且完整覆盖首页展示文案，无需新建；`README.md` 保留为规范中文文档（与仓库语言切换链接一致） |
| 分享卡、卷轴动画、AI 解读面板、名师卡片、格局卡、宫位格 | ✅ 文案与动态标签全英文 |

**保留中文的部分及原因**

1. **`lib/` 下的数据与算法（红线：不删改 `lib/` 任何文件）**
   - 古籍原典正文（`lib/classics/data/*.ts`）、知识库 13 维解读正文（`lib/ziwei/db-analysis.ts`、`lib/seo/knowledge.ts`）、格局条件文本（`lib/ziwei/patterns*.ts`）、名人数据（`lib/ziwei/famous.ts`）等。
   - 处理方式：这些值在**显示层**经 `tSentence()` / `tTerm()` / `tPalace()` / `JU_NAMES` 做**术语级替换**（星曜、宫位、四化、格局名、五行局已英文化），其余中文长文本作为数据内容原样保留，未修改磁盘上的 `lib/` 文件。
2. **代码注释、变量名、API 字段名**：任务书明确要求保持中文，未翻译。
3. **对象键名**（如 `STAR_DETAIL` 的 `'紫微'` 等 Record key）：是与 `lib/` 数据对应的键，不属于用户可见文案，保留中文。
4. **倪师《天纪》原话引用**：`.clog` 授权备注标注该部分为 CC BY-NC-SA 禁商用、翻译时跳过；本次未改写此类原话引用，相关长文本保留中文（界面标题/标签仍为英文）。
5. **`README.md`**：仓库既有的简体中文规范文档，非站点界面；英文版 `README.en.md` 已存在。

翻译过程中未改变任何排盘算法、路由、数据结构、API 字段或 `.clog`；未新增 `lib/` 文件。

## ④ build 结果

- 命令：`npm run build`（Next.js 16.4.6，Turbopack）
- 结果：**成功，退出码 0**
- 关键输出：
  - `✓ Compiled successfully in 3.7s`
  - `✓ Finished TypeScript in 11.4s`
  - `✓ Generating static pages using 15 workers (37/37) in 2.4s`
  - 路由产物：`/`、`/chart`、`/heming`、`/knowledge`、`/knowledge/[star]/[topic]`、`/library`、`/library/search`、`/library/[book]`、`/library/[book]/[chapter]`、`/preview`、`/privacy`、`/terms`、`/robots.txt`、`/sitemap.xml`
- 另执行 `npx tsc --noEmit`：退出码 0，无类型错误。
- 错误摘要：无。
