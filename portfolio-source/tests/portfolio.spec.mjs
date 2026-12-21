import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const labBundle = process.env.LAB_BUNDLE;
test.beforeEach(async ({page}) => {
  await page.route('https://raw.githubusercontent.com/**/lab-sync/lab.json', route =>
    labBundle ? route.fulfill({path:labBundle, contentType:'application/json'}) :
      route.fulfill({json:{version:0}}));
});

test('portfolio loads, lays out, and serves its local assets', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', req => errors.push(req.url()));
  page.on('response', res => {
    if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`);
  });

  const response = await page.goto('/');
  expect(response.status()).toBe(200);
  await expect(page).toHaveTitle(/Network & Systems Engineer/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Ahmad.*Shirvani/);
  await expect(page.locator('.packet-tracer-card')).toHaveCount(14);
  await expect(page.locator('.hero img')).toHaveCount(0);

  for (const toggle of await page.locator('.case-study summary, .lab-library > summary').all()) await toggle.click();
  for (const image of await page.locator('.case-study img').all()) {
    await image.scrollIntoViewIfNeeded();
    expect(await image.evaluate(async element => {
      await element.decode();
      return element.naturalWidth;
    })).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth))
    .toBe(await page.evaluate(() => document.documentElement.clientWidth));

  // Vite and GitHub Pages serve different valid ICO media types.
  for (const [asset, mime] of [['favicon.ico', ['image/x-icon', 'image/vnd.microsoft.icon']], ['social-preview.jpg', 'image/jpeg'],
    ['Ahmad-Shirvani-Master-Resume.pdf', 'application/pdf']]) {
    const result = await request.get(`/${asset}`);
    expect(result.ok(), asset).toBeTruthy();
    const type = result.headers()['content-type']?.split(';')[0].trim().toLowerCase();
    expect([mime].flat(), asset).toContain(type);
    if (asset === 'favicon.ico') expect([...(await result.body()).subarray(0, 4)]).toEqual([0, 0, 1, 0]);
    if (mime === 'application/pdf') expect((await result.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
  expect(errors).toEqual([]);
});

test('keyboard menu and navigation keep destinations visible', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#portfolio-content')).toBeFocused();

  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  const menu = nav.locator('summary');
  const usesMenu = await menu.isVisible();
  if (usesMenu) {
    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(nav.getByRole('link', { name: 'About', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(nav.getByRole('link', { name: 'About', exact: true })).toBeHidden();
  }

  for (const [name, hash] of [['About', 'about'], ['Skills', 'skills'],
    ['Experience', 'experience'], ['Projects', 'labs'], ['Contact', 'contact']]) {
    if (usesMenu) {
      await menu.click();
      await nav.locator('.mobile-menu-links').getByRole('link', { name, exact: true }).click();
    } else {
      await nav.locator('.desktop-links').getByRole('link', { name: name === 'Skills' ? 'Expertise' : name, exact: true }).click();
    }
    await expect(page).toHaveURL(new RegExp(`#${hash}$`));
    await expect(page.locator(`#${hash}`)).toBeFocused();
    const header = await nav.boundingBox();
    const section = await page.locator(`#${hash}`).boundingBox();
    expect(header.y).toBeCloseTo(0);
    expect(section.y).toBeGreaterThanOrEqual(header.height - 1);
    expect(section.y).toBeLessThan(page.viewportSize().height);
  }
  const top = page.locator('.floating-top');
  await expect(top).toBeHidden();
  await page.locator('.back-top').click();
  await expect(top).toBeHidden();
  await expect(page.locator('#top')).toBeFocused();
});

