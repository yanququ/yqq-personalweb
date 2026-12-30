# 个人网站

在线访问：<https://yqq-personalweb.pages.dev/>

GitHub 仓库：<https://github.com/yanququ/yqq-personalweb>

这是我的个人网站项目。从零开始，一边做一边记录。

## 当前进度

- [x] 第 1 步：项目开张 —— 第一个网页与第一次 Git 提交
- [x] 第 2 步：名片内容结构 —— 先搭好版式，`【】` 里是待填的占位内容
- [x] 第 3 步：用 CSS 给名片加样式 —— 配色、排版、手机适配
- [x] 第 4 步：一点 JavaScript 与资源 —— 深浅色主题、自动年份、favicon
- [x] 第 5 步：推上 GitHub —— 公开仓库已建好并推送
- [x] 第 6 步：上线到 Cloudflare Pages —— 已可公开访问
- [x] 第 7 步：引入 Astro —— 页面、布局、静态构建
- [ ] 第 8 步：第一篇文章（Markdown、列表、详情页）

## 技术栈

- **Astro 6.4.8**：把页面模板构建成静态 HTML/CSS/JS（静态站点生成器，SSG）
- **原生 HTML / CSS / JavaScript**：页面、样式与主题切换
- **GitHub**：代码仓库；**Cloudflare Pages**：构建与托管

## 本地开发

需要 Node.js（版本见 `.nvmrc`，开发时用的是 22.15.0）。

```powershell
npm install      # 安装依赖（第一次或 package.json 变化后）
npm run dev      # 启动本地开发服务器，默认 http://localhost:4321
npm run build    # 构建到 dist/（Cloudflare 上跑的就是它）
npm run preview  # 本地预览 dist/ 的构建结果
```

`node_modules/`、`dist/`、`.astro/` 都是生成出来的，已经被 `.gitignore` 忽略，不需要提交。

## 目录里的东西

- `src/pages/index.astro`：首页（名片页）的正文。
- `src/layouts/BaseLayout.astro`：所有页面共用的外壳 —— `<head>`、主题初始化脚本、`<slot />`、底部脚本。
- `src/styles/global.css`：全站样式（原来的 `styles.css`）。
- `public/script.js`：主题切换和年份更新。
- `public/favicon.svg`：浏览器标签页小图标。
- `docs/`：学习笔记。
- `astro.config.mjs`：Astro 的配置（站点地址等）。
- `package.json` / `package-lock.json`：依赖和脚本；`package-lock.json` 会锁定精确版本，要提交。
- `tsconfig.json`、`.nvmrc`、`.gitignore`：编辑器类型检查、Node 版本、Git 忽略规则。

## 主题切换

点页面右上角的“深色模式 / 浅色模式”按钮即可切换。第一次访问时跟随系统的深浅色偏好；点过按钮后会记住你的选择（存在浏览器的 `localStorage` 里）。

## 上线方式

仓库的 `main` 分支已连接 Cloudflare Pages（项目名 `yqq-personalweb`）：每次把新提交 push 到 `main`，Cloudflare 会自动构建并部署。

引入 Astro 后的构建配置：

- 构建命令：`npm run build`
- 构建输出目录：`dist`
- 生产分支：`main`

## 学习笔记

- [第 4 步复盘：深浅色主题是怎么拆出来的](docs/step-04-theme-toggle.md) —— 拆解思路、代码分工和 `() =>`、`try/catch` 等写法说明

## 怎么填写内容

打开 `src/pages/index.astro`，把 `【】` 里的提示换成你的真实内容，把“你的名字”、`you@example.com`、`github.com/your-username` 换成自己的。没有的内容可以先删掉。

现在可以填的占位：

- 标题里的名字（在 `index.astro` 顶部传给 `BaseLayout` 的 `title`，以及 `<h1>` 里）；
- 一句话介绍（`.tagline`）；
- 关于我（2–3 句话）；
- 邮箱、GitHub 链接（各出现两处）；
- 简历 PDF：把文件命名为 `resume.pdf` 放进 `public/`，链接就能用（内容准备好后再放，不着急）。
