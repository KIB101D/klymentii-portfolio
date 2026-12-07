import type { Dictionary } from '@/i18n/dictionaries';
import type { Project } from '@/content/types';

/** Label tag and year, shared by Home and the project page. Commercial work and products get the sticker yellow. */
export function ProjectMeta({ project, t }: { project: Project; t: Dictionary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
      <span className={project.label === 'pet' ? 'tag' : 'tag tag-sun'}>{t.project.labels[project.label]}</span>
      {project.year ? <span>{project.year}</span> : null}
    </p>
  );
}
