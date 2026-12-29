/* =====================================================================
   app.js — builds the cards from content.js, then runs the site
   (menu, theme, animations, 3D viewer, publication filters).
   You normally don't need to edit this file.
   ===================================================================== */

/* ---------------- 1. Icons (brand logos + map pin) ---------------- */
const ICONS = {
  github:   ['0 0 24 24', 'currentColor', '<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>'],
  linkedin: ['0 0 24 24', '#0A66C2', '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>'],
  x:        ['0 0 24 24', 'currentColor', '<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.64 7.584H.474l8.6-9.83L0 1.153h7.594l5.243 6.932L18.901 1.153zm-1.292 19.49h2.04L6.486 3.24H4.298l13.311 17.403z"/>'],
  scholar:  ['0 0 24 24', '#4285F4', '<path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-16L0 9l12-9 12 9-12-1z"/>'],
  researchgate: ['0 0 256 256', '', '<circle cx="128" cy="128" r="128" fill="#00CCBB"/><text x="134" y="182" font-family="Georgia, \'Times New Roman\', serif" font-size="145" fill="#fff" text-anchor="end">R</text><text x="138" y="112" font-family="Arial, Helvetica, sans-serif" font-size="75" fill="#fff" font-weight="bold" text-anchor="start">G</text>'],
  orcid:    ['0 0 256 256', '', '<path fill="#A6CE39" d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0z"/><path fill="#fff" d="M86.8 74.3h18.5v107.4H86.8z"/><circle fill="#fff" cx="96.1" cy="53.2" r="10.7"/><path fill="#fff" d="M129.6 74.3h49.8c47.4 0 54.8 35.8 54.8 53.7 0 29.2-15 53.7-54.2 53.7h-50.4V74.3zm18.5 90.8h28.5c24.1 0 38.1-12.1 38.1-37.1 0-20.2-10.8-37.1-38.7-37.1h-27.9v74.2z"/>'],
  pin:      ['0 0 24 24', '#EA4335', '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>']
};
function icon(name, size) {
  const [viewBox, fill, inner] = ICONS[name];
  return `<svg width="${size}" height="${size}" viewBox="${viewBox}"${fill ? ` fill="${fill}"` : ''}>${inner}</svg>`;
}
const svg24 = inner => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
const EXT = 'target="_blank" rel="noopener noreferrer"';
const SMALL_BTN = 'style="font-size:0.72rem; padding:0.55rem 1.2rem;"';

