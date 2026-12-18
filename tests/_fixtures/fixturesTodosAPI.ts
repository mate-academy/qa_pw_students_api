import { test as base } from '@playwright/test';
import { TodosAPI } from '../../src/api/TodosAPI';

type TodosFixtures = {
  todosAPI: TodosAPI;
};

export const test = base.extend<TodosFixtures>({
  todosAPI: async ({ request }, use) => {
    const todo = new TodosAPI(request);

    await use(todo);
  },
});
