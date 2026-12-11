/**
 * Genera el CV en PDF (español e inglés) con la estética de la web.
 *
 *   npm run cv
 *
 * Escribe public/cv/Jorge-Torres-CV-ES.pdf y public/cv/Jorge-Torres-CV-EN.pdf.
 * Necesita Google Chrome o Chromium instalado (o la ruta en la variable CHROME).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CV } from './content.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const OUT = join(ROOT, 'public/cv');
const FONTS = join(ROOT, 'node_modules/@fontsource-variable');

const L = (v, lang) => (typeof v === 'string' ? v : v[lang]);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (v, lang) => esc(L(v, lang));

// El símbolo de la marca, en tinta, como marca de agua del encabezado.
const mark = readFileSync(join(ROOT, 'public/favicon.svg'), 'utf8')
  .replace('<svg ', '<svg class="hd__mark" aria-hidden="true" ')
  .replace(/fill="#EFEFEF"/gi, 'fill="currentColor"');
const logo = readFileSync(join(ROOT, 'public/gammalab-logo.svg'), 'utf8').replace('<svg ', '<svg class="hd__logo" ');

function html(lang) {
  const fontUrl = (p) => pathToFileURL(join(FONTS, p)).href;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>${esc(CV.name)} — CV</title>
<style>
@font-face { font-family: 'Unbounded'; font-weight: 200 900; src: url('${fontUrl('unbounded/files/unbounded-latin-wght-normal.woff2')}') format('woff2'); }
@font-face { font-family: 'JetBrains Mono'; font-weight: 100 800; src: url('${fontUrl('jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}') format('woff2'); }

:root {
  --ink: #07030a; --ink-2: #110812; --bone: #efefef; --mute: #a2959f;
  --brand: #ff2d55; --brand-deep: #a80f3a;
  --paper: #f6f4f5; --text: #1a1219; --soft: #5f5560; --rule: rgba(7, 3, 10, 0.14);
  --display: 'Unbounded', system-ui, sans-serif;
  --mono: 'JetBrains Mono', ui-monospace, monospace;
}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--paper); }
body { font-family: var(--mono); font-size: 8.6pt; line-height: 1.5; color: var(--text);
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
ul { list-style: none; }
a { color: inherit; text-decoration: none; }

.page { width: 210mm; height: 297mm; display: flex; flex-direction: column; overflow: hidden; break-after: page; }
.page:last-child { break-after: auto; }

/* Encabezado oscuro, como el hero de la web */
.hd { flex-shrink: 0; position: relative; overflow: hidden; background: var(--ink); color: var(--bone);
  padding: 13mm 15mm 11mm; }
.hd::after { content: ''; position: absolute; inset: auto 0 0 0; height: 1.2mm; background: var(--brand); }
.hd__mark { position: absolute; right: -16mm; top: -10mm; width: 92mm; height: 92mm;
  color: var(--bone); opacity: 0.09; transform: rotate(-12deg); }
.hd__top { position: relative; display: flex; justify-content: space-between; align-items: center; }
.hd__logo { height: 6.2mm; width: auto; }
.hd__tag { font-size: 7.4pt; color: var(--mute); letter-spacing: 0.04em; }
.hd__tag b { color: var(--brand); font-weight: 700; }
.hd__name { position: relative; margin-top: 9mm; font-family: var(--display); font-weight: 800;
  font-size: 36pt; line-height: 0.95; letter-spacing: -0.045em; }
.hd__name i { font-style: normal; color: var(--brand); }
.hd__role { position: relative; margin-top: 3.2mm; font-family: var(--display); font-weight: 500;
  font-size: 12pt; letter-spacing: -0.02em; color: var(--brand); }
.hd__meta { position: relative; display: flex; flex-wrap: wrap; gap: 2mm; margin-top: 6mm; }
.hd__meta li { padding: 1mm 3mm; border: 0.25mm solid rgba(239, 239, 239, 0.22); border-radius: 99px;
  font-size: 7.6pt; color: var(--bone); }
.hd__meta li.solid { background: var(--brand); border-color: var(--brand); color: var(--ink); font-weight: 700; }

/* Cuerpo */
.bd { flex: 1; display: grid; grid-template-columns: 1fr 58mm; gap: 9mm; padding: 8mm 15mm 0; }
.sec + .sec { margin-top: 5.6mm; }
.h { display: flex; align-items: baseline; gap: 2.4mm; margin-bottom: 3mm; padding-bottom: 1.6mm;
  border-bottom: 0.25mm solid var(--rule); font-size: 7.2pt; font-weight: 700; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--brand-deep); }
.h span { color: var(--brand); }
.lead { font-size: 8.9pt; line-height: 1.6; }

