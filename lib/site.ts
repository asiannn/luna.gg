export const SITE = {
  domain: 'luna.gg',
  brand: 'luna',
  brandTld: '.gg',
  bootlegSub: '/ bootleg',
  title: 'Luna Gurnee (BOOTLEG EDITION) — luna.gg',
  description:
    'The most deliberate bootleg clone of pawful.dev. Portfolio of Luna Gurnee, restyled with tame.gg CSS. Not affiliated.',
  originals: [
    { label: 'pawful.dev', href: 'https://pawful.dev' },
    { label: 'bunni.me', href: 'https://bunni.me' },
  ],
  stolenFrom: [
    { label: 'tame.gg', href: 'https://tame.gg' },
    { label: 'tame.gg/projects', href: 'https://tame.gg/projects' },
  ],
  compare: {
    originalLabel: 'Original',
    originalName: 'pawful',
    originalTld: '.dev',
    originalNote: "Luna's actual portfolio. Clean, professional, authorized.",
    bootlegLabel: 'Bootleg (you are here)',
    bootlegName: 'luna',
    bootlegTld: '.gg',
    bootlegNote: 'Same Luna, different domain, tame.gg gold glass everywhere. Obviously fake.',
  },
  person: {
    name: 'Luna Gurnee',
    firstName: 'Luna',
    handle: 'luna',
    alias: 'pawful',
    location: 'Los Angeles, California',
    email: 'luna@pawful.dev',
    tagline:
      'I architect secure clusters, automate deployments, and write high-performance systems.',
    heroLead:
      'Systems administrator and software engineer based in Los Angeles. This page is a shameless bootleg of pawful.dev wearing tame.gg\'s outfit.',
    statusLabel: 'Available',
    statusClass: '',
    contactLead:
      'Whether you have a question about infrastructure, need a systems expert, or just want to talk tech, my inbox is open.',
    realSiteHref: 'https://pawful.dev',
    realSiteLabel: 'pawful.dev',
  },
  footerTagline:
    'The most deliberate, obvious bootleg on the internet. Portfolio content belongs to Luna Gurnee. Visual design belongs to tame.gg. This site belongs to chaos.',
  est: 'EST. BOOTLEG 2026',
} as const;
