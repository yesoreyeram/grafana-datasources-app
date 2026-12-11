import { test, expect } from './fixtures';

test.describe('navigating app', () => {
  for (const [path, content] of [
    ['', 'Page One'],
    ['/one', 'Page one'],
    ['/two', 'Page two'],
    ['/two/123', 'Page two'],
    ['/three', 'Page three'],
    ['/unknown', 'Page One'],
  ]) {
    test(`${path || '/'} renders ${content}`, async ({ gotoPage, page }) => {
      await gotoPage(path);
      await expect(page.getByText(content, { exact: true })).toBeVisible();
    });
  }
});
