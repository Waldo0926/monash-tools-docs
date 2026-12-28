# Monash Student Tools docs

[![Site](https://img.shields.io/badge/site-docs.sxwen.com-1e5eff)](https://docs.sxwen.com)
[![Uptime](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FWaldo0926%2Fuptime%2FHEAD%2Fapi%2Ftool-docs%2Fuptime.json)](https://waldo0926.github.io/uptime/history/tool-docs)
[![Deploy](https://github.com/Waldo0926/monash-tools-docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/Waldo0926/monash-tools-docs/actions/workflows/deploy.yml)
[![Astro](https://img.shields.io/badge/Astro-Starlight-0d1117?logo=astro)](https://starlight.astro.build)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**English** · [中文](README.zh-CN.md)

Guides for the free tools I built for Monash students, in English and Chinese:

- **Study Kit 1.26.0**: lets your AI app read your own Moodle, Ed and optional OnTrack/Doubtfire, Allocate+ and WES. Deadlines, Ed updates, what changed in your units, your submitted work and marking feedback, full-text search, token-budgeted unit context packs, local library auth and whole-unit exports, plus optional school mail and attendance. Your AI can install it for you from one pasted line.
- **Monash Hub**: units, electives with no exam or no prerequisite, degrees, course maps, WAM/GPA, Malaysia fees and official guides.
- **Ed Web**: read and search an Ed forum in the browser.
- **Attendance Helper**: Chrome extension that finds attendance codes and submits only the classes you confirm. On the [Chrome Web Store](https://chromewebstore.google.com/detail/monash-attendance-helper/mnbkcmgkjmfngcifndchaidndhdfafcd).
- **WeChat Q&A bot**: answers students and parents in Chinese from official pages, with sources, and hands real questions it can't answer to a person.

There is also a page on the two tools I keep private (ed-digest and monash-study-mcp) and which public tool to use instead.

![Home page of docs.sxwen.com: the Study Kit install command and links to the guides](docs/home.png)

The site also serves the Study Kit install scripts (`/study-kit/install.sh`, `/study-kit/install.ps1`), install guides written for AI agents (`/agents/*.md`) and `llms.txt`.

## Run locally

Needs Node 22.23.4 or newer (see `.nvmrc`).

```sh
npm ci
npm run dev
npm run check   # type check
npm run build
```

Pages live in `src/content/docs/` (Chinese under `zh-cn/`). The home page is `src/components/Landing.astro` with text in `src/i18n/landing.ts`.

## Deploy

Every push to `main` builds the site, packages the zip build of the Attendance Helper (for people who can't use the store) from [monash-attendance-reminder](https://github.com/Waldo0926/monash-attendance-reminder) into `/downloads/monash-attendance-helper.zip`, and publishes `dist/` to the `gh-pages` branch. It also runs once a day so the download stays current.

The live site is served at docs.sxwen.com by **Cloudflare Pages** directly from the `gh-pages` branch, with no second build step and no credentials stored on Cloudflare. My VPS keeps only a scheduled `git pull` of the source repository so `wechat-bot` can index the public Chinese guides for its Q&A retrieval.

## Not affiliated

Not affiliated with Monash University, Ed or Anthropic. Icons by [Lucide](https://lucide.dev) (ISC).

## Keeping examples current

The Study Kit guide and Tools page cover release **1.26.0**. Screenshots refreshed on **28 December 2026** include the redesigned live Monash Hub marks/search pages, the redesigned Ed Web threads/lessons views, and a synthetic offline 1.26.0 course export (with the My study panels synced on 27 December 2026 and the docs homepage refreshed on 25 December 2026). Demo marks and materials contain no personal account data. The export screenshot intentionally retains a missing attachment and an unauthorized Google link; it is not proof that every course can be exported completely. The fixture and reproduction steps live in [Study Kit screenshots](https://github.com/Waldo0926/monash-study-kit/tree/main/docs/screenshots).

When changing a tool, review both language guides, Tools-page text and tabs, screenshots, README descriptions and Blog project/article descriptions together. A version-label edit alone does not refresh an image.
