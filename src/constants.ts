import type { Priority, Status } from './types';

/** Column order on the board; moving a task left/right follows this order. */
export const STATUSES: readonly Status[] = ['todo', 'in-progress', 'done'];

export const STATUS_LABELS: Record<Status, string> = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done',
};

export const PRIORITIES: readonly Priority[] = ['high', 'medium', 'low'];

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};
