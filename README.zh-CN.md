# Monash 学生工具文档

[![网站](https://img.shields.io/badge/网站-docs.sxwen.com-1e5eff)](https://docs.sxwen.com/zh-cn/)
[![Uptime](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FWaldo0926%2Fuptime%2FHEAD%2Fapi%2Ftool-docs%2Fuptime.json)](https://waldo0926.github.io/uptime/history/tool-docs)
[![Deploy](https://github.com/Waldo0926/monash-tools-docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/Waldo0926/monash-tools-docs/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-Starlight-0d1117?logo=astro)](https://starlight.astro.build)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[English](README.md) · **中文**

给 Monash 学生用的几个免费工具的使用指南，中英双语：

- **Study Kit 1.26.0**：让 AI 读你自己的 Moodle、Ed 和可选的 OnTrack/Doubtfire、Allocate+ 和 WES，问截止日期、Ed 新帖、课程这周改了什么、交过的作业和老师评语，还能全文搜索、按 Token 预算打包上下文、本地库鉴权访问和整课导出，学校邮箱和考勤可选，贴一句话给 AI 就能让它帮你装好
- **Monash Hub**：查课、找没考试或不用先修的选修课、学位、选课规划、WAM/GPA、马来西亚学费和官方指南
- **Ed Web**：在浏览器里读和搜 Ed 论坛
- **签到助手**：找签到码、只提交你确认过的课的 Chrome 扩展，已上架 [Chrome 应用商店](https://chromewebstore.google.com/detail/monash-attendance-helper/mnbkcmgkjmfngcifndchaidndhdfafcd?hl=zh-CN)
- **公众号问答机器人**：用中文回答同学和家长的问题，答案来自官方页面并附出处，答不上来的正经问题转给真人

另外有一页讲我只给自己跑的两个工具（ed-digest 和 monash-study-mcp），以及该用哪个公开工具代替

![docs.sxwen.com 首页：Study Kit 安装命令和各工具指南入口](docs/home.png)

网站同时提供 Study Kit 安装脚本（`/study-kit/install.sh`、`/study-kit/install.ps1`）、给 AI 看的安装说明（`/agents/*.md`）和 `llms.txt`。

## 本地运行

需要 Node 22.23.4 或更高版本（见 `.nvmrc`）。

```sh
npm ci
npm run dev
npm run check   # type check
npm run build
```

文档页面位于 `src/content/docs/`（中文在 `zh-cn/` 下），首页是 `src/components/Landing.astro`，双语文案在 `src/i18n/landing.ts`。

## 部署

每次推送到 `main` 会自动构建，从 [monash-attendance-reminder](https://github.com/Waldo0926/monash-attendance-reminder) 打包签到助手 zip 到 `/downloads/monash-attendance-helper.zip`（供无法访问商店的同学使用），并发布 `dist/` 到 `gh-pages` 分支；每天也会定时构建一次。

线上站点 `docs.sxwen.com` 由 **Cloudflare Pages** 直接托管 `gh-pages` 分支的预编译产物，无需二次构建，也不保存凭据；VPS 仅保留定时拉取文档源码目录，供 `wechat-bot` 增量索引公开中文指南。

## 非官方声明

本项目与 Monash University、Ed 或 Anthropic 没有隶属关系，图标来自 [Lucide](https://lucide.dev)（ISC）。

## 同步维护示例

Study Kit 指南和工具页覆盖 **1.26.0**。**2026-12-28** 刷新了改版后的线上 Monash Hub 成绩/搜索页、改版后的 Ed Web 帖子/课程内容页以及 1.26.0 合成资料实际离线导出截图（我的 Monash 面板于 2026-12-27 同步，文档首页图于 2026-12-25 刷新）。

示例成绩和资料不含个人账号数据；导出截图故意保留缺失附件及未授权 Google 链接，不代表所有课程都能完整导出，合成数据脚本与重现步骤见 [Study Kit 截图说明](https://github.com/Waldo0926/monash-study-kit/tree/main/docs/screenshots)。

工具功能变更时，一起检查双语指南、工具页文字和选项卡、截图、README 介绍及 Blog 项目/文章说明；只改版本号不会更新图片。