const escHTML = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// a space before each line break keeps words apart when the page is read as plain text (no visual change)
const spaceBr = html => String(html).replace(/(\S)<br\s*\/?>/g, '$1 <br>');
const plain = s => String(s || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Citation (APA + BibTeX) made from a publication's own fields; only for journal articles / preprints with a DOI
const CITES = [];
function citeFor(p) {
  if (p.cite === false || !['journal', 'preprints'].includes(p.category)) return null;
  const doi = (p.link || '').match(/doi\.org\/(.+)$/i);
  if (!doi) return null;
  const names = p.authors.map(a => plain(a.replace(/\*/g, '')));
  const split = n => { const parts = n.split(' '); const last = parts.pop(); return [last, parts]; };
  const apaName = n => { const [last, first] = split(n); return last + ', ' + first.map(x => x[0] + '.').join(' '); };
  const apaAuthors = names.length === 1 ? apaName(names[0])
    : names.slice(0, -1).map(apaName).join(', ') + ', & ' + apaName(names[names.length - 1]);
  const title = plain(p.title + (p.highlight ? ' ' + p.highlight : '')).replace(/[.]$/, '');
  const venue = plain(p.venue);
  const m = (p.details || '').match(/(\d+)\s*\((\d+)\)\s*:?\s*(\d+)\s*[-–]\s*(\d+)/);
  const apa = `${apaAuthors} (${p.year}). ${title}. ${venue}` + (m ? `, ${m[1]}(${m[2]}), ${m[3]}–${m[4]}` : '') + `. https://doi.org/${doi[1]}`;
  const isArticle = p.category === 'journal';
  const key = split(names[0])[0] + p.year + ((title.match(/[A-Za-z]{4,}/) || [''])[0]);
  const bibtex = `@${isArticle ? 'article' : 'misc'}{${key},\n` +
    `  author  = {${names.map(n => { const [last, first] = split(n); return last + ', ' + first.join(' '); }).join(' and ')}},\n` +
    `  title   = {${title}},\n` +
    (isArticle ? `  journal = {${venue}},\n` : `  howpublished = {${venue}},\n`) +
    `  year    = {${p.year}},\n` +
    (m ? `  volume  = {${m[1]}},\n  number  = {${m[2]}},\n  pages   = {${m[3]}--${m[4]}},\n` : '') +
    `  doi     = {${doi[1]}}\n}`;
  return { apa: p.apa || apa, bibtex: p.bibtex || bibtex };
}

/* ---------------- 2. Card templates (one per kind of card) ---------------- */
// small line icons for the Home "Selected work" list
const LINE = {
  paper:   '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  flask:   '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7.5 15h9"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.4-1.2-1.6-1.2-2.8 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.8" r="1"/>',
  cube:    '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  chart:   '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-5 3 3 5-7"/>',
  store:   '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9c0 1.4 1.1 2.5 2.5 2.5S9 10.4 9 9c0 1.4 1.1 2.5 2.5 2.5h1C13.9 11.5 15 10.4 15 9c0 1.4 1.1 2.5 2.5 2.5S20 10.4 20 9"/><path d="M5.5 11.5V20h13v-8.5M10 20v-4.5h4V20"/>'
};
const lineIcon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[n] || LINE.paper}</svg>`;
const isInternal = url => url.charAt(0) === '#';
const linkAttrs = url => isInternal(url) ? `href="${url}" data-go="${url.slice(1)}"` : `href="${encodeURI(url).replace(/%25/g, '%')}"${/^https?:/.test(url) ? ' ' + EXT : ''}`;

// pictures for the "What I do" cards (drawn here, so they follow the light / dark theme)
const ART = {
  aggregation: () => {
    const strand = (cls, y) => `<g class="agg ${cls}"><rect x="150" y="${y}" width="120" height="14" rx="7" fill="url(#gStrand)"/>${[166, 190, 214, 238, 254].map((x, k) => `<circle cx="${x}" cy="${k % 2 ? y + 18 : y - 4}" r="3" fill="var(--g-a2)" opacity=".75"/>`).join('')}</g>`;
    return `<svg class="wid-svg wid-agg" viewBox="0 0 360 240" role="img" aria-label="Animation: peptide strands dock one by one into a stacked aggregate; an inhibitor then caps the stack and the next strand is turned away">
      <defs><linearGradient id="gStrand" x1="0" x2="1"><stop offset="0" stop-color="var(--g-a1)"/><stop offset="1" stop-color="var(--g-a2)"/></linearGradient>
        <radialGradient id="gCap"><stop offset="0" stop-color="var(--g-a3)" stop-opacity=".55"/><stop offset="1" stop-color="var(--g-a3)" stop-opacity="0"/></radialGradient></defs>
      <line x1="140" y1="186" x2="280" y2="186" stroke="var(--g-line2)" stroke-width="1.5" stroke-dasharray="2 5"/>
      ${strand('s1', 158)}${strand('s2', 134)}${strand('s3', 110)}
      <g class="agg-hb hb1">${[172, 200, 228, 252].map(x => `<line x1="${x}" y1="149" x2="${x}" y2="157" stroke="var(--g-a1)" stroke-width="1.6" stroke-dasharray="2 2.5"/>`).join('')}</g>
      <g class="agg-hb hb2">${[172, 200, 228, 252].map(x => `<line x1="${x}" y1="125" x2="${x}" y2="133" stroke="var(--g-a1)" stroke-width="1.6" stroke-dasharray="2 2.5"/>`).join('')}</g>
      ${strand('s4', 86)}
      <g class="agg-cap"><circle cx="210" cy="92" r="24" fill="url(#gCap)" class="agg-glow"/><polygon points="210,79 221,85.5 221,98.5 210,105 199,98.5 199,85.5" fill="var(--g-card)" stroke="var(--g-a3)" stroke-width="3"/><circle cx="210" cy="92" r="3.5" fill="var(--g-a3)"/></g>
      <g class="agg-x"><line x1="226" y1="58" x2="236" y2="68" stroke="var(--g-a3)" stroke-width="3" stroke-linecap="round"/><line x1="236" y1="58" x2="226" y2="68" stroke="var(--g-a3)" stroke-width="3" stroke-linecap="round"/></g>
      <text x="210" y="214" text-anchor="middle" class="wid-cap agg-t1">peptides stack into an aggregate</text>
      <text x="210" y="214" text-anchor="middle" class="wid-cap agg-t2">inhibitor caps it · growth blocked</text>
    </svg>`;
  },
  pmf: () => `<svg class="wid-svg" viewBox="0 0 360 240" role="img" aria-label="Free-energy profile: tannic acid shows a binding well of about minus 4.5 kilocalories per mole; polyols show an almost flat curve">
      <line x1="44" y1="24" x2="44" y2="196" stroke="var(--g-axis)" stroke-width="1.5"/><line x1="44" y1="196" x2="340" y2="196" stroke="var(--g-axis)" stroke-width="1.5"/>
      <line x1="44" y1="78" x2="340" y2="78" stroke="var(--g-line)" stroke-dasharray="4 5"/>
      <text x="20" y="110" class="wid-cap" transform="rotate(-90 20 110)" text-anchor="middle">PMF</text><text x="192" y="222" class="wid-cap" text-anchor="middle">distance ξ</text>
      <path d="M52 34 C70 160, 92 172, 116 172 C142 172, 160 104, 200 86 C240 74, 290 78, 336 78" fill="none" stroke="var(--g-a1)" stroke-width="3.2" stroke-linecap="round" class="wid-draw"/>
      <path d="M52 40 C70 92, 92 86, 120 84 C160 82, 250 80, 336 79" fill="none" stroke="var(--g-muted)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 6"/>
      <circle cx="116" cy="172" r="5" fill="var(--g-a1)"/><text x="128" y="186" class="wid-val">≈ −4.5 kcal/mol</text>
      <rect x="228" y="118" width="12" height="3" rx="1.5" fill="var(--g-a1)"/><text x="246" y="123" class="wid-cap">tannic acid</text>
      <rect x="228" y="138" width="12" height="3" rx="1.5" fill="var(--g-muted)"/><text x="246" y="143" class="wid-cap">polyols</text>
    </svg>`,
  ml: () => {
    const L = [[112, [66, 120, 174]], [184, [46, 94, 146, 194]], [250, [96, 148]]];
    const edges = (cls) => [[64, [120]], ...L].map(([x, ys], li, A) => A[li + 1] ? ys.map(y => A[li + 1][1].map(y2 =>
      `<line class="${cls} l${li}" x1="${x}" y1="${y}" x2="${A[li + 1][0]}" y2="${y2}" pathLength="100"/>`).join('')).join('') : '').join('');
    return `<svg class="wid-svg wid-ml" viewBox="0 0 360 240" role="img" aria-label="Animation: features of a molecule pass through a small neural network, layer by layer, which then predicts a binding free energy and flags the molecule as an inhibitor">
      <g class="ml-edges">${edges('ml-e')}</g>
      <g class="ml-pulses">${edges('ml-p')}</g>
      <g class="ml-mol"><polygon points="52,104 66,112 66,128 52,136 38,128 38,112" fill="none" stroke="var(--g-a3)" stroke-width="3"/><circle cx="52" cy="120" r="4" fill="var(--g-a3)"/><line x1="66" y1="112" x2="76" y2="106" stroke="var(--g-a3)" stroke-width="2.5"/><line x1="38" y1="128" x2="28" y2="134" stroke="var(--g-a3)" stroke-width="2.5"/></g>
      ${L.map(([x, ys], li) => ys.map(y => `<circle class="ml-n n${li}" cx="${x}" cy="${y}" r="9" stroke="${['var(--g-a1)', 'var(--g-a2)', 'var(--g-a3)'][li]}"/>`).join('')).join('')}
      <text x="268" y="101" class="wid-val ml-out o1">ΔG ≈ −4.5</text>
      <text x="268" y="153" class="wid-val ml-out o2">inhibitor ✓</text>
      <text x="52" y="160" text-anchor="middle" class="wid-cap">molecule</text><text x="184" y="224" text-anchor="middle" class="wid-cap">model</text><text x="296" y="190" text-anchor="middle" class="wid-cap">prediction</text>
    </svg>`;
  }
};

const T = {
  hero: h => `
      <div class="hero-text">
        <p class="eyebrow">${h.eyebrow}</p>
        <h1 class="home-title">${h.title}</h1>
        <h2 class="home-name">${h.name}</h2>
        <p class="home-desc">${h.desc}</p>
        <div class="hero-m2m" data-m2m-slot></div>
        <div class="home-cta">${(h.buttons || []).map(([l, u]) => `
          <a ${linkAttrs(u)} class="btn-primary">${l}</a>`).join('')}${h.cv ? `
          <a class="btn-outline cv-btn" ${linkAttrs(h.cv[1])} target="_blank" rel="noopener">${h.cv[0]}</a>` : ''}
        </div>
      </div>
      <div class="hero-side">
        <div class="hero-photo"><img src="${h.photo}"${h.photoSet ? ` srcset="${h.photoSet}" sizes="(max-width: 980px) min(80vw, 360px), 520px"` : ''} alt="Abdul Aziz Mandal" width="900" height="952" fetchpriority="high" decoding="async"></div>
        <div class="home-info-chips">${(h.chips || []).map(c => `
          <div class="chip"><div class="chip-dot"></div>${c}</div>`).join('')}
        </div>
      </div>`,
  highlight: ([v, l]) => `<div class="hero-stat"><strong>${v}</strong><span>${l}</span></div>`,
  featured: f => `
        <a class="sw-row" ${linkAttrs(f.link)}>
          <span class="sw-icon">${lineIcon(f.icon)}</span>
          <span class="sw-title">${f.title}</span>
          <span class="sw-desc">${f.desc}</span>
          <span class="sw-thumb"><img src="${f.thumb}" alt="" width="480" height="300" loading="lazy" decoding="async"></span>
          <span class="sw-arrow" aria-hidden="true">↗</span>
        </a>`,
  whatIDo: (w, i) => `
        <article class="wid-card" style="--i:${i}">
          <span class="wid-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div class="wid-copy">
            <p class="wid-kicker">${String(i + 1).padStart(2, '0')} · ${w.kicker}</p>
            <h3>${w.title}</h3>
            <ul>${w.points.map(pt => `<li>${pt}</li>`).join('')}</ul>
          </div>
          <div class="wid-art">${(ART[w.art] || (() => ''))()}</div>
        </article>`,
  social: (s, size, cls) =>
    `<a href="${s.url}" ${EXT}${cls ? ` class="${cls}"` : ''} aria-label="${s.label}">${icon(s.icon, s.icon === 'x' ? size - 1 : size)}</a>`,

  snapshot: s => `
    <div class="glass-card about-mini-card">
      <div class="mini-icon">${s.icon}</div>
      <div class="mini-card-content">
        <div class="mini-card-label">${s.label}</div>
        <div class="mini-card-title">${s.title}</div>
        <div class="mini-card-desc">${s.desc}</div>
      </div>
    </div>`,

  interest: t => `<span class="research-pill"><span class="research-pill-dot"></span> ${t}</span>`,

  education: e => {
    const level = `<div class="education-level">${e.level}</div>`;
    const details = (e.details || []).map(([label, value]) =>
      `<div class="education-detail-row"><span class="detail-label">${label}</span><span class="detail-value">${value}</span></div>`).join('\n');
    return `
    <div class="glass-card education-card${details ? '' : ' compact'}">
      <div class="education-date${e.current ? ' current' : ''}">
        <span class="edu-from">${e.from}</span><span class="edu-line"></span><span class="edu-to">${e.to}</span>
      </div>
      <div class="education-info">
        ${e.current ? `<div class="education-top-row">
          ${level}
          <span class="current-badge">CURRENT</span>
        </div>` : level}
        <div class="education-degree">${e.degree}</div>
        <div class="education-institution">${e.institution}</div>
        ${e.affiliation ? `<div class="education-affiliation">${e.affiliation}</div>` : ''}
        ${details ? `<div class="education-detail-box">\n${details}\n</div>` : ''}
      </div>
    </div>`;
  },

  award: a => `
    <div class="glass-card award-card">
      <div class="award-top">
        <div class="award-year">${a.year}</div><div class="award-type">${a.type}</div>
      </div>
      <div class="award-title">${a.title}</div>
      <div class="award-description">${a.desc}</div>
    </div>`,

  conference: c => `
    <div class="glass-card conference-card${c.award ? ' award-winning' : ''}">
      <div class="conference-top">
        <div class="conference-date">
          <span class="conference-day">${c.day}</span>
          <span class="conference-month">${c.month}</span>
          <span class="conference-year">${c.year}</span>
        </div>
        <div class="conference-heading">
          <div class="conference-type">${c.type}</div>
          ${c.award ? `<div class="award-badge">
            <span class="trophy">🏆</span> ${c.award}
          </div>` : ''}
          <div class="conference-event">${c.event}</div>
        </div>
      </div>
      <div class="conference-title">${c.title}</div>
      <div class="conference-footer">
        <div class="conference-location"><span>⌖</span> ${c.location}</div>
      </div>
    </div>`,

  research: (r, i) => `
    <div class="glass-card research-card">
      <div class="research-card-top">
        <div class="research-icon">
          ${svg24(r.icon)}
        </div>
        <span class="research-number">${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="research-card-label">${r.label}</div>
      <h3>${r.title} <span>${r.sub}</span></h3>
      <p>${r.desc}</p>
      <div class="research-keywords">${r.tags.map(t => `<span class="research-tag">${t}</span>`).join('')}</div>
    </div>`,

  project: p => {
    // keep "TA–TRP", "π–π", "1–10" on one line (a word joiner after the dash stops the line break there)
    const nb = t => String(t || '').replace(/(\S)–(?=\S)/g, '$1–\u2060');
    const out = (p.outputs || []).map(([label, url], i) => {
      const cls = i ? 'btn-outline' : 'btn-primary';
      return url.charAt(0) === '#'
        ? `<a href="${url}" data-go="${url.slice(1)}" class="${cls}">${label} <span aria-hidden="true">→</span></a>`
        : `<a href="${url}" ${EXT} class="${cls}">${label} <span aria-hidden="true">↗</span></a>`;
    }).join('\n          ');
    const more = p.method || (p.methods && p.methods.length) || p.next;
    return `
    <article class="glass-card proj-card">
      <header class="proj-head">
        ${p.kicker ? `<div class="research-small-tag proj-kicker">${p.kicker}</div>` : ''}
        <h3 class="proj-title">${p.title}</h3>
      </header>
      <div class="proj-main${p.figure ? '' : ' no-fig'}">${p.summary ? `
        <p class="proj-summary">${nb(p.summary)}</p>` : ''}${p.figure ? `
        <figure class="proj-figure">
          <a class="proj-fig-link" href="${p.figure}" ${EXT} title="Open the full-size figure"><img src="${p.figure}" alt="${p.figureAlt || ''}"${p.figureW ? ` width="${p.figureW}" height="${p.figureH}"` : ''} loading="lazy" decoding="async"></a>
          <figcaption class="proj-zoom-hint">Tap the figure to enlarge it.</figcaption>
        </figure>` : ''}
      </div>${p.stats && p.stats.length ? `
      <div class="proj-stats" role="list" aria-label="Key results">${p.stats.map(([v, l]) => `
        <div class="proj-stat" role="listitem"><strong>${v}</strong><span>${nb(l)}</span></div>`).join('')}
      </div>` : ''}
      <div class="proj-foot">${out ? `
        <div class="proj-outputs">
          ${out}
        </div>` : ''}${more ? `
        <details class="proj-more">
          <summary>How it was done</summary>
          <div class="proj-more-body">${p.method ? `
            <p>${nb(p.method)}</p>` : ''}${p.methods && p.methods.length ? `
            <div class="proj-methods">${p.methods.map(m => `<span>${m}</span>`).join(' ')}</div>` : ''}${p.next ? `
            <p class="proj-next"><b>Next step</b> ${nb(p.next)}</p>` : ''}
          </div>
        </details>` : ''}
      </div>
    </article>`;
  },

  tool: t =>
    `<div class="tool-chip"><span class="tool-symbol${t.small ? ' code-symbol' : ''}">${t.svg ? svg24(t.svg) : t.symbol}</span><span class="tool-info"><strong>${t.name}</strong><small>${t.info}</small></span></div>`,

  publication: (p, i) => {
    const cite = citeFor(p); CITES[i] = cite;
    const doi = ((/doi\.org\/(10\.[^\s"?#]+)/i.exec(p.link || '')) || [])[1];
    const authors = p.authors.map((a, i) => {
      const isMe = a.replace(/\*/g, '').trim() === SITE.me;
      return `<span>${i ? '· ' : ''}${isMe ? `<strong>${a}</strong>` : a}</span>`;
    }).join(' ');
    const tags = [
      p.badge ? `<span class="first-author">${p.badge}</span>` : '',
      p.journal ? `<span class="journal-tag">${p.journal}</span>` : '',
      p.award ? `<span class="journal-tag" style="background: linear-gradient(135deg, #FFD700, #FDB931); color: #1A1A1A; font-weight: 700; border: none;">🏆 ${p.award}</span>` : ''
    ].filter(Boolean).join('\n          ');
    let title = p.title;
    if (p.highlight) title += ` <span>${p.highlight}</span>`;
    if (p.translation) title += `<br><span style="font-size: 0.9em; font-weight: 400; opacity: 0.9;">${p.translation}</span>`;
    return `
    <div class="publication-card" data-category="${p.category}">
      <div class="research-glow"></div>
      <div class="pub-date">
        <span class="day">${p.day}</span>
        <span class="month">${p.month}</span>
        <span class="year">${p.year}</span>
      </div>
      <div class="pub-content">
        <div class="pub-tags">
          ${tags}
        </div>
        <h3 class="pub-title">${title}</h3>
        <div class="pub-authors">
          ${authors}
        </div>${p.summary ? `
        <p class="pub-summary">${p.summary}</p>` : ''}${p.topics && p.topics.length ? `
        <div class="pub-topics">${p.topics.map(t => `<span>${t}</span>`).join(' ')}</div>` : ''}
        <div class="pub-bottom">
          <div class="journal-info">
            <span class="journal-name">${p.venue}</span>
            <span class="journal-details">${p.details}</span>${doi ? `
            <a class="pub-doi" href="${p.link}" ${EXT}>DOI: ${doi}</a>` : ''}
          </div>
          <div class="pub-actions">
            ${cite ? `<button class="cite-btn" type="button" data-pub="${i}" aria-expanded="false"><span aria-hidden="true">❝</span> Cite</button>` : ''}
            <a href="${p.link}" ${EXT} class="view-paper">${p.linkLabel} <span>↗</span></a>
          </div>
        </div>${p.history && p.history.length ? `
        <div class="pub-history" aria-label="Publication history">${p.history.map(([k, v]) => `<span><b>${k}</b> ${v}</span>`).join(' ')}</div>` : ''}
        ${cite ? `<div class="cite-panel" id="cite-${i}" hidden>
          <p class="cite-apa">${escHTML(cite.apa)}</p>
          <div class="cite-row">
            <button class="cite-copy" type="button" data-pub="${i}" data-fmt="apa">Copy APA</button>
            <button class="cite-copy" type="button" data-pub="${i}" data-fmt="bibtex">Copy BibTeX</button>
          </div>
        </div>` : ''}
      </div>
    </div>`;
  },

  team: m => {
    const avatar = `<div class="avatar-ring">
          <div class="avatar-inner"><img src="${m.photo}" alt="${m.name.replace(/^(Prof\.|Dr\.)\s*/, '')}" class="profile-pic" loading="lazy" decoding="async"></div>
        </div>`;
    const link = m.link ? `<a href="${m.link}" ${EXT} class="btn-outline" ${SMALL_BTN}>${m.linkLabel}</a>` : '';
    if (m.wide) return `
      <div class="glass-card team-card pi-card">
        ${avatar}
        <div class="team-info">
          <div class="team-role">${m.role}</div>
          <div class="team-name">${m.name}</div>
          <div class="team-desc" style="margin-bottom:1.1rem;">${m.desc}</div>
          ${link}
        </div>
      </div>`;
    return `
      <div class="glass-card team-card">
        ${avatar}
        <div class="team-role">${m.role}</div>
        <div class="team-name">${m.name}</div>
        <div class="team-desc">${m.desc}</div>
        ${link}
      </div>`;
  },

  app: a => `
  <div class="glass-card position-card${a.icon && !a.shot ? ' has-icon' : ''}${a.shot ? ' has-shot' : ''}">${a.shot ? `
    <a class="app-shot" href="${a.url}" target="_blank" tabindex="-1" aria-hidden="true"><img src="${a.shot}" alt="" width="640" height="400" loading="lazy" decoding="async"></a>` : ''}${a.icon && !a.shot ? `
    <img class="app-icon" src="${a.icon}" alt="" width="56" height="56" loading="lazy" decoding="async">` : ''}
    <span class="pill">${a.tag || 'Custom Web App'}</span>
    <h3 style="margin-top:1rem;">${a.name}</h3>
    <p>
      <strong>${a.subtitle}</strong><br>
      ${a.desc}
    </p>
    <a href="${a.url}" target="_blank" class="btn-outline">${a.button}</a>${(a.links || []).map(([l, u]) => `
    <a href="${u}" ${EXT} class="btn-outline">${l}</a>`).join('')}
  </div>`,

  resource: r =>
    `<div class="glass-card position-card"><span class="pill">${r.tag}</span><h3 style="margin-top:1rem;">${r.title}</h3><p>${r.desc}</p>` +
    r.links.map(([label, url]) => `<a href="${url}" target="_blank" class="btn-outline">${label}</a>`).join('') + `</div>`,

  collaborator: c => `
      <div class="glass-card collab-card">
        <div class="avatar-ring" style="max-width:64px; margin:0 auto 1rem; font-size:1.2rem;">
          <div class="avatar-inner">
            ${c.photo ? `<img src="${c.photo}" alt="${c.name}" class="profile-pic" loading="lazy" decoding="async">` : (c.initials || '——')}
          </div>
        </div>
        <div class="collab-name">${c.name}</div>
        <div class="collab-inst">${c.inst}</div>
        ${c.link ? `<a href="${c.link}" ${EXT} class="btn-outline" ${SMALL_BTN}>${c.linkLabel}</a>` : ''}
      </div>`,

  contact: c => `
        <div class="contact-item">
          <div class="contact-icon">${ICONS[c.icon] ? icon(c.icon, 20) : c.icon}</div>
          <div>
            <div class="contact-label">${c.label}</div>
            <div class="contact-value"${c.style ? ` style="${c.style}"` : ''}>${c.value}</div>
          </div>
        </div>`
};

/* ---------------- 3. Put the cards on the page ---------------- */
function fill(id, items, template, joiner = '\n') {
  const el = document.getElementById(id);
  if (el) el.innerHTML = spaceBr(items.map(template).join(joiner));
}
function renderSite() {
  // Home (new layout)
  const hero = document.getElementById('homeHero');
  if (hero && SITE.hero) hero.innerHTML = spaceBr(T.hero(SITE.hero));
  fill('heroStats', SITE.highlights || [], T.highlight);
  fill('featuredList', SITE.featured || [], T.featured);
  fill('homeSocial', SITE.social, s => T.social(s, 18, 'sw-social'));
  const wid = document.getElementById('whatIDoList');
  if (wid) wid.innerHTML = spaceBr((SITE.whatIDo || []).map(T.whatIDo).join('\n'));
  fill('aboutSocial', SITE.social.filter(s => !s.contactOnly), s => T.social(s, 21));
  fill('snapshotGrid', SITE.snapshots, T.snapshot);
  fill('interestList', SITE.interests, T.interest);
  fill('educationList', SITE.education, T.education);
  fill('awardList', SITE.awards, T.award);
  fill('conferenceList', SITE.conferences, T.conference);
  fill('projectList', SITE.projects || [], T.project);
  fill('researchGrid', SITE.research, T.research);
  fill('toolsGrid', SITE.tools, T.tool);
  fill('teamGrid', SITE.team, T.team);
  fill('appGrid', SITE.myApps, T.app);
  // External resources, grouped under small headings (order from SITE.resourceGroups; anything without a group goes last)
  const groups = (SITE.resourceGroups || []).slice();
  SITE.resources.forEach(r => { if (r.group && !groups.includes(r.group)) groups.push(r.group); });
  const resGrid = document.getElementById('resourceGrid');
  if (resGrid) resGrid.innerHTML = spaceBr(groups.map(g => [g, SITE.resources.filter(r => r.group === g)])
    .concat([['More resources', SITE.resources.filter(r => !r.group || !groups.includes(r.group))]])
    .filter(([, list]) => list.length)
    .map(([g, list]) => `<h3 class="res-group">${g} <span>${list.length}</span></h3>\n` + list.map(T.resource).join('\n')).join('\n'));
  fill('collabGrid', SITE.collaborators, T.collaborator);
  fill('footerSocial', SITE.social, s => T.social(s, 16));

  const contact = document.getElementById('contactInfo');
  if (contact) contact.innerHTML = spaceBr(SITE.contact.map(T.contact).join('\n')) +
    `\n        <div class="social-row">\n          ${SITE.social.map(s => T.social(s, 19, 'social-btn')).join('\n          ')}\n        </div>`;

  // Publications sit directly in the page (no wrapper), so the placeholder is swapped for the cards
  const pubs = document.getElementById('publicationList');
  if (pubs) pubs.outerHTML = spaceBr(SITE.publications.map(T.publication).join('\n'));
}
renderSite();
// the MD → ML animation lives in the third "What I do" card
(function () {
  const slot = document.querySelector('[data-m2m-slot]'), card = document.querySelector('.m2m-holder .m2m-card');
  if (slot && card) { slot.appendChild(card); document.querySelector('.m2m-holder').remove(); }
})();
// Buttons on the Selected Research card that point to another page of this site open it in place
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[data-go]:not(.news-item)');
  if (a) { e.preventDefault(); showPage(a.getAttribute('data-go')); }
});

/* ---------------- 4. Site behaviour (your original script, unchanged) ---------------- */
const PAGES = ['home','about','research','publications','tools','resources','team','contact'];
// Old links keep working: #collaborators opens the People page at its collaborators section, and the former
// "Software & Tutorials" page (#positions) now opens Scientific Tools (the external links are on Resources)
const PAGE_ALIASES = { collaborators: 'team', positions: 'tools' };
let mobileOpen = false;

// Page Navigation Logic
// mode: 'push' (a click — default) adds a history step so the browser's Back button returns to the
// previous section; 'replace' is used on first load; 'history' is used when Back/Forward is pressed.
function showPage(id, mode) {
  const section = PAGE_ALIASES[id] ? id : null;
  if (section) id = PAGE_ALIASES[id];
  if (!PAGES.includes(id)) id = 'home';
  PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.remove('active');
  });
  const target = document.getElementById('page-' + id);
  if (target) {
    target.classList.add('active');
    const sectionEl = section && document.getElementById('section-' + section);
    if (sectionEl) setTimeout(() => sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-page]').forEach(btn => btn.classList.toggle('active', btn.dataset.page === id));
  document.querySelectorAll('[data-mob]').forEach(btn => btn.classList.toggle('active', btn.dataset.mob === id));
  if (mode === 'replace') history.replaceState(null, '', '#' + id);
  else if (mode !== 'history' && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  updateNavIndicator();
  setTimeout(updateScrollHint, 60);
  if (id === 'research') {
    if (viewerState === 'error') viewerState = 'idle'; // retry automatically on each visit
    initSlides();
    initViewer();
    if (bindState === 'error') bindState = 'idle';
    initBinding();
  } else {
    pauseViewer(); // don't keep spinning (and using the GPU) on other pages
    pauseBinding();
  }
}

// Theme Logic (dark is the default; choice is remembered in this browser)
function updateThemeButton() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  });
}
function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  const apply = () => {
    document.documentElement.setAttribute('data-theme', next);
    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#070b14' : '#f5f7fb');
    try { localStorage.setItem('theme', next); } catch (e) {}
    updateThemeButton();
    applyViewerTheme();
    if (bindScene) bindScene.retheme();
    layoutHeroChars();
  };
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
  else apply();
}

// ---------- Letter animations (both themes) ----------
let heroChars = [], heroCenters = [], heroRadius = 140;

// Wrap each letter of the hero title in a span (screen readers still get the plain title)
function splitHeroTitle() {
  const title = document.querySelector('.home-title');
  if (!title || title.classList.contains('ht-split')) return;
  const label = Array.from(title.childNodes).map(n => n.nodeType === 3 ? n.textContent : ' ').join('');
  title.setAttribute('aria-label', label.replace(/\s+/g, ' ').trim());
  const frag = document.createDocumentFragment();
  let i = 0;
  Array.from(title.childNodes).forEach(node => {
    if (node.nodeType !== 3) { frag.appendChild(node.cloneNode(true)); return; }
    node.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
      const word = document.createElement('span');
      word.className = 'ht-word';
      word.setAttribute('aria-hidden', 'true');
      for (const ch of part) {
        const c = document.createElement('span');
        c.className = 'ht-char';
        c.style.setProperty('--i', i++);
        c.textContent = ch;
        word.appendChild(c);
      }
      frag.appendChild(word);
    });
  });
  title.textContent = '';
  title.appendChild(frag);
  title.classList.add('ht-split');
  heroChars = Array.from(title.querySelectorAll('.ht-char'));

  // Re-measure whenever the title's size changes (resize, page shown, fonts loaded)
  if ('ResizeObserver' in window) new ResizeObserver(layoutHeroChars).observe(title);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutHeroChars);

  // Cursor wave: letters near the pointer lift and tilt
  let raf = 0, mx = 0, my = 0, active = false;
  const update = () => {
    raf = 0;
    const r = title.getBoundingClientRect();
    heroChars.forEach((c, k) => {
      const p = heroCenters[k];
      if (!p) return;
      const dx = mx - r.left - p.x, dy = my - r.top - p.y;
      const lift = active ? Math.max(0, 1 - Math.hypot(dx, dy) / heroRadius) : 0;
      c.style.setProperty('--lift', lift.toFixed(3));
      c.style.setProperty('--tilt', (lift * Math.max(-1, Math.min(1, dx / (heroRadius * 0.5))) * -8).toFixed(2));
    });
  };
  title.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY; active = true;
    if (!raf) raf = requestAnimationFrame(update);
  });
  title.addEventListener('pointerleave', () => { active = false; if (!raf) raf = requestAnimationFrame(update); });
}

// Give each letter its offset inside the title so one gradient flows continuously across all letters
function layoutHeroChars() {
  const title = document.querySelector('.home-title.ht-split');
  if (!title || !title.offsetWidth) return;
  title.style.setProperty('--tw', title.offsetWidth + 'px');
  title.style.setProperty('--th', title.offsetHeight + 'px');
  heroRadius = parseFloat(getComputedStyle(title).fontSize) * 1.5 || 140;
  heroCenters = heroChars.map(c => {
    c.style.setProperty('--cx', c.offsetLeft + 'px');
    c.style.setProperty('--cy', c.offsetTop + 'px');
    return { x: c.offsetLeft + c.offsetWidth / 2, y: c.offsetTop + c.offsetHeight / 2 };
  });
}

// Wrap each word of the page titles so they can flip up one after another
function splitPageTitles() {
  document.querySelectorAll('.page-title').forEach(t => {
    if (t.classList.contains('pt-split')) return;
    let i = 0;
    Array.from(t.childNodes).forEach(node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'pt-w';
          w.style.setProperty('--i', i++);
          w.textContent = part;
          frag.appendChild(w);
        });
        t.replaceChild(frag, node);
      } else if (node.nodeName === 'EM') {
        node.classList.add('pt-w');
        node.style.setProperty('--i', i++);
      }
    });
    t.classList.add('pt-split');
  });
}

// Mobile Menu Logic
function toggleMobile() {
  mobileOpen = !mobileOpen;
  document.getElementById('mobileMenu').classList.toggle('open', mobileOpen);
}

// ---------- 3D molecular viewer (Research page) ----------
// Loads 3Dmol.js and the structure only when needed, tries several sources, works around
// browsers without WebGL2 in OffscreenCanvas, and shows a message + retry instead of a blank box.
const VIEWER_PDB_ID = '1AKI'; // hen egg-white lysozyme (matches the text on the page)
const VIEWER_PDB_SOURCES = [
  'https://files.rcsb.org/view/' + VIEWER_PDB_ID + '.pdb',
  'https://files.rcsb.org/download/' + VIEWER_PDB_ID + '.pdb',
  'https://www.ebi.ac.uk/pdbe/entry-files/download/pdb' + VIEWER_PDB_ID.toLowerCase() + '.ent',
  VIEWER_PDB_ID + '.pdb' // optional: a copy uploaded next to index.html
];
const VIEWER_LIB_SOURCES = [
  'https://cdn.jsdelivr.net/npm/3dmol@2.5.5/build/3Dmol-min.js', // pinned version
  'https://3Dmol.org/build/3Dmol-min.js'
];
let molViewer = null, viewerState = 'idle', viewerPdb = null; // idle | loading | loaded | ready | error
let viewerOnScreen = true, viewerObserver = null; // the spin pauses while the viewer is scrolled out of sight

const isDarkTheme = () => document.documentElement.getAttribute('data-theme') === 'dark';
const viewerStageColor = () => (isDarkTheme() ? 0x0b1222 : 0xf3f7fc);
const researchVisible = () => { const p = document.getElementById('page-research'); return !!(p && p.classList.contains('active')); };
const prefersReducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function viewerStatus(kind, message) {
  const stage = document.querySelector('.viewer-visual');
  if (!stage) return;
  let box = stage.querySelector('.viewer-status');
  if (!kind) { if (box) box.remove(); return; }
  if (!box) { box = document.createElement('div'); stage.appendChild(box); }
  box.className = 'viewer-status ' + kind;
  box.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  box.innerHTML = '';
  const p = document.createElement('p');
  p.textContent = message;
  box.appendChild(p);
  if (kind === 'error') {
    const retry = document.createElement('button');
    retry.className = 'btn-outline';
    retry.textContent = 'Try again';
    retry.onclick = () => { viewerState = 'idle'; initViewer(); };
    box.appendChild(retry);
  }
}

function webglSupported() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch (e) { return false; }
}
function offscreenWebgl2Supported() {
  try { return typeof OffscreenCanvas !== 'undefined' && !!new OffscreenCanvas(1, 1).getContext('webgl2'); }
  catch (e) { return false; }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = resolve;
    s.onerror = () => { s.remove(); reject(new Error('could not load ' + src)); };
    document.head.appendChild(s);
  });
}
async function load3Dmol() {
  for (const src of VIEWER_LIB_SOURCES) {
    if (window.$3Dmol) return;
    try { await loadScript(src); } catch (e) { console.warn('[3D viewer]', e.message); }
  }
  if (!window.$3Dmol) throw new Error('The 3D library (3Dmol.js) could not be downloaded. Check your connection or ad blocker.');
}
async function fetchStructure() {
  for (const url of VIEWER_PDB_SOURCES) {
    const ctrl = 'AbortController' in window ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 12000) : 0;
    try {
      const res = await fetch(url, ctrl ? { signal: ctrl.signal } : {});
      if (res.ok) {
        const text = await res.text();
        if (/^(ATOM|HETATM)/m.test(text)) return text;
      }
    } catch (e) { console.warn('[3D viewer] could not fetch', url); }
    finally { clearTimeout(timer); }
  }
  throw new Error('The structure (PDB ' + VIEWER_PDB_ID + ') could not be downloaded from the Protein Data Bank.');
}

// 3Dmol draws through an OffscreenCanvas that only tries WebGL2. Where that is missing
// (older Safari, blocklisted GPUs, remote desktops) it silently draws nothing, so hide
// OffscreenCanvas while a viewer is created: 3Dmol then uses a normal canvas,
// which also falls back to WebGL1.
function makeViewer(mount) {
  const OC = window.OffscreenCanvas;
  const hideOC = !!OC && !offscreenWebgl2Supported();
  if (hideOC) window.OffscreenCanvas = undefined;
  let viewer;
  try { viewer = $3Dmol.createViewer(mount, { backgroundColor: viewerStageColor(), antialias: true }); }
  finally { if (hideOC) window.OffscreenCanvas = OC; }
  if (!viewer) throw new Error('The 3D view could not start in this browser.');
  return viewer;
}

function buildViewer() {
  const mount = document.getElementById('viewer-mount');
  if (!mount) return;
  mount.innerHTML = '';
  const viewer = makeViewer(mount);
  viewer.addModel(viewerPdb, 'pdb');
  viewer.setStyle({}, { cartoon: { color: 'spectrum' } });
  molViewer = viewer;
  applyViewerTheme();
  viewer.zoomTo();
  viewer.render();
  viewerState = 'ready';
  viewerStatus(null);
  if (!viewerObserver && 'IntersectionObserver' in window) {
    viewerObserver = new IntersectionObserver(entries => {
      viewerOnScreen = entries.some(e => e.isIntersecting);
      if (viewerOnScreen && researchVisible()) resumeViewer(); else pauseViewer();
    }, { rootMargin: '100px 0px' });
    viewerObserver.observe(mount);
  }
  resumeViewer();
}

async function initViewer() {
  if (viewerState === 'ready') { resumeViewer(); return; }
  if (viewerState === 'loaded') { if (researchVisible()) tryBuildViewer(); return; }
  if (viewerState === 'loading') return;
  viewerState = 'loading';
  viewerStatus('loading', 'Loading lysozyme · PDB ' + VIEWER_PDB_ID + '…');
  try {
    if (!webglSupported()) throw new Error('3D graphics (WebGL) are turned off in this browser, so the structure can’t be drawn.');
    const results = await Promise.all([load3Dmol(), viewerPdb || fetchStructure()]);
    viewerPdb = results[1];
    viewerState = 'loaded';
    if (researchVisible()) tryBuildViewer(); // otherwise it is built when the Research page opens
  } catch (err) { viewerFailed(err); }
}
function tryBuildViewer() { try { buildViewer(); } catch (err) { viewerFailed(err); } }
function viewerFailed(err) {
  viewerState = 'error';
  console.error('[3D viewer]', err);
  viewerStatus('error', (err && err.message) || 'The 3D structure could not be loaded.');
}

function resumeViewer() {
  if (!molViewer) return;
  try { molViewer.resize(); } catch (e) {}
  molViewer.spin(false);
  if (!prefersReducedMotion() && viewerOnScreen && !document.hidden && activeSlide === 0) molViewer.spin('y', 0.6);
  molViewer.render();
}
function pauseViewer() { if (molViewer) molViewer.spin(false); }

// Stage colour + outline follow the theme (fog fades distant parts into the stage colour)
function applyViewerTheme() {
  if (!molViewer) return;
  try { molViewer.setBackgroundColor(viewerStageColor(), 1); } catch (e) {}
  try { molViewer.setViewStyle({ style: 'outline', color: isDarkTheme() ? '#000000' : '#1e293b', width: 0.04 }); } catch (e) {}
  molViewer.render();
}

// ---------- Protein–ligand binding animation (Research page) ----------
// Real coordinates from PDB 1HEW (hen egg-white lysozyme + tri-N-acetylchitotriose).
// The ligand is shown approaching along an illustrative path and settling into its crystal pose;
// binding-site residues and hydrogen bonds are worked out from the crystal coordinates in the browser.
function createBindingScene(mount, pdbText, opts) {
  opts = opts || {};
  const dark = () => (opts.isDark ? opts.isDark() : true);
  const parse = line => ({
    rec: line.slice(0, 6).trim(), name: line.slice(12, 16).trim(), resn: line.slice(17, 20).trim(),
    chain: line.slice(21, 22), resi: parseInt(line.slice(22, 26), 10),
    x: parseFloat(line.slice(30, 38)), y: parseFloat(line.slice(38, 46)), z: parseFloat(line.slice(46, 54)),
    el: (line.slice(76, 78).trim() || line.slice(12, 14).trim()).replace(/[^A-Za-z]/g, '').toUpperCase(), line
  });
  const lines = pdbText.split(/\r?\n/);
  const protein = [], ligand = [];
  for (const l of lines) {
    if (l.startsWith('ATOM')) { const a = parse(l); if (a.el !== 'H' && (l[16] === ' ' || l[16] === 'A')) protein.push(a); }
    else if (l.startsWith('HETATM') && l.slice(17, 20) === (opts.ligand || 'NAG')) { const a = parse(l); if (a.el !== 'H') ligand.push(a); }
  }
  if (!protein.length || !ligand.length) throw new Error('The binding structure could not be read.');

  // geometry helpers
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const len = v => Math.hypot(v[0], v[1], v[2]);
  const norm = v => { const l = len(v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const P = a => [a.x, a.y, a.z];
  const centroid = list => { const c = [0, 0, 0]; list.forEach(a => { c[0] += a.x; c[1] += a.y; c[2] += a.z; }); return c.map(v => v / list.length); };
  const rotMat = (axis, ang) => { const [x, y, z] = norm(axis), c = Math.cos(ang), s = Math.sin(ang), t = 1 - c;
    return [[t*x*x + c, t*x*y - s*z, t*x*z + s*y], [t*x*y + s*z, t*y*y + c, t*y*z - s*x], [t*x*z - s*y, t*y*z + s*x, t*z*z + c]]; };
  const apply = (M, v) => [M[0][0]*v[0] + M[0][1]*v[1] + M[0][2]*v[2], M[1][0]*v[0] + M[1][1]*v[1] + M[1][2]*v[2], M[2][0]*v[0] + M[2][1]*v[1] + M[2][2]*v[2]];

  // 1. which way does the binding cleft open? (from the nearby protein atoms towards the ligand)
  const Lc = centroid(ligand);
  const near = protein.filter(p => ligand.some(l => len(sub(P(p), P(l))) < 8));
  const out = norm(sub(Lc, centroid(near.length ? near : protein)));
  // 2. turn everything so the cleft opens upwards and slightly towards the viewer
  const target = norm([0, 0.8, 0.6]);
  const ax = cross(out, target), axLen = len(ax);
  const M = axLen < 1e-6 ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : rotMat(ax, Math.acos(Math.max(-1, Math.min(1, dot(out, target)))));
  const place = a => { const v = apply(M, sub(P(a), Lc)); a.x = v[0]; a.y = v[1]; a.z = v[2]; };
  protein.forEach(place); ligand.forEach(place);

  // 3. contacts in the crystal pose
  const polar = a => a.el === 'N' || a.el === 'O';
  const pocketKeys = new Set(), hbonds = [];
  for (const p of protein) for (const l of ligand) {
    const d = len(sub(P(p), P(l)));
    if (d <= 4.0) pocketKeys.add(p.resi);
    if (d <= 3.3 && polar(p) && polar(l)) hbonds.push({ p, l, d });
  }
  const pocket = [...pocketKeys].sort((a, b) => a - b);
  const resName = {};
  protein.forEach(a => { resName[a.resi] = a.resn; });
  const three = r => r.charAt(0) + r.slice(1).toLowerCase();
  const hbondRes = [...new Set(hbonds.map(h => h.p.resi))];
  // narrow stages: label the tryptophans and residues bonding through their side chains (backbone-only contacts skipped)
  const sideHb = [...new Set(hbonds.filter(h => !['N', 'O'].includes(h.p.name)).map(h => h.p.resi))];
  const labelRes = pocket.filter(r => resName[r] === 'TRP' || (opts.compact && opts.compact() ? sideHb : hbondRes).includes(r));

  // 4. write PDB text: protein once, ligand as frames along the approach path (frame 0 = far, last = bound)
  const fmt = (n, w, d) => n.toFixed(d).padStart(w);
  const atomLine = (a, x, y, z) => a.line.slice(0, 30) + fmt(x, 8, 3) + fmt(y, 8, 3) + fmt(z, 8, 3) + a.line.slice(54);
  const proteinText = protein.map(a => atomLine(a, a.x, a.y, a.z)).join('\n') + '\nEND\n';
  const FRAMES = opts.frames || 36, DIST = opts.distance || 15, TURN = opts.turn || 2.4;
  const ease = t => 1 - Math.pow(1 - t, 3);
  let ligText = '';
  for (let f = 0; f < FRAMES; f++) {
    const s = 1 - ease(f / (FRAMES - 1));      // 1 → 0 : far → bound
    const R = rotMat([0.3, 1, 0.2], TURN * s);  // the ligand tumbles a little on the way in
    const shift = [0, DIST * 0.8 * s, DIST * 0.6 * s];
    ligText += 'MODEL ' + (f + 1) + '\n';
    ligand.forEach(a => { const v = apply(R, [a.x, a.y, a.z]); ligText += atomLine(a, v[0] + shift[0], v[1] + shift[1], v[2] + shift[2]) + '\n'; });
    ligText += 'ENDMDL\n';
  }

  // 5. scene
  const viewer = makeViewer(mount);
  const prot = viewer.addModel(proteinText, 'pdb');
  const lig = viewer.addModelsAsFrames(ligText, 'pdb');
  const theme = () => dark()
    ? { cartoon: '#7f93bd', pocket: 'cyanCarbon', trp: 'orangeCarbon', lig: 'magentaCarbon', hb: '#facc15', label: '#e2e8f0', labelBg: '#0b1222', surf: '#38bdf8' }
    : { cartoon: '#94a3b8', pocket: 'cyanCarbon', trp: 'orangeCarbon', lig: 'magentaCarbon', hb: '#ca8a04', label: '#0f172a', labelBg: '#ffffff', surf: '#0891b2' };
  function style() {
    const t = theme();
    prot.setStyle({}, { cartoon: { color: t.cartoon, opacity: 0.95, thickness: 0.35 } });
    prot.setStyle({ resi: pocket }, { cartoon: { color: t.cartoon, opacity: 0.95, thickness: 0.35 }, stick: { colorscheme: t.pocket, radius: 0.14 } });
    prot.setStyle({ resi: pocket, resn: 'TRP' }, { cartoon: { color: t.cartoon, opacity: 0.95, thickness: 0.35 }, stick: { colorscheme: t.trp, radius: 0.16 } });
    lig.setStyle({}, { stick: { colorscheme: t.lig, radius: 0.24 }, sphere: { colorscheme: t.lig, scale: 0.22 } });
  }
  style();

  let bound = false;
  function showContacts(on) {
    viewer.removeAllShapes(); viewer.removeAllLabels(); bound = on;
    if (!on) return;
    const t = theme();
    hbonds.forEach(h => viewer.addCylinder({ start: { x: h.p.x, y: h.p.y, z: h.p.z }, end: { x: h.l.x, y: h.l.y, z: h.l.z },
      radius: 0.07, color: t.hb, dashed: true, dashLength: 0.25, gapLength: 0.18, fromCap: 1, toCap: 1 }));
    labelRes.forEach(r => {
      const side = protein.filter(a => a.resi === r && !['N', 'C', 'O', 'CA'].includes(a.name));
      const c = centroid(side.length ? side : protein.filter(a => a.resi === r));
      viewer.addLabel(three(resName[r]) + r, { position: { x: c[0], y: c[1], z: c[2] }, fontSize: 11, fontColor: t.label,
        backgroundColor: t.labelBg, backgroundOpacity: 0.78, borderThickness: 0, inFront: true, alignment: 'center' });
    });
  }

  // camera: the pocket plus the start of the approach path
  // camera: measure where the bound ligand and the start of its path land on screen, then zoom and pan
  // so the path spans about half the stage and the pocket sits in its lower part (works for any stage size)
  const farPoint = { x: 0, y: DIST * 0.8, z: DIST * 0.6 }, bindPoint = { x: 0, y: 0, z: 0 };
  function fit() {
    lig.setFrame(FRAMES - 1);
    viewer.zoomTo({ within: { distance: 12, sel: { model: lig } } });
    const W = mount.clientWidth || 600, H = mount.clientHeight || 400;
    const scr = p => { const o = viewer.canvasOffset(), s = viewer.modelToScreen(p); return { x: s.x - o.left, y: s.y - o.top }; };
    let sign = 1;
    for (let k = 0; k < 4; k++) {
      const b0 = scr(bindPoint), f0 = scr(farPoint);
      const span = Math.hypot(b0.x - f0.x, b0.y - f0.y) || 1;
      viewer.zoom((H * (opts.span || 0.5)) / span);
      const b1 = scr(bindPoint), f1 = scr(farPoint);
      const want = { x: W / 2, y: H * (opts.midY || 0.42) };
      const mid = { x: (b1.x + f1.x) / 2, y: (b1.y + f1.y) / 2 };
      viewer.translate(sign * (want.x - mid.x), sign * (want.y - mid.y));
      const b2 = scr(bindPoint), f2 = scr(farPoint), mid2 = { x: (b2.x + f2.x) / 2, y: (b2.y + f2.y) / 2 };
      if (Math.hypot(want.x - mid2.x, want.y - mid2.y) > Math.hypot(want.x - mid.x, want.y - mid.y) + 1) { sign = -sign; viewer.translate(2 * sign * (want.x - mid.x), 2 * sign * (want.y - mid.y)); }
    }
  }
  fit();
  viewer.render();

  // 6. timeline: approach → bound (contacts shown) → leave → pause, looping; gentle rocking
  const T = { in: 2600, hold: 4600, out: 1700, gap: 600 };
  const CYCLE = T.in + T.hold + T.out + T.gap;
  let running = false, raf = 0, t0 = 0, lastFrame = -1, lastTick = 0, rockPrev = 0;
  const fpsGap = 1000 / (opts.fps || 30);
  function frameAt(ms) {
    if (ms < T.in) return Math.round((ms / T.in) * (FRAMES - 1));
    if (ms < T.in + T.hold) return FRAMES - 1;
    if (ms < T.in + T.hold + T.out) { const s = (ms - T.in - T.hold) / T.out; return Math.round((1 - s * s) * (FRAMES - 1)); }
    return 0;
  }
  function tick(now) {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    if (now - lastTick < fpsGap) return;
    lastTick = now;
    const ms = (now - t0) % CYCLE;
    const f = frameAt(ms);
    const wantBound = ms >= T.in && ms < T.in + T.hold;
    let dirty = false;
    if (f !== lastFrame) { lig.setFrame(f); lastFrame = f; dirty = true; }
    if (wantBound !== bound) { showContacts(wantBound); dirty = true; }
    const rock = Math.sin((now - t0) / 9000 * 2 * Math.PI) * 10;
    if (Math.abs(rock - rockPrev) > 0.05) { viewer.rotate(rock - rockPrev, 'y'); rockPrev = rock; dirty = true; }
    if (dirty) viewer.render();
  }
  return {
    viewer, pocket, hbonds, labelRes: labelRes.map(r => three(resName[r]) + r),
    start() { if (running) return; if (opts.still && opts.still()) { this.still(); return; } running = true; t0 = performance.now(); lastTick = 0; raf = requestAnimationFrame(tick); },
    stop() { running = false; cancelAnimationFrame(raf); },
    still() { this.stop(); lig.setFrame(FRAMES - 1); lastFrame = FRAMES - 1; showContacts(true); viewer.render(); },
    retheme() { try { viewer.setBackgroundColor(opts.stageColor ? opts.stageColor() : 0x0b1222, 1); } catch (e) {} style(); if (bound) showContacts(true); viewer.render(); },
    resize() { try { viewer.resize(); const f = lastFrame; fit(); if (f >= 0) lig.setFrame(f); viewer.render(); } catch (e) {} }
  };
}

// Loads the binding animation only when the Research page is open and the card is near the screen;
// runs it only while the card is visible (and the tab is in front); visitors who prefer reduced motion
// get the bound pose with its contacts, standing still.
const BIND_PDB_ID = '1HEW';
const BIND_PDB_SOURCES = [
  '1HEW.pdb', // trimmed copy next to index.html (protein + ligand, no water) — fastest
  'https://files.rcsb.org/view/1HEW.pdb',
  'https://files.rcsb.org/download/1HEW.pdb',
  'https://www.ebi.ac.uk/pdbe/entry-files/download/pdb1hew.ent'
];
let bindScene = null, bindState = 'idle', bindVisible = false, bindObserver = null;
const isPhoneStill = () => document.documentElement.classList.contains('fl-still');

async function fetchFirstPdb(sources, id) {
  for (const url of sources) {
    const ctrl = 'AbortController' in window ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 12000) : 0;
    try {
      const res = await fetch(url, ctrl ? { signal: ctrl.signal } : {});
      if (res.ok) { const text = await res.text(); if (/^(ATOM|HETATM)/m.test(text)) return text; }
    } catch (e) { console.warn('[binding viewer] could not fetch', url); }
    finally { clearTimeout(timer); }
  }
  throw new Error('The structure (PDB ' + id + ') could not be downloaded from the Protein Data Bank.');
}
function bindMessage(text, retry) {
  const mount = document.getElementById('bind-mount');
  if (!mount) return;
  mount.innerHTML = '';
  // a "Try again" button can't sit inside role="img" (screen readers would skip it), so the role is dropped while it shows
  if (retry) mount.removeAttribute('role'); else mount.setAttribute('role', 'img');
  const box = document.createElement('div');
  box.className = 'viewer-loading';
  box.textContent = text;
  if (retry) {
    const b = document.createElement('button');
    b.className = 'btn-outline'; b.textContent = 'Try again';
    b.onclick = () => { bindState = 'idle'; initBinding(); };
    box.appendChild(document.createElement('br')); box.appendChild(b);
  }
  mount.appendChild(box);
}
function initBinding() {
  const mount = document.getElementById('bind-mount');
  if (!mount) return;
  if (!bindObserver && 'IntersectionObserver' in window) {
    bindObserver = new IntersectionObserver(entries => {
      bindVisible = entries.some(e => e.isIntersecting);
      if (bindVisible && activeSlide === 1) startBinding(); else pauseBinding();
    }, { rootMargin: '150px 0px' });
    bindObserver.observe(mount);
  } else if (!('IntersectionObserver' in window)) { bindVisible = true; }
  if (bindVisible && activeSlide === 1) startBinding();
}
async function startBinding() {
  if (!researchVisible() || activeSlide !== 1) return;
  if (bindState === 'ready') { if (!document.hidden && bindVisible) bindScene.start(); return; }
  if (bindState === 'loading') return;
  bindState = 'loading';
  bindMessage('loading binding animation · PDB ' + BIND_PDB_ID + '…');
  try {
    if (!webglSupported()) throw new Error('3D graphics (WebGL) are turned off in this browser, so the animation can’t be drawn.');
    const [, pdb] = await Promise.all([load3Dmol(), fetchFirstPdb(BIND_PDB_SOURCES, BIND_PDB_ID)]);
    const mount = document.getElementById('bind-mount');
    mount.innerHTML = '';
    mount.setAttribute('role', 'img');
    bindScene = createBindingScene(mount, pdb, { isDark: isDarkTheme, stageColor: viewerStageColor, still: prefersReducedMotion,
      fps: isPhoneStill() ? 24 : 30, distance: 14, span: 0.42, midY: 0.29,
      compact: () => mount.clientWidth < 460 });
    bindState = 'ready';
    if (bindVisible && researchVisible() && !document.hidden && activeSlide === 1) bindScene.start(); else bindScene.still();
  } catch (err) {
    bindState = 'error';
    console.error('[binding viewer]', err);
    bindMessage((err && err.message) || 'The binding animation could not be loaded.', true);
  }
}
function pauseBinding() { if (bindScene) bindScene.stop(); }
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { pauseBinding(); pauseViewer(); return; }
  if (bindState === 'ready' && bindVisible && researchVisible()) bindScene.start();
  if (viewerState === 'ready' && researchVisible()) resumeViewer();
});
let bindResizeTimer = 0;
window.addEventListener('resize', () => { clearTimeout(bindResizeTimer); bindResizeTimer = setTimeout(() => { if (bindScene) bindScene.resize(); }, 200); });


// ---------- 3D views slideshow (Research page) ----------
// Two slides share one card: 1) lysozyme structure, 2) ligand-binding animation. Tabs switch them;
// a progress bar moves on automatically (paused while pointed at / focused / off-screen, and stopped
// for good once the visitor picks a slide or touches a molecule). Only the visible slide's 3D view runs.
let activeSlide = 0, slidesAutoplay = false, slidesReady = false;
const SLIDE_MS = [9000, 12000];
const slidesRoot = () => document.getElementById('viewerSlides');
function restartSlideProgress() {
  const root = slidesRoot(), bar = root && root.querySelector('.vslides-progress i');
  if (!bar) return;
  root.style.setProperty('--slide-ms', SLIDE_MS[activeSlide] + 'ms');
  bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
}
function stopSlideAutoplay() { slidesAutoplay = false; const r = slidesRoot(); if (r) r.classList.remove('autoplay'); }
function setSlide(i, fromUser) {
  const root = slidesRoot();
  if (!root) return;
  const slides = root.querySelectorAll('.vslides-stage > .slide'), tabs = root.querySelectorAll('[role="tab"]');
  i = (i + slides.length) % slides.length;
  activeSlide = i;
  root.dataset.active = String(i);
  slides.forEach((el, k) => { const on = k === i; el.classList.toggle('is-active', on); el.toggleAttribute('inert', !on); el.setAttribute('aria-hidden', on ? 'false' : 'true'); });
  tabs.forEach((t, k) => { const on = k === i; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; });
  if (fromUser) stopSlideAutoplay();
  restartSlideProgress();
  if (i === 0) { pauseBinding(); if (molViewer) { try { molViewer.resize(); } catch (e) {} resumeViewer(); } }
  else { pauseViewer(); initBinding(); if (bindScene) bindScene.resize(); startBinding(); } // a chosen slide loads at once; it animates while on screen
}
function initSlides() {
  const root = slidesRoot();
  if (!root || slidesReady) return;
  slidesReady = true;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => setSlide(k, true));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      setSlide(n, true); tabs[n].focus();
    });
  });
  const bar = root.querySelector('.vslides-progress i');
  if (bar) bar.addEventListener('animationend', () => { if (slidesAutoplay) setSlide(activeSlide + 1, false); });
  const hold = (on) => root.classList.toggle('paused', on);
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold(true); });
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hold(false); });
  root.addEventListener('focusin', () => hold(true));
  root.addEventListener('focusout', () => hold(false));
  root.querySelectorAll('.viewer-visual').forEach(v => v.addEventListener('pointerdown', stopSlideAutoplay));
  root.addEventListener('touchstart', stopSlideAutoplay, { passive: true });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => root.classList.toggle('offscreen', !es.some(e => e.isIntersecting))).observe(root);
  if (!prefersReducedMotion()) { slidesAutoplay = true; root.classList.add('autoplay'); }
  setSlide(0, false);
}

// ---------- Home "Scroll" hint ----------
// Pinned to the bottom of the screen on arrival (desktop), only while there is more below;
// fades out once the visitor scrolls; a click glides down to the buttons.
function updateScrollHint() {
  const hint = document.querySelector('.scroll-hint');
  if (!hint) return;
  {
    const home = document.getElementById('page-home');
    const moreBelow = home && home.classList.contains('active') && document.documentElement.scrollHeight - innerHeight > 80;
    const cta = document.querySelector('.home-cta');
    let ctaBottom = 0; // layout position, ignoring the buttons' slide-in animation
    for (let el = cta; el; el = el.offsetParent) ctaBottom += el.offsetTop;
    const buttonsInView = !!cta && ctaBottom + cta.offsetHeight - scrollY <= innerHeight - 8; // big screens: nothing hidden that matters
    hint.classList.toggle('is-gone', !moreBelow || buttonsInView || scrollY > 40);
  }
}
(function scrollHint() {
  const hint = document.querySelector('.scroll-hint');
  if (!hint) return;
  const update = updateScrollHint;
  hint.addEventListener('click', () => {
    const target = document.querySelector('.home-cta') || document.getElementById('newsPill');
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  });
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('load', update);
  update();
})();

// Publication Filtering Logic
function setupPublicationFilters() {
  const filterButtons = document.querySelectorAll(".pub-filter-btn");
  const publications = document.querySelectorAll(".publication-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", function () {
      filterButtons.forEach(btn => btn.classList.remove("active"));
      this.classList.add("active");
      const filter = this.getAttribute("data-filter");
      
      let shown = 0;
      publications.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "";
          shown++;
        } else {
          card.style.display = "none";
        }
      });

      // Nothing in this category yet → show a short note instead of an empty page
      const empty = document.getElementById("pubEmpty");
      if (empty) {
        empty.hidden = shown > 0;
        if (!shown) {
          const name = this.textContent.trim();
          empty.innerHTML = filter === "preprints"
            ? '<div class="pub-empty-icon" aria-hidden="true">✎</div><h3>No preprints yet</h3><p>New preprints will appear here as soon as they are posted.</p>'
            : '<div class="pub-empty-icon" aria-hidden="true">✎</div><h3>No ' + name.toLowerCase() + ' yet</h3><p>New items will appear here soon.</p>';
        }
      }
    });
  });
}

// Event Listeners Initialization
window.addEventListener('DOMContentLoaded', () => {
  splitHeroTitle();
  splitPageTitles();
  const hash = window.location.hash.replace('#', '');
  showPage(PAGES.includes(hash) || PAGE_ALIASES[hash] ? hash : 'home', 'replace');
  layoutHeroChars();
  setupPublicationFilters();
  updateThemeButton();
});

// Browser Back / Forward buttons move between the sections of the site
window.addEventListener('popstate', () => {
  showPage(window.location.hash.replace('#', ''), 'history');
});

// The 3D viewer library (~0.5 MB) and the protein file are only fetched when they are likely to be needed:
// as soon as a visitor points at / taps a "Research" button, and — on large screens with a normal
// connection — quietly in the background a few seconds after the page has loaded. Phones never
// download it unless the Research page is opened.
document.querySelectorAll('[data-page="research"], [data-mob="research"], button[onclick*="\'research\'"]').forEach(btn => {
  ['pointerenter', 'touchstart', 'focus'].forEach(ev => btn.addEventListener(ev, () => initViewer(), { once: true, passive: true }));
});
window.addEventListener('load', () => {
  const conn = navigator.connection || {};
  const bigScreen = window.matchMedia && window.matchMedia('(min-width: 1000px) and (pointer: fine)').matches;
  if (!bigScreen || conn.saveData || /2g/.test(conn.effectiveType || '')) return;
  const warm = () => initViewer();
  setTimeout(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 6000 });
    else warm();
  }, 4000);
});

document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (mobileOpen && !menu.contains(e.target) && !hamburger.contains(e.target)) {
    mobileOpen = false;
    menu.classList.remove('open');
  }
});


/* ---------------- 5. Glossy extras ----------------
   sliding colour underline in the menu · soft spotlight on cards · 3D tilt on tool tiles
   · scroll progress bar · "last updated" date in the footer. Spotlight and tilt are mouse-only. */
const FINE_POINTER = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
const reducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

// Menu underline: follows the mouse along the menu, then glides back to the page that is open
const navList = document.getElementById('desktopNav');
const navBar = navList ? document.createElement('li') : null;
if (navList) {
  navBar.className = 'nav-indicator';
  navBar.setAttribute('aria-hidden', 'true');
  navList.appendChild(navBar);
  navList.classList.add('has-indicator');
  navList.querySelectorAll('button').forEach(b => b.addEventListener('mouseenter', () => placeNavBar(b)));
  navList.addEventListener('mouseleave', () => updateNavIndicator());
  window.addEventListener('resize', () => updateNavIndicator());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => updateNavIndicator());
}
function placeNavBar(btn) {
  if (!navBar) return;
  if (!btn || !btn.offsetWidth) { navBar.style.opacity = '0'; return; }
  const ul = navList.getBoundingClientRect(), r = btn.getBoundingClientRect();
  const pad = parseFloat(getComputedStyle(btn).paddingLeft) || 12;
  navBar.style.width = Math.max(0, r.width - pad * 2) + 'px';
  navBar.style.transform = 'translateX(' + (r.left - ul.left + pad) + 'px)';
  navBar.style.opacity = '1';
  if (!navBar.classList.contains('ready')) requestAnimationFrame(() => navBar.classList.add('ready'));
}
function updateNavIndicator() {
  if (navList) placeNavBar(navList.querySelector('button.active'));
}

// Cards: a soft glow in the card's own colour follows the mouse; tool tiles tilt towards it
if (FINE_POINTER) {
  document.querySelectorAll('.glass-card, .publication-card').forEach(card => {
    if (!card.querySelector(':scope > .card-spot')) card.insertAdjacentHTML('beforeend', '<span class="card-spot" aria-hidden="true"></span>');
  });
  let spotFrame = 0, lastMove = null;
  document.addEventListener('pointermove', e => {
    lastMove = e;
    if (spotFrame) return;
    spotFrame = requestAnimationFrame(() => {
      spotFrame = 0;
      const t = lastMove.target;
      if (!t || !t.closest) return;
      const card = t.closest('.glass-card, .publication-card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', Math.round(lastMove.clientX - r.left) + 'px');
        card.style.setProperty('--my', Math.round(lastMove.clientY - r.top) + 'px');
      }
      const chip = t.closest('#toolsGrid .tool-chip');
      if (chip && !reducedMotion()) {
        const r = chip.getBoundingClientRect();
        chip.style.setProperty('--ry', (((lastMove.clientX - r.left) / r.width - 0.5) * 14).toFixed(2) + 'deg');
        chip.style.setProperty('--rx', ((0.5 - (lastMove.clientY - r.top) / r.height) * 14).toFixed(2) + 'deg');
      }
    });
  }, { passive: true });
  document.querySelectorAll('#toolsGrid .tool-chip').forEach(chip => chip.addEventListener('pointerleave', () => {
    chip.style.setProperty('--rx', '0deg'); chip.style.setProperty('--ry', '0deg');
  }));
}

// Thin colour bar under the menu that fills as you scroll down a page
const scrollBar = document.createElement('div');
scrollBar.className = 'scroll-progress';
scrollBar.setAttribute('aria-hidden', 'true');
document.body.appendChild(scrollBar);
let scrollFrame = 0;
function updateScrollBar() {
  scrollFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0).toFixed(4) + ')';
}
const queueScrollBar = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollBar); };
window.addEventListener('scroll', queueScrollBar, { passive: true });
window.addEventListener('resize', queueScrollBar);

// Footer: "Last updated" = the date GitHub last published the site (falls back to the text in index.html)
const footerUpdated = document.getElementById('footerUpdated');
if (footerUpdated) {
  const d = new Date(document.lastModified);
  if (!isNaN(d) && Date.now() - d.getTime() > 120000) {
    footerUpdated.textContent = 'Last updated · ' + d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  }
}


/* ---------------- 6. Latest news pill (Home) + Cite buttons (Publications) ---------------- */
(function renderNews() {
  const box = document.getElementById('newsPill');
  if (!box) return;
  const items = (SITE.news || []).filter(n => n && n.text);
  if (!items.length) { box.remove(); return; }
  box.innerHTML = '<span class="news-tag">Latest</span><span class="news-track">' + items.map((n, i) => {
    const target = n.link ? `href="${n.link}" ${EXT}` : `href="#${n.page || 'home'}" data-go="${n.page || 'home'}"`;
    return `<a class="news-item${i ? '' : ' is-on'}" ${target}${i ? ' aria-hidden="true" tabindex="-1"' : ''}>` +
      `<span class="news-date">${n.date || ''}</span> <span class="news-text">${n.text}</span> <span class="news-arrow" aria-hidden="true">→</span></a>`;
  }).join('') + '</span>';
  box.addEventListener('click', e => {
    const a = e.target.closest('a[data-go]');
    if (a) { e.preventDefault(); showPage(a.getAttribute('data-go')); }
  });
  if (items.length < 2) return;
  const links = box.querySelectorAll('.news-item');
  let at = 0, paused = false;
  box.addEventListener('mouseenter', () => { paused = true; });
  box.addEventListener('mouseleave', () => { paused = false; });
  box.addEventListener('focusin', () => { paused = true; });
  box.addEventListener('focusout', () => { paused = false; });
  setInterval(() => {
    const home = document.getElementById('page-home');
    if (paused || document.hidden || !home || !home.classList.contains('active')) return;
    links[at].classList.remove('is-on'); links[at].setAttribute('aria-hidden', 'true'); links[at].tabIndex = -1;
    at = (at + 1) % links.length;
    links[at].classList.add('is-on'); links[at].removeAttribute('aria-hidden'); links[at].removeAttribute('tabindex');
  }, 4800);
})();

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const t = document.createElement('textarea');
    t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy') ? resolve() : reject(); } catch (err) { reject(err); }
    t.remove();
  });
}
document.addEventListener('click', e => {
  const btn = e.target.closest('.cite-btn');
  if (btn) {
    const panel = document.getElementById('cite-' + btn.getAttribute('data-pub'));
    if (!panel) return;
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', String(!panel.hidden));
    return;
  }
  const copy = e.target.closest('.cite-copy');
  if (copy) {
    const c = CITES[+copy.getAttribute('data-pub')];
    if (!c) return;
    const label = copy.textContent;
    copyText(c[copy.getAttribute('data-fmt')])
      .then(() => { copy.textContent = 'Copied ✓'; copy.classList.add('done'); })
      .catch(() => { copy.textContent = 'Press Ctrl+C'; })
      .finally(() => setTimeout(() => { copy.textContent = label; copy.classList.remove('done'); }, 1800));
  }
});
