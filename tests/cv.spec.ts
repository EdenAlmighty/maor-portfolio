import { expect, test } from '@playwright/test';
import { allPaths } from './pages';
import { site } from '../src/lib/site';

// The phone number belongs only in the CV PDF (PLAN.md): never on a web page.
const digits = site.phone.replace(/\D/g, '').slice(-7);

test('the CV PDF is served', async ({ request }) => {
  const response = await request.get(site.cvFile);
  expect(response.status()).toBe(200);
  const body = await response.body();
  expect(body.subarray(0, 5).toString()).toBe('%PDF-');
  expect(body.length).toBeLessThan(400 * 1024);
});

for (const path of [...allPaths, '/llms.txt', '/404']) {
  test(`${path} does not show the phone number`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html.replace(/\D/g, '')).not.toContain(digits);
  });
}

// Maor's freelance projects were his own, not client work, and he does not list Figma
// (AGENTS.md). The page text and llms.txt must never say either.
for (const path of [...allPaths, '/llms.txt']) {
  test(`${path} never says "client" or "Figma"`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
    expect(text).not.toMatch(/\bclients?\b|figma/i);
  });

  // The site is live: missing content is left out, never shown as a TODO marker.
  test(`${path} shows no TODO marker`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html).not.toContain('mp-todo');
    expect(html.replace(/<[^>]+>/g, ' ')).not.toMatch(/\bTODO\b/);
  });

  // The site's own source code is not linked anywhere.
  test(`${path} does not link the site's source code`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(html).not.toContain('github.com/EdenAlmighty');
  });
}
