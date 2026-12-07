import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { alternatesFor, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { getProject, isProjectSlug, projectSlugs } from '@/content/projects';
import { SiteHeader } from '@/components/SiteHeader';
import { ProjectMeta } from '@/components/ProjectMeta';
import { ExternalLink } from '@/components/ExternalLink';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/work/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) return {};
  const project = getProject(slug);
  return {
    title: project.name[locale],
    description: project.summary[locale],
    alternates: alternatesFor(locale, `/work/${slug}`),
    openGraph: { title: project.name[locale], description: project.summary[locale], url: `/${locale}/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/work/[slug]'>) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectSlug(slug)) notFound();
  const t = getDictionary(locale);
  const project = getProject(slug);
  const { links, story } = project;

  return (
    <>
      <SiteHeader locale={locale} t={t} path={`/work/${slug}`} />
      <main id="main" tabIndex={-1} className="container-page pb-24 pt-10 outline-none sm:pt-14">
        <Link href={`/${locale}`} className="inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted hover:text-ink">
          <span aria-hidden="true">←</span>
          {t.project.back}
        </Link>

        <article className="mt-6 max-w-3xl">
          <ProjectMeta project={project} t={t} />
          <h1 className="mt-2 text-[clamp(2.5rem,1.6rem+4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            {project.name[locale]}
          </h1>
          <p className="mt-6 text-lg leading-relaxed">{project.summary[locale]}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ExternalLink href={links.demo} newTabLabel={t.project.opensInNewTab} className="btn btn-primary">
              {t.project.demo}
            </ExternalLink>
            {links.github ? (
              <ExternalLink href={links.github} newTabLabel={t.project.opensInNewTab} className="btn">
                {t.project.github}
              </ExternalLink>
            ) : null}
            {links.extra?.map((extra) => (
              <ExternalLink key={extra.href} href={extra.href} newTabLabel={t.project.opensInNewTab} className="btn">
                {extra.label[locale]}
              </ExternalLink>
            ))}
          </div>
          {links.demoNote ? <p className="mt-3 text-sm text-ink-muted">{links.demoNote[locale]}</p> : null}

          {project.preview ? (
            <div className="preview mt-10">
              <Image
                src={project.preview.src}
                width={project.preview.width}
                height={project.preview.height}
                alt=""
                sizes="(min-width: 768px) 768px, 100vw"
                priority
                className="h-auto w-full"
              />
            </div>
          ) : null}

          {story ? (
            <section aria-labelledby="task-heading" className="mt-12 border-t border-line pt-10">
              <h2 id="task-heading" className="story-heading">
                {t.project.task}
              </h2>
              <p className="mt-3 text-ink-muted">{story.task[locale]}</p>
            </section>
          ) : null}

          <section aria-labelledby={story ? 'solution-heading' : undefined} className={story ? 'mt-10' : 'mt-12 border-t border-line pt-10'}>
            {story ? (
              <h2 id="solution-heading" className="story-heading">
                {t.project.solution}
              </h2>
            ) : null}
            <ul className={`space-y-5 ${story ? 'mt-4' : ''}`}>
              {project.points[locale].map((point) => (
                <li key={point} className="relative pl-6 text-ink-muted">
                  <span className="absolute left-0 top-[0.7em] h-px w-3 bg-ink" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          {story ? (
            <section aria-labelledby="result-heading" className="mt-10">
              <h2 id="result-heading" className="story-heading">
                {t.project.result}
              </h2>
              <p className="mt-3 text-ink-muted">{story.result[locale]}</p>
              {story.table ? (
                <div className="mt-6 overflow-x-auto rounded-[var(--radius-md)] border border-line">
                  <table className="results-table">
                    <caption>{story.table.caption[locale]}</caption>
                    <thead>
                      <tr>
                        {story.table.head[locale].map((cell) => (
                          <th key={cell} scope="col">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {story.table.rows[locale].map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row">
                                {cell}
                              </th>
                            ) : (
                              <td key={i}>{cell}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ) : null}

          <h2 className="mt-12 text-sm font-semibold">{t.project.stack}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </article>
      </main>
    </>
  );
}
