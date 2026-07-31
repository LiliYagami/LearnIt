/* ============================================================
   LearnIt — script.js
   1. Stockage       2. Arbre          3. Progression
   4. Lecteur        5. Markdown       6. Recherche
   7. Épreuves       8. Tests QCM      9. Init
   ============================================================ */

/* ==================== 1. STOCKAGE ==================== */
/* localStorage peut être bloqué (mode privé, aperçu). On garde
   toujours une copie en mémoire pour que rien ne casse.        */

const Store = (() => {
  const mem = {};
  const ok = (() => {
    try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return true; }
    catch { return false; }
  })();

  return {
    get(key, fallback) {
      try {
        const raw = ok ? localStorage.getItem(key) : mem[key];
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      mem[key] = raw;
      if (ok) { try { localStorage.setItem(key, raw); } catch {} }
    },
    remove(key) {
      delete mem[key];
      if (ok) { try { localStorage.removeItem(key); } catch {} }
    },
    available: ok
  };
})();

const KEY_DONE  = 'learnit.done';
const KEY_OPEN  = 'learnit.open';
const KEY_LAST  = 'learnit.last';
const KEY_DATE  = 'learnit.date';
const KEY_QCM   = 'learnit.qcm';

let done   = new Set(Store.get(KEY_DONE, []));
let opened = new Set(Store.get(KEY_OPEN, ['01_Fondamentaux', 'architecture']));

const saveDone = () => Store.set(KEY_DONE, [...done]);
const saveOpen = () => Store.set(KEY_OPEN, [...opened]);

/* ==================== 2. ARBRE ==================== */

const el = (id) => document.getElementById(id);
const treeEl = el('tree');

/* Index plat : id -> { file, module, section } */
const INDEX = {};
CURRICULUM.forEach(section => {
  section.modules.forEach(module => {
    module.files.forEach(file => {
      INDEX[file.id] = { file, module, section };
    });
  });
});

const ALL_FILES = Object.values(INDEX).map(e => e.file);
const ALL_MODULES = CURRICULUM.flatMap(s => s.modules);

function buildTree() {
  treeEl.innerHTML = '';

  CURRICULUM.forEach(section => {
    const wrap = document.createElement('div');
    wrap.className = 'section';
    wrap.dataset.section = section.id;

    const isOpen = opened.has(section.id);

    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'node section-node' + (isOpen ? ' open' : '');
    head.setAttribute('aria-expanded', String(isOpen));
    head.innerHTML =
      '<span class="caret">▶</span>' +
      '<span class="ico">' + section.icon + '</span>' +
      '<span class="name">' + esc(section.label) + '</span>' +
      '<span class="badge" data-badge-section="' + section.id + '">0/0</span>';

    const body = document.createElement('div');
    body.className = 'children';
    body.hidden = !isOpen;

    head.addEventListener('click', () => toggle(section.id, head, body));

    section.modules.forEach(module => {
      const mOpen = opened.has(module.id);

      const mHead = document.createElement('button');
      mHead.type = 'button';
      mHead.className = 'node module-node' + (mOpen ? ' open' : '');
      mHead.setAttribute('aria-expanded', String(mOpen));
      mHead.innerHTML =
        '<span class="caret">▶</span>' +
        '<span class="ico">' + module.icon + '</span>' +
        '<span class="name">' + esc(module.label) + '</span>' +
        (module.ecue ? '<span class="epreuve-tag">' + esc(module.ecue) + '</span>' : '') +
        '<span class="badge" data-badge-module="' + module.id + '">0/0</span>';

      const mBody = document.createElement('div');
      mBody.className = 'children';
      mBody.hidden = !mOpen;

      mHead.addEventListener('click', () => toggle(module.id, mHead, mBody));

      module.files.forEach(file => {
        const leaf = document.createElement('button');
        leaf.type = 'button';
        leaf.className = 'leaf';
        leaf.dataset.id = file.id;
        leaf.dataset.search = (module.label + ' ' + file.label + ' ' + file.path + ' ' + (module.ecue || '')).toLowerCase();
        leaf.innerHTML =
          '<span class="check" role="checkbox" tabindex="-1" aria-label="Marquer terminée">✔</span>' +
          '<span class="label">' + esc(file.label) + '</span>' +
          '<span class="tag" data-type="' + file.type + '">' + typeLabel(file.type) + '</span>';

        leaf.addEventListener('click', (e) => {
          if (e.target.closest('.check')) { toggleDone(file.id); return; }
          openFile(file.id);
        });

        mBody.appendChild(leaf);
      });

      body.appendChild(mHead);
      body.appendChild(mBody);
    });

    wrap.appendChild(head);
    wrap.appendChild(body);
    treeEl.appendChild(wrap);
  });
}

