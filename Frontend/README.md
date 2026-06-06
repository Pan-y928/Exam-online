# STC Trial Test

This is a React + TypeScript exam app for STC trial tests. The app supports weekly paper updates from one data file, Google Sheet submission, local JSON answer backup, and single-file standalone HTML export.

## Quick Start

Install dependencies:

```bash
npm install
```

Run the local dev server:

```bash
npm run dev
```

Build the app:

```bash
npm run build
```

Check code quality:

```bash
npm run lint
```

## Weekly Paper Updates

For normal weekly updates, edit only:

```text
src/data/weeklyPaperData.ts
```

This file contains:

- `examTitle`: the title shown on the login page and used in local JSON filenames.
- `papers`: all weekly papers, including writing, mathematics, reading, and thinking skills.
- Reading passages, questions, options, durations, instructions, and paper titles.

The fixed question type definitions live in:

```text
src/data/paperTypes.ts
```

Do not edit `paperTypes.ts` for weekly content changes unless adding a new question type.

## Supported Question Types

The app currently supports these question types:

- `writing`: long written response. Student text is submitted exactly as typed.
- `multiple-choice`: standard A/B/C/D options.
- `reading`: normal reading multiple choice. Can use one passage or multiple passages with tabs.
- `reading-cloze`: fill-in-the-blank reading with dropdown choices. Answers submit as A/B/C/D.
- `reading-sentence-insertion`: drag sentence options into numbered blanks. Answers submit as A/B/C/D/E/F/G.
- `reading-extract-matching`: four extracts A-D on the left, matching statements on the right. Answers submit as A/B/C/D using question numbers like `19.1`.

## Reading Passages

Single-passage reading question:

```ts
{
  id: 'reading-1',
  type: 'reading',
  passageId: 'passage-1',
  prompt: 'Question text...',
  options: [
    { id: 'a', label: 'Option A' },
    { id: 'b', label: 'Option B' },
    { id: 'c', label: 'Option C' },
    { id: 'd', label: 'Option D' },
  ],
}
```

Two-passage reading question:

```ts
{
  id: 'reading-dual-1',
  type: 'reading',
  passageIds: ['passage-1', 'passage-2'],
  prompt: 'Question text...',
  options: [
    { id: 'a', label: 'Option A' },
    { id: 'b', label: 'Option B' },
    { id: 'c', label: 'Option C' },
    { id: 'd', label: 'Option D' },
  ],
}
```

When a normal reading question has multiple passages, the tabs display as `Extract A`, `Extract B`, etc.

## Google Sheet Submission

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set the deployed Google Apps Script URL:

```text
VITE_GOOGLE_SHEET_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

The Apps Script code is in:

```text
google-apps-script.gs
```

Each submitted paper writes one row to the matching Google Sheet tab. The tab name is based on the paper title.

## Local JSON Backup

Every time a student submits a paper, the browser automatically downloads a JSON backup file.

Filename format:

```text
Student Name-Exam Title-Paper Subject.json
```

The JSON includes:

- student name
- exam title
- paper subject
- submitted time
- question number
- question id
- answer
- answer text

Writing answers keep the original typed capitalization. Choice-based answers still submit as uppercase option letters.

## Standalone HTML Export

To generate a single HTML file:

```bash
npm run build:standalone
```

Output:

```text
dist/stc-trial-test-standalone.html
```

This file inlines the built JavaScript, CSS, and public assets so it can be distributed as one HTML file.

## Project Structure

```text
src/
  App.tsx
  data/
    paperTypes.ts
    weeklyPaperData.ts
  components/
    exam/
  pages/
  services/
    googleSheetSubmission.ts
    localSubmissionBackup.ts
  utils/
scripts/
  build-standalone.mjs
google-apps-script.gs
```

## Useful Commands

```bash
npm run dev
npm run build
npm run lint
npm run preview
npm run build:standalone
```
