import { COPY } from '../data/copy';
import { CV_FILES } from '../data/site';
import { useI18n } from '../lib/i18n';

const fileName = (href: string) => href.split('/').pop()!;

/**
 * Descarga del CV en español o en inglés.
 * - "nav": píldora compacta junto al selector de idioma.
 * - "block": bloque grande para el menú del teléfono y la sección de contacto.
 * El idioma que está viendo la persona queda resaltado.
 */
export function CvDownload({ variant }: { variant: 'nav' | 'block' }) {
  const { t, lang } = useI18n();
  const items = [
    { code: 'es' as const, href: CV_FILES.es, label: t(COPY.cv.es), short: t(COPY.cv.esShort) },
    { code: 'en' as const, href: CV_FILES.en, label: t(COPY.cv.en), short: t(COPY.cv.enShort) },
  ];

  if (variant === 'nav') {
    return (
      <div className="cvdl" role="group" aria-label={t(COPY.cv.group)}>
        <span className="cvdl__label" aria-hidden="true">
          {t(COPY.cv.short)}
          <Arrow />
        </span>
        {items.map((i) => (
          <a
            key={i.code}
            href={i.href}
            download={fileName(i.href)}
            aria-label={i.label}
            title={i.label}
            className={i.code === lang ? 'on' : ''}
          >
            {i.code.toUpperCase()}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="cvblock">
      <p className="cvblock__title">
        {t(COPY.cv.title)}
        <span>{t(COPY.cv.who)}</span>
      </p>
      <div className="cvblock__links">
        {items.map((i) => (
          <a
            key={i.code}
            className={`btn ${i.code === lang ? 'btn--solid' : ''}`}
            href={i.href}
            download={fileName(i.href)}
            aria-label={i.label}
          >
            <Arrow />
            {i.short}
            <span>PDF</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg className="cv-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v9M4 7.5 8 11.5l4-4M3 14h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
