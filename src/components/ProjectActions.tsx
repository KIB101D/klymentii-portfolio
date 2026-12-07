import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import type { Project } from '@/content/types';
import { ExternalLink } from './ExternalLink';

/** Demo, code and the project page, right on the Home entry. */
export function ProjectActions({ project, t, locale }: { project: Project; t: Dictionary; locale: Locale }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ExternalLink href={project.links.demo} newTabLabel={t.project.opensInNewTab} className="btn btn-primary">
        {t.project.demo}
      </ExternalLink>
      {project.links.github ? (
        <ExternalLink href={project.links.github} newTabLabel={t.project.opensInNewTab} className="btn">
          {t.project.code}
        </ExternalLink>
      ) : null}
      <Link href={`/${locale}/work/${project.slug}`} className="btn btn-quiet">
        {t.project.details}
      </Link>
    </div>
  );
}
