import { test } from '../../_fixtures/fixtures';

test('GET all goods', async ({ goodsAPI }) => {
  const response = await goodsAPI.getAll();

  await goodsAPI.assertSuccessResponseCode(response);
  await goodsAPI.assertBodyIsNotEmpty(response);
});
