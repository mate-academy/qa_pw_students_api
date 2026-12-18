import { test as base } from '@playwright/test';
import { GoodsAPI } from '../../src/api/GoodsAPI';

type GoodsFixtures = {
  goodsAPI: GoodsAPI;
};

export const test = base.extend<GoodsFixtures>({
  goodsAPI: async ({ request }, use) => {
    const client = new GoodsAPI(request);

    await use(client);
  },
});
