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
const T = {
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
  <div class="glass-card position-card">
    <span class="pill">Custom Web App</span>
    <h3 style="margin-top:1rem;">${a.name}</h3>
    <p>
      <strong>${a.subtitle}</strong><br>
      ${a.desc}
    </p>
    <a href="${a.url}" target="_blank" class="btn-outline">${a.button}</a>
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
  fill('aboutSocial', SITE.social.filter(s => !s.contactOnly), s => T.social(s, 21));
  fill('snapshotGrid', SITE.snapshots, T.snapshot);
  fill('interestList', SITE.interests, T.interest);
  fill('educationList', SITE.education, T.education);
  fill('awardList', SITE.awards, T.award);
  fill('conferenceList', SITE.conferences, T.conference);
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

/* ---------------- 4. Site behaviour (your original script, unchanged) ---------------- */
const PAGES = ['home','about','research','publications','team','positions','contact'];
// Old links to #collaborators open the People page (Team & Collaborators) at its collaborators section
const PAGE_ALIASES = { collaborators: 'team' };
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
  if (id === 'research') {
    if (viewerState === 'error') viewerState = 'idle'; // retry automatically on each visit
    initViewer();
  } else {
    pauseViewer(); // don't keep spinning (and using the GPU) on other pages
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

function buildViewer() {
  const mount = document.getElementById('viewer-mount');
  if (!mount) return;
  mount.innerHTML = '';
  // 3Dmol draws through an OffscreenCanvas that only tries WebGL2. Where that is missing
  // (older Safari, blocklisted GPUs, remote desktops) it silently draws nothing, so hide
  // OffscreenCanvas while the viewer is created: 3Dmol then uses a normal canvas,
  // which also falls back to WebGL1.
  const OC = window.OffscreenCanvas;
  const hideOC = !!OC && !offscreenWebgl2Supported();
  if (hideOC) window.OffscreenCanvas = undefined;
  let viewer;
  try { viewer = $3Dmol.createViewer(mount, { backgroundColor: viewerStageColor(), antialias: true }); }
  finally { if (hideOC) window.OffscreenCanvas = OC; }
  if (!viewer) throw new Error('The 3D view could not start in this browser.');
  viewer.addModel(viewerPdb, 'pdb');
  viewer.setStyle({}, { cartoon: { color: 'spectrum' } });
  molViewer = viewer;
  applyViewerTheme();
  viewer.zoomTo();
  viewer.render();
  viewerState = 'ready';
  viewerStatus(null);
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
  if (!prefersReducedMotion()) molViewer.spin('y', 0.6);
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
