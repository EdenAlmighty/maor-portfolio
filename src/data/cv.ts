// The CV, as data: the /cv page renders it, and the PDF (scripts/cv-pdf.mjs) is printed
// from that page, so the two never disagree. The PDF must fit on one A4 page. Each
// project's CV bullets live in its own file (the `cv` field). Source: sources/Maor_QA_Engineer_CV.pdf,
// with the corrections listed in CONTENT-MAP.md section 6 (one name per app, "Urban
// Routes" instead of "Uber Routes", the data file described as it is).

export const summary =
  'QA engineer who tests web and mobile apps by hand, in code and under load. I write test plans and test cases, automate checks in Playwright and WebdriverIO, test APIs with Postman, Bruno and Jest, run load tests in Apache JMeter, and report bugs with clear steps and evidence. TripleTen QA Engineering graduate with three freelance projects on live apps. Five years as a caregiver taught me clear communication and a user-centred approach.';

// One line per group in the PDF. Names match the words job ads use, so applicant
// tracking systems find them.
export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Testing',
    items: [
      'Manual',
      'Exploratory',
      'Functional',
      'Regression',
      'UI',
      'API',
      'Mobile',
      'Load and performance',
      'Accessibility',
      'Data-driven',
    ],
  },
  {
    group: 'Test design',
    items: [
      'Test plans',
      'Test cases',
      'Requirements',
      'Bug reports',
      'Test summary reports',
      'Boundary values',
      'Equivalence classes',
      'Agile',
    ],
  },
  {
    group: 'Automation',
    items: [
      'Playwright',
      'WebdriverIO',
      'Mocha',
      'Jest',
      'Katalon Studio',
      'Page object model',
      'GitHub Actions',
    ],
  },
  {
    group: 'Tools',
    items: [
      'Jira',
      'Postman',
      'Bruno',
      'Apache JMeter',
      'BlazeMeter',
      'Android Studio',
      'Chrome DevTools',
      'Git',
      'GitHub',
    ],
  },
  {
    group: 'Code and data',
    items: ['JavaScript', 'Node.js', 'SQL', 'PostgreSQL', 'HTML', 'CSS', 'JSON', 'XML'],
  },
];

export const history: { role: string; org: string; place: string; dates: string }[] = [
  {
    role: 'Elderly care provider',
    org: 'Nathan',
    place: 'Tel Aviv, Israel',
    dates: 'Jan 2020 to Dec 2024',
  },
  {
    role: 'Base security (military service)',
    org: 'IDF',
    place: 'Galil base, Ramat HaSharon, Israel',
    dates: 'Oct 2012 to Apr 2013',
  },
  {
    role: 'Office mail service',
    org: 'American Union',
    place: 'New York City, USA',
    dates: 'Oct 2008 to May 2009',
  },
];

export const education = {
  title: 'QA Engineering Certificate',
  org: 'TripleTen Israel',
  place: 'Tel Aviv, Israel',
  start: '2024-03',
  end: '2024-08',
};