function toggle(id, head, body) {
  const willOpen = body.hidden;
  body.hidden = !willOpen;
  head.classList.toggle('open', willOpen);
  head.setAttribute('aria-expanded', String(willOpen));
  willOpen ? opened.add(id) : opened.delete(id);
  saveOpen();
}

function setAll(open) {
  treeEl.querySelectorAll('.node').forEach(n => {
    n.classList.toggle('open', open);
    n.setAttribute('aria-expanded', String(open));
  });
  treeEl.querySelectorAll('.children').forEach(c => { c.hidden = !open; });
  opened = new Set();
  if (open) {
    CURRICULUM.forEach(s => { opened.add(s.id); s.modules.forEach(m => opened.add(m.id)); });
  }
  saveOpen();
}

function typeLabel(t) {
  return { cours: 'cours', exo: 'exo', correction: 'corrigé', fiche: 'fiche', ressource: 'liens' }[t] || t;
}

/* ==================== 3. PROGRESSION ==================== */

function toggleDone(id, force) {
  const next = (force === undefined) ? !done.has(id) : force;
  next ? done.add(id) : done.delete(id);
  saveDone();
  refresh();
}

function refresh() {
  /* feuilles */
  treeEl.querySelectorAll('.leaf').forEach(leaf => {
    const isDone = done.has(leaf.dataset.id);
    leaf.classList.toggle('done', isDone);
    leaf.querySelector('.check').setAttribute('aria-checked', String(isDone));
  });

  /* badges module */
  ALL_MODULES.forEach(m => {
    const total = m.files.length;
    const nb = m.files.filter(f => done.has(f.id)).length;
    const badge = document.querySelector('[data-badge-module="' + m.id + '"]');
    if (badge) {
      badge.textContent = nb + '/' + total;
      badge.className = 'badge' + (nb === total && total ? ' done' : nb ? ' partial' : '');
    }
  });

  /* badges section = modules complets */
  CURRICULUM.forEach(s => {
    const total = s.modules.length;
    const nb = s.modules.filter(m => m.files.every(f => done.has(f.id))).length;
    const badge = document.querySelector('[data-badge-section="' + s.id + '"]');
    if (badge) {
      badge.textContent = nb + '/' + total;
      badge.className = 'badge' + (nb === total && total ? ' done' : nb ? ' partial' : '');
    }
  });

  /* stats globales */
  const total = ALL_FILES.length;
  const nb = ALL_FILES.filter(f => done.has(f.id)).length;
  const pct = total ? Math.round((nb / total) * 100) : 0;

  el('statModules').textContent   = ALL_MODULES.length;
  el('statFiles').textContent     = total;
  el('statDone').textContent      = nb;
  el('statRemaining').textContent = total - nb;
  el('progressPercent').textContent = pct + '%';
  el('globalFill').style.width = pct + '%';
  el('globalBar').setAttribute('aria-valuenow', String(pct));

  /* bouton du lecteur */
  const btn = el('doneBtn');
  if (current) {
    const isDone = done.has(current);
    btn.hidden = false;
    btn.classList.toggle('is-done', isDone);
    btn.textContent = isDone ? '✓ Terminée — annuler' : 'Marquer comme terminée';
  } else {
    btn.hidden = true;
  }
}

/* ==================== 4. LECTEUR ==================== */

let current = null;

