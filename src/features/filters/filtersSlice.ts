import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Priority } from '../../types';

export type PriorityFilter = Priority | 'all';

export interface FiltersState {
  search: string;
  priority: PriorityFilter;
}

export const initialFilters: FiltersState = {
  search: '',
  priority: 'all',
};

/** Client-only UI state: what the user is searching for and which priority is shown. */
const filtersSlice = createSlice({
  name: 'filters',
  initialState: initialFilters,
  reducers: {
    searchChanged(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    priorityChanged(state, action: PayloadAction<PriorityFilter>) {
      state.priority = action.payload;
    },
    filtersReset() {
      return initialFilters;
    },
  },
});

export const { searchChanged, priorityChanged, filtersReset } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
