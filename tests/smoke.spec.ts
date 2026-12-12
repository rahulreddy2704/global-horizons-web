// End-to-end checks for the landing page. Runs on the desktop and mobile projects (playwright.config.ts).
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { consult, destinations, faqs, finder, services, stats, testimonials } from '../src/data/site';

// The same environment the build used (see playwright webServer and CLIENT-TODO.md).
const testimonialsOn = process.env.PUBLIC_SHOW_TESTIMONIALS === 'true';
const siteUrl = process.env.PUBLIC_SITE_URL || '';
const gateOpen = siteUrl !== '' && !siteUrl.includes('vercel.app');

async function expectNoSeriousA11y(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' | ')}`)).toEqual([]);
}


async function gotoHome(page: Page) {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
}

test('home page loads with title and hero', async ({ page }) => {
  await gotoHome(page);
  await expect(page).toHaveTitle(/Global Horizons/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.jpg$/);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await gotoHome(page);
  expect(errors).toEqual([]);
});

test('desktop nav links are visible; mobile menu is used below xl', async ({ page }, testInfo) => {
  await gotoHome(page);
  if (testInfo.project.name === 'desktop') {
    await expect(page.locator('nav[aria-label="Main"] a[href="#services"]')).toBeVisible();
    await expect(page.locator('#menu-toggle')).toBeHidden();
  } else {
    await expect(page.locator('#menu-toggle')).toBeVisible();
  }
});

test('mobile menu: opens, traps focus, closes on Escape and returns focus', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile menu is only shown below xl');
  await gotoHome(page);
  await page.click('#menu-toggle');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await expect(page.locator('#menu-toggle')).toHaveAttribute('aria-expanded', 'true');

  for (let k = 0; k < 14; k++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => Boolean(document.activeElement?.closest('#mobile-menu')));
    expect(inside).toBe(true);
  }

  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page.locator('#menu-toggle')).toBeFocused();
});

test('mobile menu: a link closes the menu and includes Get ready', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile menu is only shown below xl');
  await gotoHome(page);
  await page.click('#menu-toggle');
  await expect(page.locator('#mobile-menu a[href="#checklist"]')).toBeVisible();
  await page.click('#mobile-menu a[href="#faq"]');
  await expect(page.locator('#mobile-menu')).toBeHidden();
});

// One test per goal (9 stage × timeline combinations each), so the four run in parallel and a failure names its goal.
// Reduced motion turns Lenis smooth scroll off, so element positions settle and clicks are stable under parallel load.
// This group checks recommendation logic, which does not depend on motion; motion has its own tests below.
const [finderGoal, finderStage, finderTimeline] = finder.questions;
test.describe('pathway finder combinations', () => {
test.use({ reducedMotion: 'reduce' });
for (const goal of finderGoal.options.map((o) => o.value)) {
  test(`pathway finder: every stage and timeline for "${goal}" recommends and prefills the form`, async ({ page }) => {
    test.setTimeout(300_000);
    await gotoHome(page);
    await page.locator('#finder').scrollIntoViewIfNeeded();

    let run = 0;
    for (const stage of finderStage.options.map((o) => o.value)) {
      for (const timeline of finderTimeline.options.map((o) => o.value)) {
        if (run > 0) await page.locator('#finder [data-restart]').click();
        run += 1;

        await page.locator(`#finder-questions fieldset[data-step="0"] label:has(input[value="${goal}"])`).click();
        await page.click('#finder-next');
        await page.locator(`#finder-questions fieldset[data-step="1"] label:has(input[value="${stage}"])`).click();
        await page.click('#finder-next');
        await page.locator(`#finder-questions fieldset[data-step="2"] label:has(input[value="${timeline}"])`).click();
        await page.click('#finder-next');

        const service = services.find((s) => s.key === goal)!;
        await expect(page.locator('#finder-result [data-result="title"]')).toHaveText(service.title);
        await expect(page.locator('#finder-result [data-result="advice"]')).toHaveText(finder.advice[stage as keyof typeof finder.advice]);
        await expect(page.locator('#finder-result [data-result="timeline"]')).toHaveText(finder.timelineNote[timeline as keyof typeof finder.timelineNote]);
        await expect(page.locator('#finder-result [data-result="points"] li')).toHaveCount(service.points.length);

        await page.locator('#finder [data-book]').click();
        await expect(page.locator('#consult-form select[name="interest"]')).toHaveValue(consult.interestByService[goal]);
        await expect(page.locator('#consult-form textarea[name="message"]')).toHaveValue(/Pathway finder:/);
        await expect(page.locator('#consult-form fieldset[data-step="1"]')).toBeVisible();
      }
    }
    expect(run).toBe(finderStage.options.length * finderTimeline.options.length);
  });
}
});