async function openFile(id) {
  const entry = INDEX[id];
  if (!entry) return;
  const { file, module, section } = entry;

  current = id;
  Store.set(KEY_LAST, id);

  treeEl.querySelectorAll('.leaf').forEach(l =>
    l.classList.toggle('active', l.dataset.id === id));

  el('crumb').textContent = section.label + ' / ' + module.label + ' / ' + file.label;
  document.body.classList.add('reading');
  el('doc').innerHTML = '<p class="empty-state">Chargement…</p>';
  refresh();

  try {
    const res = await fetch(file.path, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    el('doc').innerHTML = text.trim()
      ? mdToHtml(text)
      : emptyFile(file);
  } catch (err) {
    el('doc').innerHTML = (location.protocol === 'file:')
      ? serverHint()
      : missingFile(file);
  }
  el('reader').scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function emptyFile(file) {
  return '<div class="notice"><h2>Fiche vide</h2>' +
    '<p>Le fichier existe mais ne contient rien pour l\'instant :</p>' +
    '<pre><code>' + esc(file.path) + '</code></pre>' +
    '<p>Écris-y du Markdown, enregistre, puis recharge la page.</p></div>';
}

function missingFile(file) {
  return '<div class="notice"><h2>Fiche à créer</h2>' +
    '<p>Aucun fichier trouvé à cet emplacement :</p>' +
    '<pre><code>' + esc(file.path) + '</code></pre>' +
    '<p>Crée-le dans le dossier <code>LearnIt</code>, puis recharge la page.</p></div>';
}

function serverHint() {
  return '<div class="notice"><h2>Lance le serveur local</h2>' +
    '<p>Ouvert en <code>file://</code>, le navigateur interdit la lecture des fichiers ' +
    '<code>.md</code>. Double-clique sur <code>lancer.bat</code>, ou ouvre un terminal ' +
    'dans le dossier <code>LearnIt</code> et tape :</p>' +
    '<pre><code>python -m http.server 8000</code></pre>' +
    '<p>Puis va sur <code>http://localhost:8000</code>. Le reste du tableau de bord ' +
    'fonctionne normalement en attendant.</p></div>';
}

/* ==================== 5. MARKDOWN ==================== */

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  }[c]));
}

function inline(s) {
  const codes = [];
  let t = esc(s).replace(/`([^`]+)`/g, (m, c) => {
    codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000';
  });
  t = t.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
  t = t.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>');
  t = t.replace(/\u0000(\d+)\u0000/g, (m, n) => '<code>' + codes[n] + '</code>');
  return t;
}

function splitRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '')
    .split('|').map(c => c.trim());
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  const isBlockStart = (l) =>
    /^\s*(#{1,6}\s|>|[-*+]\s|\d+[.)]\s|```|\|)/.test(l) ||
    /^\s*(---|\*\*\*|___)\s*$/.test(l);

  while (i < lines.length) {
    const line = lines[i];

    /* bloc de code */
    if (/^\s*```/.test(line)) {
      const lang = line.replace(/^\s*```/, '').trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      out.push('<pre><code' + (lang ? ' class="lang-' + esc(lang) + '"' : '') +
               '>' + esc(buf.join('\n')) + '</code></pre>');
      continue;
    }

    /* tableau */
    if (/^\s*\|/.test(line) && i + 1 < lines.length &&
        /^[\s|:-]+$/.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
      out.push('<div class="table-wrap"><table><thead><tr>' +
        head.map(c => '<th>' + inline(c) + '</th>').join('') +
        '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }

    /* titre */
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { out.push('<h' + h[1].length + '>' + inline(h[2]) + '</h' + h[1].length + '>'); i++; continue; }

    /* filet */
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) { out.push('<hr>'); i++; continue; }

    /* citation */
    if (/^\s*>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*>\s?/, '')); i++;
      }
      out.push('<blockquote>' + mdToHtml(buf.join('\n')) + '</blockquote>');
      continue;
    }

    /* liste à puces / cases à cocher */
    if (/^\s*[-*+]\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*[-*+]\s+/, '')); i++;
      }
      out.push('<ul>' + buf.map(t => {
        const m = t.match(/^\[([ xX])\]\s*(.*)$/);
        return m
          ? '<li class="task"><span class="box' + (m[1].trim() ? ' checked' : '') + '"></span>' + inline(m[2]) + '</li>'
          : '<li>' + inline(t) + '</li>';
      }).join('') + '</ul>');
      continue;
    }

    /* liste numérotée */
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        buf.push(lines[i].replace(/^\s*\d+[.)]\s+/, '')); i++;
      }
      out.push('<ol>' + buf.map(t => '<li>' + inline(t) + '</li>').join('') + '</ol>');
      continue;
    }

    /* ligne vide */
    if (!line.trim()) { i++; continue; }

    /* paragraphe */
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      buf.push(lines[i]); i++;
    }
    if (buf.length) out.push('<p>' + inline(buf.join(' ')) + '</p>');
    else { out.push('<p>' + inline(line) + '</p>'); i++; }   /* anti-boucle infinie */
  }

  return out.join('\n');
}

