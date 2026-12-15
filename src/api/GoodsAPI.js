import { BaseAPI } from './BaseAPI';

export class GoodsAPI extends BaseAPI {
  constructor(request) {
    super(request);

    this.request = request;
    this._resourcePath = '/students-api/goods';
  }
}
