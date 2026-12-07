import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { contacts, experience, site, skills } from '@/content/site';
import { projects } from '@/content/projects';
import { SiteHeader } from '@/components/SiteHeader';
import { ProjectMeta } from '@/components/ProjectMeta';

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [first, ...rest] = site.name[locale].split(' ');

  return (
    <>
      <SiteHeader locale={locale} t={t} path="" />
      <main id="main" tabIndex={-1} className="container-page pb-24 pt-14 outline-none sm:pt-20">
        <h1 className="sticker">
          <span className="sticker-line">{first}</span>
          <span className="sticker-line">{rest.join(' ')}</span>
        </h1>
        <p className="mt-8 text-lg font-semibold tracking-tight">{site.title}</p>
        <p className="mt-4 max-w-[62ch] text-ink-muted">{site.intro[locale]}</p>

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

        <section aria-labelledby="projects-heading" className="mt-16 sm:mt-24">
          <h2 id="projects-heading" className="section-heading">
            {t.home.heading}
          </h2>
          <ul className="mt-8 border-b border-line">
            {projects.map((project) => (
              <li key={project.slug} className="border-t border-line">
                <Link
                  href={`/${locale}/work/${project.slug}`}
                  className="group grid gap-2 py-7 sm:grid-cols-12 sm:gap-8 sm:py-9"
                >
                  <div className="sm:col-span-4">
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-accent sm:text-2xl">
                      {project.name[locale]}
                    </h3>
                    <div className="mt-1">
                      <ProjectMeta project={project} t={t} />
                    </div>
                  </div>
                  <p className="max-w-[62ch] text-ink-muted sm:col-span-7">{project.summary[locale]}</p>
                  <span
                    aria-hidden="true"
                    className="hidden self-start justify-self-end pt-1 text-xl text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-accent sm:col-span-1 sm:block"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="experience-heading" className="mt-16 sm:mt-24">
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

        <section aria-labelledby="skills-heading" className="mt-16 sm:mt-24">
          <h2 id="skills-heading" className="section-heading">
            {t.home.skills}
          </h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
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
        </section>
      </main>
    </>
  );
}
