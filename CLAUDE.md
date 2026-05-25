# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**QuizClaudePython** — interactive True/False web quiz about Python basics and Claude Code, targeting beginner developers. Full spec in `prd.md`.

## Commands

```bash
# Development
npm run dev          # start Next.js dev server (localhost:3000)
npm run build        # production build
npm run lint         # ESLint
npx tsc --noEmit     # type-check without emitting files
```

## Stack

- **Next.js 14** with App Router
- **TypeScript** — strict mode expected
- **Tailwind CSS** — no CSS modules or styled-components
- **State** — `useState` / `useReducer` only; no external state libraries
- **Data** — static `data/questions.ts`; no backend, no database, no API calls

## Architecture

```
app/
├── page.tsx            # Start screen (renders StartScreen component)
├── quiz/page.tsx       # Quiz orchestrator — owns QuizState, drives phase transitions
└── layout.tsx          # Global font (Inter) and metadata

components/             # Presentational; receive props, emit callbacks
├── StartScreen.tsx
├── QuizCard.tsx        # Wraps ProgressBar + Timer + AnswerButtons
├── ProgressBar.tsx
├── Timer.tsx           # 30s countdown; calls onExpire when time runs out
├── AnswerButtons.tsx   # Verdadeiro / Falso buttons
├── FeedbackPanel.tsx   # Post-answer panel with explanation
└── ResultScreen.tsx    # Final score + "Jogar Novamente"

data/
└── questions.ts        # Pool of 10 Python + 10 Claude Code questions

types/
└── quiz.ts             # Question, Category, QuizState interfaces
```

### State machine (`QuizState.phase`)

`start` → `question` → `feedback` → `question` → … → `result`

- On quiz start: pick 5 random Python questions + 5 random Claude Code questions, shuffle the 10.
- Timer expires: mark answer as wrong, transition to `feedback`.
- "Jogar Novamente": reset state and re-run question selection.

### Key types (`types/quiz.ts`)

```typescript
export type Category = 'python' | 'claude-code';

export interface Question {
  id: string;
  category: Category;
  statement: string;
  answer: boolean;        // true = Verdadeiro, false = Falso
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  answers: (boolean | null)[];
  phase: 'start' | 'question' | 'feedback' | 'result';
  selectedAnswer: boolean | null;
  timeExpired: boolean;
}
```

## Design tokens (Tailwind)

| Role | Color |
|------|-------|
| Primary | `blue-500` (#3B82F6) |
| Accent | `amber-400` (#F59E0B) |
| Correct | `green-500` (#22C55E) |
| Wrong | `red-500` (#EF4444) |
| Background | `slate-900` (#0F172A) |

Mobile-first layout; all interactive elements must be at least 48px tall.

## Constraints

- No backend, no authentication, no persistence (localStorage is out of scope for MVP).
- Language is fixed to **Portuguese (Brazil)**.
- Build must pass `npm run build` and `npx tsc --noEmit` with zero errors.
