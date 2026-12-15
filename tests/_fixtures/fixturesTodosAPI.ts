import { test as base } from '@playwright/test';
import { TodosAPI } from '../../src/api/TodosAPI';

export const test = base.extend<{ todosAPI }>({
  todosAPI: async ({ request }, use) => {
    const todo = new TodosAPI(request);

    await use(todo);
  },
});
