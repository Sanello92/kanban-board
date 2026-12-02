# Task Board — Kanban

A small Kanban board built to practise a production-style React stack:
**React 18 + TypeScript + Redux Toolkit + RTK Query**, tested with **Vitest + React Testing Library**, deployed to GitHub Pages by GitHub Actions.

- **Live demo:** https://sanello92.github.io/kanban-board/
- Tasks are stored in your browser (localStorage), so the demo works without a backend.

## Features

- Three columns — **To do / In progress / Done** — with task counters
- Add a task with title, optional description and priority (validated form with accessible errors)
- Move tasks between columns and delete them
- Search by title or description and filter by priority, with a "Showing X of Y" summary
- Loading and error states, keyboard-friendly controls, responsive layout (mobile → desktop)

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18 (hooks), TypeScript (strict), CSS |
| State | Redux Toolkit (`createSlice`), typed hooks |
| Data layer | RTK Query (`createApi`, generated hooks, tag invalidation) |
| Tests | Vitest, React Testing Library, user-event, jest-dom |
| Build / CI | Vite, GitHub Actions → GitHub Pages |

## Architecture

```
src/
  api/storage.ts                  localStorage read/write + demo tasks
  api/tasksApi.ts                 RTK Query API: getTasks, addTask, updateTask, deleteTask
  features/filters/filtersSlice.ts  Redux slice for search text and priority filter
  features/filters/filterTasks.ts   pure filtering function (unit-tested)
  store/store.ts                  makeStore() factory, RootState / AppDispatch types
  store/hooks.ts                  typed useAppDispatch / useAppSelector
  components/                     Board, TaskCard, TaskForm, Filters
  validation.ts                   form validation (pure, unit-tested)
tests/                            unit, store and component tests
```

Design decisions:

- **Server-like data in RTK Query, UI state in a slice.** Tasks go through RTK Query, so components get caching, loading/error flags and automatic refetch after every mutation (`providesTags` / `invalidatesTags`). Filters are pure client state, so they live in a regular Redux slice.
- **No backend, same API shape.** `fakeBaseQuery` + `queryFn` keep the data in localStorage. Switching to a real REST API means replacing the base query — components would not change.
- **Store factory for tests.** `makeStore()` gives every test a fresh store, so tests are isolated and render the real app with the real store.
- **Tests from the user's point of view.** Component tests find elements by role and label (the same way a screen reader would) and interact through `user-event`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest
npm run build    # type check + production build
```
