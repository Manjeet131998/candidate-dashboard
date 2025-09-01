
## Approach, Challenges & Solutions

**Approach**
- Chose Vite + React + TypeScript for fast DX and typed safety.
- Used React Context + useReducer to satisfy the "use state management" requirement without bringing an external library.
- Crafted the layout in pure SCSS: CSS variables, grid & flexbox, and small components. No frameworks (e.g., Tailwind/Bootstrap).
- Icons via Boxicons CDN per brief.

**Key UX**
- Edit flow opens a modal. On save, the reducer merges the payload and UI updates immediately.
- Right panel shows Notes list; center shows details and an "Assigned Jobs" tab as the active example section.
- Responsiveness achieved via grid with a breakpoint that hides the right panel on narrow screens.

**Challenges**
- Creating a dense information layout without a CSS framework → solved by using CSS Grid + utilities and consistent spacing tokens.
- Keeping types strict while being pragmatic → the reducer accepts `Partial<Candidate>` updates.
- Ensuring quick iteration while respecting the no-framework rule → isolated SCSS and simple components.

**Testing**
- A small smoke test validates conditional rendering. More tests can cover reducer behavior and edit form interactions.

**How to Review**
- Start `npm run dev`, verify details, click the pencil icon to edit, and save to see state update.
