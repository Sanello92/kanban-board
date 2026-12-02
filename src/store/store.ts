import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { tasksApi } from '../api/tasksApi';
import { filtersReducer } from '../features/filters/filtersSlice';

const rootReducer = combineReducers({
  filters: filtersReducer,
  [tasksApi.reducerPath]: tasksApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/** Store factory: the app creates one store, every test gets a fresh one (optionally with preloaded state). */
export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(tasksApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
