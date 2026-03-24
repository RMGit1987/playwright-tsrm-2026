import { test as base, expect, request } from '@playwright/test';
import { NotesApiClient } from '../../src/domain/notesApi/notes.api';
import { loadEnv } from '../../utils/loadEnv';

loadEnv();

type PortfolioFixtures = {
  notesApi: NotesApiClient;
};

export const test = base.extend<PortfolioFixtures>({
  notesApi: async ({ playwright }, use) => {
    const context = await request.newContext();
    const client = new NotesApiClient(
      context,
      process.env.NOTES_API_BASE_URL || 'https://practice.expandtesting.com/notes/api',
    );
    await use(client);
    await context.dispose();
  },
});

export { expect };
