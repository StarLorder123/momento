# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Momento | 步迹** — A personal goal-tracking and life improvement app built on the philosophy that "every goal is an evolution." The app follows a circular improvement cycle: Set Goals → Take Action → Record & Reflect → Adjust/Reset, repeating indefinitely.

- **Slogan:** "Every Goal, An Evolution" / "每个目标，都是一次进化"
- Logo is at `assert/logo.png`
- README exists in Chinese (`README.md`) and English (`README.en.md`)

## Tech Stack

- **Next.js 14** with App Router (`src/app/`)
- **TypeScript** (strict mode)
- **Tailwind CSS 3.4**
- **React 18**
- **ESLint** with `next/core-web-vitals` config

## Project Structure

```
momento/
├── assert/            # Static assets (logo, etc.)
├── src/
│   └── app/           # Next.js App Router
│       ├── globals.css    # Global styles (Tailwind directives + CSS variables)
│       ├── layout.tsx     # Root layout
│       └── page.tsx       # Home page
├── .eslintrc.json
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

- Path alias: `@/*` → `./src/*` (configured in `tsconfig.json`)
- No `components/` directory yet — create as needed under `src/`

## Development Commands

```bash
pnpm dev       # Start dev server (http://localhost:3000)
pnpm build     # Production build
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

## Product Design Notes

From the README, the core philosophy centers on:
- **Circular thinking** over linear goal-tracking — goals are current focuses, not finish lines
- **Reflection is the key to evolution** — without reflection, there is no growth
- Three adjustment types: **Fine-tuning** (method change), **Iteration** (target evolution), **Turning** (goal redefinition)
- The app should support users in setting goals, taking action, recording/reflecting, and adjusting — repeating the cycle