.job__head { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; }
.job__org { font-family: var(--display); font-weight: 700; font-size: 11.5pt; letter-spacing: -0.03em; }
.job__when { font-size: 7.6pt; color: var(--soft); white-space: nowrap; }
.job__role { margin-top: 0.6mm; color: var(--brand-deep); font-weight: 600; }
.pts { margin-top: 2.2mm; display: grid; gap: 1.3mm; }
.pts li { position: relative; padding-left: 4mm; }
.pts li::before { content: ''; position: absolute; left: 0; top: 1.9mm; width: 1.6mm; height: 1.6mm;
  border-radius: 0.4mm; background: var(--brand); }

.prj { display: grid; grid-template-columns: 1fr 1fr; gap: 3.2mm 5mm; }
.prj li { padding: 2.6mm 3mm 2.8mm; border: 0.25mm solid var(--rule); border-radius: 2.6mm; background: #fff;
  break-inside: avoid; }
.prj__name { font-family: var(--display); font-weight: 700; font-size: 9.6pt; letter-spacing: -0.03em; line-height: 1.15; }
.prj__kind { margin-top: 0.6mm; font-size: 6.9pt; color: var(--brand-deep); font-weight: 600; }
.prj__text { margin-top: 1.4mm; font-size: 7.6pt; line-height: 1.45; color: var(--text); }
.prj__stack { margin-top: 1.6mm; font-size: 6.7pt; color: var(--soft); }

/* Columna lateral */
.side .sec + .sec { margin-top: 5.6mm; }
.nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin-top: 5.6mm; }
.nums li { display: grid; gap: 0.4mm; padding: 2.6mm 3.4mm; border-radius: 2.6mm;
  background: var(--ink); color: var(--bone); }
.nums b { font-family: var(--display); font-weight: 800; font-size: 17pt; line-height: 1.05; letter-spacing: -0.04em; color: var(--brand); }
.nums span { font-size: 7.4pt; }
.edu { display: grid; gap: 2.4mm; }
.edu li { font-family: var(--display); font-weight: 600; font-size: 8.4pt; line-height: 1.25; letter-spacing: -0.02em; }
.skill + .skill { margin-top: 3mm; }
.skill p { font-size: 7pt; font-weight: 700; color: var(--soft); margin-bottom: 1.2mm; }
.chips { display: flex; flex-wrap: wrap; gap: 1.1mm; }
.chips li { padding: 0.5mm 2mm; border: 0.25mm solid var(--rule); border-radius: 1.4mm; font-size: 7.1pt; background: #fff; }
.langs li { display: flex; justify-content: space-between; padding: 1.4mm 0; border-bottom: 0.25mm dashed var(--rule); }
.langs span { color: var(--soft); }
.ct li + li { margin-top: 2mm; }
.ct p { font-size: 7pt; color: var(--soft); }
.ct a { font-weight: 700; font-size: 8.6pt; }

.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 5.6mm; }
.row2 .sec + .sec { margin-top: 0; }
.hd--slim { padding-bottom: 9mm; }
.hd--slim .hd__mark { top: -36mm; }
.hd__title { position: relative; margin-top: 7mm; font-family: var(--display); font-weight: 800; font-size: 24pt;
  line-height: 1; letter-spacing: -0.04em; }
.hd__title span { margin-right: 3mm; font-family: var(--mono); font-size: 10pt; font-weight: 700; color: var(--brand);
  letter-spacing: 0; vertical-align: middle; }
.bd--full { display: block; flex: 1; }
.bd--full .prj { gap: 4.5mm 6mm; }
.bd--full .prj li { padding: 4mm 4.4mm 4.2mm; }
.bd--full .prj__name { font-size: 12pt; }
.bd--full .prj__kind { font-size: 7.6pt; margin-top: 1mm; }
.bd--full .prj__text { font-size: 8.4pt; line-height: 1.55; margin-top: 2mm; }
.bd--full .prj__stack { font-size: 7.4pt; margin-top: 2.4mm; }
.bd--full .sec { margin-top: 8mm; }
.svc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; }
.svc h3 { font-family: var(--display); font-weight: 700; font-size: 9.4pt; letter-spacing: -0.03em; }
.svc p { margin-top: 1.4mm; font-size: 7.6pt; color: var(--soft); line-height: 1.5; }

/* Pie magenta, como el bloque de contacto de la web */
.ft { margin-top: auto; display: flex; justify-content: space-between; align-items: center;
  padding: 4.2mm 15mm; background: var(--brand); color: var(--ink); font-size: 7.6pt; font-weight: 600; }
