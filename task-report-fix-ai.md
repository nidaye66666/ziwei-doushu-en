# 任务报告：AI 解读面板报错框改造

执行日期：2026-12-13

## ① 定位到的组件文件

**主目标（实际渲染、产生红色报错的组件）**：`components/InsightPanel.tsx`

- 由 `app/chart/page.tsx:5` 引入、`app/chart/page.tsx:57` 渲染，位于排盘区右侧 380px 栏，带 “Ask” 按钮。
- 报错来源：`streamResponse()` 向 `/api/interpret` 发 POST（`InsightPanel.tsx:274`），开源版/GitHub Pages 静态站无该接口 → 返回 404 → catch 分支把 `Interpretation failed. Please try again later.` 作为 assistant 消息写入消息列表并渲染（`原 :310`），即页面上看到的红色报错。
- 页面挂载时 `useEffect` 自动发送 overview 提示（`原 :207-211`），因此一进命盘页就会触发该报错；选宫位、选四化、点 topic、Ask 按钮都会再次触发。

**另一处同类文案（非本次渲染目标）**：`components/ChatPanel.tsx:86`（`Interpretation failed. Check your API configuration or try again later.`）。全仓检索确认该组件**未被任何 app/ 或 components/ 文件引用**，属死代码，线上不可见，故按“只改报错分支、排盘主体和其它功能原样保留”的要求未改动。

## ② 改造方案（隐藏 + 占位）

在 `components/InsightPanel.tsx` 内改动，未触碰 `lib/`、未改排盘算法/路由/数据结构、未改 `.clog`、未 commit/push：

1. 新增 `comingSoon` 状态（`useState(true)`，初值为 true）与 `comingSoonRef`。开源/静态构建无 AI 后端，因此面板默认即为 Coming Soon；如日后接入后端，把初值改为 false 即可恢复原交互。
2. 报错分支（`catch`）不再向消息列表写入错误文案，而是保持占位状态（`InsightPanel.tsx:311-317`）。
3. 消息区新增中性占位：金色 `✦` 图标 + 标题 **“AI Interpretation — Coming Soon”** + 副文案 **“Chart reading works fully offline. AI insights are on the way.”**（`InsightPanel.tsx:379-390`）。无红色样式、无错误提示。
4. 隐藏失效的交互入口：topic 按钮行与输入框/Ask 按钮行在 `comingSoon` 时以 `display:none` 隐藏（`InsightPanel.tsx:354`、`:449`）；`sendMessage()` 增加 `comingSoonRef` 守卫，彻底不再发起无效请求（`InsightPanel.tsx:325`）。
5. 外层容器（`card-glass`、高度、`h-[min(44rem,80dvh)]`）与组件签名保持不变，`app/chart/page.tsx` 无需修改；ChartBoard 排盘主体与选宫/切换等功能原样保留。

效果：进入命盘页右侧直接显示体面的「即将上线」提示，不再出现红色报错或无效 Ask 交互。

## ③ build 结果

`npm run build`（Next.js 16.4.6，Turbopack）：**通过**

- Compiled successfully（1433ms）
- TypeScript 检查通过（3.1s）
- 静态页面生成 38/38 成功（含 `/chart`）
- 退出码 0，无报错

产物校验：`out/` 中可检索到 “AI Interpretation” 文案，且 `out/` 中已无 “Interpretation failed” 字样。
