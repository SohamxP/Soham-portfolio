import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const routes = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname);

test.beforeEach(async ({page}) => {
  await page.route(/^https:/, route => route.abort());
});

test('deep links, media and internal navigation resolve without JavaScript', async ({request}) => {
  const targets = new Set(['/resume.pdf']);
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.ok(), route).toBeTruthy();
    const html = await response.text();
    expect(html).toContain('<h1>');
    expect(html).toContain('rel="canonical" href="https://sohampanchal.dev' + route + '"');
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) targets.add(url);
  }
  for (const target of targets) expect((await request.get(target)).ok(), target).toBeTruthy();
  expect((await request.get('/missing-page')).status()).toBe(404);
  expect((await request.get('/now')).url()).toMatch(/\/lately\/?$/);
});

test('featured projects, mobile navigation and keyboard search', async ({page}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.locator('.featured-work h3')).toHaveCount(3);
  await expect(page.locator('.avatar')).toHaveJSProperty('complete', true);
  expect(await page.locator('.avatar').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('button',{name:'Switch to dark mode'}).click();
  await page.getByRole('link',{name:'Work',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect(page.locator('.project-entry')).toHaveCount(5);
  const trigger = page.locator('.search-trigger');
  await trigger.focus();
  await page.keyboard.press('Control+k');
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill('no such page');
  await page.keyboard.press('Enter');
  await expect(page.getByText('No matches found.')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Meta+k');
  await input.fill('inference');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toHaveText('LLM Inference Engine');
  await expect(page.locator('table')).toContainText('159.26 ms');
  await page.goto('/writing/rise-of-indian-chess');
  await expect(page.locator('h1')).toContainText('Indian Chess');
});

for (const theme of ['light', 'dark']) {
  test(theme + ' theme, heading structure and responsive layout', async ({page}) => {
    test.setTimeout(90000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(value => localStorage.setItem('portfolio-theme',value), theme);
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('h1')).toHaveCount(1);
      if (route === '/' || route === '/lately') {
        const chess = page.locator('.personal-chess');
        await expect(chess.locator('dt')).toHaveText(['Rapid', 'Blitz', 'Bullet']);
        await expect(chess.locator('dd')).toHaveText([/^\d+$/, /^\d+$/, /^\d+$/]);
        await expect(chess).toContainText('Ratings as of');
      }
      for (const width of [320,375,768,1440]) {
        await page.setViewportSize({width,height:900});
        expect(await page.evaluate(() => document.documentElement.scrollWidth),route).toBeLessThanOrEqual(width);
      }
      const audit = await new AxeBuilder({page}).analyze();
      expect.soft(audit.violations.map(v => [v.id,v.nodes[0].target]),route).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('private draft text and routes stay out of production', async ({request}) => {
  const { readdirSync } = await import('node:fs');
  for (const file of readdirSync('dist', {recursive:true})) {
    if (!/\.(html|js|xml)$/.test(file)) continue;
    expect(readFileSync('dist/' + file, 'utf8'), file).not.toMatch(/UNPUBLISHED_PORTFOLIO_TEST_7932|draft-exclusion-check/);
  }
  expect((await request.get('/writing/draft-exclusion-check')).status()).toBe(404);
});

test('music videos load on request and favorites stay separate from On repeat', async ({page}) => {
  await page.goto('/');
  const music = page.locator('.personal-music-compact');
  await expect(music.locator('h4')).toHaveText([/BURE DIN/, /PYAAR\?/]);
  await expect(music.locator('iframe')).toHaveCount(0);
  const play = music.getByRole('button', {name:/Play BURE DIN/});
  await play.click();
  await expect(music.getByRole('dialog')).toBeVisible();
  await expect(music.locator('iframe')).toHaveAttribute('src', /youtube-nocookie.com\/embed\/YlGTkStN5dw/);
  await page.keyboard.press('Escape');
  await expect(music.locator('iframe')).toHaveCount(0);
  await expect(play).toBeFocused();
  await page.goto('/lately');
  const favorites = page.locator('.personal-record-group').filter({hasText:'All-time favorites'});
  for (const title of ['RED', 'SAJKE']) {
    await expect(favorites.getByRole('button', {name: new RegExp('Play ' + title)})).toBeVisible();
  }
  await expect(page.getByRole('link', {name:/Explore PlySense/})).toHaveAttribute('href','/work/plysense');
});

test('daily refresh preserves the last complete ratings on upstream failure', async () => {
  const { readRatings, refreshRatings } = await import('../netlify/lib/chess.mjs');
  const { fallbackRatings } = await import('../src/chessRatings.js');
  let saved;
  const store = {
    get: async () => saved,
    setJSON: async (_, value) => { saved = value; },
  };
  expect(await readRatings(store)).toEqual(fallbackRatings);
  const stats = {
    chess_rapid: { last: { rating: 1950 } },
    chess_blitz: { last: { rating: 1700 } },
    chess_bullet: { last: { rating: 1900 } },
  };
  await refreshRatings(store, async () => Response.json(stats));
  const complete = saved;
  expect(complete.ratings).toEqual({ Rapid: 1950, Blitz: 1700, Bullet: 1900 });
  await expect(refreshRatings(store, async () => new Response(null, {status: 429}))).rejects.toThrow('429');
  await expect(refreshRatings(store, async () => Response.json({}))).rejects.toThrow('Incomplete');
  expect(saved).toEqual(complete);
});

test('ratings update on both pages independently of the dated streak', async ({page}) => {
  await page.route('**/.netlify/functions/chess-ratings', route => route.fulfill({
    json: { asOf: '2099-02-01', ratings: {Rapid: 1950, Blitz: 1700, Bullet: 1900} },
  }));
  for (const path of ['/', '/lately']) {
    await page.goto(path);
    await expect(page.locator('.personal-chess dd')).toHaveText(['1950','1700','1900']);
    await expect(page.locator('.personal-chess time')).toHaveText('Feb 1, 2099');
    await expect(page.locator('.personal-streak')).not.toContainText('2099');
    await expect(page.locator('footer')).toContainText('This site is not affiliated with Chess.com.');
  }
});
