import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Vitest runs without `globals: true`, so Testing Library's automatic
// cleanup is not registered. Unmount rendered trees after every test.
afterEach(() => {
  cleanup();
});