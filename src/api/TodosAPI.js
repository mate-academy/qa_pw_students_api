import { BaseAPI } from './BaseAPI';

export class TodosAPI extends BaseAPI {
  constructor(request) {
    super(request);

    this.request = request;
    this._resourcePath = '/students-api/todos';
  }
}
