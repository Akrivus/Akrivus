import { work } from './work.js';

export const summary = 'Software engineer and team lead building public-benefit software, with experience in Ruby on Rails, cloud infrastructure, and multiplayer systems.';

export const experience = [
  {
    organization: 'Nava PBC',
    role: 'Software Engineer',
    dates: 'Sep 2024 – Present',
    claims: [
      ['Lead engineering work on the employer experience for Minnesota Paid Leave while continuing to design and implement features.', 'paid-leave-leadership'],
      ['Built employer-facing claim review, user management, and bulk data export workflows.', 'paid-leave-workflows'],
      ['Led initial implementation of authentication and authorization features, including MFA and access policies.', 'paid-leave-identity']
    ]
  },
  {
    organization: 'VisualLive / Unity Technologies',
    role: 'Software Engineer',
    dates: 'Mar 2020 – Jun 2023',
    claims: [
      ['Maintained customer and administrative portals and migrated the Rails platform to Microsoft Azure.', 'visuallive-platform'],
      ['Developed file conversion services and integrations for the cloud platform after VisualLive’s acquisition.', 'unity-conversion']
    ]
  },
  {
    organization: 'Freelance',
    role: 'Software Developer',
    dates: 'Sep 2017 – Mar 2020',
    claims: [
      ['Built a Rails ordering application for an independent coffee retailer.', 'coffee-ordering']
    ]
  }
];

export const projects = [
  { title: 'DIAD', claim: ['Build a browser strategy game with a shared multiplayer simulation and trade economy.', 'diad-simulation'] },
  { title: 'Polbots', claim: ['Build an automated live show and keep background work separate from live playback.', 'polbots-reliability'] }
];

export const skills = [
  ['Languages and frameworks', 'Ruby on Rails, JavaScript, SQL, C#'],
  ['Systems and tooling', 'PostgreSQL, REST, WebSockets, Docker, Kubernetes, Azure, AWS']
];

export const evidence = new Map();

for (const entry of work) {
  for (const id of entry.evidence) {
    if (evidence.has(id)) throw new Error(`Duplicate résumé evidence ID: ${id}`);
    evidence.set(id, entry);
  }
}

for (const [, id] of [...experience.flatMap((job) => job.claims), ...projects.map((project) => project.claim)]) {
  if (!evidence.has(id)) throw new Error(`Missing résumé evidence ID: ${id}`);
}
