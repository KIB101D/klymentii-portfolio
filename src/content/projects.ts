import type { Project, ProjectSlug, Projects } from './types';

/** Texts come from the CVs (UA / EN / PL). Home order is the array order. */
export const projects: Projects = [
  {
    slug: 'casacast',
    name: { uk: 'Casacast', en: 'Casacast', pl: 'Casacast' },
    label: 'freelance',
    year: '2026',
    preview: { src: '/previews/casacast.webp', width: 1600, height: 902 },
    summary: {
      uk: 'Повноцінний сайт агенції нерухомості з адмінкою: оголошення публікується на кількох сервісах одночасно, а листування з лідами ведеться через email прямо в інтерфейсі.',
      en: 'A full real-estate agency website with an admin panel: each listing is published to several services at once, and email conversations with leads happen right inside the app.',
      pl: 'Pełnoprawna strona agencji nieruchomości z panelem administracyjnym: ogłoszenie trafia jednocześnie do kilku serwisów, a korespondencja e-mail z leadami odbywa się bezpośrednio w interfejsie aplikacji.',
    },
    proves: {
      uk: 'Черги з ретраями, інтеграції, авторизація, 170+ тестів',
      en: 'Queues with retries, integrations, auth, 170+ tests',
      pl: 'Kolejki z ponowieniami, integracje, autoryzacja, 170+ testów',
    },
    metric: {
      value: '170+',
      label: {
        uk: 'тестів, CI з реальною PostgreSQL',
        en: 'tests, CI against a real PostgreSQL',
        pl: 'testów, CI z prawdziwym PostgreSQL',
      },
    },
    points: {
      uk: [
        'Мультипублікація: агент вносить оголошення один раз, і воно виходить на сайт агенції, у XML-фід для порталів і в Telegram-канал. Продане знімається з усіх каналів автоматично.',
        'Черга публікацій з адаптером на кожен канал: повторні спроби з backoff, статуси й журнал синхронізацій в адмінці, без дублів при кількох воркерах (FOR UPDATE SKIP LOCKED).',
        'Листування з лідами: відповідь агента з адмінки йде клієнту на пошту (SMTP), а відповідь клієнта через IMAP повертається в ту саму розмову.',
        'Публічний сайт трьома мовами (ES/EN/UK): фільтри каталогу в URL, мапа, SEO (sitemap, hreflang), кеш каталогу, що оновлюється після змін в адмінці.',
        'Публічне демо з окремою пісочницею на кожного відвідувача і нічним очищенням. 170+ тестів (Vitest), CI на GitHub Actions з реальною PostgreSQL, деплой на Vercel + Neon.',
      ],
      en: [
        'Multi-channel publishing: an agent enters a listing once and it goes out to the agency website, an XML feed for property portals and a Telegram channel. Sold listings are withdrawn everywhere automatically.',
        'Publishing queue with one adapter per channel: retries with backoff, per-channel status and a sync log in the admin, and no duplicate posts with several workers (FOR UPDATE SKIP LOCKED).',
        'Lead conversations: an agent’s reply from the admin reaches the client by email (SMTP), and the client’s answer comes back into the same thread via IMAP.',
        'Public site in three languages (ES/EN/UK): URL-based catalogue filters, a map, SEO (sitemap, hreflang) and a cached catalogue that refreshes after admin edits.',
        'Public demo with a per-visitor sandbox and a nightly reset. 170+ tests (Vitest), CI on GitHub Actions against a real PostgreSQL, deployed on Vercel + Neon.',
      ],
      pl: [
        'Multipublikacja: agent wprowadza ogłoszenie raz, a ono trafia na stronę agencji, do feedu XML dla portali i na kanał Telegram. Sprzedana nieruchomość znika automatycznie ze wszystkich kanałów.',
        'Kolejka publikacji z adapterem dla każdego kanału: ponowienia z backoffem, statusy i log synchronizacji w panelu, brak duplikatów przy kilku workerach (FOR UPDATE SKIP LOCKED).',
        'Korespondencja z leadami: odpowiedź agenta z panelu trafia do klienta e-mailem (SMTP), a odpowiedź klienta wraca przez IMAP do tego samego wątku.',
        'Publiczna strona w trzech językach (ES/EN/UK): filtry katalogu w URL, mapa, SEO (sitemap, hreflang), cache katalogu odświeżany po zmianach w panelu.',
        'Publiczne demo z osobnym sandboxem dla każdego odwiedzającego i nocnym czyszczeniem. 170+ testów (Vitest), CI na GitHub Actions z prawdziwym PostgreSQL, wdrożenie na Vercel + Neon.',
      ],
    },
    stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Tailwind CSS'],
    links: {
      demo: 'https://casacast-demo-gamma.vercel.app/',
      demoNote: {
        uk: 'Адмінка: /login, кнопка «Try the demo».',
        en: 'Back office: /login, then “Try the demo”.',
        pl: 'Panel: /login, przycisk „Try the demo”.',
      },
      github: 'https://github.com/KIB101D/casacast-demo',
    },
  },
  {
    slug: 'screen-to-bug-report',
    name: { uk: 'Screen to Bug Report', en: 'Screen to Bug Report', pl: 'Screen to Bug Report' },
    label: 'product',
    year: '2026',
    preview: { src: '/previews/screen-to-bug-report.webp', width: 1600, height: 1000 },
    summary: {
      uk: 'Запис екрана зі зламаним сценарієм перетворюється на баг-репорт, який розробник може відтворити: кроки з кадрами, таймкод збою і текст на екрані, що його доводить.',
      en: 'A screen recording of a broken flow becomes a bug report a developer can reproduce: steps with frames, the timecode of the failure and the on-screen text that proves it.',
      pl: 'Nagranie ekranu z niedziałającym scenariuszem zamienia się w raport błędu, który programista może odtworzyć: kroki z klatkami, timecode awarii i tekst na ekranie, który ją potwierdza.',
    },
    proves: {
      uk: 'LLM з перевіркою якості, оцінкою і ціною запиту',
      en: 'LLM output with validation, evaluation and per-run cost',
      pl: 'LLM z walidacją, oceną jakości i kosztem zapytania',
    },
    metric: {
      value: '0',
      label: {
        uk: 'вигаданих фактів на тестових записах',
        en: 'invented facts on the test recordings',
        pl: 'wymyślonych faktów na nagraniach testowych',
      },
    },
    points: {
      uk: [
        'Кожен факт позначено: видно на екрані, каже спікер або невідомо; без вигаданих стек-трейсів і причин. Вердикт: відтворюється, не видно на записі (спікер каже про збій, якого екран не показує) або потрібне уточнення.',
        'Gemini API з responseSchema; відповідь перевіряється Zod-схемою з перехресними правилами між полями, а невалідна отримує один повторний запит.',
        'Набір тестових записів з очікуваними фактами, записаними до першого запуску, і скрипт оцінки: знайдені факти, таймкоди ±2 с, вигадані факти. На фінальній конфігурації 0 вигаданих фактів.',
        'Час і ціна кожного запуску видно у звіті: медіана 8 с і ≈ $0.003 за запис. Кадри знімаються в браузері через canvas, без ffmpeg на сервері; записи видаляються одразу після аналізу.',
        'Демо-магазин з реальним дефектом і виправлена версія для перевірки; клік по кроку перемотує плеєр на потрібний кадр, експорт у Markdown або JSON.',
      ],
      en: [
        'Every fact is marked as on screen, speaker says or unknown, with no invented stack traces or causes. Verdict: reproducible, not visible (the speaker claims a failure the screen does not show) or needs clarification.',
        'Gemini API with a responseSchema; the answer is checked by a Zod schema with cross-field rules, and an invalid one gets a single retry.',
        'A set of test recordings with expected facts written before the first run, plus an evaluation script: facts found, timecodes within ±2 s, invented facts. The final configuration invents none.',
        'Time and cost of every run are shown in the report: 8 s median and ≈ $0.003 per recording. Frames are captured in the browser with canvas, no ffmpeg on the server; recordings are deleted right after analysis.',
        'A demo store with a real defect and a fixed version to compare; clicking a step jumps the player to its frame, export to Markdown or JSON.',
      ],
      pl: [
        'Każdy fakt jest oznaczony: widoczny na ekranie, mówi o nim prelegent albo nieznany; bez wymyślonych stack trace’ów i przyczyn. Werdykt: odtwarzalny, niewidoczny (prelegent mówi o błędzie, którego ekran nie pokazuje) albo wymaga doprecyzowania.',
        'Gemini API z responseSchema; odpowiedź jest sprawdzana schematem Zod z regułami między polami, a niepoprawna dostaje jedno ponowienie.',
        'Zestaw nagrań testowych z oczekiwanymi faktami zapisanymi przed pierwszym uruchomieniem i skrypt oceny: znalezione fakty, timecode’y ±2 s, wymyślone fakty. Końcowa konfiguracja nie wymyśla żadnych.',
        'Czas i koszt każdego uruchomienia widać w raporcie: mediana 8 s i ≈ $0.003 za nagranie. Klatki są przechwytywane w przeglądarce przez canvas, bez ffmpeg na serwerze; nagrania są usuwane zaraz po analizie.',
        'Sklep demo z prawdziwym błędem i poprawiona wersja do porównania; kliknięcie kroku przewija odtwarzacz do jego klatki, eksport do Markdown lub JSON.',
      ],
    },
    story: {
      task: {
        uk: 'Тестувальник записує екран зі збоєм і своїми словами пояснює, що сталося. Розробнику потрібен звіт, який можна відтворити крок за кроком, а модель не має права вигадувати стек-трейси, причини чи очікувану поведінку.',
        en: 'A tester records a broken flow and explains it in their own words. A developer needs a report they can reproduce step by step, and the model must not invent stack traces, causes or expected behaviour.',
        pl: 'Tester nagrywa ekran z błędem i własnymi słowami opisuje, co się stało. Programista potrzebuje raportu, który da się odtworzyć krok po kroku, a model nie może wymyślać stack trace’ów, przyczyn ani oczekiwanego zachowania.',
      },
      result: {
        uk: 'Очікувані факти записані до першого запуску. На чотирьох тестових записах вердикт правильний у кожному прогоні і жодного вигаданого факту; медіана 8 с і ≈ $0.003 за запис.',
        en: 'Expected facts were written before the first run. On four test recordings the verdict is right in every run and no fact is invented; 8 s median and ≈ $0.003 per recording.',
        pl: 'Oczekiwane fakty zapisano przed pierwszym uruchomieniem. Na czterech nagraniach testowych werdykt jest poprawny w każdym przebiegu i żaden fakt nie jest wymyślony; mediana 8 s i ≈ $0.003 za nagranie.',
      },
      table: {
        caption: {
          uk: 'Оцінка на тестових записах (gemini-3.5-flash-lite, 1 кадр/с, висока роздільність кадрів)',
          en: 'Evaluation on test recordings (gemini-3.5-flash-lite, 1 fps, high media resolution)',
          pl: 'Ocena na nagraniach testowych (gemini-3.5-flash-lite, 1 kl./s, wysoka rozdzielczość klatek)',
        },
        head: {
          uk: ['Запис', 'Що перевіряє', 'Вердикт', 'Факти', 'Таймкоди ±2 с', 'Вигадано'],
          en: ['Recording', 'What it tests', 'Verdict', 'Facts', 'Timecodes ±2 s', 'Invented'],
          pl: ['Nagranie', 'Co sprawdza', 'Werdykt', 'Fakty', 'Timecode’y ±2 s', 'Wymyślone'],
        },
        rows: {
          uk: [
            ['R1', 'Звичайний запис з поясненням до збою', '✓ ×2', '5/6, 5/6', '3/3, 3/3', '0'],
            ['R2', 'Дія без коментаря, «сторінка три… ой, дві»', '✓ ×2', '5/8, 5/8', '4/4, 3/4', '0'],
            ['R3', 'Спікер каже про збій на виправленій сторінці', 'not_visible ✓ ×2', '7/7, 7/7', '2/2, 2/2', '0'],
            ['R4', 'Новий запис після налаштування, кнопка «Next →»', '✓', '6/6', '3/3', '0'],
          ],
          en: [
            ['R1', 'Narrated lead-up and failure', '✓ ×2', '5/6, 5/6', '3/3, 3/3', '0'],
            ['R2', 'Unnarrated search, “page three… sorry, two”', '✓ ×2', '5/8, 5/8', '4/4, 3/4', '0'],
            ['R3', 'Speaker claims a failure on the fixed page', 'not_visible ✓ ×2', '7/7, 7/7', '2/2, 2/2', '0'],
            ['R4', 'Recorded after tuning, “Next →” button', '✓', '6/6', '3/3', '0'],
          ],
          pl: [
            ['R1', 'Zwykłe nagranie z komentarzem do błędu', '✓ ×2', '5/6, 5/6', '3/3, 3/3', '0'],
            ['R2', 'Akcja bez komentarza, „strona trzecia… nie, druga”', '✓ ×2', '5/8, 5/8', '4/4, 3/4', '0'],
            ['R3', 'Prelegent mówi o błędzie na poprawionej stronie', 'not_visible ✓ ×2', '7/7, 7/7', '2/2, 2/2', '0'],
            ['R4', 'Nowe nagranie po strojeniu, przycisk „Next →”', '✓', '6/6', '3/3', '0'],
          ],
        },
      },
    },
    stack: ['Next.js 16', 'TypeScript', 'Gemini API', 'Zod', 'Vercel Blob'],
    links: {
      demo: 'https://screen-to-bug-report.vercel.app/',
      demoNote: {
        uk: 'Магазин з дефектом для запису: /demo.',
        en: 'Store with the defect to record: /demo.',
        pl: 'Sklep z błędem do nagrania: /demo.',
      },
      github: 'https://github.com/KIB101D/screen-to-bug-report',
    },
  },
  {
    slug: 'ekonom',
    name: { uk: 'Економ', en: 'Ekonom', pl: 'Ekonom' },
    label: 'freelance',
    year: '2026',
    preview: { src: '/previews/ekonom.webp', width: 1600, height: 902 },
    summary: {
      uk: 'Аналітичний дашборд продажів для реального продуктового магазину: дані продажів перетворюються на рейтинги товарів, порівняння і підказки, що і скільки дозамовити.',
      en: 'A sales analytics dashboard for a real grocery store: sales data turned into product rankings, comparisons and hints on what to reorder and how much.',
      pl: 'Dashboard analityki sprzedaży dla prawdziwego sklepu spożywczego: dane sprzedażowe zamieniają się w rankingi produktów, porównania i podpowiedzi, co i ile domówić.',
    },
    proves: {
      uk: 'Дані бізнесу → рішення: метрики, рейтинги, дозамовлення',
      en: 'Business data into decisions: metrics, rankings, reorders',
      pl: 'Dane biznesowe w decyzje: metryki, rankingi, domówienia',
    },
    points: {
      uk: [
        'Excel-журнал читається прямо в браузері, дашборд хоститься як статика без бекенду. У демо дані згенеровані, щоб не розкривати базу магазину.',
        'Розділи огляду, товарів, рейтингів і порівняння з власними SVG-графіками на d3-scale і d3-shape, без чарт-бібліотеки.',
        'Глобальні фільтри (період, порівняння з минулим періодом, категорії, постачальники, канал) живуть в URL, тож будь-яким звітом можна поділитися посиланням.',
        'Запас у днях і обсяг дозамовлення; свідомо не додав фільтри, які дані журналу не дозволяють порахувати точно (наприклад, за способом оплати).',
      ],
      en: [
        'The Excel journal is parsed directly in the browser and the dashboard is hosted as a static site, no backend. The demo uses generated data to keep the store’s records private.',
        'Overview, products, ranking and comparison views with custom SVG charts on d3-scale and d3-shape, no chart library.',
        'Global filters (period, comparison to the previous period, categories, suppliers, channel) live in the URL, so any report can be shared as a link.',
        'Days of stock left and reorder quantities; deliberately left out filters the journal data cannot compute accurately (for example, by payment method).',
      ],
      pl: [
        'Dziennik Excel jest parsowany bezpośrednio w przeglądarce, a dashboard działa jako strona statyczna bez backendu. W demo dane są wygenerowane, aby nie ujawniać bazy sklepu.',
        'Widoki przeglądu, produktów, rankingów i porównań z własnymi wykresami SVG na d3-scale i d3-shape, bez biblioteki wykresów.',
        'Globalne filtry (okres, porównanie z poprzednim okresem, kategorie, dostawcy, kanał) są zapisywane w URL, więc każdym raportem można podzielić się linkiem.',
        'Zapas w dniach i ilość do domówienia; świadomie pominąłem filtry, których dane z dziennika nie pozwalają rzetelnie policzyć (np. według metody płatności).',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'd3'],
    links: {
      demo: 'https://ekonom-dashboard-demo.vercel.app/',
      github: 'https://github.com/KIB101D/ekonom-dashboard',
    },
  },
  {
    slug: 'job-radar',
    name: { uk: 'Job Radar', en: 'Job Radar', pl: 'Job Radar' },
    label: 'pet',
    year: '2026',
    preview: { src: '/previews/job-radar.webp', width: 1600, height: 1000 },
    summary: {
      uk: 'Радар IT-вакансій: за розкладом збирає вакансії з RSS DOU, фільтрує їх і надсилає дайджести в Telegram-бот; сайт і бот працюють з однією підпискою.',
      en: 'An IT job radar: collects vacancies from DOU RSS feeds on a schedule, filters them and sends digests to a Telegram bot; the website and the bot share one subscription.',
      pl: 'Radar ofert IT: według harmonogramu zbiera oferty z kanałów RSS DOU, filtruje je i wysyła podsumowania do bota Telegram; strona i bot korzystają z jednej subskrypcji.',
    },
    proves: {
      uk: 'Парсинг, Telegram-бот, фонові задачі, 400+ тестів',
      en: 'Scraping, Telegram bot, background jobs, 400+ tests',
      pl: 'Parsowanie, bot Telegram, zadania w tle, 400+ testów',
    },
    metric: {
      value: '400+',
      label: {
        uk: 'тестів, CI на SQLite і Postgres',
        en: 'tests, CI on SQLite and Postgres',
        pl: 'testów, CI na SQLite i Postgres',
      },
    },
    points: {
      uk: [
        'Парсер на httpx, feedparser і BeautifulSoup: User-Agent, таймаути, повтори з backoff лише для 429 і 5xx з урахуванням Retry-After; дедуплікація за канонічним URL, бо guid у DOU змінюється.',
        'Рівень, зарплата й місто витягуються з тексту вакансії; раз на добу перевірка на сторінках DOU, чи вакансія ще активна, з обмеженням частоти запитів.',
        'Telegram-бот на чистому Bot API через вебхук у Django: перевірка секретного заголовка, відкидання повторних оновлень за update_id, налаштування фільтрів в одному повідомленні, що редагується.',
        'Фонові задачі за розкладом у GitHub Actions, захищені блокуванням у базі; дайджести за годинником у часовому поясі користувача з тихими годинами і без повторних надсилань.',
        'Сайт на Django і HTMX з автозбереженням фільтрів і живим оновленням списку; 400+ тестів (pytest, time-machine), CI на SQLite і Postgres 16, деплой на Vercel і Neon.',
      ],
      en: [
        'Scraper on httpx, feedparser and BeautifulSoup: User-Agent, timeouts, backoff retries only for 429 and 5xx honouring Retry-After; dedupe by canonical URL because the DOU guid changes.',
        'Level, salary and city are extracted from the vacancy text; a daily, rate-limited check of DOU pages marks closed vacancies.',
        'Telegram bot on the plain Bot API via a Django webhook: secret-header check, duplicate updates dropped by update_id, filter settings in a single message edited in place.',
        'Scheduled background jobs on GitHub Actions guarded by a DB lock; clock-aligned digests in the user’s time zone with quiet hours and no duplicate sends.',
        'Django and HTMX website with filter autosave and a live-updating list; 400+ tests (pytest, time-machine), CI on SQLite and Postgres 16, deployed on Vercel and Neon.',
      ],
      pl: [
        'Parser na httpx, feedparser i BeautifulSoup: User-Agent, timeouty, ponowienia z backoffem tylko dla 429 i 5xx z uwzględnieniem Retry-After; deduplikacja po kanonicznym URL, bo guid w DOU się zmienia.',
        'Poziom, wynagrodzenie i miasto są wyciągane z tekstu oferty; raz dziennie sprawdzanie na stronach DOU, czy oferta jest nadal aktywna, z ograniczeniem częstotliwości zapytań.',
        'Bot Telegram na czystym Bot API przez webhook w Django: weryfikacja tajnego nagłówka, odrzucanie powtórzonych aktualizacji po update_id, ustawienia filtrów w jednej edytowanej wiadomości.',
        'Zadania w tle według harmonogramu w GitHub Actions, chronione blokadą w bazie; podsumowania zgodne z zegarem w strefie czasowej użytkownika, z godzinami ciszy i bez ponownych wysyłek.',
        'Strona na Django i HTMX z autozapisem filtrów i odświeżaną na żywo listą; 400+ testów (pytest, time-machine), CI na SQLite i Postgres 16, wdrożenie na Vercel i Neon.',
      ],
    },
    stack: ['Python 3.13', 'Django 5', 'HTMX', 'PostgreSQL', 'httpx', 'BeautifulSoup', 'GitHub Actions'],
    links: {
      demo: 'https://job-radar-drab-omega.vercel.app/',
      github: 'https://github.com/KIB101D/job-radar',
      extra: [
        { label: { uk: 'Telegram-бот', en: 'Telegram bot', pl: 'Bot Telegram' }, href: 'https://t.me/job_radar_dou_bot' },
      ],
    },
  },
  {
    slug: 'loop',
    name: { uk: 'LOOP', en: 'LOOP', pl: 'LOOP' },
    label: 'freelance',
    year: '2026',
    preview: { src: '/previews/loop.webp', width: 1600, height: 898, video: '/previews/loop.mp4' },
    summary: {
      uk: 'Креативний скрол-лендінг магазину платівок, касет і аудіотехніки у прямій співпраці з дизайнером: 3D-показ товарів, 2D-анімація і музика, що генерується в браузері та синхронізована зі скролом.',
      en: 'A creative scroll-driven landing page for a vinyl, tape and audio-gear shop, built in direct collaboration with a designer: 3D product showcase, 2D animation and in-browser generated music synced to the scroll.',
      pl: 'Kreatywny landing sterowany scrollem dla sklepu z winylami i sprzętem audio, we współpracy z projektantem: produkty w 3D, animacja 2D i muzyka generowana w przeglądarce, zsynchronizowana ze scrollem.',
    },
    proves: {
      uk: '3D, скрол-анімація і звук у браузері в парі з дизайнером',
      en: '3D, scroll animation and in-browser sound, with a designer',
      pl: '3D, animacja scrolla i dźwięk w przeglądarce, z projektantem',
    },
    metric: {
      value: '5',
      label: {
        uk: 'треків синтезуються в браузері, без аудіофайлів',
        en: 'tracks synthesised in the browser, no audio files',
        pl: 'utworów syntezowanych w przeglądarce, bez plików audio',
      },
    },
    points: {
      uk: [
        '3D-показ платівок, конверта й техніки на Three.js з інтерактивом: платівку на столі можна вибрати кліком (raycasting), і вона починає грати; hover-стани й анімація моделей.',
        'Скрол-сцени на GSAP ScrollTrigger і Lenis, 2D-анімація рукописного логотипа (Rough.js), паралакс і кастомний курсор; швидкість обертання платівок залежить від скролу.',
        'Аудіо на Web Audio API: 5 треків синтезуються в браузері без жодного аудіофайлу, відтворення прив’язане до секцій скролу, скретч по кліку на платівку, еквалайзер у реальному часі.',
        'Оптимізація 3D: один WebGL-рендерер на всі сцени (viewport + scissor) з пропуском невидимих секцій, обмежений pixel ratio і легші тіні на мобільних, повне звільнення ресурсів.',
      ],
      en: [
        'Interactive Three.js showcase of records, sleeve and gear: pick a record on the table with a click (raycasting) and it starts playing; hover states and model animation.',
        'Scroll scenes on GSAP ScrollTrigger and Lenis, 2D animation of the hand-drawn logo (Rough.js), parallax and a custom cursor; record spin speed follows the scroll.',
        'Web Audio API sound: 5 tracks synthesised in the browser with no audio files, playback tied to scroll sections, scratch on record click and a real-time equaliser.',
        '3D performance: one WebGL renderer for every scene (viewport + scissor) that skips off-screen sections, capped pixel ratio and lighter shadows on mobile, full resource cleanup.',
      ],
      pl: [
        'Interaktywna prezentacja płyt, okładki i sprzętu w Three.js: płytę na stole można wybrać kliknięciem (raycasting) i zaczyna grać; stany hover i animacja modeli.',
        'Sceny scrollowe na GSAP ScrollTrigger i Lenis, animacja 2D odręcznego logo (Rough.js), paralaksa i własny kursor; prędkość obrotu płyt zależy od scrolla.',
        'Dźwięk w Web Audio API: 5 utworów syntezowanych w przeglądarce bez plików audio, odtwarzanie powiązane z sekcjami scrolla, scratch po kliknięciu płyty, korektor w czasie rzeczywistym.',
        'Optymalizacja 3D: jeden renderer WebGL dla wszystkich scen (viewport + scissor) z pomijaniem niewidocznych sekcji, ograniczony pixel ratio i lżejsze cienie na urządzeniach mobilnych, pełne zwalnianie zasobów.',
      ],
    },
    stack: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Lenis', 'Web Audio'],
    links: { demo: 'https://loop-records.vercel.app/' },
  },
  {
    slug: 'epoch',
    name: { uk: 'Epoch', en: 'Epoch', pl: 'Epoch' },
    label: 'pet',
    year: '2026',
    preview: { src: '/previews/epoch.webp', width: 1600, height: 902 },
    summary: {
      uk: 'Історичний квіз-продукт із платною підпискою: безкоштовні розділи для всіх, Stripe Checkout для преміуму, а доступ керується подіями Stripe.',
      en: 'A history quiz product with a subscription paywall: free chapters for everyone, Stripe Checkout for premium, and access driven by Stripe events.',
      pl: 'Historyczny quiz z płatną subskrypcją: darmowe rozdziały dla wszystkich, Stripe Checkout dla wersji premium, a dostępem sterują zdarzenia Stripe.',
    },
    proves: {
      uk: 'Підписки Stripe, вебхуки, DynamoDB',
      en: 'Stripe subscriptions, webhooks, DynamoDB',
      pl: 'Subskrypcje Stripe, webhooki, DynamoDB',
    },
    metric: {
      value: '26',
      label: {
        uk: 'тестів, вебхуки Stripe ідемпотентні',
        en: 'tests, idempotent Stripe webhooks',
        pl: 'testów, idempotentne webhooki Stripe',
      },
    },
    points: {
      uk: [
        'Вебхуки Stripe перевіряються за сирим тілом запиту, обробка ідемпотентна і стійка до неправильного порядку подій; повний цикл підписки з пільговим періодом для past_due і Customer Portal.',
        'Single-table дизайн DynamoDB під патерни доступу, з умовним записом, що прив’язує клієнта Stripe рівно до одного користувача.',
        'API на Fastify з Zod-валідацією конфігу й маршрутів, 26 тестів, деплой на Vercel з доступом до AWS через OIDC замість довготривалих ключів.',
      ],
      en: [
        'Stripe webhooks verified against the raw request body, with idempotent, order-safe event handling; full subscription lifecycle with a past_due grace period and the Customer Portal.',
        'DynamoDB single-table design built around access patterns, with a conditional write that links a Stripe customer to exactly one user.',
        'Fastify API with Zod-validated config and routes, 26 tests, deployed on Vercel with AWS access through OIDC instead of long-lived keys.',
      ],
      pl: [
        'Webhooki Stripe weryfikowane na surowym ciele żądania, idempotentna obsługa odporna na złą kolejność zdarzeń; pełny cykl subskrypcji z okresem karencji dla past_due i Customer Portal.',
        'Projekt single-table w DynamoDB pod wzorce dostępu, z warunkowym zapisem, który wiąże klienta Stripe z dokładnie jednym użytkownikiem.',
        'API na Fastify z walidacją konfiguracji i tras przez Zod, 26 testów, deploy na Vercel z dostępem do AWS przez OIDC zamiast długotrwałych kluczy.',
      ],
    },
    stack: ['Fastify', 'TypeScript', 'Next.js 16', 'Stripe', 'DynamoDB'],
    links: {
      demo: 'https://web-nine-sandy-84.vercel.app/',
      github: 'https://github.com/KIB101D/epoch',
    },
  },
  {
    slug: 'canopy-configurator',
    name: { uk: 'Canopy Configurator', en: 'Canopy Configurator', pl: 'Canopy Configurator' },
    label: 'pet',
    preview: { src: '/previews/canopy-configurator.webp', width: 1600, height: 902 },
    summary: {
      uk: 'Параметричний 3D-конфігуратор дерев’яного навісу: користувач задає розміри й стіни, а модель і 2D-креслення перебудовуються в реальному часі.',
      en: 'A parametric 3D configurator for a timber carport: the user sets dimensions and walls, and the model and 2D drawing rebuild in real time.',
      pl: 'Parametryczny konfigurator 3D drewnianej wiaty: użytkownik ustawia wymiary i ściany, a model i rysunek 2D przebudowują się w czasie rzeczywistym.',
    },
    proves: {
      uk: 'Параметрична 3D-геометрія і 2D-креслення наживо',
      en: 'Parametric 3D geometry and live 2D drawings',
      pl: 'Parametryczna geometria 3D i rysunki 2D na żywo',
    },
    points: {
      uk: [
        'Чистий Three.js без фреймворків: розміри 2–8 м, конструкція (колони, балки, крокви, покрівля) збирається з OBJ-моделей за правилами монтажу.',
        'Довів до функціоналу комерційного продакшн-конфігуратора. Додав власні параметричні моделі: дерев’яні та розсувні скляні стіни, двері, ламелі, комору.',
        '2D-план у SVG з розмірними ланцюжками, розмірні лінії в 3D (CSS2DRenderer, підписи за конструкцією стають напівпрозорими), конфігурація в URL, адаптив для мобільних.',
      ],
      en: [
        'Plain Three.js, no framework: dimensions of 2–8 m, the structure (posts, beams, rafters, roofing) assembled from OBJ models by construction rules.',
        'Extended it to the feature set of a commercial production configurator. Added my own parametric models: timber and sliding glass walls, doors, slat screens, a storage room.',
        'SVG floor plan with dimension chains, 3D dimension lines (CSS2DRenderer, labels hidden by the structure fade out), configuration stored in the URL, mobile layout.',
      ],
      pl: [
        'Czysty Three.js bez frameworków: wymiary 2–8 m, konstrukcja (słupy, belki, krokwie, pokrycie dachu) składana z modeli OBJ według zasad montażu.',
        'Rozbudowałem go do funkcjonalności komercyjnego, produkcyjnego konfiguratora. Dodałem własne modele parametryczne: drewniane i przesuwne szklane ściany, drzwi, lamele, schowek.',
        'Plan 2D w SVG z łańcuchami wymiarowymi, linie wymiarowe w 3D (CSS2DRenderer, etykiety zasłonięte konstrukcją stają się półprzezroczyste), konfiguracja w URL, wersja mobilna.',
      ],
    },
    stack: ['Three.js', 'TypeScript', 'Vite'],
    links: {
      demo: 'https://canopy-configurator-omega.vercel.app/',
      github: 'https://github.com/KIB101D/canopy-configurator',
    },
  },
  {
    slug: 'reactshop',
    name: { uk: 'ReactShop', en: 'ReactShop', pl: 'ReactShop' },
    more: true,
    label: 'pet',
    summary: {
      uk: 'E-commerce вітрина, перенесена з Vite SPA на Next.js App Router заради SEO і швидкого першого рендеру: каталог, фасетний пошук, кошик і checkout.',
      en: 'An e-commerce storefront migrated from a Vite SPA to the Next.js App Router for SEO and a fast first render: catalogue, faceted search, cart and checkout.',
      pl: 'Sklep e-commerce przeniesiony z Vite SPA na Next.js App Router dla SEO i szybkiego pierwszego renderu: katalog, wyszukiwanie fasetowe, koszyk i checkout.',
    },
    proves: {
      uk: 'SEO і швидкість на Next.js App Router',
      en: 'SEO and speed on the Next.js App Router',
      pl: 'SEO i szybkość na Next.js App Router',
    },
    points: {
      uk: [
        'Server Components віддають готовий HTML замість порожнього SPA-шела: динамічні metadata й Open Graph для кожного товару і категорії, справжні 404 через not-found.tsx, next/image з priority для LCP.',
        'Фасетний пошук по кількох полях (назва, теги, опис, категорія, ID): категорії, діапазон цін і кількість знижок рахуються з поточних результатів, а не з усього каталогу.',
        'Кошик на Context + useReducer з Undo для видаленого товару (знімок стану + RESTORE_ITEM), toast-сповіщення з переходом у кошик, checkout з валідацією форми.',
        'Skeleton-завантаження на рівні маршрутів (loading.tsx + Suspense), що повторюють реальний layout 1:1, щоб не було зсувів макета (CLS).',
      ],
      en: [
        'Server Components ship real HTML instead of an empty SPA shell: dynamic metadata and Open Graph per product and category, real 404s via not-found.tsx, next/image with priority for LCP.',
        'Faceted search across several fields (title, tags, description, category, ID): categories, price range and sale count are derived from the current results, not the whole catalogue.',
        'Cart on Context + useReducer with Undo for removed items (state snapshot + RESTORE_ITEM), toasts linking to the cart, checkout with form validation.',
        'Route-level skeletons (loading.tsx + Suspense) that mirror the real layout 1:1 to keep layout shift (CLS) at zero.',
      ],
      pl: [
        'Server Components zwracają gotowy HTML zamiast pustej powłoki SPA: dynamiczne metadata i Open Graph dla każdego produktu i kategorii, prawdziwe 404 przez not-found.tsx, next/image z priority dla LCP.',
        'Wyszukiwanie fasetowe po kilku polach (nazwa, tagi, opis, kategoria, ID): kategorie, zakres cen i liczba promocji liczone z bieżących wyników, a nie z całego katalogu.',
        'Koszyk na Context + useReducer z Undo dla usuniętych produktów (snapshot stanu + RESTORE_ITEM), powiadomienia toast z przejściem do koszyka, checkout z walidacją formularza.',
        'Skeletony na poziomie tras (loading.tsx + Suspense) odwzorowujące prawdziwy layout 1:1, aby nie było przesunięć układu (CLS).',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    links: {
      demo: 'https://reactshop-next-ochre.vercel.app/',
      github: 'https://github.com/KIB101D/reactshop-next',
      extra: [
        {
          label: { uk: 'Стара версія на Vite', en: 'Old Vite version', pl: 'Stara wersja na Vite' },
          href: 'https://vite-react-ecommerce-jet.vercel.app/',
        },
      ],
    },
  },
];

export const projectSlugs: readonly ProjectSlug[] = projects.map((p) => p.slug);

export function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

export function getProject(slug: ProjectSlug): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