.ft b { font-family: var(--display); font-weight: 800; letter-spacing: -0.03em; font-size: 9pt; }
</style>
</head>
<body>
<div class="page">
  <header class="hd">
    ${mark}
    <div class="hd__top">
      ${logo}
      <p class="hd__tag">Curriculum Vitae <b>·</b> ${lang === 'es' ? 'Español' : 'English'} <b>·</b> 1/2</p>
    </div>
    <h1 class="hd__name">${esc(CV.name)}<i>.</i></h1>
    <p class="hd__role">${T(CV.role, lang)}</p>
    <ul class="hd__meta">
      ${CV.meta.map((m) => `<li>${T(m, lang)}</li>`).join('')}
      ${CV.contact.map((ct) => `<li class="solid"><a href="${ct.href}">${esc(ct.value)}</a></li>`).join('')}
    </ul>
  </header>

  <div class="bd">
    <main>
      <section class="sec">
        <h2 class="h"><span>01</span>${T(CV.profileTitle, lang)}</h2>
        <p class="lead">${T(CV.profile, lang)}</p>
      </section>

      <section class="sec">
        <h2 class="h"><span>02</span>${T(CV.experienceTitle, lang)}</h2>
        ${CV.experience
          .map(
            (j) => `<article class="job">
          <div class="job__head"><p class="job__org">${esc(j.org)}</p><p class="job__when">${T(j.when, lang)}</p></div>
          <p class="job__role">${T(j.role, lang)}</p>
          <ul class="pts">${j.points.map((p) => `<li>${T(p, lang)}</li>`).join('')}</ul>
        </article>`,
          )
          .join('')}
      </section>

      <div class="row2">
      <section class="sec">
        <h2 class="h"><span>03</span>${T(CV.languagesTitle, lang)}</h2>
        <ul class="langs">${CV.languages.map((l) => `<li><b>${T(l.name, lang)}</b><span>${T(l.level, lang)}</span></li>`).join('')}</ul>
      </section>

      <section class="sec">
        <h2 class="h"><span>04</span>${lang === 'es' ? 'Contacto' : 'Contact'}</h2>
        <ul class="ct">${CV.contact
          .map((ct) => `<li><p>${T(ct.label, lang)}</p><a href="${ct.href}">${esc(ct.value)}</a></li>`)
          .join('')}</ul>
      </section>
      </div>
      <ul class="nums">${CV.numbers.map((n) => `<li><b>${esc(n.value)}</b><span>${T(n.label, lang)}</span></li>`).join('')}</ul>
    </main>

    <aside class="side">
      <section class="sec">
        <h2 class="h"><span>05</span>${T(CV.educationTitle, lang)}</h2>
        <ul class="edu">${CV.education.map((e) => `<li>${T(e.title, lang)}</li>`).join('')}</ul>
      </section>

      <section class="sec">
        <h2 class="h"><span>06</span>${T(CV.skillsTitle, lang)}</h2>
        <div>
        ${CV.skills
          .map(
            (s) => `<div class="skill"><p>${T(s.group, lang)}</p><ul class="chips">${s.items
              .map((i) => `<li>${T(i, lang)}</li>`)
              .join('')}</ul></div>`,
          )
          .join('')}
      </section>
    </aside>
  </div>
</div>

<div class="page">
  <header class="hd hd--slim">
    ${mark}
    <div class="hd__top">
      ${logo}
      <p class="hd__tag">${esc(CV.name)} <b>·</b> 2/2</p>
    </div>
    <h2 class="hd__title"><span>07</span>${T(CV.projectsTitle, lang)}</h2>
  </header>

  <div class="bd bd--full">
    <ul class="prj">
      ${CV.projects
        .map(
          (p) => `<li>
        <p class="prj__name">${T(p.name, lang)}</p>
        <p class="prj__kind">${T(p.kind, lang)}</p>
        <p class="prj__text">${T(p.text, lang)}</p>
        <p class="prj__stack">${esc(p.stack)}</p>
      </li>`,
        )
        .join('')}
    </ul>

    <section class="sec">
      <h2 class="h"><span>08</span>${T(CV.servicesTitle, lang)}</h2>
      <ul class="svc">${CV.services.map((s) => `<li><h3>${T(s.name, lang)}</h3><p>${T(s.text, lang)}</p></li>`).join('')}</ul>
    </section>
  </div>

  <footer class="ft"><b>Gamma Lab</b><span>${T(CV.footer, lang)}</span></footer>
</div>
</body>
</html>`;
}

function findChrome() {
  const candidates = [
    process.env.CHROME,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('No encontré Chrome. Indica su ruta en la variable CHROME.');
  return found;
}

const chrome = findChrome();
const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
mkdirSync(OUT, { recursive: true });
try {
  for (const lang of ['es', 'en']) {
    const page = join(tmp, `cv-${lang}.html`);
    writeFileSync(page, html(lang));
    if (process.argv.includes('--html')) writeFileSync(join(OUT, `cv-${lang}.html`), html(lang));
    const pdf = join(OUT, `Jorge-Torres-CV-${lang.toUpperCase()}.pdf`);
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--allow-file-access-from-files',
        '--no-pdf-header-footer',
        '--virtual-time-budget=4000',
        `--user-data-dir=${join(tmp, 'profile')}`,
        `--print-to-pdf=${pdf}`,
        pathToFileURL(page).href,
      ],
      { stdio: 'ignore' },
    );
    console.log(`✓ ${pdf.replace(ROOT, '')}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
