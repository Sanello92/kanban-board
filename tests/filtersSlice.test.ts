import { describe, expect, it } from 'vitest';
import {
  filtersReducer,
  filtersReset,
  initialFilters,
  priorityChanged,
  searchChanged,
} from '../src/features/filters/filtersSlice';

describe('filtersSlice', () => {
  it('starts with no filters', () => {
    expect(filtersReducer(undefined, { type: 'unknown' })).toEqual(initialFilters);
  });

  it('updates search text and priority', () => {
    let state = filtersReducer(initialFilters, searchChanged('tests'));
    state = filtersReducer(state, priorityChanged('high'));
    expect(state).toEqual({ search: 'tests', priority: 'high' });
  });

  it('resets to the initial state', () => {
    expect(filtersReducer({ search: 'x', priority: 'low' }, filtersReset())).toEqual(initialFilters);
  });
});
