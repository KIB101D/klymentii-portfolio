import type { ContactLink, ExperienceItem, L10n, Stack } from './types';

export const site: { name: L10n; title: string; intro: L10n; status: L10n; proofs: L10n<readonly string[]> } = {
  name: { uk: 'Климентій Бойко', en: 'Klymentii Boiko', pl: 'Klymentii Boiko' },
  title: 'Full-stack / Product Engineer',
  intro: {
    uk: 'Full-stack розробник, який веде продукт від ідеї та ТЗ до продакшну. 1,5 року досвіду: React і Next.js на фронті, Node.js, Python і PostgreSQL на бекенді, тести й CI. Працюю віддалено з Іспанії.',
    en: 'Full-stack developer who takes a product from idea and brief to production. 1.5 years of experience: React and Next.js on the front end, Node.js, Python and PostgreSQL on the back end, tests and CI. Working remotely from Spain.',
    pl: 'Full-stack developer, który prowadzi produkt od pomysłu i specyfikacji do produkcji. 1,5 roku doświadczenia: React i Next.js na froncie, Node.js, Python i PostgreSQL na backendzie, testy i CI. Pracuję zdalnie z Hiszpanii.',
  },
  status: {
    uk: 'Відкритий до пропозицій · full-time, віддалено',
    en: 'Open to offers · full-time, remote',
    pl: 'Otwarty na oferty · pełny etat, zdalnie',
  },
  proofs: {
    uk: ['Усі проєкти в продакшені', '170+ тестів у Casacast', '400+ тестів у Job Radar', '0 вигаданих фактів у Screen to Bug Report'],
    en: ['Every project is in production', '170+ tests in Casacast', '400+ tests in Job Radar', '0 invented facts in Screen to Bug Report'],
    pl: ['Wszystkie projekty na produkcji', '170+ testów w Casacast', '400+ testów w Job Radar', '0 wymyślonych faktów w Screen to Bug Report'],
  },
};