test('recruiter actions and project destinations are available', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'View Projects', exact: true }).click();
  await expect(page).toHaveURL(/#labs$/);
  await expect(page.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', /^mailto:.+@.+/);
  await expect(page.getByRole('link', { name: 'Email Ahmad' })).toHaveAttribute('href', /^mailto:.+@.+/);
  await expect(page.getByRole('link', { name: 'LinkedIn profile' })).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\/in\//);
  await expect(page.getByRole('link', { name: 'GitHub projects' })).toHaveAttribute('href', 'https://github.com/Sina-Shirvani');

  await page.locator('.lab-library > summary').click();
  const allLabs = page.getByRole('radio', { name: 'All', exact: true });
  await allLabs.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.lab-library').getByRole('radio', { name: 'Routing', exact: true })).toBeChecked();
  await expect(page.locator('.lab-library').getByRole('status')).toHaveText('5 of 14 labs');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.lab-library').getByRole('status')).toHaveText('14 of 14 labs');

  const cards = await page.locator('.packet-tracer-card a').evaluateAll(links =>
    links.map(link => [link.href, link.getAttribute('aria-label')]));
  expect(new Set(cards.map(([href]) => href)).size).toBe(14);
  expect(new Set(cards.map(([, label]) => label)).size).toBe(14);
  for (const [href, label] of cards) {
    expect(href).toMatch(/^https:\/\/github\.com\/Sina-Shirvani\/Networking-Labs\/tree\/main\/packet-tracer\//);
    expect(label).toMatch(/^View project on GitHub: .+$/);
  }

  const downloads = page.getByRole('link', { name: 'Download Résumé (PDF)', exact: true });
  await expect(downloads).toHaveCount(2);
  for (const link of await downloads.all()) {
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe('Ahmad-Shirvani-Master-Resume.pdf');
    expect(await download.failure()).toBeNull();
  }
});

test('reports automated accessibility violations', async ({ page }, testInfo) => {
  await page.goto('/');
  for (const toggle of await page.locator('.case-study summary, .lab-library > summary').all()) await toggle.click();
  await page.frameLocator('.live-topology iframe').locator('[data-node-id]').first().waitFor();
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const findings = violations.map(({ id, impact, help, nodes }) => ({
    id, impact, help, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
  }));
  await testInfo.attach('axe-violations', {
    body: JSON.stringify(findings, null, 2), contentType: 'application/json',
  });
  expect(findings).toEqual([]);
  for (const finding of findings) {
    testInfo.annotations.push({
      type: 'axe violation', description: `${finding.id}: ${finding.nodes.length} affected nodes`,
    });
    console.log(`[axe ${testInfo.project.name}] ${finding.id}: ${finding.nodes.length} affected nodes`);
  }
});


test('message shortcut, topic selection and editable contact links', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', item => { if (item.type() === 'error') errors.push(item.text()); });
  await page.goto('/');
  const tab = page.locator('.message-tab');
  await tab.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#contact')).toBeFocused();
  await expect(tab).toBeHidden();
  const draft = page.locator('#contact-message');
  await page.getByLabel('Hiring manager', { exact: true }).check();
  await page.getByLabel('Routing & switching', { exact: true }).check();
  await page.getByLabel('Company', { exact: true }).fill('A & B');
  await expect(draft).toHaveValue(/my team at A & B.*VLANs/);
  await page.locator('.contact-panel').screenshot({ style: '.site-nav, .floating-top, .scroll-progress, .skip-link { visibility: hidden !important; }', path: 'test-results/contact-' + page.viewportSize().width + '.png' });
  await draft.fill('Hello & thanks!');
  for (const link of await page.locator('.send-actions a').all()) {
    const url = new URL(await link.getAttribute('href'));
    if (url.hostname === 'www.linkedin.com') continue;
    expect(url.searchParams.get(url.protocol === 'mailto:' ? 'body' : 'text')).toBe('Hello & thanks!');
  }
  await page.getByText('Rebuild from selections').click();
  await expect(draft).toHaveValue(/VLANs/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('rack shortcuts expose the existing topology with keyboard and pointer', async ({page}) => {
  await page.goto('/');
  await page.bringToFront();
  const controls = page.locator('.rack-layer').getByRole('button');
  await expect(controls).toHaveCount(4);
  await expect(page.locator('[data-node-id]')).toHaveCount(20);
  for (const [index, id] of ['edge','core','esxi','san'].entries()) {
    const button = controls.nth(index);
    if (index % 2) await button.click();
    else await button.press(index ? 'Space' : 'Enter');
    await expect(page.locator('[data-node-id="' + id + '"]')).toBeFocused();
    await expect(page.getByRole('tooltip')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('tooltip')).toHaveCount(0);
  }
  await expect(page.locator('.diagram-wrap svg[data-running]')).toHaveCount(0);
  await expect(page.locator('.diagram-wrap svg').first()).toBeInViewport();
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await expect(page.locator('.diagram-wrap svg[data-running]')).toHaveCount(1);
  await page.evaluate(() => window.scrollTo({top:document.body.scrollHeight, behavior:'instant'}));
  await expect(page.locator('.diagram-wrap svg[data-running]')).toHaveCount(0);
});

test('embedded capstone filters and device dialog work without stealing focus', async ({page}) => {
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.locator('.capstone-case-study summary').click();
  await page.locator('.live-topology iframe').scrollIntoViewIfNeeded();
  const lab = page.frameLocator('.live-topology iframe');
  const zone = lab.locator('.filter-pill[data-zone="mpls"]');
  await expect(zone).toBeVisible();
  if (labBundle) {
    await expect(page.locator('.live-topology iframe')).toHaveAttribute('sandbox','allow-scripts allow-forms');
    await expect(lab.locator('#topology-svg')).toHaveAttribute('role','group');
  }
  await expect(lab.locator('[autofocus]')).toHaveCount(0);
  await zone.click();
  await expect(zone).toHaveAttribute('aria-pressed','true');
  await lab.getByRole('button',{name:'All Zones',exact:true}).click();
  await expect(zone).toHaveAttribute('aria-pressed','false');
  const device = lab.locator('[data-node-id][role="button"]').first();
  await device.focus();
  await device.press('Enter');
  await expect(lab.getByRole('dialog')).toBeVisible();
  await expect(lab.locator('.dialog-close')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(lab.getByRole('dialog')).toBeHidden();
  await expect(device).toBeFocused();
  expect(errors).toEqual([]);
});
