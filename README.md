# CJNF Academy Template (`cjnf-academy-template`)

Domain-agnostic Vite + React + TypeScript + Tailwind CSS training engine for technical certifications and trade programs. Supports both scaled (`100–900`, e.g., CompTIA) and percentage (`0–100%`, e.g., HVAC / trade exams) scoring, hands-on field and engineering checklists, `sourceRef`-verified curricula, offline-first `localStorage` + JSON backup, and optional Row-Level Security (RLS) Supabase cloud sync.

## Quick Start

```bash
npm install
npm test
npm run build
npm run dev
```

## Spinning Up a New Course Repository

1. **Use Template**: Click **Use this template** on GitHub to create a new repository (e.g., `cjnf-hvac-academy`).
2. **Configure Course Metadata**: Edit `src/config/course.config.ts` (`courseSlug`, `courseTitle`, `certificationCode`, `scoring`).
3. **Populate Curriculum**: Replace `src/data/curriculum.ts` with syllabus-grounded modules, labs, and exam questions. Every item requires a unique `id` and a non-empty `sourceRef`.
4. **Validate Integrity**: Run `npm test` to verify unique IDs, valid answer indices, domain weight sums, and `sourceRef` citations before building.
5. **Deploy to Vercel**: Import the repo into Vercel. Optionally set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (after running `supabase/migrations/001_learner_course_progress.sql`) to enable cross-device magic-link sync. If omitted, the app runs seamlessly in offline-first `localStorage` + JSON export/import mode.
