import { test, expect } from '../src/fixtures';

/**
 * Day 3 · Block 11:40 · Seed test for the Playwright Test Agents.
 * The Planner starts from here, so generated tests inherit our fixtures and page objects.
 */
test('seed', async ({ productList }) => {
  await productList.goto();
  await expect(productList.productNames.first()).toBeVisible();
});