/* ==================== 6. RECHERCHE ==================== */

function clearNoResult(container) {
  const stale = container.querySelector('.no-result');
  if (stale) stale.remove();
}

function showNoResult(container, message) {
  const p = document.createElement('p');
  p.className = 'no-result';
  p.textContent = message;
  container.appendChild(p);
}

function filterTree(query) {
  const q = query.trim().toLowerCase();
  const sections = treeEl.querySelectorAll('.section');

  clearNoResult(treeEl);

  if (!q) {
    sections.forEach(s => { s.hidden = false; });
    treeEl.querySelectorAll('.leaf').forEach(l => { l.hidden = false; });
    treeEl.querySelectorAll('.node').forEach(n => {
      n.hidden = false;
      const body = n.nextElementSibling;
      if (body && body.classList.contains('children')) {
        body.hidden = !n.classList.contains('open');
      }
    });
    return;
  }

  let anyVisible = false;
  sections.forEach(section => {
    let sectionHit = false;
    section.querySelectorAll('.module-node').forEach(mHead => {
      const mBody = mHead.nextElementSibling;
      let moduleHit = false;
      mBody.querySelectorAll('.leaf').forEach(leaf => {
        const hit = leaf.dataset.search.includes(q);
        leaf.hidden = !hit;
        if (hit) moduleHit = true;
      });
      mHead.hidden = !moduleHit;
      mBody.hidden = !moduleHit;
      if (moduleHit) sectionHit = true;
    });
    section.hidden = !sectionHit;
    if (sectionHit) {
      anyVisible = true;
      const head = section.querySelector('.section-node');
      head.classList.add('open');
      section.querySelector('.children').hidden = false;
    }
  });

  if (!anyVisible) showNoResult(treeEl, 'Aucune fiche ne correspond.');
}

/* ==================== 7. BANQUE D'ÉPREUVES ==================== */
/* Vue séparée de l'arbre de cours : liste par bloc officiel (Tronc Commun /
   Spécialité / EPP), énoncé affiché en premier, corrigé masqué jusqu'à clic. */

let currentEpreuve = null;

function buildEpreuvesTree() {
  const treeEp = el('treeEpreuves');
  treeEp.innerHTML = '';

  EPREUVES.forEach(bloc => {
    const wrap = document.createElement('div');
    wrap.className = 'section';

    const head = document.createElement('div');
    head.className = 'node section-node open';
    head.innerHTML =
      '<span class="ico">' + bloc.icon + '</span>' +
      '<span class="name">' + esc(bloc.label) + '</span>' +
      '<span class="badge">' + bloc.epreuves.length + '</span>';

    const body = document.createElement('div');
    body.className = 'children';

    bloc.epreuves.forEach(ep => {
      const tagText = [ep.annee, ep.dossier ? 'Dossier ' + ep.dossier : null, ep.duree].filter(Boolean).join(' · ');
      const leaf = document.createElement('button');
      leaf.type = 'button';
      leaf.className = 'leaf no-check';
      leaf.dataset.bloc = bloc.id;
      leaf.dataset.ep = ep.id;
      leaf.dataset.search = (bloc.label + ' ' + ep.label).toLowerCase();
      leaf.innerHTML =
        '<span class="label">' + esc(ep.label) + '</span>' +
        (tagText ? '<span class="epreuve-tag">' + esc(tagText) + '</span>' : '');
      leaf.addEventListener('click', () => openEpreuve(bloc.id, ep.id));
      body.appendChild(leaf);
    });

    wrap.appendChild(head);
    wrap.appendChild(body);
    treeEp.appendChild(wrap);
  });
}

