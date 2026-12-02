import type { Task } from '../src/types';

export function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-1',
    title: 'Write tests',
    description: 'Vitest and React Testing Library',
    status: 'todo',
    priority: 'medium',
    createdAt: '2026-12-01T10:00:00.000Z',
    ...overrides,
  };
}

export const boardTasks: Task[] = [
  makeTask({ id: 'a', title: 'Write tests', status: 'todo', priority: 'medium' }),
  makeTask({ id: 'b', title: 'Review pull request', description: 'Check the API layer', status: 'in-progress', priority: 'high' }),
  makeTask({ id: 'c', title: 'Deploy to Pages', description: 'GitHub Actions', status: 'done', priority: 'low' }),
];
