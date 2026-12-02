import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore } from '../src/store/store';

/** Renders a component inside a fresh Redux store, so every test starts from a clean state. */
export function renderWithStore(ui: ReactElement, store: AppStore = makeStore()) {
  return { store, ...render(<Provider store={store}>{ui}</Provider>) };
}
