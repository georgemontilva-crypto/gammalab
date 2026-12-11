import type { CSSProperties } from 'react';
import { placeOf, type Project } from '../data/projects';
import { useI18n } from '../lib/i18n';

/** Portada generada para un proyecto que aún no tiene captura. */
export function Cover({ project }: { project: Project }) {
  const { lang } = useI18n();
  return (
    <div className="cover" style={{ '--h': project.hue } as CSSProperties}>
      <span className="cover__name">{project.name}</span>
      <span className="cover__domain">{placeOf(project, lang)}</span>
    </div>
  );
}
