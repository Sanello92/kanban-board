import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

// Every test starts with empty storage (so the board shows the demo tasks unless a test writes its own).
beforeEach(() => {
  localStorage.clear();
});

// Vitest globals are off, so unmount rendered components after each test ourselves.
afterEach(() => {
  cleanup();
});
