import { expect } from '../../tests/_fixtures/fixtures';
import { BaseAPI } from './BaseAPI';

export class TodosAPI extends BaseAPI{
  constructor(request) {
    super(request);
  }

  async getAllTodos() {
    return await this.step(`GET all todos`, async () => {
      return await this.request.get('/students-api/todos', {});
    });
  }

  async getTodosWithParams(userId, completed) {
    return await this.step(`GET todos with params ${userId} and ${completed}`, 
      async () => {
        return await this.request.get('/students-api/todos', 
          { params: { userId, completed },
        });
    });
  }

  async findTodoByCompleted(response, completed) {
    return await this.step(`Find the entry in the ${response}` 
      + `where ${completed}` 
      + `equals "true"`, async () => {
      const body = await this.parseBody(response);

      return body.find((todo) => todo.completed === completed);
    });
  }

  async assertUserIdIsCorrect(response, userId) {
    await this.step(`Assert userId equals "${userId}" for all todos`, 
      async () => {
      const body = await this.parseBody(response);

      expect(Array.isArray(body)).toBe(true);
      expect(body.length).toBeGreaterThan(0);

      for (const todo of body) {
        expect(todo.userId).toEqual(userId);
      }
    });
  }

  async assertCompletedIsCorrect(response, completed) {
    await this.step(
      `Assert completed equals "${completed}" for all todos`,
      async () => {
        const body = await this.parseBody(response);

        expect(Array.isArray(body)).toBe(true);
        expect(body.length).toBeGreaterThan(0);

        for (const todo of body) {
          expect(todo.completed).toEqual(completed);
        }
      });
  }
}
