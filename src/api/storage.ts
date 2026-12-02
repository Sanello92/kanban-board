import type { Task } from '../types';

export const STORAGE_KEY = 'kanban-board.tasks.v1';

/** Demo tasks shown on the first visit, before the user has saved anything. */
export const SEED_TASKS: Task[] = [
  {
    id: 'seed-1',
    title: 'Set up CI/CD',
    description: 'Run tests and build on every push, deploy to GitHub Pages',
    status: 'done',
    priority: 'high',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'seed-2',
    title: 'Cover the board with tests',
    description: 'Vitest + React Testing Library',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2026-12-01T09:05:00.000Z',
  },
  {
    id: 'seed-3',
    title: 'Add drag and drop',
    description: 'Keep keyboard-friendly move buttons as well',
    status: 'todo',
    priority: 'low',
    createdAt: '2026-12-01T09:10:00.000Z',
  },
];

/** Reads tasks from localStorage; falls back to demo tasks if nothing is saved or the data is broken. */
export function readTasks(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return SEED_TASKS.map((task) => ({ ...task }));

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Task[]) : [];
  } catch {
    return [];
  }
}

export function writeTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
