import { BaseAPI } from './BaseAPI';
import { expect } from '../../tests/_fixtures/fixtures';

export class TodosAPI extends BaseAPI {
  constructor(request) {
    super(request);

    this.request = request;
    this._resourcePath = '/students-api/todos';
  }

  async getTodosForUser(userId, completed = true) {
    return await this.step(`GET ${this._entityName()} by id`, async () => {
      return await this.request.get(`${this.resourcePath()}`, {
        params: { userId, completed },
      });
    });
  }

  async assertUserIdIsCorrect(response, id) {
    await this.step(
      `Assert the ${this._entityName()}' userId field in Response Body has correct value`,
      async () => {
        const body = await this.parseBody(response);

        expect(body.id).toEqual(id);
      },
    );
  }

  async assertCompletedFieldIsCorrect(response, completed) {
    await this.step(
      `Assert the ${this._entityName()}' completed field in Response Body has correct value`,
      async () => {
        const body = await this.parseBody(response);
        console.log('body', body);
        for (const todo of body) {
          expect(todo.completed).toEqual(completed);
        }
      },
    );
  }
}
