import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

const htmlPath = new URL('../docs/agents/index.html', import.meta.url);
const scriptPath = new URL('../docs/agents/app.js', import.meta.url);
const stylePath = new URL('../docs/agents/styles.css', import.meta.url);
const homePath = new URL('../docs/index.html', import.meta.url);
const homeScriptPath = new URL('../docs/script.js', import.meta.url);

const [html, script, styles, home, homeScript] = await Promise.all([
  readFile(htmlPath, 'utf8'),
  readFile(scriptPath, 'utf8'),
  readFile(stylePath, 'utf8'),
  readFile(homePath, 'utf8'),
  readFile(homeScriptPath, 'utf8'),
]);

test('the hub has unique element IDs and an accessible page structure', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'element IDs must be unique');
  assert.match(html, /<main>/);
  assert.match(html, /<h1[^>]*id="page-title"/);
  assert.match(html, /class="skip-link" href="#workspace"/);
  assert.match(html, /aria-live="polite"/);
});

test('every translated HTML key exists in both language dictionaries', () => {
  const keys = new Set([...html.matchAll(/data-copy="([^"]+)"/g)].map((match) => match[1]));
  const englishBlock = script.slice(script.indexOf('en: {'), script.indexOf('de: {'));
  const germanBlock = script.slice(script.indexOf('de: {'), script.indexOf('const agents'));
  for (const key of keys) {
    assert.match(englishBlock, new RegExp(`\\b${key}:`), `missing English key: ${key}`);
    assert.match(germanBlock, new RegExp(`\\b${key}:`), `missing German key: ${key}`);
  }
});

test('the registry contains the four evidence-backed systems', () => {
  for (const id of ['SYS-01', 'SYS-02', 'SYS-03', 'SYS-04']) assert.match(script, new RegExp(id));
  assert.match(script, /Evidence Analyst/);
  assert.match(script, /Support Triage/);
  assert.match(script, /Portfolio Guide/);
  assert.match(script, /Trace Auditor/);
});

test('planned Power Automate work is not presented as completed', () => {
  assert.match(html, /PLANNED · NOT BUILT/);
  assert.match(html, /not presented as current experience/);
});

test('responsive and reduced-motion rules are present', () => {
  assert.match(styles, /@media \(max-width: 760px\)/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test('the portfolio homepage links to the hub in both languages', () => {
  assert.match(home, /href="agents\/index\.html" data-i18n="nav\.agents"/);
  assert.match(home, /data-i18n="agentHub\.button"/);
  assert.match(homeScript, /agents: 'Agent hub'/);
  assert.match(homeScript, /agents: 'Agent Hub'/);
  assert.match(homeScript, /agentHub: \{ kicker: 'NEW \/ AGENT OPERATIONS'/);
  assert.match(homeScript, /agentHub: \{ kicker: 'NEU \/ AGENTENBETRIEB'/);
});
