import test from 'node:test';
import assert from 'node:assert/strict';
import { expandPrompt } from './engine.mjs';

test('one-sentence coding brief remains intact', () => {
  const x = expandPrompt({ brief: 'Build an offline habit tracker app.' });
  assert.equal(x.mode, 'coding');
  assert.match(x.text, /Build an offline habit tracker app\./);
  assert.match(x.text, /targeted tests/);
});
test('two sentences preserve names, punctuation, and constraints', () => {
  const x = expandPrompt({ brief: 'Write a story about Nila. Keep it under 300 words.' });
  assert.equal(x.mode, 'writing');
  assert.match(x.text, /Write a story about Nila\. Keep it under 300 words\./);
});
test('three sentences and optional notes all survive expansion', () => {
  const x = expandPrompt({ brief:'Create a poster. Show three volunteers. Use teal.',
    audience:'New students', constraints:'No stock photos', detail:'thorough' });
  assert.equal(x.mode,'design');
  assert.match(x.text,/Create a poster\. Show three volunteers\. Use teal\./);
  assert.match(x.text,/Audience: New students/);
  assert.match(x.text,/Additional constraints: No stock photos/);
  assert.match(x.text,/# Handling uncertainty/);
});
test('manual selection overrides detection and compact output is shorter', () => {
  const x = { brief:'Compare options for a website.', type:'research' };
  assert.equal(expandPrompt(x).mode,'research');
  assert.ok(expandPrompt({...x,detail:'compact'}).text.length < expandPrompt(x).text.length);
});
test('plain briefs work without keywords; invalid inputs are rejected', () => {
  assert.equal(expandPrompt({brief:'Organize my week.'}).mode,'general');
  assert.throws(() => expandPrompt({brief:'   '}), /Enter/);
  assert.throws(() => expandPrompt({brief:'a'.repeat(1201)}), /under/);
  assert.throws(() => expandPrompt({brief:'Idea',type:'invalid'}), /valid/);
});