function filterEpreuves(query) {
  const q = query.trim().toLowerCase();
  const treeEp = el('treeEpreuves');
  const sections = treeEp.querySelectorAll('.section');

  clearNoResult(treeEp);

  if (!q) {
    sections.forEach(s => { s.hidden = false; });
    treeEp.querySelectorAll('.leaf').forEach(l => { l.hidden = false; });
    return;
  }

  let anyVisible = false;
  sections.forEach(section => {
    let sectionHit = false;
    section.querySelectorAll('.leaf').forEach(leaf => {
      const hit = leaf.dataset.search.includes(q);
      leaf.hidden = !hit;
      if (hit) sectionHit = true;
    });
    section.hidden = !sectionHit;
    if (sectionHit) anyVisible = true;
  });

  if (!anyVisible) showNoResult(treeEp, 'Aucune épreuve ne correspond.');
}

async function openEpreuve(blocId, epId) {
  const bloc = EPREUVES.find(b => b.id === blocId);
  const ep = bloc && bloc.epreuves.find(e => e.id === epId);
  if (!ep) return;

  currentEpreuve = ep;
  document.querySelectorAll('#treeEpreuves .leaf').forEach(l =>
    l.classList.toggle('active', l.dataset.bloc === blocId && l.dataset.ep === epId));

  el('crumbEp').textContent = bloc.label + ' / ' + ep.label;
  document.body.classList.add('reading-ep');
  el('docEp').innerHTML = '<p class="empty-state">Chargement…</p>';

  try {
    const res = await fetch(ep.enonce, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    el('docEp').innerHTML = text.trim() ? mdToHtml(text) : emptyFile({ path: ep.enonce });
  } catch (err) {
    el('docEp').innerHTML = (location.protocol === 'file:')
      ? serverHint()
      : missingFile({ path: ep.enonce });
  }

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-reveal';
  btn.textContent = 'Afficher le corrigé';
  btn.addEventListener('click', () => revealCorrige(ep), { once: true });
  el('docEp').appendChild(btn);

  el('readerEp').scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function revealCorrige(ep) {
  const block = document.createElement('div');
  block.className = 'corrige-block';
  block.innerHTML = '<p class="empty-state">Chargement…</p>';
  el('docEp').appendChild(block);

  try {
    const res = await fetch(ep.corrige, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    block.innerHTML = text.trim() ? mdToHtml(text) : emptyFile({ path: ep.corrige });
  } catch (err) {
    block.innerHTML = (location.protocol === 'file:')
      ? serverHint()
      : missingFile({ path: ep.corrige });
  }
}

/* ==================== 8. TESTS QCM ==================== */
/* Auto-correction locale, sans IA ni backend : les bonnes réponses
   sont déjà connues (retranscrites dans qcm.js à partir des corrigés
   vérifiés de 08_Banque_Epreuves/). Meilleur score par test et nombre
   d'essais sauvegardés dans Store sous KEY_QCM. Seuil de réussite
   par défaut : 50% de bonnes réponses.                              */

let qcmScores = Store.get(KEY_QCM, {});
const saveQcmScores = () => Store.set(KEY_QCM, qcmScores);
let currentQcmTest = null;

function buildQcmTree() {
  const treeQcm = el('treeQcm');
  treeQcm.innerHTML = '';

  EPREUVES.forEach(bloc => {
    const tests = QCM_TESTS.filter(t => t.bloc === bloc.id);
    if (!tests.length) return;

    const wrap = document.createElement('div');
    wrap.className = 'section';

    const head = document.createElement('div');
    head.className = 'node section-node open';
    head.innerHTML =
      '<span class="ico">' + bloc.icon + '</span>' +
      '<span class="name">' + esc(bloc.label) + '</span>' +
      '<span class="badge">' + tests.length + '</span>';

    const body = document.createElement('div');
    body.className = 'children';

    tests.forEach(test => {
      const leaf = document.createElement('button');
      leaf.type = 'button';
      leaf.className = 'leaf no-check';
      leaf.dataset.bloc = bloc.id;
      leaf.dataset.test = test.id;
      leaf.dataset.search = (bloc.label + ' ' + test.label).toLowerCase();
      leaf.innerHTML =
        '<span class="label">' + esc(test.label) + '</span>' +
        '<span class="epreuve-tag" data-score-tag="' + test.id + '"></span>';
      leaf.addEventListener('click', () => openQcmTest(test.id));
      body.appendChild(leaf);
    });

    wrap.appendChild(head);
    wrap.appendChild(body);
    treeQcm.appendChild(wrap);
  });

  refreshQcmBadges();
}

function refreshQcmBadges() {
  QCM_TESTS.forEach(test => {
    const tag = document.querySelector('[data-score-tag="' + test.id + '"]');
    if (!tag) return;
    const score = qcmScores[test.id];
    if (!score) { tag.textContent = 'Pas encore tenté'; tag.classList.remove('done'); return; }
    const pct = Math.round((score.best.correct / score.best.total) * 100);
    tag.textContent = score.best.correct + '/' + score.best.total + ' (' + pct + '%)';
    tag.classList.toggle('done', pct >= 50);
  });
}

function filterQcm(query) {
  const q = query.trim().toLowerCase();
  const treeQcm = el('treeQcm');
  const sections = treeQcm.querySelectorAll('.section');

  clearNoResult(treeQcm);

  if (!q) {
    sections.forEach(s => { s.hidden = false; });
    treeQcm.querySelectorAll('.leaf').forEach(l => { l.hidden = false; });
    return;
  }

  let anyVisible = false;
  sections.forEach(section => {
    let sectionHit = false;
    section.querySelectorAll('.leaf').forEach(leaf => {
      const hit = leaf.dataset.search.includes(q);
      leaf.hidden = !hit;
      if (hit) sectionHit = true;
    });
    section.hidden = !sectionHit;
    if (sectionHit) anyVisible = true;
  });

  if (!anyVisible) showNoResult(treeQcm, 'Aucun test ne correspond.');
}

function renderQcmForm(test) {
  let html = '<form id="qcmForm" class="qcm-form">';
  test.questions.forEach((q, qi) => {
    if (q.section) html += '<h3 class="qcm-section">' + esc(q.section) + '</h3>';
    const multi = q.correct.length > 1;
    html += '<fieldset class="qcm-question" data-qi="' + qi + '">';
    html += '<legend>' + (qi + 1) + '. ' + inline(q.text) +
      (multi ? ' <span class="qcm-hint">(plusieurs réponses attendues)</span>' : '') + '</legend>';
    q.options.forEach((opt, oi) => {
      const inputType = multi ? 'checkbox' : 'radio';
      const name = multi ? 'q' + qi + '_' + oi : 'q' + qi;
      html += '<label class="qcm-option">' +
        '<input type="' + inputType + '" name="' + name + '" value="' + oi + '"> ' +
        '<span>' + inline(opt) + '</span></label>';
    });
    html += '</fieldset>';
  });
  html += '<button type="submit" class="btn-reveal">Corriger</button></form>';
  return html;
}

function openQcmTest(testId) {
  const test = QCM_TESTS.find(t => t.id === testId);
  if (!test) return;
  const bloc = EPREUVES.find(b => b.id === test.bloc);

  currentQcmTest = test;
  document.querySelectorAll('#treeQcm .leaf').forEach(l =>
    l.classList.toggle('active', l.dataset.test === testId));

  el('crumbQcm').textContent = (bloc ? bloc.label + ' / ' : '') + test.label;
  document.body.classList.add('reading-qcm');
  el('docQcm').innerHTML = renderQcmForm(test);

  el('qcmForm').addEventListener('submit', (e) => {
    e.preventDefault();
    gradeQcm(test);
  });

  el('readerQcm').scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function gradeQcm(test) {
  const form = el('qcmForm');
  let correctCount = 0;

  test.questions.forEach((q, qi) => {
    const fieldset = form.querySelector('fieldset[data-qi="' + qi + '"]');
    const inputs = [...fieldset.querySelectorAll('input')];
    const checked = inputs.filter(i => i.checked).map(i => Number(i.value)).sort();
    const expected = [...q.correct].sort();
    const isCorrect = checked.length === expected.length && checked.every((v, i) => v === expected[i]);
    if (isCorrect) correctCount++;

    inputs.forEach(input => {
      input.disabled = true;
      const oi = Number(input.value);
      const label = input.closest('.qcm-option');
      if (q.correct.includes(oi)) label.classList.add('qcm-correct');
      else if (input.checked) label.classList.add('qcm-wrong');
    });

    if (q.note) {
      const note = document.createElement('p');
      note.className = 'qcm-note';
      note.innerHTML = inline(q.note);
      fieldset.appendChild(note);
    }
    fieldset.classList.add(isCorrect ? 'qcm-question-ok' : 'qcm-question-ko');
  });

  const total = test.questions.length;
  const pct = Math.round((correctCount / total) * 100);
  const passed = pct >= 50;

  const prev = qcmScores[test.id];
  const isNewBest = !prev || correctCount > prev.best.correct;
  qcmScores[test.id] = {
    attempts: (prev ? prev.attempts : 0) + 1,
    best: isNewBest ? { correct: correctCount, total, date: new Date().toISOString() } : prev.best
  };
  saveQcmScores();
  refreshQcmBadges();

  form.querySelector('button[type="submit"]').remove();

  const result = document.createElement('div');
  result.className = 'qcm-result' + (passed ? ' passed' : ' failed');
  result.innerHTML = '<strong>' + correctCount + ' / ' + total + '</strong> (' + pct + '%) — ' +
    (passed ? 'Réussi ✓' : 'À retravailler');
  form.appendChild(result);
}

/* ==================== 9. INIT ==================== */

const TAB_VIEWS = {
  cours:    { view: 'viewCours',    tab: 'tabCours' },
  epreuves: { view: 'viewEpreuves', tab: 'tabEpreuves' },
  qcm:      { view: 'viewQcm',      tab: 'tabQcm' }
};

function switchTab(target) {
  Object.entries(TAB_VIEWS).forEach(([key, cfg]) => {
    const active = key === target;
    el(cfg.view).hidden = !active;
    el(cfg.tab).classList.toggle('active', active);
    el(cfg.tab).setAttribute('aria-pressed', String(active));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  buildTree();
  refresh();
  buildEpreuvesTree();
  buildQcmTree();

  el('tabCours').addEventListener('click', () => switchTab('cours'));
  el('tabEpreuves').addEventListener('click', () => switchTab('epreuves'));
  el('tabQcm').addEventListener('click', () => switchTab('qcm'));
  el('searchEp').addEventListener('input', (e) => filterEpreuves(e.target.value));
  el('backBtnEp').addEventListener('click', () => {
    document.body.classList.remove('reading-ep');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  el('searchQcm').addEventListener('input', (e) => filterQcm(e.target.value));
  el('backBtnQcm').addEventListener('click', () => {
    document.body.classList.remove('reading-qcm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  el('search').addEventListener('input', (e) => filterTree(e.target.value));
  el('expandAll').addEventListener('click', () => { el('search').value = ''; filterTree(''); setAll(true); });
  el('collapseAll').addEventListener('click', () => { el('search').value = ''; filterTree(''); setAll(false); });

  el('doneBtn').addEventListener('click', () => { if (current) toggleDone(current); });

  el('backBtn').addEventListener('click', () => {
    document.body.classList.remove('reading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  el('resetBtn').addEventListener('click', () => {
    if (!confirm('Effacer toute la progression enregistrée ?')) return;
    done = new Set();
    Store.remove(KEY_DONE);
    refresh();
  });

  /* date de dernière ouverture */
  const prev = Store.get(KEY_DATE, null);
  el('updateDate').textContent = prev
    ? new Date(prev).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
    : 'première visite';
  Store.set(KEY_DATE, new Date().toISOString());

  /* réouvre la dernière fiche (desktop uniquement) */
  const last = Store.get(KEY_LAST, null);
  if (last && INDEX[last] && window.innerWidth > 1000) openFile(last);

  if (!Store.available) {
    console.warn('LearnIt : localStorage indisponible, progression non persistante.');
  }
});

/* Raccourci : Échap referme tout */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.activeElement !== el('search')) setAll(false);
});
