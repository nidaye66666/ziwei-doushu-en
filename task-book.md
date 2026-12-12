# 任务书:紫微斗数英文站 — 源码获取与构建验证

**项目目录**:`D:\claude desktop\projects\ziwei-doushu`(已存在,内含 `.clog` 文件——**禁止修改/删除 .clog**)

**背景**:上游开源项目 Renhuai123/ziwei-doushu(紫微斗数排盘引擎,Next.js 16 + React 19 + iztro 库,MIT 协议),已 fork 到 GitHub 账号 nidaye66666 名下(仓库 `nidaye66666/ziwei-doushu`)。本机 gh CLI 已登录 nidaye66666,gh api 可用。

## 任务(按序执行)

### 1. 获取源码到项目目录
- GitHub 直连已失败(git clone 报 443 reset / flush after ref listing 失败),**不要重试直连**
- 优先通道(gh api 可达):
  ```
  cd "D:\claude desktop\projects\ziwei-doushu"
  gh api repos/nidaye66666/ziwei-doushu/tarball/main -o ziwei.tar.gz
  ```
  解压后内容在子目录里,把源码移到项目根(保留 .clog、task-book.md;tar 包和空子目录可删)
- 兜底通道:镜像下载
  ```
  curl -L https://gh-proxy.com/https://github.com/nidaye66666/ziwei-doushu/archive/refs/heads/main.tar.gz -o ziwei.tar.gz
  ```
- **验证**:项目根出现 package.json、app/、lib/ 等目录

### 2. 安装依赖(国内源)
```
npm install --registry=https://registry.npmmirror.com
```

### 3. 构建验证
```
npm run build
```
必须通过。失败则修复后重跑(只修构建/类型/依赖问题,**不改任何业务逻辑**)。

## 红线
- 不修改/删除 .clog
- 不 git push、不 git commit
- 不装全局 npm 包
- 不动项目目录之外的任何文件

## 完成后
把执行报告写到 `D:\claude desktop\projects\ziwei-doushu\task-report.md`,必须包含:
① 获取通道(哪个成功)② install 耗时 ③ build 结果(成功/失败+错误摘要)④ 修复了什么(如有)
