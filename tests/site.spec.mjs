import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { streakMilestone } from '../src/chessRatings.js';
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
  await expect(input).toHaveAttribute('aria-activedescendant', 'command-1');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toHaveText('LLM Inference Engine');
  await expect(page.locator('.comparison').first()).toContainText('158.73 ms');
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
      for (const width of [320,375,550,768,1440]) {
        await page.setViewportSize({width,height:900});
        expect(await page.evaluate(() => document.documentElement.scrollWidth),route).toBeLessThanOrEqual(width);
        if (route.startsWith('/work/')) {
          const gallery = await page.locator('.personal-gallery figure').evaluateAll(figures =>
            figures.map(figure => {
              const image = figure.querySelector('img').getBoundingClientRect();
              const caption = figure.querySelector('figcaption').getBoundingClientRect();
              return { height: image.height, top: image.top, caption: caption.top, bottom: caption.bottom };
            })
          );
          expect(gallery.length, route).toBeGreaterThan(1);
          for (const [index, item] of gallery.entries()) {
            expect(Math.abs(item.height - gallery[0].height), route).toBeLessThan(1);
            if (width > 600) {
              expect(Math.abs(item.caption - gallery[0].caption), route).toBeLessThan(1);
            } else if (index) {
              expect(item.top, route).toBeGreaterThan(gallery[index - 1].bottom);
            }
          }
        }
      }
      const audit = await new AxeBuilder({page}).analyze();
      expect.soft(audit.violations.map(v => [v.id,v.nodes[0].target]),route).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('published inference essay links to its case study and back', async ({page}) => {
  const path = '/writing/building-an-llm-inference-engine';
  expect(routes).toContain(path);
  await page.goto('/writing');
  await page.getByRole('button', {name: 'Engineering'}).click();
  const article = page.locator('.writing-list-item a');
  await expect(article).toHaveAttribute('href', path);
  await article.click();
  await expect(page.locator('.writing-header .article-meta time')).toHaveText('Dec 15, 2026');
  await expect(page.locator('.writing-header time[datetime="2026-12-29"]')).toHaveText('Dec 29, 2026');
  await expect(page.locator('.writing-header')).not.toContainText('Local draft');
  await page.getByText('Read the case study').click();
  await expect(page.locator('h1')).toHaveText('LLM Inference Engine');
  await expect(page.getByRole('link', {name: /What I Learned/})).toHaveAttribute('href', path);
});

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
  await expect(page.getByRole('link', {name:/keeping in PlySense/i})).toHaveAttribute('href','/work/plysense');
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
  saved = { ...fallbackRatings, asOf: '2020-01-01' };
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
    const streak = page.locator('.personal-streak');
    await expect(streak.locator('strong')).toHaveText(`${streakMilestone.days}-day streak`);
    await expect(streak.locator('p')).toHaveText(`As of ${streakMilestone.asOf}`);
    await expect(page.locator('footer')).toContainText('This site is not affiliated with Chess.com.');
  }
});

