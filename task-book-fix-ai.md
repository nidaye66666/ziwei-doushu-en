# 任务书:AI 解读面板报错框改造

**项目目录**:`D:\claude desktop\projects\ziwei-doushu`(Next.js 16 静态导出站,GitHub Pages 部署)

**背景**:站点右上角 AI 解读面板(Ask 按钮旁)调用 /api/interpret 后端接口,但开源版不含该接口且 GitHub Pages 无后端,现在显示红色报错「Interpretation failed. Please try again later.」。要求把它改成体面的「即将上线」提示,不显示红色报错。

## 任务

1. 在 app/ 与 components/ 下找到 AI 解读面板组件(含文案 "Interpretation failed" 或 "interpret" 相关),定位报错渲染逻辑
2. 改造成:
   - 不再显示红色报错样式
   - 显示中性提示,例如:「AI Interpretation — Coming Soon」+ 一句副文案(如 "Chart reading works fully offline. AI insights are on the way.")
   - 保持现有布局位置和组件结构,只改报错分支的展示
3. 若该面板在无接口时整体不该出现交互入口,可选择隐藏输入框/Ask 按钮,但**排盘主体和其它功能必须原样保留**
4. `npm run build` 必须通过

## 红线
- 不修改 .clog、不改排盘算法/路由/数据结构
- 不 git commit、不 git push(瓦工统一提交)
- 不动 lib/ 目录

## 完成后
报告写到 `D:\claude desktop\projects\ziwei-doushu\task-report-fix-ai.md`:①定位到的组件文件 ②改造方案(隐藏/占位) ③build 结果
