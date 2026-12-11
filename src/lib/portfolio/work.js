const studies = import.meta.glob('./studies/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

const archive = import.meta.glob('../../../static/obsidian/Case Studies/*.md', {
  eager: true,
  query: '?raw',
  import: 'default'
});

export const featuredWork = [
  {
    slug: 'minnesota-paid-leave',
    title: 'Minnesota Paid Leave',
    category: 'Public-benefit engineering',
    summary: 'Building employer workflows for a statewide paid leave program and leading the team that works on them.',
    evidence: ['paid-leave-workflows', 'paid-leave-identity', 'paid-leave-leadership']
  },
  {
    slug: 'diad',
    title: 'DIAD',
    category: 'Multiplayer systems',
    summary: 'Making geography matter in a browser strategy game through trade, transport, and a shared simulation.',
    evidence: ['diad-simulation']
  },
  {
    slug: 'polbots',
    title: 'Polbots',
    category: 'AI-driven media',
    summary: 'Keeping an automated live show running while generating episodes and recaps.',
    evidence: ['polbots-reliability']
  }
].map((entry) => ({ ...entry, source: studies[`./studies/${entry.slug}.md`] }));

export const archivedWork = [
  ['visuallive', 'VisualLive', ['visuallive-platform']],
  ['unity', 'Unity Technologies', ['unity-conversion']],
  ['freelancing', 'Freelancing', ['freelance-development']],
  ['order-coffee-online', 'Order Coffee Online', ['coffee-ordering']],
  ['syntreno', 'Syntreno'],
  ['portfolio', 'Portfolio', [], 'https://github.com/Akrivus/Akrivus'],
  ['confable', 'Confable', [], 'https://github.com/Akrivus/Confable'],
  ['block-party', 'Block Party', [], 'https://github.com/Akrivus/BlockParty'],
  ['photogo', 'PhotoGo', [], 'https://github.com/Akrivus/PhotoGo'],
  ['chatws', 'ChatWS', [], 'https://github.com/Akrivus/ChatWS'],
  ['mobimenu', 'MobiMenu', [], 'https://github.com/Akrivus/MobiMenu'],
  ['hackcar', 'HackCar', [], 'https://github.com/Akrivus/HackCar']
].map(([slug, title, evidence = [], repository]) => ({
  slug,
  title,
  evidence,
  repository,
  category: 'Archive',
  summary: `From Owen Adrian’s project archive: ${title}.`,
  source: archive[`../../../static/obsidian/Case Studies/${title}.md`]
}));

export const work = [...featuredWork, ...archivedWork];

export const writing = [
  {
    slug: 'testing-multiplayer',
    title: 'What a multiplayer benchmark can tell me',
    summary: 'How I use benchmarks and playtests to answer different questions about DIAD.',
    source: studies['./studies/testing-multiplayer.md'],
    related: featuredWork[1]
  }
];

for (const entry of [...work, ...writing]) {
  if (!entry.source?.trim()) {
    throw new Error(`Missing Markdown for ${entry.slug}`);
  }
}
