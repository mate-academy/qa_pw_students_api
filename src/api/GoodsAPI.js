import { BaseAPI } from './BaseAPI';
import { expect } from '../../tests/_fixtures/fixtures';

export class GoodsAPI extends BaseAPI {
  constructor(request) {
    super(request);

    this.request = request;
    this._resourcePath = '/students-api/goods';
  }

  async getGoodById(id) {
    return await this.step(`GET ${this._entityName()} by id`, async () => {
      return await this.request.get(`${this.resourcePath()}/${id}`, {});
    });
  }

  async assertNameIsCorrect(response, name) {
    await this.step(
      `Assert the ${this._entityName()}' name is correct`,
      async () => {
        const body = await this.parseBody(response);

        expect(body.name).toEqual(name);
      },
    );
  }

  async assertColorIsCorrect(response, color) {
    await this.step(
      `Assert the ${this._entityName()}' color is correct`,
      async () => {
        const body = await this.parseBody(response);

        expect(body.color).toEqual(color);
      },
    );
  }
}
