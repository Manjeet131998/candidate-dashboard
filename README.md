
# Recruit CRM – Candidate Details (React + TypeScript)

A single-page implementation of a "Candidate Details" screen built with **React 18 + TypeScript + Vite** and **Vanilla CSS (SCSS)**. It follows the assignment brief and mirrors the provided wireframe with an editable details flow and mocked APIs.

## Highlights
- No CSS frameworks; all styling handcrafted in `SCSS`.
- State management via **React Context + useReducer** (not component variables).
- **Edit Details** via a pencil icon opens a modal; saving updates state immediately.
- **Tabs** implemented; only the active tab (Assigned Jobs) includes content, others are placeholders as directed.
- Icons from **Boxicons** (via CDN).
- Mocked API in `src/api/candidates.ts` with sample data in `src/mocks/candidate.json`.
- Responsive layout with left sidebar, main content, and right notes panel.

## Getting Started
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Project Structure
```text
src/
  api/                # mocked service calls
  components/         # page components (modal, tabs, jobs, notes, info)
  context/            # React Context + reducer for state
  layout/             # header and sidebar
  mocks/              # sample JSON
  styles/             # global.scss (vanilla CSS/SCSS)
  types/              # TypeScript types
```

## Notes on the Brief
- The design is based on the provided wireframe and the requirements (React allowed, use state management, no CSS frameworks, icons from Boxicons, mocked APIs).  
- Tabs are present but only the selected tab includes content, per the "only design visible parts" note.
- You can evolve the styling in `global.scss` without affecting logic.

## Testing
Minimal example with Vitest + Testing Library:
```bash
npm test
```

## Future Enhancements
- Persist edits to localStorage or a mock service worker.
- Add pagination / filtering for notes and jobs.
- Implement router for multiple candidates and previous/next navigation.
