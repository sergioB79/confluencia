/* ============================================================
   Confluência — main.js
   Homepage filtering, search, featured card, article rendering
   ============================================================ */

const CAT_COLORS = {
  ensaios:      'var(--cat-ensaios)',
  tecnica:      'var(--cat-tecnica)',
  mercado:      'var(--cat-mercado)',
  instrumentos: 'var(--cat-instrumentos)',
  templates:    'var(--cat-templates)',
  execucao:     'var(--cat-execucao)',
  gestao:       'var(--cat-gestao)',
  psicologia:   'var(--cat-psicologia)',
  operacional:  'var(--cat-operacional)',
  ferramentas:  'var(--cat-ferramentas)',
  referencia:   'var(--cat-referencia)',
};

const CAT_LABELS = {
  ensaios:      'Ensaios',
  tecnica:      'Técnica',
  mercado:      'Mercado',
  instrumentos: 'Instrumentos',
  templates:    'Templates',
  execucao:     'Execução',
  gestao:       'Gestão',
  psicologia:   'Psicologia',
  operacional:  'Operacional',
  ferramentas:  'Ferramentas',
  referencia:   'Referência',
};

let currentCat = 'todos';
let searchQuery = '';

/* ── Utils ─────────────────────────────────────────────── */
function catColor(cat) { return CAT_COLORS[cat] || 'var(--accent)'; }
function catLabel(cat) { return CAT_LABELS[cat] || cat; }

function catDot(cat, size = 6) {
  return `<span class="cat-dot" style="width:${size}px;height:${size}px;background:${catColor(cat)}"></span>`;
}

function arrowSvg() {
  return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>`;
}

function shareSvg() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
  </svg>`;
}

/* ── Toast ─────────────────────────────────────────────── */
function showToast(msg = 'Link copiado') {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

/* ── Filter + search ────────────────────────────────────── */
function filteredArticles() {
  let list = ARTICLES;
  if (currentCat !== 'todos') list = list.filter(a => a.cat === currentCat);
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    list = list.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      (a.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }
  return list;
}

/* ── Featured card ──────────────────────────────────────── */
function renderFeatured(article) {
  const el = document.getElementById('featuredCard');
  const section = document.getElementById('featuredSection');
  if (!article) { section.style.display = 'none'; return; }
  section.style.display = 'block';

  const initial = article.title.charAt(0);
  el.innerHTML = `
    <a href="artigos/${article.slug}.html" class="featured-card" style="text-decoration:none">
      <div class="featured-image">
        ${article.cover
          ? `<img src="assets/covers/${article.cover}" alt="${article.title}">`
          : `<div class="featured-image-placeholder">${initial}</div>`}
      </div>
      <div class="featured-content">
        <div>
          <div class="featured-cat-tag" style="color:${catColor(article.cat)}">
            ${catDot(article.cat, 7)}
            ${catLabel(article.cat)}
          </div>
          <h2 class="featured-title">${article.title}</h2>
          <p class="featured-excerpt">${article.excerpt}</p>
        </div>
        <div class="featured-footer">
          <div class="article-meta-row">
            <span>${article.readTime} min de leitura</span>
            <span>·</span>
            <span>Sérgio L. Batalha</span>
          </div>
          <span class="read-link">
            Ler artigo ${arrowSvg()}
          </span>
        </div>
      </div>
    </a>`;
}

/* ── Article card ───────────────────────────────────────── */
function cardHTML(article) {
  return `
    <a href="artigos/${article.slug}.html"
       class="article-card"
       style="--cat-color:${catColor(article.cat)}"
       data-cat="${article.cat}"
       data-id="${article.slug}">
      <div class="card-category">
        ${catDot(article.cat)}
        ${catLabel(article.cat)}
      </div>
      <div class="card-title">${article.title}</div>
      <div class="card-excerpt">${article.excerpt}</div>
      <div class="card-footer">
        <span class="card-meta">${article.readTime} min</span>
        <span class="card-arrow">${arrowSvg()}</span>
      </div>
    </a>`;
}

/* ── Render grid ────────────────────────────────────────── */
function renderGrid() {
  const grid = document.getElementById('articlesGrid');
  const label = document.getElementById('gridLabel');
  const list = filteredArticles();

  // Featured = first essay when no filter, else hidden
  const featured = (currentCat === 'todos' && !searchQuery)
    ? ARTICLES.find(a => a.cat === 'ensaios') || ARTICLES[0]
    : null;
  renderFeatured(featured);

  // Grid excludes featured
  const gridList = featured ? list.filter(a => a.slug !== featured.slug) : list;

  // Label
  if (searchQuery) {
    label.textContent = `${list.length} resultado${list.length !== 1 ? 's' : ''} para "${searchQuery}"`;
  } else if (currentCat !== 'todos') {
    label.textContent = `${catLabel(currentCat)} — ${list.length} artigo${list.length !== 1 ? 's' : ''}`;
  } else {
    label.textContent = `Todos os artigos`;
  }

  // Count in hero
  const countEl = document.getElementById('articleCount');
  if (countEl) countEl.textContent = ARTICLES.length;

  if (gridList.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="big-text">∅</div>
        Nenhum artigo encontrado.
      </div>`;
    return;
  }

  grid.innerHTML = gridList.map(cardHTML).join('');
}

/* ── Filter buttons ─────────────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentCat = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    searchQuery = '';
    document.getElementById('searchInput').value = '';
    renderGrid();
  });
});

/* ── Search ─────────────────────────────────────────────── */
document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value;
  currentCat = 'todos';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-cat="todos"]').classList.add('active');
  renderGrid();
});

/* ── Init ───────────────────────────────────────────────── */
renderGrid();

/* ── Article page share ─────────────────────────────────── */
window.copyArticleLink = function() {
  navigator.clipboard.writeText(window.location.href)
    .then(() => showToast('Link copiado ✓'))
    .catch(() => showToast('Não foi possível copiar'));
};

window.shareTwitter = function(title) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`${title} — Confluência`);
  window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
};

window.shareLinkedIn = function() {
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
};