test('pathway finder: cannot continue without an answer', async ({ page }) => {
  await gotoHome(page);
  await page.locator('#finder').scrollIntoViewIfNeeded();
  await page.click('#finder-next');
  await expect(page.locator('#finder-error')).toHaveText(finder.pickFirst);
  await expect(page.locator('#finder-questions fieldset[data-step="0"]')).toBeVisible();
});

test('services: "Ask about this" prefills the consultation interest', async ({ page }) => {
  await gotoHome(page);
  await page.locator('a[data-ask="careers"]').scrollIntoViewIfNeeded();
  await page.locator('a[data-ask="careers"]').click();
  await expect(page.locator('#consult-form select[name="interest"]')).toHaveValue('Overseas careers');
});

test('document checklist: tabs switch panels and tick count updates', async ({ page }) => {
  await gotoHome(page);
  const careers = page.locator('#tab-careers');
  await careers.scrollIntoViewIfNeeded();
  await careers.click();
  await expect(careers).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-careers')).toBeVisible();
  await expect(page.locator('#panel-study')).toBeHidden();

  await page.locator('#panel-careers [data-item]').first().check();
  await expect(page.locator('#panel-careers [data-progress]')).toHaveText('1 of 6 ready');
});

test('checklist tabs: arrow keys move between tabs', async ({ page }) => {
  await gotoHome(page);
  await page.locator('#tab-study').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#tab-careers')).toBeFocused();
  await expect(page.locator('#tab-careers')).toHaveAttribute('aria-selected', 'true');
});

