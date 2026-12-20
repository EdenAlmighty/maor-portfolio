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

// Recruiters and applicant tracking systems expect a one-page CV for this level. The PDF is
// printed from /cv (scripts/cv-pdf.mjs), so print the page the same way and count pages.
// The printed copy is kept in reports/ so CI uploads it with the other results; it is made
// with the same options as scripts/cv-pdf.mjs.
test('the CV prints on one A4 page', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'printing is the same on every profile');
  // A4 less the @page margins (13 mm each side): the width the page is laid out at.
  await page.setViewportSize({ width: 695, height: 1039 });
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto('/cv', { waitUntil: 'networkidle' });
  await page.evaluate((phone) => {
    document.documentElement.classList.add('mp-fonts');
    const slot = document.querySelector('[data-phone]');
    if (slot) {
      slot.textContent = phone;
      slot.removeAttribute('hidden');
    }
  }, site.phone);
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({
    path: 'reports/cv-print.pdf',
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
  });
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? [];
  // The height says how much to cut when it fails (A4 less 11 mm margins is 1039 px).
  const height = await page.evaluate(() =>
    Math.round(document.querySelector('.mp-cv')?.getBoundingClientRect().height ?? 0),
  );
  console.log(`The printed CV is ${height} px tall (a page holds 1039 px).`);
  expect(pages.length, `the CV is ${height} px tall in print`).toBe(1);
});
