import { expect } from '../../tests/_fixtures/fixtures';
import { testStep } from '../common/helpers/pw';
import { SUCCESS_CODE } from './constants/responceCodes';

export class BaseAPI {
  constructor(request) {
    this.request = request;
    this._resourcePath = '';
  }

  resourcePath() {
    if (!this._resourcePath) {
      throw Error(
        `The property '_resourcePath' must be implemented in ${this.constructor.name}`,
      );
    } else {
      return this._resourcePath;
    }
  }

  _entityName() {
    return this.constructor.name.replace('API', '');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun);
  }

  async getAll() {
    return await this.step(`GET all ${this._entityName()}`, async () => {
      return await this.request.get(this.resourcePath(), {});
    });
  }

  async getById(id) {
    return await this.step(`GET ${this._entityName()} by id`, async () => {
      return await this.request.get(`${this.resourcePath()}/${id}`, {});
    });
  }

  parseStatus(response) {
    return response.status();
  }

  async parseBody(response) {
    return await response.json();
  }

  async assertSuccessResponseCode(response) {
    await this.step(`Assert the code ${SUCCESS_CODE} is returned`, async () => {
      expect(this.parseStatus(response)).toEqual(SUCCESS_CODE);
    });
  }

  async assertBodyIsNotEmpty(response) {
    await this.step(`Assert response body is not empty`, async () => {
      const body = await this.parseBody(response);

      expect(body).not.toBe([]);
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
