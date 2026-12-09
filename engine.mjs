const profiles = {
  general: {
    label: 'General',
    steps: ['Identify the main objective, audience, and constraints in the brief.', 'Produce the requested deliverable. Use clear headings or steps where they make it easier to use.', 'Flag only assumptions that would materially change the outcome.'],
    checks: 'The result answers the original request, preserves every stated constraint, and is usable as delivered.',
  },
  coding: {
    label: 'Coding',
    steps: ['Identify the expected behavior and intended entry point. If an existing project is supplied, inspect its conventions first.', 'Implement the smallest complete solution. Handle relevant edge cases without introducing unnecessary dependencies.', 'Include setup or run commands, targeted tests, and any verification limits.'],
    checks: 'The implementation is runnable, dependencies and assumptions are explicit, and success is covered by at least one concrete test.',
  },
  writing: {
    label: 'Writing',
    steps: ['Identify the audience, purpose, and appropriate tone.', 'Write the actual piece, not a plan for writing it. Give it a clear opening, useful specifics, and a strong ending.', 'Use placeholders for missing facts instead of inventing them.'],
    checks: 'The piece fits the intended reader, length, and format; remove filler and avoid unsupported claims.',
  },
  design: {
    label: 'Design',
    steps: ['Define the audience, intended use, and the central idea before choosing visual details.', 'Specify layout, hierarchy, color, typography, and the key interactions or scenes that matter to this brief.', 'Explain how to adapt the result to the requested format and screen size.'],
    checks: 'The result is legible, coherent, and concrete enough for someone else to implement or produce.',
  },
  research: {
    label: 'Research',
    steps: ['Define the question and comparison criteria. Prioritize primary sources where available.', 'Separate verified findings, reasonable inferences, and open questions.', 'Synthesize the evidence into a useful answer and include sources for factual claims when available.'],
    checks: 'The conclusion follows from the evidence, limitations are clear, and no citations or measurements are invented.',
  },
};

const signals = {
  coding: /\b(app|website|javascript|python|typescript|code|api|database|react|script|software)\b/i,
  writing: /\b(story|email|essay|article|caption|poem|blog|write|newsletter|pitch)\b/i,
  design: /\b(logo|poster|image|interface|brand|design|layout|illustration|video)\b/i,
  research: /\b(compare|research|evaluate|investigate|evidence|study|sources)\b/i,
};

export const modes = Object.entries(profiles).map(([key, p]) => [key, p.label]);
export const maxBrief = 1200;
const clean = (value = '') => String(value).trim().replace(/\s+/g, ' ');

export function expandPrompt({ brief, type = 'auto', detail = 'detailed', audience = '', constraints = '' } = {}) {
  const source = clean(brief);
  if (!source) throw new Error('Enter at least one sentence or short idea.');
  if (source.length > maxBrief) throw new Error('Keep the idea under 1,201 characters.');
  if (type !== 'auto' && !Object.hasOwn(profiles, type)) throw new Error('Choose a valid prompt type.');
  if (!['compact', 'detailed', 'thorough'].includes(detail)) throw new Error('Choose a valid detail level.');
  const mode = type === 'auto'
    ? Object.keys(signals).find(key => signals[key].test(source)) ?? 'general'
    : type;
  const { label, steps, checks } = profiles[mode];
  const optional = [
    clean(audience) && `Audience: ${clean(audience)}`,
    clean(constraints) && `Additional constraints: ${clean(constraints)}`,
  ].filter(Boolean);
  const parts = [
    '# Goal',
    source,
    '',
    '# Requirements',
    ...optional,
    'Follow the brief as written. Preserve named entities, stated constraints, and the requested language. Do not invent missing facts.',
    '',
    '# What to deliver',
    ...steps.slice(0, detail === 'compact' ? 2 : 3).map((step, i) => `${i + 1}. ${step}`),
    '',
    '# Quality check',
    checks,
  ];
  if (detail === 'thorough') {
    parts.push('', '# Handling uncertainty',
      'Proceed with reversible assumptions when possible and state them briefly. If an essential input is missing, ask no more than two focused questions.',
      '', '# Final response',
      'Put the finished deliverable first. Add a short verification or limitations note only if it helps the reader use the result.');
  }
  return { mode, label, text: parts.join('\n') };
}