test('destination cards link to official sites in a new tab', async ({ page }) => {
  await gotoHome(page);
  const links = page.locator('#destinations a[href^="https://"]');
  await expect(links).toHaveCount(destinations.length);
  for (let i = 0; i < destinations.length; i++) {
    const link = links.nth(i);
    await expect(link).toHaveAttribute('href', destinations[i].official);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('FAQ accordion: one answer open at a time', async ({ page }) => {
  await gotoHome(page);
  const items = page.locator('#faq details');
  await expect(items).toHaveCount(faqs.length);
  await items.nth(0).locator('summary').click();
  await expect(items.nth(0)).toHaveAttribute('open', '');
  await items.nth(1).locator('summary').click();
  await expect(items.nth(1)).toHaveAttribute('open', '');
  await expect(items.nth(0)).not.toHaveAttribute('open', '');
});

test('consultation form: cannot advance with missing or invalid required fields', async ({ page }) => {
  await gotoHome(page);
  await page.locator('#consult').scrollIntoViewIfNeeded();

  await page.click('#consult-form [data-next]');
  await expect(page.locator('#e-name')).toBeVisible();
  await expect(page.locator('#e-name')).toHaveText(consult.errors.required);
  await expect(page.locator('#consult-form fieldset[data-step="0"]')).toBeVisible();
  await expect(page.locator('#consult-form fieldset[data-step="1"]')).toBeHidden();

  await page.fill('#f-name', 'Asha Rao');
  await page.fill('#f-email', 'not-an-email');
  await page.fill('#f-phone', '12345');
  await page.click('#consult-form [data-next]');
  await expect(page.locator('#e-email')).toHaveText(consult.errors.email);
  await expect(page.locator('#e-phone')).toHaveText(consult.errors.phone);
  await expect(page.locator('#consult-form fieldset[data-step="1"]')).toBeHidden();

  await page.fill('#f-email', 'asha@example.com');
  await page.fill('#f-phone', '+91 98765 43210');
  await page.click('#consult-form [data-next]');
  await expect(page.locator('#consult-form fieldset[data-step="1"]')).toBeVisible();

  // Step 2: interest is required.
  await page.click('#consult-form [data-next]');
  await expect(page.locator('#e-interest')).toHaveText(consult.errors.required);
  await expect(page.locator('#consult-form fieldset[data-step="2"]')).toBeHidden();
});

test('consultation form: back button keeps every answer', async ({ page }) => {
  await gotoHome(page);
  await page.locator('#consult').scrollIntoViewIfNeeded();

  await page.fill('#f-name', 'Asha Rao');
  await page.fill('#f-email', 'asha@example.com');
  await page.fill('#f-phone', '+91 98765 43210');
  await page.click('#consult-form [data-next]');

  await page.selectOption('#f-interest', 'Study abroad');
  await page.selectOption('#f-destination', 'Canada');
  await page.fill('#f-message', 'Interested in an MSc.');
  await page.click('#consult-form [data-next]');

  await page.locator('#consult-form label:has(input[value="WhatsApp"])').click();
  await page.click('#consult-form [data-back]');
  await expect(page.locator('#f-interest')).toHaveValue('Study abroad');
  await expect(page.locator('#f-destination')).toHaveValue('Canada');
  await expect(page.locator('#f-message')).toHaveValue('Interested in an MSc.');

  await page.click('#consult-form [data-back]');
  await expect(page.locator('#f-name')).toHaveValue('Asha Rao');
  await expect(page.locator('#f-phone')).toHaveValue('+91 98765 43210');
});

test('illustrative labels stay visible', async ({ page }) => {
  await gotoHome(page);
  await expect(page.locator('body')).toContainText('Concept website');
  await expect(page.locator('body')).toContainText('Figures are illustrative.');
  await expect(page.locator('body')).toContainText('Not a real consultancy or legal/immigration service.');
});

test('reduced motion: counters show final values and content is visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoHome(page);
  for (const s of stats) {
    await expect(page.locator(`[data-count="${s.value}"]`).first()).toHaveText(String(s.value));
  }
  await expect(page.locator('#approach .word').first()).toBeVisible();
});

test('no JavaScript: main content and FAQ remain readable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  for (const s of services) await expect(page.locator('h3', { hasText: s.title }).first()).toBeVisible();
  await expect(page.locator('#faq summary').first()).toBeVisible();
  for (const s of stats) await expect(page.locator(`[data-count="${s.value}"]`).first()).toHaveText(String(s.value));
  await context.close();
});

test('accessibility: no serious or critical axe violations on the home page', async ({ page }) => {
  await gotoHome(page);
  // Let the statement words finish their scroll reveal first, so axe sees the final colours.
  await page.evaluate(() => document.getElementById('approach')!.scrollIntoView({ block: 'end' }));
  await expect(page.locator('#approach .word').last()).toHaveCSS('opacity', '1');
  // Wait for hero and route animations to finish so axe sees final colours and opacity.
  await page.waitForFunction(() => document.getAnimations().every((an) => an.playState !== 'running' || an.effect?.getTiming().iterations === Infinity));
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`)).toEqual([]);
});

test('404 page is styled and links home', async ({ page }) => {
  const res = await page.goto('/does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('ends here');
  await expect(page.locator('a[href="/"]').first()).toBeVisible();
});

test('testimonials section follows PUBLIC_SHOW_TESTIMONIALS', async ({ page }) => {
  await gotoHome(page);
  if (testimonialsOn) {
    await expect(page.locator('#stories')).toBeVisible();
    await expect(page.locator('#stories')).toContainText('Illustrative client stories');
    await expect(page.locator('#stories span', { hasText: /^Sample$/ })).toHaveCount(testimonials.length);
  } else {
    await expect(page.locator('#stories')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Illustrative client stories');
  }
});

test('indexing gate: real domain indexes; unset or vercel.app is noindex, Disallow, no sitemap', async ({ page, request }) => {
  await gotoHome(page);
  const robotsTxt = await (await request.get('/robots.txt')).text();
  const sitemap = await request.get('/sitemap-index.xml');
  if (gateOpen) {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
    expect(robotsTxt).toContain('Sitemap:');
    expect(robotsTxt).not.toContain('Disallow: /');
    expect(sitemap.status()).toBe(200);
  } else {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
    expect(robotsTxt).toContain('Disallow: /');
    expect(robotsTxt).not.toContain('Sitemap:');
    expect(sitemap.status()).toBe(404);
  }
});

test('accessibility: 404 page', async ({ page }) => {
  await page.goto('/does-not-exist');
  await expect(page.locator('h1')).toBeVisible();
  await expectNoSeriousA11y(page);
});

test('accessibility: consultation form error state (empty submit)', async ({ page }) => {
  await gotoHome(page);
  await page.locator('#consult').scrollIntoViewIfNeeded();
  await page.click('#consult-form [data-next]');
  await expect(page.locator('#e-name')).toBeVisible();
  await page.evaluate(() => document.getElementById('consult')!.scrollIntoView({ block: 'center' }));
  await page.waitForFunction(() => document.getAnimations().every((an) => an.playState !== 'running' || an.effect?.getTiming().iterations === Infinity));
  await expectNoSeriousA11y(page);
});
