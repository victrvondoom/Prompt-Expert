import { expandPrompt, modes } from './engine.mjs';

const field = (id) => document.getElementById(id);
const brief = field('brief');
const output = field('output');
const status = field('status');
const copy = field('copy');
const resultType = field('result-type');
const idle = 'Your prompt will appear here. You can edit it before copying.';

for (const [value, label] of modes) field('type').add(new Option(label, value));
const syncCopy = () => { copy.disabled = !output.value.trim(); };

field('brief-form').addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    const result = expandPrompt({
      brief: brief.value, type: field('type').value, detail: field('detail').value,
      audience: field('audience').value, constraints: field('constraints').value,
    });
    output.value = result.text;
    resultType.textContent = `${result.label} prompt · Editable`;
    status.textContent = 'Prompt ready.';
    syncCopy();
    output.focus();
  } catch (error) {
    status.textContent = error.message;
    brief.focus();
  }
});
field('example').addEventListener('click', () => {
  brief.value = 'Build a habit tracker website for college students. It should work offline and let users see their weekly streaks.';
  brief.focus();
});
field('clear').addEventListener('click', () => {
  output.value = '';
  resultType.textContent = idle;
  status.textContent = 'Output cleared.';
  syncCopy();
});
output.addEventListener('input', syncCopy);
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = 'Copied.';
  } catch {
    output.focus();
    output.select();
    status.textContent = 'Text selected. Press Ctrl+C or use your device’s Copy command.';
  }
});