test('case studies link out on demand and separate local benchmarks from the live demo', async ({page}) => {
  const serviceRequests = [];
  page.on('request', req => {
    if (new URL(req.url()).hostname === 'inference.sohampanchal.dev') serviceRequests.push(req.url());
  });
  await page.goto('/');
  const rows = page.locator('.featured-work article');
  await expect(rows.locator('h3')).toHaveText([/LLM Inference Engine/, /PlySense/, /CampusAI/]);
  for (const [i, slug] of ['llm-inference-engine','plysense','campusai'].entries()) {
    const links = rows.nth(i).locator('.project-links');
    await expect(links.getByText(/Case study/)).toHaveAttribute('href', '/work/' + slug);
    await expect(links.getByText(/GitHub/)).toHaveAttribute('href', 'https://github.com/SohamxP/' + ['llm-inference-engine','chess-engine','campus-ai'][i]);
    await expect(links.getByText(/Live demo/)).toHaveAttribute('href', ['https://inference.sohampanchal.dev/#/playground', 'https://plysense.sohampanchal.dev/', 'https://campusai.sohampanchal.dev'][i]);
  }
  await rows.first().getByText('Case study →').click();
  await expect(page.getByRole('heading',{name:/Local benchmarks · Apple M4/})).toBeVisible();
  await expect(page.locator('.comparison .bar-row span:last-child')).toHaveText([
    '712.72 ms','158.73 ms','10.90 req/s','5.60 req/s','158.12 ms','42.97 ms',
  ]);
  await expect(page.getByRole('heading',{name:/Cloud Run CPU/})).toBeVisible();
  for (const width of [375,1440]) {
    await page.setViewportSize({width,height:900});
    for (const image of await page.locator('.personal-gallery img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBe(1280);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  expect(serviceRequests).toEqual([]);
});

test('résumé opens and downloads the same PDF', async ({page,request}) => {
  const pdf = readFileSync('public/resume.pdf');
  const response = await request.get('/resume.pdf');
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).equals(pdf)).toBe(true);
  for (const route of ['/', '/about', '/work']) {
    await page.goto(route);
    await expect(page.locator('a[href="/resume.pdf"][target="_blank"]')).toBeVisible();
  }
  const download = page.waitForEvent('download');
  await page.getByText(/Download PDF/).click();
  expect(readFileSync(await (await download).path()).equals(pdf)).toBe(true);
  await page.goto('/');
  await expect(page.locator('.contacts .primary')).toHaveAttribute('href','/resume.pdf');
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox').fill('resume');
  await expect(page.getByRole('option')).toContainText('View Résumé');
  // Headless Chromium can download a PDF while its new tab stays at about:blank.
  const context = page.context();
  const pdfURL = new URL('/resume.pdf', page.url()).href;
  const [tab, navigation] = await Promise.all([
    context.waitForEvent('page'),
    context.waitForEvent('request', req => req.isNavigationRequest() && req.url() === pdfURL),
    page.keyboard.press('Enter'),
  ]);
  expect(tab).not.toBe(page);
  expect(navigation.method()).toBe('GET');
});

for (const [project, slug, chartCount] of [['PlySense', 'plysense', 1], ['CampusAI', 'campusai', 2]]) {
  test(project + ' evidence and screenshots at mobile and desktop widths', async ({page}) => {
    await page.goto('/work');
    await page.getByRole('link', {name: project + ' case study'}).click();
    await expect(page).toHaveURL(new RegExp('/work/' + slug + '/?$'));
    await expect(page.locator('.comparison')).toHaveCount(chartCount);
    for (const width of [320, 1440]) {
      await page.setViewportSize({width, height: 900});
      for (const image of await page.locator('.personal-gallery img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty('naturalWidth', 1360);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const audit = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(audit.violations).toEqual([]);
    }
  });
}

test('search finds project technologies and multi-word topics', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name: 'Search website'}).click();
  const input = page.getByRole('combobox');
  for (const [project, queries] of [
    ['LLM Inference Engine', ['Python', 'inference', 'ML infrastructure', 'AI inference optimization', 'distributed systems', 'scheduling']],
    ['PlySense', ['Java', 'algorithms', 'concurrency', 'performance engineering']],
    ['CampusAI', ['databases', 'PostgreSQL', 'information retrieval']],
    ['RideWise', ['cloud computing', 'Java Android']],
  ]) {
    for (const query of queries) {
      await input.fill(query);
      await expect(page.getByRole('option').getByText(project, {exact: true}), query).toBeVisible();
    }
  }
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toHaveText('RideWise');
  await expect(page.locator('main')).toContainText('299,466 later trips');
});

test('project results and metadata survive prerendering', async ({request, page}) => {
  for (const [slug, evidence] of [
    ['llm-inference-engine', ['52.75 ms', '29.24 ms', '480 ms', '42.97 ms']],
    ['plysense', ['38.5×', '58.97', '1,310 positions', '16,941']],
    ['campusai', ['0.7080', '97.27%', '1,623.38', '68.8%', '208 of 250']],
  ]) {
    const path = '/work/' + slug;
    expect(routes).toContain(path);
    const html = (await (await request.get(path)).text()).replaceAll('<!-- -->', '');
    for (const value of evidence) expect(html).toContain(value);
    expect(html).toContain('property="og:url" content="https://sohampanchal.dev' + path + '"');
    expect(html).toMatch(/property="og:image" content="https:\/\/sohampanchal.dev\/[^"]+\.png"/);
    await page.goto(path);
    await page.getByRole('link', {name: /Measurements/}).click();
    await expect(page.locator('#results')).toBeInViewport();
    const summary = page.locator('.case-sources summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    const sources = page.locator('.case-sources a');
    await expect(sources.first()).toBeVisible();
    for (const link of await sources.all()) {
      await expect(link).toHaveAttribute('href', /github\.com\/SohamxP\/[^/]+\/blob\/[a-f0-9]{40}\//);
    }
  }
});

test('current interests, archive and dated milestone stay distinct', async ({page}) => {
  await page.goto('/lately');
  await expect(page.locator('.personal-streak')).toContainText('236-day streak');
  await expect(page.locator('.personal-streak')).toContainText('Dec 29, 2026');
  await expect(page.getByRole('link', {name: /ReheSoham/})).toHaveAttribute('href', 'https://www.chess.com/member/ReheSoham');
  const watching = page.locator('#interests');
  await expect(watching.getByRole('link', {name: /The Flash — Season 4/})).toHaveAttribute('href',
    'https://tv.apple.com/us/season/season-4/umc.cmc.61jlz7b2cr9jnxndmjqa0wk0k?showId=umc.cmc.2urshcbgirl699xzm1uc6xxb4');
  await expect(page.locator('main')).not.toContainText('GRANDMASTERS');
  await expect(page.locator('.personal-archive-interest')).toContainText('World Chess Championship');
});
