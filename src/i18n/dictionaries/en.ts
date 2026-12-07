/** English is the schema: uk.ts and pl.ts are typed as `Dictionary`, so a missing or extra key is a type error. */
export const en = {
  meta: {
    title: 'Klymentii Boiko, Full-stack / Product Engineer',
    description: 'Projects by Klymentii Boiko: Casacast, Screen to Bug Report, Ekonom, Job Radar, LOOP, Epoch, Canopy Configurator.',
  },
  nav: {
    skip: 'Skip to content',
    main: 'Main navigation',
    language: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
  },
  home: {
    heading: 'Projects',
    experience: 'Experience',
    skills: 'Stack:',
    contacts: 'Contacts',
    more: 'More',
  },
  project: {
    labels: {
      freelance: 'Freelance',
      product: 'Product',
      pet: 'Pet project',
    },
    back: 'All projects',
    demo: 'Live demo',
    github: 'GitHub',
    stack: 'Stack',
    opensInNewTab: 'opens in a new tab',
    details: 'Read more',
    code: 'Code',
    task: 'Task',
    solution: 'Solution',
    result: 'Result',
  },
};

export type Dictionary = typeof en;
