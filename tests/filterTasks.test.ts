import { describe, expect, it } from 'vitest';
import { initialFilters } from '../src/features/filters/filtersSlice';
import { filterTasks } from '../src/features/filters/filterTasks';
import { boardTasks } from './fixtures';

const titles = (tasks: { title: string }[]) => tasks.map((task) => task.title);

describe('filterTasks', () => {
  it('returns all tasks when no filters are set', () => {
    expect(filterTasks(boardTasks, initialFilters)).toEqual(boardTasks);
  });

  it('searches title and description, ignoring case and spaces', () => {
    expect(titles(filterTasks(boardTasks, { search: '  DEPLOY ', priority: 'all' }))).toEqual(['Deploy to Pages']);
    expect(titles(filterTasks(boardTasks, { search: 'api layer', priority: 'all' }))).toEqual(['Review pull request']);
  });

  it('filters by priority', () => {
    expect(titles(filterTasks(boardTasks, { search: '', priority: 'high' }))).toEqual(['Review pull request']);
  });

  it('combines search and priority', () => {
    expect(filterTasks(boardTasks, { search: 'deploy', priority: 'high' })).toEqual([]);
  });
});
