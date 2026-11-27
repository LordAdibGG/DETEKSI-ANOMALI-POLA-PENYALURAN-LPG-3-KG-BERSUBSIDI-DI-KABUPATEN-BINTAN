import '@testing-library/jest-dom';
import { beforeAll } from 'vitest';
import { preloadAllRoutes } from './App';

beforeAll(async () => {
  await preloadAllRoutes();
});