export const contacts: readonly ContactLink[] = [
  { label: 'Email', href: 'mailto:boiko.klymentii.ua@gmail.com', text: 'boiko.klymentii.ua@gmail.com' },
  { label: 'Telegram', href: 'https://t.me/Klim1q', text: '@Klim1q' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/klymentii-boiko-a92539303/', text: 'klymentii-boiko' },
  { label: 'GitHub', href: 'https://github.com/KIB101D', text: 'KIB101D' },
];

/** Texts come from the Full-stack CV (UA / EN / PL). */
export const experience: readonly ExperienceItem[] = [
  {
    role: { uk: 'Full-stack Developer', en: 'Full-stack Developer', pl: 'Full-stack Developer' },
    company: { uk: 'Фріланс', en: 'Freelance', pl: 'Freelance' },
    period: { uk: '2026', en: '2026', pl: '2026' },
    points: {
      uk: ['Комерційні проєкти за ТЗ замовників, від технічних рішень до деплою: Casacast, «Економ», LOOP.'],
      en: ['Commercial client projects built to a brief, from technical decisions to deployment: Casacast, Ekonom, LOOP.'],
      pl: ['Komercyjne projekty dla klientów według specyfikacji, od decyzji technicznych do wdrożenia: Casacast, Ekonom, LOOP.'],
    },
  },
  {
    role: { uk: 'Frontend Developer', en: 'Frontend Developer', pl: 'Frontend Developer' },
    company: { uk: 'School of Heroes (волонтерство)', en: 'School of Heroes (volunteer)', pl: 'School of Heroes (wolontariat)' },
    period: { uk: 'Трав 2026 – дотепер', en: 'May 2026 – present', pl: 'maj 2026 – obecnie' },
    points: {
      uk: [
        'Сторінка контактів на Next.js з окремим API-клієнтом для Strapi CMS, Zod-валідацією відповідей і безпечними fallback-значеннями при помилках.',
        'Блок соцмереж, повністю керований з CMS, і сторінка 404 (catch-all routing) з текстами, винесеними під локалізацію.',
      ],
      en: [
        'Next.js contacts page with a dedicated Strapi CMS client, Zod response validation and safe fallbacks on errors.',
        'CMS-driven social links block and a 404 page (catch-all routing) with copy extracted for localisation.',
      ],
      pl: [
        'Strona kontaktowa w Next.js z osobnym klientem API dla Strapi CMS, walidacją odpowiedzi przez Zod i bezpiecznymi wartościami domyślnymi przy błędach.',
        'Blok social media zarządzany z CMS i strona 404 (catch-all routing) z tekstami gotowymi do lokalizacji.',
      ],
    },
  },
  {
    role: { uk: 'Junior Frontend Developer', en: 'Junior Frontend Developer', pl: 'Junior Frontend Developer' },
    company: { uk: 'DMA EU (стажування)', en: 'DMA EU (internship)', pl: 'DMA EU (staż)' },
    period: { uk: 'Січ 2026 – Квіт 2026', en: 'Jan 2026 – Apr 2026', pl: 'sty 2026 – kwi 2026' },
    points: {
      uk: [
        'Внутрішня аналітична адмін-панель на 50+ компонентів (React, TypeScript, React Router): статистика, діаграми, порівняльна звітність по сегментах даних.',
        'Управління користувачами з гнучкими рівнями прав доступу та інтеграцією з REST API бекенду.',
        'Рефакторинг архітектури компонентів: обробка помилок і крайніх випадків у TypeScript, розбиття великих компонентів за принципом єдиної відповідальності.',
      ],
      en: [
        'Internal analytics admin panel of 50+ components (React, TypeScript, React Router): statistics, charts and comparative reports across data segments.',
        'User management with granular access levels, integrated with the backend REST API.',
        'Component architecture refactoring: TypeScript error and edge-case handling, splitting large components by single responsibility.',
      ],
      pl: [
        'Wewnętrzny panel analityczny z ponad 50 komponentów (React, TypeScript, React Router): statystyki, wykresy i raporty porównawcze według segmentów danych.',
        'Zarządzanie użytkownikami z elastycznymi poziomami uprawnień i integracją z REST API backendu.',
        'Refaktoryzacja architektury komponentów: obsługa błędów i przypadków brzegowych w TypeScript, podział dużych komponentów zgodnie z zasadą pojedynczej odpowiedzialności.',
      ],
    },
  },
  {
    role: { uk: 'Front-End Developer', en: 'Front-End Developer', pl: 'Front-End Developer' },
    company: { uk: 'StudentAbroad', en: 'StudentAbroad', pl: 'StudentAbroad' },
    period: { uk: 'Трав 2025 – Лист 2025', en: 'May 2025 – Nov 2025', pl: 'maj 2025 – lis 2025' },
    points: {
      uk: [
        'Пошук і фільтрація по каталогу країн і програм обміну з debounce-запитами до API.',
        'Клієнтська пагінація для невеликого списку країн і серверна для довідника університетів.',
      ],
      en: [
        'Search and filtering across a catalogue of countries and exchange programmes with debounced API requests.',
        'Client-side pagination for the short country list and server-side pagination for the university directory.',
      ],
      pl: [
        'Wyszukiwanie i filtrowanie katalogu krajów i programów wymiany z zapytaniami do API z debounce.',
        'Paginacja po stronie klienta dla krótkiej listy krajów i paginacja serwerowa dla katalogu uczelni.',
      ],
    },
  },
];

/** Key line shown on Home; the groups (like the Full-stack CV) open under "Full stack". */
export const stack: Stack = {
  key: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Django', 'PostgreSQL', 'Tailwind CSS', 'Three.js', 'Vitest'],
  groups: [
    {
      title: { uk: 'Фронтенд', en: 'Frontend', pl: 'Frontend' },
      items: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'Zustand', 'React Flow', 'd3'],
    },
    {
      title: { uk: 'Бекенд', en: 'Back end', pl: 'Backend' },
      items: ['Node.js (Fastify)', 'Python (Django, FastAPI)', 'PostgreSQL', 'Drizzle ORM', 'DynamoDB', 'Zod', 'REST API', 'Stripe', 'Telegram Bot API'],
    },
    {
      title: { uk: 'Якість та інфра', en: 'Quality and infra', pl: 'Jakość i infra' },
      items: ['Vitest', 'pytest', 'GitHub Actions', 'Docker', 'Vercel', 'Neon'],
    },
    {
      title: { uk: '3D і анімація', en: '3D and motion', pl: '3D i animacja' },
      items: ['Three.js', 'GSAP', 'Lenis', 'Web Audio API'],
    },
  ],
};
