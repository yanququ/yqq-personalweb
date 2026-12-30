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

## 主题切换

点页面右上角的“深色模式 / 浅色模式”按钮即可切换。第一次访问时跟随系统的深浅色偏好；点过按钮后会记住你的选择（存在浏览器的 `localStorage` 里）。

## 上线方式

仓库的 `main` 分支已连接 Cloudflare Pages（项目名 `yqq-personalweb`）：每次把新提交 push 到 `main`，Cloudflare 会自动构建并部署。框架预设为“无”，构建命令为 `exit 0`，构建输出目录是仓库根目录。

## 学习笔记

- [第 4 步复盘：深浅色主题是怎么拆出来的](docs/step-04-theme-toggle.md) —— 拆解思路、代码分工和 `() =>`、`try/catch` 等写法说明

## 本地查看

用浏览器打开本目录下的 `index.html`。

## 目录里的东西

- `index.html`：名片页的内容结构。
- `styles.css`：名片的样式（颜色、排版、手机适配、深浅色主题）。
- `script.js`：主题切换和年份更新。
- `favicon.svg`：浏览器标签页上的小图标。
- `README.md`：项目说明，就是你现在看到的这份。

## 怎么填写内容

打开 `index.html`，把 `【】` 里的提示换成你的真实内容，把“你的名字”、`you@example.com`、`github.com/your-username` 换成自己的。没有的内容可以先删掉。

现在可以填的占位：

- 标题里的名字、标签页标题里的名字；
- 一句话介绍（`.tagline`）；
- 关于我（2–3 句话）；
- 邮箱、GitHub 链接（各出现两处）；
- 简历 PDF：把文件命名为 `resume.pdf` 放进本目录，链接就能用（内容准备好后再放，不着急）。
