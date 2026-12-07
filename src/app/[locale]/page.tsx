import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, type Dictionary } from '@/i18n/dictionaries';
import { contacts, experience, site, stack } from '@/content/site';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { SiteHeader } from '@/components/SiteHeader';
import { ProjectMeta } from '@/components/ProjectMeta';
import { ProjectPreview } from '@/components/ProjectPreview';
import { ProjectActions } from '@/components/ProjectActions';

function ContactList({ variant }: { variant: 'hero' | 'footer' }) {
  return (
    <ul className={variant === 'hero' ? 'flex flex-wrap gap-x-6 gap-y-1 text-sm' : 'grid gap-x-10 gap-y-1 sm:grid-cols-2'}>
      {contacts.map((contact) => (
        <li key={contact.label}>
          <a
            href={contact.href}
            {...(contact.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex min-h-11 items-center gap-3 hover:text-accent"
          >
            <span className={`text-ink-muted ${variant === 'footer' ? 'w-20 text-sm' : ''}`}>{contact.label}</span>
            <span className="font-semibold">{contact.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Metric({ project, locale }: { project: Project; locale: Locale }) {
  if (!project.metric) return null;
  return (
    <p className="metric">
      <span className="metric-value">{project.metric.value}</span>
      <span className="metric-label">{project.metric.label[locale]}</span>
    </p>
  );
}

function ProjectText({ project, t, locale }: { project: Project; t: Dictionary; locale: Locale }) {
  return (
    <>
      <ProjectMeta project={project} t={t} />
      <h3 className="project-name mt-3">
        <Link href={`/${locale}/work/${project.slug}`} className="hover:text-accent">
          {project.name[locale]}
        </Link>
      </h3>
      <p className="mt-2 font-semibold">{project.proves[locale]}</p>
      <p className="mt-3 max-w-[56ch] text-ink-muted">{project.summary[locale]}</p>
    </>
  );
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [first, ...rest] = site.name[locale].split(' ');
  const [featured, ...others] = projects.filter((p) => !p.more);
  const more = projects.filter((p) => p.more);

  return (
    <>
      <SiteHeader locale={locale} t={t} path="" />
      <main id="main" tabIndex={-1} className="container-page pb-24 outline-none">
        {/* Hero: the name sticker is the one loud thing on the page. */}
        <section className="grid gap-10 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="sticker lg:col-span-7">
            <span className="sticker-line">{first}</span>
            <span className="sticker-line">{rest.join(' ')}</span>
          </h1>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="text-xl font-bold tracking-tight">{site.title}</p>
            <p className="status-pill mt-3">
              <span className="status-dot" aria-hidden="true" />
              {site.status[locale]}
            </p>
            <p className="mt-5 max-w-[56ch] text-ink-muted">{site.intro[locale]}</p>
            <p className="mt-5 text-sm">
              <span className="font-semibold">{t.home.skills}</span>{' '}
              <span className="text-ink-muted">{stack.join(', ')}</span>
            </p>
          </div>
        </section>
        <nav aria-label={t.home.contacts} className="mt-8 border-y border-line py-2">
          <ContactList variant="hero" />
        </nav>

        <section id="projects" aria-labelledby="projects-heading" className="mt-16 sm:mt-24">
          <h2 id="projects-heading" className="section-heading">
            {t.home.heading}
          </h2>

          {featured ? (
            <article className="mt-10">
              {featured.preview ? (
                <Link href={`/${locale}/work/${featured.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                  <ProjectPreview preview={featured.preview} variant="feature" tilt={-0.6} priority />
                </Link>
              ) : null}
              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ProjectText project={featured} t={t} locale={locale} />
                </div>
                <div className="flex flex-col gap-6 lg:col-span-5 lg:items-start">
                  <Metric project={featured} locale={locale} />
                  <ProjectActions project={featured} t={t} locale={locale} />
                </div>
              </div>
            </article>
          ) : null}

          <ul className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
            {others.map((project, index) => {
              const flip = index % 2 === 0;
              return (
                <li key={project.slug}>
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    {project.preview ? (
                      <Link
                        href={`/${locale}/work/${project.slug}`}
                        tabIndex={-1}
                        aria-hidden="true"
                        className={`block lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
                      >
                        <ProjectPreview preview={project.preview} variant="card" tilt={flip ? 0.8 : -0.8} />
                      </Link>
                    ) : null}
                    <div className={project.preview ? `lg:col-span-5 ${flip ? 'lg:order-1' : ''}` : 'lg:col-span-7'}>
                      <ProjectText project={project} t={t} locale={locale} />
                      <div className="mt-6">
                        <Metric project={project} locale={locale} />
                      </div>
                      {project.preview ? (
                        <div className="mt-6">
                          <ProjectActions project={project} t={t} locale={locale} />
                        </div>
                      ) : null}
                    </div>
                    {project.preview ? null : (
                      <div className="lg:col-span-5 lg:justify-self-start">
                        <ProjectActions project={project} t={t} locale={locale} />
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>

          {more.length > 0 ? (
            <div className="mt-20 border-t border-line pt-6">
              <h3 className="text-sm font-semibold text-ink-muted">{t.home.more}</h3>
              <ul className="mt-2">
                {more.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/${locale}/work/${project.slug}`} className="group inline-flex min-h-11 flex-wrap items-baseline gap-x-3">
                      <span className="font-bold group-hover:text-accent">{project.name[locale]}</span>
                      <span className="text-sm text-ink-muted">{project.proves[locale]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="mt-24 sm:mt-32">
          <h2 id="experience-heading" className="section-heading">
            {t.home.experience}
          </h2>
          <ol className="mt-8">
            {experience.map((item) => (
              <li key={item.company.en} className="grid gap-2 border-t border-line py-7 md:grid-cols-12 md:gap-8">
                <p className="text-sm text-ink-muted md:col-span-3 md:pt-1">{item.period[locale]}</p>
                <div className="md:col-span-3">
                  <h3 className="text-lg font-bold tracking-tight">{item.role[locale]}</h3>
                  <p className="text-sm font-semibold text-ink-muted">{item.company[locale]}</p>
                </div>
                <ul className="max-w-[60ch] space-y-2 text-ink-muted md:col-span-6">
                  {item.points[locale].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <footer id="contacts" aria-labelledby="contacts-heading" className="mt-24 sm:mt-32">
          <h2 id="contacts-heading" className="section-heading">
            {t.home.contacts}
          </h2>
          <p className="mt-4 text-ink-muted">{site.status[locale]}</p>
          <div className="mt-6">
            <ContactList variant="footer" />
          </div>
        </footer>
      </main>
    </>
  );
}
