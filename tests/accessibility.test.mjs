import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const publicPages = ['', 'about', 'projects', 'experience', 'certifications', 'awards', 'leadership', 'archives', 'resume/requested'];
const htmlFor = (route) => readFile(new URL(`../dist/${route ? `${route}/` : ''}index.html`, import.meta.url), 'utf8');

test('public pages expose a single labelled main landmark and keyboard skip link', async () => {
  for (const route of publicPages) {
    const html = await htmlFor(route);
    assert.equal((html.match(/<main\b/g) ?? []).length, 1, `${route || 'home'} must have one main landmark`);
    assert.match(html, /<main[^>]*id="main-content"[^>]*tabindex="-1"/);
    assert.match(html, /<a[^>]*class="skip-link"[^>]*href="#main-content"/);
    assert.match(html, /<nav[^>]*aria-label=/);
  }
});

test('generated pages do not contain duplicate ids or unlabelled images', async () => {
  for (const route of publicPages) {
    const html = await htmlFor(route);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${route || 'home'} contains duplicate ids`);
    for (const image of html.match(/<img\b[^>]*>/g) ?? []) assert.match(image, /\salt="[^"]*"/);
  }
});

test('interactive controls have explicit button types and admin pages remain private', async () => {
  for (const route of [...publicPages, 'admin']) {
    const html = await htmlFor(route);
    for (const button of html.match(/<button\b[^>]*>/g) ?? []) assert.match(button, /\stype="button"/);
  }
  const admin = await htmlFor('admin');
  assert.match(admin, /<meta name="robots" content="noindex, nofollow, noarchive">/);
  assert.match(admin, /<iframe[^>]*title="Public page preview"/);
  assert.match(admin, /id="admin-auth-message"[^>]*role="status"/);
  const requested = await htmlFor('resume/requested');
  assert.match(requested, /<meta name="robots" content="noindex, nofollow, noarchive">/);
});

test('reduced-motion and visible-focus safeguards are present', async () => {
  const css = await readFile(new URL('../src/styles/terminal.css', import.meta.url), 'utf8');
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.skip-link:focus/);
});

test('content pages expose one standardized sort control while home and about remain unsorted', async () => {
  const sortablePages = ['projects', 'experience', 'certifications', 'awards', 'leadership', 'archives'];
  for (const route of sortablePages) {
    const html = await htmlFor(route);
    assert.equal((html.match(/data-sort-control=/g) ?? []).length, 1, `${route} must have one sort control`);
    assert.match(html, new RegExp(`data-sort-scope="${route}"`));
    assert.match(html, /<option value="latest" selected>Latest first<\/option>|<option value="latest">LATEST FIRST<\/option>/i);
    assert.match(html, /<option value="oldest">OLDEST FIRST<\/option>/i);
  }
  for (const route of ['', 'about']) {
    const html = await htmlFor(route);
    assert.doesNotMatch(html, /data-sort-control=/, `${route || 'home'} must not expose a sort control`);
  }
});

test('operations dashboard sections and filters have accessible names and private metadata', async () => {
  const html = await htmlFor('admin/dashboard');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['recruiter-title', 'traffic-title', 'site-health-title']) assert.match(html, new RegExp(`aria-labelledby="${id}"`));
  for (const id of ['recruiter-search', 'recruiter-stage', 'recruiter-due', 'analytics-days']) assert.match(html, new RegExp(`<label[^>]*>[\\s\\S]*?id="${id}"[\\s\\S]*?</label>`));
  assert.match(html, /<meta name="robots" content="noindex, nofollow, noarchive">/);
  for (const button of html.match(/<button\b[^>]*>/g) ?? []) assert.match(button, /\stype="button"/);
});

test('admin pages use the dedicated workspace shell instead of the public CRT shell', async () => {
  for (const route of ['admin', 'admin/dashboard', 'admin/media', 'admin/editorial']) {
    const html = await htmlFor(route);
    assert.match(html, /class="admin-layout"/);
    assert.match(html, /class="workspace-sidebar"/);
    assert.match(html, /family=DM\+Sans/);
    assert.doesNotMatch(html, /class="crt\b|admin-crt|data-theme=/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  }
});

test('Last Train navigation reaches every linked public page and each has a single heading', async () => {
  const map = await htmlFor('sitemap');
  const routes = new Set([...map.matchAll(/href="\/(.*?)"/g)].map(m=>m[1]).filter(path=>path.endsWith('/')));
  assert.ok(!routes.has('blog/'));
  assert.match(await htmlFor('blog'), /Field notes/i);
  for (const path of ['about/', 'projects/', 'experience/', 'archives/', 'resume/']) assert.ok(routes.has(path),path);
  for (const path of ['', ...routes]) {
    const html = await htmlFor(path.replace(/\/$/,''));
    assert.equal((html.match(/<h1\b/g) ?? []).length,1,path);
    assert.match(html,/id="directory"/);
    assert.doesNotMatch(html, /href="\/blog\/"|settings-label/);
    const settings = html.match(/<footer[^>]*>.*?<details id="terminal-settings">(.*?)<\/details>/s)?.[1];
    assert.ok(settings, path);
    assert.match(settings, /aria-label="Settings"/);
    assert.match(settings, /id="crt-toggle"/);
    assert.match(settings, /data-action="sound"/);
    assert.match(html, /<html[^>]*data-theme="dark"/);
    assert.doesNotMatch(html, /data-action="theme"|aniqsaidi\.theme|data-theme="light"/);
    assert.match(html,/href="\/sitemap\/"/);
  }
});

test('Last Train keeps the skyline controls and terminal accessible', async () => {
  const home = await htmlFor('');
  assert.match(home, /<canvas[^>]*aria-label="MRT beneath the Kuala Lumpur skyline at sunset"/);
  assert.match(home, /id="run-train">Run MRT →<\/button>/);
  assert.match(home, /href="\/experience\/">Ride the career line →/);
  for (const path of publicPages) {
    const html = await htmlFor(path);
    const footer = html.match(/<footer[^>]*>(.*?)<\/footer>/s)?.[1] ?? '';
    assert.match(footer, /class="copyright"/);
    assert.doesNotMatch(footer, /<input/);
    assert.match(html, /<dialog id="command-palette"[^>]*>.*?id="terminal-input".*?<\/dialog>/s);
    assert.match(html, /id="terminal-input" aria-label="Terminal command"/);
    assert.match(html, /id="sambal">Powered by Ayam Gepuk<\/button>\s*<a [^>]*href="\/sitemap\/" aria-label="Sitemap"[^>]*>\s*<svg[^>]*aria-hidden="true"/);
    assert.match(html, /id="crt-toggle" aria-pressed="true"/);
  }
});

test('each portfolio section has a distinct decorative pixel scene', async () => {
  const scenes = new Set();
  for (const path of ['about','projects','experience','certifications','awards','leadership','archives']) {
    const html = await htmlFor(path);
    const svg = html.match(/class="pixel-banner">\s*(<svg.*?<\/svg>)/s)?.[1];
    assert.ok(svg, path);
    assert.match(svg, /aria-hidden="true"/);
    assert.ok(!scenes.has(svg), path);
    scenes.add(svg);
  }
  assert.match(await htmlFor('experience'), /aria-label="Career stations"/);
});
