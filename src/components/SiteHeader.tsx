import Link from 'next/link';
import { localeLabels, localeNames, locales, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { site } from '@/content/site';
import { ThemeToggle } from './ThemeToggle';

type Props = {
  locale: Locale;
  t: Dictionary;
  /** Path after the locale segment, used to build the language links ('' for Home). */
  path: string;
};

export function SiteHeader({ locale, t, path }: Props) {
  const sections = [
    { id: 'stack', label: t.home.skills },
    { id: 'projects', label: t.home.heading },
    { id: 'experience', label: t.home.experience },
    { id: 'contacts', label: t.home.contacts },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        {t.nav.skip}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="shrink-0 text-sm font-bold tracking-tight">
          {site.name[locale]}
        </Link>

        <nav aria-label={t.nav.main} className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <Link
                  href={`/${locale}#${section.id}`}
                  className="inline-flex h-11 items-center rounded-md px-3 text-ink-muted hover:text-ink"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <nav aria-label={t.nav.language}>
            <ul className="flex items-center text-sm">
              {locales.map((l) => (
                <li key={l}>
                  <Link
                    href={`/${l}${path}`}
                    hrefLang={l}
                    lang={l}
                    aria-current={l === locale ? 'true' : undefined}
                    className="inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2 text-ink-muted hover:text-ink aria-[current=true]:font-bold aria-[current=true]:text-ink"
                  >
                    {localeLabels[l]}
                    <span className="sr-only"> {localeNames[l]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle toDark={t.nav.themeToDark} toLight={t.nav.themeToLight} />
        </div>
      </div>

      <nav aria-label={t.nav.main} className="border-t border-line md:hidden">
        <ul className="container-page flex gap-1 overflow-x-auto text-sm [scrollbar-width:none]">
          {sections.map((section) => (
            <li key={section.id} className="shrink-0">
              <Link
                href={`/${locale}#${section.id}`}
                className="inline-flex h-11 items-center px-2 text-ink-muted first:pl-0 hover:text-ink"
              >
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
