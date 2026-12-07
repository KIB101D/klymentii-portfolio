import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { contacts, experience, site, stack } from '@/content/site';
import { projects } from '@/content/projects';
import { SiteHeader } from '@/components/SiteHeader';
import { ProjectMeta } from '@/components/ProjectMeta';

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [first, ...rest] = site.name[locale].split(' ');
  const main = projects.filter((p) => !p.more);
  const more = projects.filter((p) => p.more);

  return (
    <>
      <SiteHeader locale={locale} t={t} path="" />
      <main id="main" tabIndex={-1} className="container-page pb-24 pt-14 outline-none sm:pt-20">
        <h1 className="sticker">
          <span className="sticker-line">{first}</span>
          <span className="sticker-line">{rest.join(' ')}</span>
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="text-lg font-semibold tracking-tight">{site.title}</p>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {site.status[locale]}
          </p>
        </div>
        <p className="mt-4 max-w-[62ch] text-ink-muted">{site.intro[locale]}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {site.proofs[locale].map((proof) => (
            <li key={proof} className="proof">
              {proof}
            </li>
          ))}
        </ul>

        <nav aria-label={t.home.contacts} className="mt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {contacts.map((contact) => (
              <li key={contact.label}>
                <a
                  href={contact.href}
                  {...(contact.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex min-h-11 items-center gap-2 hover:text-accent"
                >
                  <span className="text-ink-muted">{contact.label}</span>
                  <span className="font-semibold">{contact.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="stack" aria-labelledby="stack-heading" className="mt-12 sm:mt-16">
          <h2 id="stack-heading" className="section-heading">
            {t.home.skills}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {stack.key.map((item) => (
              <li key={item} className="chip chip-strong">
                {item}
              </li>
            ))}
          </ul>
          <details className="group mt-4">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink [&::-webkit-details-marker]:hidden">
              {t.home.fullStack}
              <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                →
              </span>
            </summary>
            <dl className="mt-4 grid gap-6 sm:grid-cols-2">
              {stack.groups.map((group) => (
                <div key={group.title.en}>
                  <dt className="text-sm font-semibold">{group.title[locale]}</dt>
                  <dd className="mt-3">
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className="mt-16 sm:mt-24">
          <h2 id="projects-heading" className="section-heading">
            {t.home.heading}
          </h2>
          <ul className="mt-8 border-b border-line">
            {main.map((project) => (
              <li key={project.slug} className="border-t border-line">
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  className="group grid gap-4 py-7 sm:grid-cols-12 sm:gap-8 sm:py-9"
                >
                  <div className="sm:col-span-4">
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-accent sm:text-2xl">
                      {project.name[locale]}
                    </h3>
                    <div className="mt-1">
                      <ProjectMeta project={project} t={t} />
                    </div>
                    <p className="mt-3 text-sm font-medium">{project.proves[locale]}</p>
                  </div>
                  <p className={`max-w-[62ch] text-ink-muted ${project.preview ? 'sm:col-span-4' : 'sm:col-span-7'}`}>
                    {project.summary[locale]}
                  </p>
                  {project.preview ? (
                    <div className="preview sm:col-span-4">
                      <Image
                        src={project.preview.src}
                        width={project.preview.width}
                        height={project.preview.height}
                        alt=""
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="hidden self-start justify-self-end pt-1 text-xl text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-accent sm:col-span-1 sm:block"
                    >
                      →
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {more.length > 0 ? (
            <div className="mt-10">
              <h3 className="text-sm font-semibold text-ink-muted">{t.home.more}</h3>
              <ul className="mt-3 space-y-2">
                {more.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/${locale}/work/${project.slug}`} className="group inline-flex min-h-11 items-baseline gap-3">
                      <span className="font-bold group-hover:text-accent">{project.name[locale]}</span>
                      <span className="text-sm text-ink-muted">{project.proves[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="mt-16 sm:mt-24">
          <h2 id="experience-heading" className="section-heading">
            {t.home.experience}
          </h2>
          <ol className="mt-8 border-b border-line">
            {experience.map((item) => (
              <li key={item.company.en} className="grid gap-2 border-t border-line py-7 sm:grid-cols-12 sm:gap-8">
                <div className="sm:col-span-4">
                  <h3 className="text-lg font-bold tracking-tight">{item.role[locale]}</h3>
                  <p className="text-sm text-ink-muted">
                    <span className="font-semibold text-ink">{item.company[locale]}</span> · {item.period[locale]}
                  </p>
                </div>
                <ul className="max-w-[62ch] space-y-2 text-ink-muted sm:col-span-8">
                  {item.points[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
        <footer id="contacts" aria-labelledby="contacts-heading" className="mt-16 sm:mt-24">
          <h2 id="contacts-heading" className="section-heading">
            {t.home.contacts}
          </h2>
          <p className="mt-4 max-w-[62ch] text-ink-muted">{site.status[locale]}</p>
          <ul className="mt-6 grid gap-x-8 gap-y-1 text-base sm:grid-cols-2">
            {contacts.map((contact) => (
              <li key={contact.label}>
                <a
                  href={contact.href}
                  {...(contact.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex min-h-11 items-center gap-3 hover:text-accent"
                >
                  <span className="w-20 text-sm text-ink-muted">{contact.label}</span>
                  <span className="font-semibold">{contact.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </main>
    </>
  );
}
