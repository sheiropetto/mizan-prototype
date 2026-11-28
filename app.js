import { icons } from './icons.js';
import {
  ROLES,
  SCHOLARS,
  INITIAL_FATWAS,
  MUQARANAH_ISSUES,
  INITIAL_QUESTIONS,
  KNOWLEDGE_LIBRARY,
  HALAL_CATEGORIES,
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS
} from './data.js';

// =========================================================
// APPLICATION STATE
// =========================================================
const state = {
  screen: 'splash', // 'splash' | 'app'
  tab: 'utama', // 'utama' | 'halal' | 'muqaranah' | 'tanya' | 'ilmu' | 'profil'
  phonePreview: false,
  roleId: 'pengguna',

  // Feed filters
  searchQuery: '',
  selectedCategory: 'Semua',
  selectedCredibility: 'Semua',

  // Detail & subviews
  selectedFatwaId: null,
  showStatusHistory: false,
  selectedScholarId: null,
  scholarTab: 'pendapat',

  // Muqaranah
  selectedMuqaranahId: 'muq-etanol',
  muqaranahView: 'senarai', // 'senarai' | 'jadual'

  // Tanya Ustaz
  tanyaTab: 'terjawab', // 'terjawab' | 'menunggu' | 'saya'
  askTopic: 'Halal',
  askDraft: '',
  expandedQuestionIds: new Set(),

  // Perpustakaan Ilmu
  ilmuTab: 'qawaid', // 'qawaid' | 'usul' | 'maqasid'

  // Zon Halal
  halalCategory: null,
  halalSearch: '',

  // Profil
  profilTab: 'disimpan', // 'disimpan' | 'asatizah' | 'moderasi'

  // Mutable prototype data
  fatwas: structuredClone(INITIAL_FATWAS),
  questions: structuredClone(INITIAL_QUESTIONS),
  reports: structuredClone(INITIAL_REPORTS),
  notifications: structuredClone(INITIAL_NOTIFICATIONS),
  savedFatwaIds: new Set(['etanol-perisa']),
  followedScholarIds: new Set(),
  likedCommentIds: new Set(),

  // Modal state
  modal: null // { type: 'login' | 'register' | 'qawaid' | 'publish' | 'answer' | 'notifications', payload?: any }
};

function currentRole() {
  return ROLES.find((r) => r.id === state.roleId) || ROLES[0];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function iconSpan(name, extraClass = '') {
  return `<span class="icon ${extraClass}" aria-hidden="true">${icons[name] || ''}</span>`;
}

function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${iconSpan('check', 'icon-sm')}<span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

function credibilityBadge(cred) {
  if (cred === 'Fatwa Rasmi') {
    return `<span class="badge badge-fatwa"><span class="badge-dot"></span>Fatwa Rasmi</span>`;
  }
  if (cred === 'Pendapat Ilmiah') {
    return `<span class="badge badge-pendapat"><span class="badge-dot"></span>Pendapat Ilmiah</span>`;
  }
  return `<span class="badge badge-komuniti"><span class="badge-dot"></span>Soal Jawab Komuniti</span>`;
}

function statusBadge(status) {
  if (status === 'Terpakai') return `<span class="badge badge-status-terpakai">Terpakai</span>`;
  if (status === 'Dikemas kini') return `<span class="badge badge-status-dikemas">Dikemas kini</span>`;
  return `<span class="badge badge-status-dimansuhkan">${escapeHtml(status)}</span>`;
}

function rulingBadge(ruling, tone) {
  const cls = tone === 'allowed' ? 'ruling-allowed' : tone === 'prohibited' ? 'ruling-prohibited' : 'ruling-conditional';
  return `<span class="ruling-pill ${cls}">${escapeHtml(ruling)}</span>`;
}

function findKnowledgeItem(id) {
  for (const group of Object.values(KNOWLEDGE_LIBRARY)) {
    const found = group.find((item) => item.id === id);
    if (found) return found;
  }
  return null;
}

// =========================================================
// RENDER: SPLASH & AUTH (Mockup 1)
// =========================================================
function renderSplash() {
  return `
    <div class="splash-page islamic-pattern">
      <div class="splash-grid">
        <section class="splash-editorial">
          <div class="splash-kicker">Projek Inovasi Individu · Prototaip Web</div>
          <h1 class="splash-title">Mizan</h1>
          <p class="splash-subtitle">Neraca Fatwa &amp; Perbincangan Ilmiah</p>
          <p class="splash-lead">
            Satu platform untuk menghimpun fatwa, membincangkannya secara ilmiah dan memahaminya dengan mudah.
            Seperti Threads, tetapi fokus pada fatwa dan hanya pakar yang menerbitkannya.
          </p>

          <div class="splash-pillars">
            <div class="splash-pillar">
              <strong>Himpun</strong>
              <span>Fatwa dikumpul mengikut topik, pihak berautoriti, tarikh, dalil dan status.</span>
            </div>
            <div class="splash-pillar">
              <strong>Bincang</strong>
              <span>Asatizah memberi pandangan &amp; counter-opinion; orang awam bertanya dengan adab.</span>
            </div>
            <div class="splash-pillar">
              <strong>Fahami</strong>
              <span>Ringkasan mudah, Muqaranah bersebelahan dan tag qawaid fiqhiyyah.</span>
            </div>
          </div>

          <div style="font-size: 13px; color: rgba(255,255,255,0.68);">
            Disediakan oleh <strong style="color:#fff;">Mohamad Faizul Hazeem</strong> · Data contoh untuk paparan reka bentuk
          </div>
        </section>

        <section class="splash-auth-card" aria-label="Log masuk Mizan">
          <div class="brand-emblem">${icons.scale}</div>
          <h2 class="splash-card-brand">Mizan</h2>
          <p class="splash-card-tagline">Neraca Fatwa &amp; Perbincangan Ilmiah</p>
          <div class="splash-micro-tags">Himpunan Fatwa · Perbincangan Ilmiah · Qawaid Fiqhiyyah</div>

          <button class="btn-gold" data-action="open-login">Log Masuk</button>
          <button class="btn-outline-light" data-action="open-register">Daftar Akaun</button>
          <div>
            <button class="btn-guest-link" data-action="enter-guest">Teruskan sebagai tetamu</button>
          </div>

          <div class="splash-role-strip">
            <label>Cuba Pantas Mengikut Peranan (Demo)</label>
            <div class="role-quick-grid">
              ${ROLES.map(
                (r) => `<button class="role-quick-btn" data-action="enter-role" data-role="${r.id}">${escapeHtml(r.name)}</button>`
              ).join('')}
            </div>
          </div>

          <p class="splash-disclaimer">
            Aplikasi rujukan dan perbincangan ilmiah.<br/>
            Bukan pengganti rujukan kepada mufti / pihak berautoriti.
          </p>
        </section>
      </div>
    </div>
  `;
}

// =========================================================
// RENDER: FATWA CARD COMPONENT
// =========================================================
function renderFatwaCard(fatwa) {
  const isSaved = state.savedFatwaIds.has(fatwa.id);
  const totalComments = fatwa.comments.length + (fatwa.id === 'etanol-perisa' ? 21 : fatwa.id === 'gelatin-sumber-bercampur' ? 18 : 9);

  return `
    <article class="fatwa-card">
      <div class="fatwa-card-top">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${credibilityBadge(fatwa.credibility)}
          ${fatwa.status !== 'Terpakai' ? statusBadge(fatwa.status) : ''}
        </div>
        <div class="fatwa-meta-right">
          ${fatwa.status === 'Terpakai' ? `<span>${escapeHtml(fatwa.status)}</span><span>·</span>` : ''}
          <span>${escapeHtml(fatwa.timeAgo)}</span>
        </div>
      </div>

      <button class="fatwa-title-btn" data-action="open-fatwa" data-id="${fatwa.id}">
        ${escapeHtml(fatwa.title)}
      </button>

      <div class="fatwa-author-row">
        <button class="fatwa-author-btn" data-action="open-scholar" data-id="${fatwa.authorId}">
          <span class="avatar-circle sm">${escapeHtml(fatwa.authorInitials)}</span>
          <span>${escapeHtml(fatwa.authorName)}</span>
          ${fatwa.authorVerified ? `<span class="badge-verified" title="Disahkan">${icons.verified}</span>` : ''}
        </button>
      </div>

      <p class="fatwa-summary">${escapeHtml(fatwa.summary)}</p>

      <div class="qawaid-tags">
        ${fatwa.qawaidLabels
          .map((label, idx) => {
            const qId = fatwa.qawaidIds[idx] || 'al-yaqin';
            return `<button class="qawaid-pill" data-action="open-qawaid" data-id="${qId}">${escapeHtml(label)}</button>`;
          })
          .join('')}
      </div>

      <div class="fatwa-card-footer">
        <div class="fatwa-stats">
          <button class="stat-btn" data-action="open-fatwa" data-id="${fatwa.id}" title="Lihat perbincangan">
            ${iconSpan('chat', 'icon-sm')}
            <span>${totalComments}</span>
          </button>
          <button class="stat-btn" data-action="open-muqaranah-issue" data-id="${fatwa.muqaranahId}" title="Banding pandangan dalam Muqaranah">
            ${iconSpan('scale', 'icon-sm')}
            <span>${fatwa.viewsCount} pandangan</span>
          </button>
        </div>

        <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-action="toggle-bookmark" data-id="${fatwa.id}" aria-label="Simpan fatwa">
          ${iconSpan(isSaved ? 'bookmarkFilled' : 'bookmark', 'icon-sm')}
        </button>
      </div>
    </article>
  `;
}

// =========================================================
// RENDER: UTAMA FEED (Mockup 2)
// =========================================================
function getFilteredFatwas() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.fatwas.filter((f) => {
    if (state.selectedCategory !== 'Semua' && f.category !== state.selectedCategory) return false;
    if (state.selectedCredibility !== 'Semua' && f.credibility !== state.selectedCredibility) return false;
    if (!q) return true;
    return (
      f.title.toLowerCase().includes(q) ||
      f.summary.toLowerCase().includes(q) ||
      f.authorName.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      f.qawaidLabels.some((t) => t.toLowerCase().includes(q))
    );
  });
}

function renderFeedListHtml() {
  const items = getFilteredFatwas();
  if (!items.length) {
    return `
      <div class="empty-state">
        <p style="margin:0 0 8px;font-weight:700;color:var(--ink-900);">Tiada fatwa ditemui</p>
        <p style="margin:0 0 14px;font-size:13px;">Cuba kata kunci lain atau tetapkan semula penapis topik.</p>
        <button class="btn-emerald-sm" data-action="reset-filters">Tetapkan Semula Penapis</button>
      </div>
    `;
  }
  return `<div class="card-stack">${items.map(renderFatwaCard).join('')}</div>`;
}

function renderUtama() {
  const unreadCount = state.notifications.filter((n) => n.unread).length;
  const categories = ['Semua', 'Ibadah', 'Muamalat', 'Halal', 'Kontemporari'];
  const role = currentRole();

  return `
    <section aria-label="Suapan Fatwa Utama">
      <div class="page-header">
        <div>
          <p class="page-greeting">Assalamualaikum</p>
          <h1 class="page-title">Apa yang ingin anda ketahui hari ini?</h1>
        </div>
        <button class="icon-btn-circle" data-action="open-notifications" aria-label="Notifikasi">
          ${iconSpan('bell')}
          ${unreadCount > 0 ? '<span class="notif-dot"></span>' : ''}
        </button>
      </div>

      <div class="search-box">
        <span class="search-icon">${iconSpan('search', 'icon-sm')}</span>
        <input
          id="feed-search-input"
          type="search"
          class="search-input"
          placeholder="Cari fatwa, topik atau asatizah..."
          value="${escapeHtml(state.searchQuery)}"
        />
      </div>

      <div class="pill-row">
        ${categories
          .map(
            (cat) => `
            <button class="pill-btn ${state.selectedCategory === cat ? 'active' : ''}" data-action="set-category" data-category="${cat}">
              ${cat}
            </button>`
          )
          .join('')}
        <button class="pill-btn halal-shortcut" data-action="nav-tab" data-tab="halal">
          ${iconSpan('halal', 'icon-sm')}
          <span>Zon Halal</span>
        </button>
      </div>

      <div class="halal-promo-banner islamic-pattern">
        <div>
          <div class="rail-halal-kicker">Khas Untuk Pengamal Halal</div>
          <h3>Zon Halal · 6 Kategori Industri</h3>
          <p>Rujukan alkohol, istihalah, sembelihan, gelatin, perisa &amp; kosmetik.</p>
        </div>
        <button class="halal-promo-btn" data-action="nav-tab" data-tab="halal">Buka Zon Halal</button>
      </div>

      <div class="cred-filter-row" aria-label="Tapis tahap kredibiliti">
        ${['Semua', 'Fatwa Rasmi', 'Pendapat Ilmiah']
          .map(
            (cred) => `
            <button class="cred-filter-chip ${state.selectedCredibility === cred ? 'active' : ''}" data-action="set-credibility" data-cred="${cred}">
              ${cred === 'Semua' ? 'Semua Tahap' : cred}
            </button>`
          )
          .join('')}
        ${
          role.canPublishFatwa
            ? `<button class="btn-emerald-sm" style="margin-left:auto;" data-action="open-publish">${iconSpan('plus', 'icon-sm')} Terbit Fatwa</button>`
            : ''
        }
      </div>

      <div class="section-head">
        <h2>Fatwa Terkini</h2>
        <button class="section-link" data-action="reset-filters">Lihat semua</button>
      </div>

      <div id="feed-results-container">
        ${renderFeedListHtml()}
      </div>
    </section>
  `;
}

// =========================================================
// RENDER: BUTIRAN FATWA (Mockup 3)
// =========================================================
function renderFatwaDetail() {
  const fatwa = state.fatwas.find((f) => f.id === state.selectedFatwaId);
  if (!fatwa) {
    state.selectedFatwaId = null;
    return renderUtama();
  }
  const isSaved = state.savedFatwaIds.has(fatwa.id);
  const role = currentRole();

  return `
    <section aria-label="Butiran Fatwa">
      <div class="detail-topbar">
        <button class="back-btn" data-action="close-fatwa">
          ${iconSpan('arrowLeft')}
          <span>Butiran Fatwa</span>
        </button>
        <div style="display:flex;gap:8px;">
          <button class="icon-btn-circle" data-action="share-fatwa" data-id="${fatwa.id}" aria-label="Kongsi fatwa">
            ${iconSpan('share', 'icon-sm')}
          </button>
          <button class="icon-btn-circle ${isSaved ? 'saved' : ''}" data-action="toggle-bookmark" data-id="${fatwa.id}" aria-label="Simpan fatwa">
            ${iconSpan(isSaved ? 'bookmarkFilled' : 'bookmark', 'icon-sm')}
          </button>
        </div>
      </div>

      <article class="detail-card">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${credibilityBadge(fatwa.credibility)}
          <button data-action="toggle-history" title="Klik untuk lihat sejarah perubahan status" style="display:inline-flex;align-items:center;gap:4px;">
            ${statusBadge(fatwa.status)}
            <span style="font-size:11.5px;color:var(--ink-500);font-weight:600;">· Sejarah ▾</span>
          </button>
        </div>

        <h1 class="detail-title">${escapeHtml(fatwa.title)}</h1>

        <div class="detail-author-block">
          <button class="fatwa-author-btn" data-action="open-scholar" data-id="${fatwa.authorId}" style="text-align:left;">
            <span class="avatar-circle">${escapeHtml(fatwa.authorInitials)}</span>
            <div>
              <div style="display:flex;align-items:center;gap:5px;color:var(--ink-900);font-weight:700;">
                <span>${escapeHtml(fatwa.authorName)}</span>
                ${fatwa.authorVerified ? `<span class="badge-verified">${icons.verified}</span>` : ''}
              </div>
              <div style="font-size:12px;color:var(--ink-500);font-weight:500;">
                ${escapeHtml(fatwa.reference)} · ${escapeHtml(fatwa.dateLabel)}
              </div>
            </div>
          </button>
          <button class="section-link" data-action="open-scholar" data-id="${fatwa.authorId}">Profil &rsaquo;</button>
        </div>

        ${
          state.showStatusHistory
            ? `
            <div class="history-box">
              <div class="detail-section-label">Sejarah Perubahan Status Fatwa</div>
              ${fatwa.statusHistory
                .map(
                  (h) => `
                  <div class="history-item">
                    <span class="history-date">${escapeHtml(h.date)}</span>
                    <div>
                      <strong>${escapeHtml(h.status)}:</strong>
                      <span style="color:var(--ink-700);">${escapeHtml(h.note)}</span>
                    </div>
                  </div>`
                )
                .join('')}
            </div>`
            : ''
        }

        <div class="ringkasan-box">
          <div class="detail-section-label">Ringkasan Mudah</div>
          <p>${escapeHtml(fatwa.easySummary)}</p>
        </div>

        <div class="detail-section-label">Dalil &amp; Sandaran</div>
        <ul class="dalil-list">
          ${fatwa.dalil.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
        </ul>

        <div class="detail-section-label">Kaedah Fiqh Digunakan</div>
        <div class="qawaid-tags" style="margin-top:4px;">
          ${fatwa.qawaidLabels
            .map((label, idx) => {
              const qId = fatwa.qawaidIds[idx] || 'al-yaqin';
              return `<button class="qawaid-pill" data-action="open-qawaid" data-id="${qId}">${escapeHtml(label)}</button>`;
            })
            .join('')}
        </div>

        <button class="btn-primary-full" data-action="open-muqaranah-issue" data-id="${fatwa.muqaranahId}">
          ${iconSpan('scale')}
          <span>Banding Pandangan Lain (${fatwa.viewsCount})</span>
        </button>
      </article>

      <div class="section-head">
        <h2>Perbincangan (${fatwa.comments.length})</h2>
        <span style="font-size:12.5px;color:var(--ink-500);font-weight:600;">Terkini</span>
      </div>

      <div class="adab-banner">
        ${iconSpan('shield', 'icon-sm')}
        <span><strong>Adab Ikhtilaf:</strong> Tiada takfir atau serangan peribadi. Sertakan hujah dan rujukan secara berhemah.</span>
      </div>

      <form class="comment-composer" id="comment-form">
        <textarea
          id="comment-body-input"
          class="comment-textarea"
          placeholder="${
            role.canCounterOpinion
              ? 'Tulis pandangan ilmiah, penjelasan tambahan atau counter-opinion beserta sandaran...'
              : 'Tulis soalan atau ulasan anda dengan beradab...'
          }"
          required
        ></textarea>
        ${
          role.canCounterOpinion
            ? `
            <input
              id="comment-dalil-input"
              class="form-input"
              style="margin-top:8px;"
              placeholder="Sandaran / dalil / kaedah fiqh (digalakkan untuk asatizah)"
            />`
            : ''
        }
        <div class="composer-footer">
          ${
            role.canCounterOpinion
              ? `<label class="checkbox-inline"><input type="checkbox" id="comment-counter-check" /> Tanda sebagai Counter-Opinion</label>`
              : `<span style="font-size:12px;color:var(--ink-500);">Menghantar sebagai <strong>${escapeHtml(role.userName)}</strong></span>`
          }
          <button type="submit" class="btn-emerald-sm">
            ${iconSpan('send', 'icon-sm')}
            <span>Hantar Ulasan</span>
          </button>
        </div>
      </form>

      <div class="card-stack">
        ${
          fatwa.comments.length
            ? fatwa.comments
                .map((c) => {
                  const isLiked = state.likedCommentIds.has(c.id);
                  return `
                  <div class="comment-card ${c.isCounterOpinion ? 'counter-opinion' : ''}">
                    <div class="comment-head">
                      <div class="comment-author">
                        <span class="avatar-circle sm">${escapeHtml(c.authorInitials)}</span>
                        <strong style="font-size:13.5px;">${escapeHtml(c.authorName)}</strong>
                        ${c.roleBadge === 'Asatizah Verified' || c.roleBadge === 'Pakar / Admin' ? `<span class="badge-verified">${icons.verified}</span>` : ''}
                        <span style="font-size:11.5px;color:var(--ink-500);">· ${escapeHtml(c.timeAgo)}</span>
                        ${c.isCounterOpinion ? `<span class="badge-counter">Counter-Opinion</span>` : ''}
                      </div>
                      <span class="badge ${c.roleBadge === 'Pengguna Biasa' ? 'badge-komuniti' : 'badge-pendapat'}" style="font-size:10.5px;">
                        ${escapeHtml(c.roleBadge)}
                      </span>
                    </div>
                    <p class="comment-body">${escapeHtml(c.body)}</p>
                    ${c.dalilNote ? `<div class="comment-dalil"><strong>Sandaran:</strong> ${escapeHtml(c.dalilNote)}</div>` : ''}
                    <div class="comment-actions">
                      <button class="comment-action-btn" data-action="like-comment" data-id="${c.id}">
                        ${isLiked ? 'Disokong' : 'Bermanfaat'} (${c.likes + (isLiked ? 1 : 0)})
                      </button>
                      <button class="comment-action-btn report" data-action="report-comment" data-fatwa="${fatwa.id}" data-id="${c.id}">
                        ${iconSpan('flag', 'icon-sm')}
                        <span>${c.reported ? 'Dilaporkan' : 'Lapor Adab'}</span>
                      </button>
                    </div>
                  </div>`;
                })
                .join('')
            : `<div class="empty-state">Belum ada perbincangan. Mulakan pertanyaan ilmiah anda di atas.</div>`
        }
      </div>
    </section>
  `;
}

// =========================================================
// RENDER: MUQARANAH (Mockup 4 & Slide 9)
// =========================================================
function renderMuqaranah() {
  const issue = MUQARANAH_ISSUES.find((m) => m.id === state.selectedMuqaranahId) || MUQARANAH_ISSUES[0];

  return `
    <section aria-label="Muqaranah Perbandingan Pandangan">
      <div class="page-header">
        <div>
          <h1 class="page-title">Muqaranah</h1>
          <p class="page-subtitle">Banding pandangan dalam satu isu secara bersebelahan</p>
        </div>
      </div>

      <div class="pill-row">
        ${MUQARANAH_ISSUES.map(
          (m) => `
          <button class="pill-btn ${m.id === issue.id ? 'active' : ''}" data-action="select-muqaranah" data-id="${m.id}">
            ${escapeHtml(m.title)}
          </button>`
        ).join('')}
      </div>

      <div class="muq-banner islamic-pattern">
        <div class="muq-banner-kicker">Isu · ${escapeHtml(issue.category)}</div>
        <h2>${escapeHtml(issue.title)}</h2>
        <p>${escapeHtml(issue.summary)}</p>
        <div class="muq-meta-pills">
          <span class="muq-meta-pill">${issue.viewpoints.length} pandangan</span>
          <span class="muq-meta-pill">${issue.qawaidCount} kaedah fiqh</span>
        </div>
      </div>

      <div class="segmented-control" role="tablist">
        <button class="segmented-btn ${state.muqaranahView === 'senarai' ? 'active' : ''}" data-action="set-muq-view" data-view="senarai">
          Senarai
        </button>
        <button class="segmented-btn ${state.muqaranahView === 'jadual' ? 'active' : ''}" data-action="set-muq-view" data-view="jadual">
          Jadual
        </button>
      </div>

      ${
        state.muqaranahView === 'senarai'
          ? `
          <div class="card-stack">
            ${issue.viewpoints
              .map(
                (v) => `
                <article class="viewpoint-card">
                  <div class="viewpoint-head">
                    <span class="viewpoint-label">${escapeHtml(v.label)}</span>
                    <span class="viewpoint-source">· ${escapeHtml(v.source)}</span>
                  </div>
                  ${rulingBadge(v.ruling, v.rulingTone)}
                  <p class="fatwa-summary" style="margin-bottom:8px;">${escapeHtml(v.explanation)}</p>
                  <p style="margin:0 0 10px;font-size:12.5px;color:var(--ink-500);">
                    <strong>Dalil / Asas:</strong> ${escapeHtml(v.dalil)}
                  </p>
                  <button class="qawaid-pill" data-action="open-qawaid" data-id="${v.qawaidId}">
                    ${escapeHtml(v.qawaidLabel)}
                  </button>
                </article>`
              )
              .join('')}
          </div>`
          : `
          <div class="muq-table-wrap">
            <table class="muq-table">
              <thead>
                <tr>
                  <th>Pihak / Sumber</th>
                  <th>Keputusan</th>
                  <th>Ringkasan Hujah &amp; Dalil</th>
                  <th>Kaedah Fiqh</th>
                </tr>
              </thead>
              <tbody>
                ${issue.viewpoints
                  .map(
                    (v) => `
                    <tr>
                      <td>
                        <strong>${escapeHtml(v.label)}</strong><br/>
                        <span style="font-size:12px;color:var(--ink-500);">${escapeHtml(v.source)}</span>
                      </td>
                      <td>${rulingBadge(v.ruling, v.rulingTone)}</td>
                      <td>
                        <div>${escapeHtml(v.explanation)}</div>
                        <div style="font-size:12px;color:var(--ink-500);margin-top:4px;"><em>${escapeHtml(v.dalil)}</em></div>
                      </td>
                      <td>
                        <button class="qawaid-pill" data-action="open-qawaid" data-id="${v.qawaidId}">
                          ${escapeHtml(v.qawaidLabel)}
                        </button>
                      </td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
      }
    </section>
  `;
}

// =========================================================
// RENDER: TANYA USTAZ (Mockup 5)
// =========================================================
function renderTanyaUstaz() {
  const role = currentRole();
  const topics = ['Halal', 'Ibadah', 'Muamalat', 'Kontemporari'];

  const filteredQuestions = state.questions.filter((q) => {
    if (state.tanyaTab === 'terjawab') return q.status === 'answered';
    if (state.tanyaTab === 'menunggu') return q.status === 'pending';
    return q.isMine;
  });

  return `
    <section aria-label="Tanya Ustaz">
      <div class="page-header">
        <div>
          <h1 class="page-title">Tanya Ustaz</h1>
          <p class="page-subtitle">Dijawab oleh asatizah yang disahkan</p>
        </div>
      </div>

      <form class="ask-card" id="ask-form">
        <label class="ask-label" for="ask-textarea">Soalan Anda</label>
        <textarea
          id="ask-textarea"
          class="comment-textarea"
          placeholder="Contoh: Adakah perisa vanila berasaskan etanol boleh digunakan dalam produk halal?"
          required
        >${escapeHtml(state.askDraft)}</textarea>

        <div class="pill-row" style="margin:12px 0;">
          ${topics
            .map(
              (t) => `
              <button type="button" class="pill-btn ${state.askTopic === t ? 'active' : ''}" data-action="set-ask-topic" data-topic="${t}">
                ${t}
              </button>`
            )
            .join('')}
        </div>

        <button type="submit" class="btn-primary-full" style="margin-top:0;">
          Hantar kepada Asatizah
        </button>
      </form>

      <div class="tabs-underline">
        <button class="tab-u-btn ${state.tanyaTab === 'terjawab' ? 'active' : ''}" data-action="set-tanya-tab" data-tab="terjawab">
          Terjawab (${state.questions.filter((q) => q.status === 'answered').length})
        </button>
        <button class="tab-u-btn ${state.tanyaTab === 'menunggu' ? 'active' : ''}" data-action="set-tanya-tab" data-tab="menunggu">
          Menunggu (${state.questions.filter((q) => q.status === 'pending').length})
        </button>
        <button class="tab-u-btn ${state.tanyaTab === 'saya' ? 'active' : ''}" data-action="set-tanya-tab" data-tab="saya">
          Soalan Saya (${state.questions.filter((q) => q.isMine).length})
        </button>
      </div>

      <div class="card-stack">
        ${
          filteredQuestions.length
            ? filteredQuestions
                .map((item) => {
                  const isExpanded = state.expandedQuestionIds.has(item.id);
                  return `
                  <article class="qa-card">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
                      <span class="badge badge-komuniti">${escapeHtml(item.topic)}</span>
                      ${
                        item.status === 'pending'
                          ? `<span class="badge badge-status-dikemas">Menunggu jawapan</span>`
                          : `<span class="badge badge-status-terpakai">Terjawab</span>`
                      }
                    </div>
                    <h3 class="qa-question">${escapeHtml(item.question)}</h3>
                    <div class="qa-meta">
                      <span>${escapeHtml(item.askedBy)} · ${escapeHtml(item.timeAgo)}</span>
                    </div>

                    ${
                      item.answer
                        ? `
                        <div class="qa-answer-box">
                          <div class="fatwa-author-row" style="margin-bottom:8px;">
                            <button class="fatwa-author-btn" data-action="open-scholar" data-id="${item.answer.scholarId}">
                              <span class="avatar-circle sm">${escapeHtml(item.answer.scholarInitials)}</span>
                              <span>${escapeHtml(item.answer.scholarName)}</span>
                              <span class="badge-verified">${icons.verified}</span>
                              <span style="font-size:11.5px;color:var(--ink-500);font-weight:500;">· ${escapeHtml(item.answer.badge)}</span>
                            </button>
                          </div>
                          <p class="fatwa-summary" style="margin-bottom:8px;">
                            ${escapeHtml(isExpanded ? item.answer.fullText : item.answer.preview)}
                          </p>
                          ${
                            isExpanded
                              ? `<div class="comment-dalil" style="margin-bottom:10px;"><strong>Dalil &amp; Kaedah:</strong> ${escapeHtml(item.answer.dalil)}</div>`
                              : ''
                          }
                          <button class="section-link" data-action="toggle-qa-expand" data-id="${item.id}">
                            ${isExpanded ? 'Ringkaskan jawapan' : 'Baca jawapan penuh &rsaquo;'}
                          </button>
                        </div>`
                        : `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:6px;">
                          <span style="font-size:12.5px;color:var(--ink-500);">Soalan sedang disemak oleh panel asatizah disahkan.</span>
                          ${
                            role.canAnswerQuestions
                              ? `<button class="btn-emerald-sm" data-action="open-answer-modal" data-id="${item.id}">Jawab Soalan Ini</button>`
                              : ''
                          }
                        </div>`
                    }
                  </article>`;
                })
                .join('')
            : `<div class="empty-state">Tiada soalan dalam tab ini buat masa sekarang.</div>`
        }
      </div>
    </section>
  `;
}

// =========================================================
// RENDER: PERPUSTAKAAN ILMU (Mockup 6)
// =========================================================
function renderPerpustakaanIlmu() {
  const items = KNOWLEDGE_LIBRARY[state.ilmuTab] || KNOWLEDGE_LIBRARY.qawaid;
  const subtitleMap = {
    qawaid: '5 kaedah fiqh utama dan contoh aplikasi dalam fatwa',
    usul: 'Prinsip asas pengeluaran hukum dalam Usul Fiqh',
    maqasid: 'Objektif utama syariah di sebalik pensyariatan hukum'
  };

  return `
    <section aria-label="Perpustakaan Ilmu">
      <div class="page-header">
        <div>
          <h1 class="page-title">Perpustakaan Ilmu</h1>
          <p class="page-subtitle">${subtitleMap[state.ilmuTab]}</p>
        </div>
      </div>

      <div class="segmented-3" role="tablist">
        <button class="segmented-btn ${state.ilmuTab === 'qawaid' ? 'active' : ''}" data-action="set-ilmu-tab" data-tab="qawaid">
          Qawaid
        </button>
        <button class="segmented-btn ${state.ilmuTab === 'usul' ? 'active' : ''}" data-action="set-ilmu-tab" data-tab="usul">
          Usul Fiqh
        </button>
        <button class="segmented-btn ${state.ilmuTab === 'maqasid' ? 'active' : ''}" data-action="set-ilmu-tab" data-tab="maqasid">
          Maqasid
        </button>
      </div>

      <div class="card-stack">
        ${items
          .map(
            (item) => `
            <button class="qawaid-card" data-action="open-qawaid" data-id="${item.id}">
              <span class="qawaid-num">${item.number}</span>
              <div class="qawaid-card-body">
                <h3 class="qawaid-card-title">${escapeHtml(item.title)}</h3>
                <p class="qawaid-card-desc">${escapeHtml(item.shortDesc)}</p>
                <span class="qawaid-count-pill">Digunakan dalam ${item.fatwaCount} fatwa</span>
              </div>
              <span style="color:var(--ink-400);">${iconSpan('chevronRight')}</span>
            </button>`
          )
          .join('')}
      </div>
    </section>
  `;
}

// =========================================================
// RENDER: ZON HALAL (Mockup 8 & Slide 10)
// =========================================================
function getHalalFatwas() {
  const q = state.halalSearch.trim().toLowerCase();
  return state.fatwas.filter((f) => {
    if (f.category !== 'Halal' && !f.halalZoneId) return false;
    if (state.halalCategory && f.halalZoneId !== state.halalCategory) return false;
    if (!q) return true;
    return (
      f.title.toLowerCase().includes(q) ||
      f.summary.toLowerCase().includes(q) ||
      f.easySummary.toLowerCase().includes(q)
    );
  });
}

function renderHalalListHtml() {
  const list = getHalalFatwas();
  if (!list.length) {
    return `
      <div class="empty-state">
        <p style="margin:0 0 8px;font-weight:700;color:var(--ink-900);">Tiada rujukan halal ditemui</p>
        <button class="btn-emerald-sm" data-action="reset-halal">Papar Semua dalam Zon Halal</button>
      </div>
    `;
  }
  return `<div class="card-stack">${list.map(renderFatwaCard).join('')}</div>`;
}

function renderZonHalal() {
  const activeCat = HALAL_CATEGORIES.find((c) => c.id === state.halalCategory);

  return `
    <section aria-label="Zon Halal">
      <div class="halal-hero islamic-pattern">
        <div class="halal-hero-kicker">Khas Untuk Industri</div>
        <h1>Zon Halal</h1>
        <p>Fatwa &amp; rujukan produk untuk eksekutif halal, juruaudit dalaman dan pelajar bidang halal.</p>
        <div class="search-box" style="margin-bottom:0;">
          <span class="search-icon">${iconSpan('search', 'icon-sm')}</span>
          <input
            id="halal-search-input"
            type="search"
            class="search-input"
            placeholder="Cari ramuan atau isu halal (cth: etanol, gelatin, E471)..."
            value="${escapeHtml(state.halalSearch)}"
          />
        </div>
      </div>

      <div class="halal-grid">
        ${HALAL_CATEGORIES.map(
          (cat) => `
          <button class="halal-cat-card ${state.halalCategory === cat.id ? 'active' : ''}" data-action="toggle-halal-cat" data-id="${cat.id}">
            <div class="halal-cat-icon">${iconSpan(cat.icon)}</div>
            <strong>${escapeHtml(cat.name)}</strong>
            <span>${cat.count} fatwa</span>
          </button>`
        ).join('')}
      </div>

      ${
        activeCat
          ? `
          <div class="rail-card" style="margin-bottom:16px;background:var(--cream-50);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <strong style="color:var(--emerald-900);font-size:14px;">Ramuan &amp; Isu Lazim: ${escapeHtml(activeCat.name)}</strong>
              <button class="section-link" data-action="reset-halal">Tutup tapis</button>
            </div>
            <div class="qawaid-tags" style="margin-top:0;">
              ${activeCat.sampleIngredients
                .map(
                  (ing) => `
                  <button class="qawaid-pill" data-action="quick-halal-search" data-term="${escapeHtml(ing.split(' ')[0])}">
                    ${escapeHtml(ing)}
                  </button>`
                )
                .join('')}
            </div>
          </div>`
          : ''
      }

      <div class="section-head">
        <h2>${activeCat ? `Fatwa: ${escapeHtml(activeCat.name)}` : 'Terkini dalam Zon Halal'}</h2>
        <button class="section-link" data-action="reset-halal">Lihat semua</button>
      </div>

      <div id="halal-results-container">
        ${renderHalalListHtml()}
      </div>
    </section>
  `;
}

// =========================================================
// RENDER: PROFIL ASATIZAH (Mockup 7)
// =========================================================
function renderScholarProfile() {
  const scholar = SCHOLARS.find((s) => s.id === state.selectedScholarId) || SCHOLARS[0];
  const isFollowed = state.followedScholarIds.has(scholar.id);
  const scholarFatwas = state.fatwas.filter((f) => f.authorId === scholar.id);
  const scholarAnswers = state.questions.filter((q) => q.answer && q.answer.scholarId === scholar.id);

  return `
    <section aria-label="Profil Asatizah">
      <div class="detail-topbar">
        <button class="back-btn" data-action="close-scholar">
          ${iconSpan('arrowLeft')}
          <span>Kembali</span>
        </button>
      </div>

      <div class="profile-hero">
        <div class="profile-banner islamic-pattern"></div>
        <div class="profile-body">
          <div class="avatar-circle lg" style="margin:0 auto;">${escapeHtml(scholar.initials)}</div>
          <div>
            <h1 class="profile-name">
              <span>${escapeHtml(scholar.name)}</span>
              <span class="badge-verified" style="width:18px;height:18px;">${icons.verified}</span>
            </h1>
          </div>
          <p class="profile-title">${escapeHtml(scholar.title)}</p>
          <span class="qawaid-pill">${escapeHtml(scholar.badge)}</span>

          <div class="profile-stats">
            <div class="profile-stat">
              <strong>${scholar.opinionsCount}</strong>
              <span>Pendapat</span>
            </div>
            <div class="profile-stat">
              <strong>${scholar.answersCount}</strong>
              <span>Jawapan</span>
            </div>
            <div class="profile-stat">
              <strong>${formatNumber(scholar.followers + (isFollowed ? 1 : 0))}</strong>
              <span>Pengikut</span>
            </div>
          </div>

          <div class="profile-actions">
            <button class="${isFollowed ? 'btn-outline-emerald' : 'btn-solid-emerald'}" data-action="toggle-follow" data-id="${scholar.id}">
              ${isFollowed ? 'Mengikuti ✓' : 'Ikuti'}
            </button>
            <button class="btn-outline-emerald" data-action="nav-tab" data-tab="tanya">
              Tanya Ustaz
            </button>
          </div>
        </div>
      </div>

      <div class="tabs-underline">
        <button class="tab-u-btn ${state.scholarTab === 'pendapat' ? 'active' : ''}" data-action="set-scholar-tab" data-tab="pendapat">
          Pendapat (${scholarFatwas.length})
        </button>
        <button class="tab-u-btn ${state.scholarTab === 'jawapan' ? 'active' : ''}" data-action="set-scholar-tab" data-tab="jawapan">
          Jawapan (${scholarAnswers.length})
        </button>
        <button class="tab-u-btn ${state.scholarTab === 'tentang' ? 'active' : ''}" data-action="set-scholar-tab" data-tab="tentang">
          Tentang
        </button>
      </div>

      ${
        state.scholarTab === 'pendapat'
          ? `<div class="card-stack">${
              scholarFatwas.length
                ? scholarFatwas.map(renderFatwaCard).join('')
                : `<div class="empty-state">Belum ada terbitan dalam data contoh ini.</div>`
            }</div>`
          : state.scholarTab === 'jawapan'
          ? `<div class="card-stack">${
              scholarAnswers.length
                ? scholarAnswers
                    .map(
                      (q) => `
                      <article class="qa-card">
                        <span class="badge badge-komuniti" style="margin-bottom:6px;">${escapeHtml(q.topic)}</span>
                        <h3 class="qa-question">${escapeHtml(q.question)}</h3>
                        <p class="fatwa-summary">${escapeHtml(q.answer.fullText)}</p>
                      </article>`
                    )
                    .join('')
                : `<div class="empty-state">Belum ada jawapan tersenarai.</div>`
            }</div>`
          : `
          <div class="detail-card">
            <div class="detail-section-label">Biografi Ringkas</div>
            <p class="fatwa-summary" style="margin-bottom:16px;">${escapeHtml(scholar.bio)}</p>
            <div class="detail-section-label">Institusi &amp; Kelayakan (Contoh)</div>
            <ul class="dalil-list">
              <li>${escapeHtml(scholar.institution)}</li>
              ${scholar.qualifications.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
            </ul>
            <div class="detail-section-label">Bidang Kepakaran</div>
            <div class="qawaid-tags" style="margin-top:4px;">
              ${scholar.specialties.map((sp) => `<span class="qawaid-pill">${escapeHtml(sp)}</span>`).join('')}
            </div>
          </div>`
      }
    </section>
  `;
}

// =========================================================
// RENDER: PROFIL PENGGUNA, SIMPANAN, PERANAN & MODERASI
// =========================================================
function renderUserProfile() {
  const role = currentRole();
  const savedFatwas = state.fatwas.filter((f) => state.savedFatwaIds.has(f.id));
  const pendingReports = state.reports.filter((r) => r.status === 'pending');

  return `
    <section aria-label="Profil Pengguna & Panel Peranan">
      <div class="profile-hero">
        <div class="profile-banner islamic-pattern"></div>
        <div class="profile-body">
          <div class="avatar-circle lg" style="margin:0 auto;">${escapeHtml(role.avatar)}</div>
          <h1 class="profile-name">${escapeHtml(role.userName)}</h1>
          <p class="profile-title">${escapeHtml(role.permissions)}</p>
          <span class="qawaid-pill">Peranan Aktif: ${escapeHtml(role.name)}</span>

          <div style="margin-top:16px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn-outline-emerald" style="padding:8px 14px;font-size:13px;" data-action="open-scholar" data-id="ustaz-contoh">
              Lihat Contoh Profil Asatizah
            </button>
            <button class="btn-outline-emerald" style="padding:8px 14px;font-size:13px;" data-action="go-splash">
              Skrin Splash / Log Masuk
            </button>
          </div>
        </div>
      </div>

      <div class="detail-card">
        <div class="detail-section-label">Simulasi Peranan Platform (Slide 4)</div>
        <p style="margin:0 0 10px;font-size:13px;color:var(--ink-500);">
          Tukar peranan untuk menguji keupayaan berbeza dalam prototaip Mizan:
        </p>
        <div class="role-grid">
          ${ROLES.map(
            (r) => `
            <button class="role-card ${r.id === state.roleId ? 'active' : ''}" data-action="switch-role" data-role="${r.id}">
              <strong>${escapeHtml(r.name)} ${r.id === state.roleId ? '✓' : ''}</strong>
              <span>${escapeHtml(r.permissions)}</span>
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="tabs-underline">
        <button class="tab-u-btn ${state.profilTab === 'disimpan' ? 'active' : ''}" data-action="set-profil-tab" data-tab="disimpan">
          Disimpan (${savedFatwas.length})
        </button>
        <button class="tab-u-btn ${state.profilTab === 'asatizah' ? 'active' : ''}" data-action="set-profil-tab" data-tab="asatizah">
          Direktori Asatizah (${SCHOLARS.length})
        </button>
        <button class="tab-u-btn ${state.profilTab === 'moderasi' ? 'active' : ''}" data-action="set-profil-tab" data-tab="moderasi">
          Moderasi (${pendingReports.length})
        </button>
      </div>

      ${
        state.profilTab === 'disimpan'
          ? `<div class="card-stack">${
              savedFatwas.length
                ? savedFatwas.map(renderFatwaCard).join('')
                : `<div class="empty-state">Belum ada fatwa disimpan. Klik ikon penanda buku pada mana-mana fatwa.</div>`
            }</div>`
          : state.profilTab === 'asatizah'
          ? `
          <div class="card-stack">
            ${SCHOLARS.map(
              (s) => `
              <button class="qawaid-card" data-action="open-scholar" data-id="${s.id}">
                <span class="avatar-circle">${escapeHtml(s.initials)}</span>
                <div class="qawaid-card-body">
                  <div class="qawaid-card-title" style="display:flex;align-items:center;gap:5px;">
                    <span>${escapeHtml(s.name)}</span>
                    <span class="badge-verified">${icons.verified}</span>
                  </div>
                  <p class="qawaid-card-desc" style="margin-bottom:4px;">${escapeHtml(s.title)}</p>
                  <span class="qawaid-count-pill">${s.opinionsCount} pendapat · ${formatNumber(s.followers)} pengikut</span>
                </div>
                <span style="color:var(--ink-400);">${iconSpan('chevronRight')}</span>
              </button>`
            ).join('')}
          </div>`
          : `
          <div class="card-stack">
            ${
              !role.canModerate
                ? `<div class="adab-banner"><span>Tukar peranan kepada <strong>Moderator</strong> di atas untuk mengambil tindakan ke atas laporan adab perbincangan.</span></div>`
                : ''
            }
            ${
              pendingReports.length
                ? pendingReports
                    .map(
                      (rep) => `
                      <article class="qa-card">
                        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;">
                          <span class="badge badge-status-dimansuhkan">${escapeHtml(rep.reason)}</span>
                          <span style="font-size:12px;color:var(--ink-500);">${escapeHtml(rep.timeAgo)}</span>
                        </div>
                        <div style="font-size:12.5px;color:var(--ink-500);margin-bottom:4px;">Pada fatwa: <strong>${escapeHtml(rep.fatwaTitle)}</strong></div>
                        <div class="qa-answer-box" style="margin-bottom:12px;">
                          <strong style="font-size:13px;">${escapeHtml(rep.commentAuthor)}:</strong>
                          <p style="margin:4px 0 0;font-size:13.5px;">"${escapeHtml(rep.commentText)}"</p>
                        </div>
                        ${
                          role.canModerate
                            ? `
                            <div style="display:flex;gap:8px;">
                              <button class="btn-emerald-sm" data-action="resolve-report" data-id="${rep.id}" data-decision="dismiss">Kekalkan Komen</button>
                              <button class="btn-emerald-sm" style="background:var(--rose-text);" data-action="resolve-report" data-id="${rep.id}" data-decision="remove">Padam &amp; Beri Amaran</button>
                            </div>`
                            : ''
                        }
                      </article>`
                    )
                    .join('')
                : `<div class="empty-state">Semua laporan adab telah selesai disemak. Perbincangan harmoni!</div>`
            }
          </div>`
      }
    </section>
  `;
}

// =========================================================
// RENDER: MAIN SHELL (Topbar, Sidebar, Stage, Right Rail, Bottom Nav)
// =========================================================
function renderMainContent() {
  if (state.selectedScholarId) return renderScholarProfile();
  if (state.selectedFatwaId) return renderFatwaDetail();

  switch (state.tab) {
    case 'halal':
      return renderZonHalal();
    case 'muqaranah':
      return renderMuqaranah();
    case 'tanya':
      return renderTanyaUstaz();
    case 'ilmu':
      return renderPerpustakaanIlmu();
    case 'profil':
      return renderUserProfile();
    case 'utama':
    default:
      return renderUtama();
  }
}

function renderAppShell() {
  const role = currentRole();

  const navItems = [
    { id: 'utama', label: 'Utama', icon: 'home' },
    { id: 'halal', label: 'Zon Halal', icon: 'halal', tag: 'KHAS' },
    { id: 'muqaranah', label: 'Muqaranah', icon: 'scale' },
    { id: 'tanya', label: 'Tanya Ustaz', icon: 'chat' },
    { id: 'ilmu', label: 'Perpustakaan Ilmu', icon: 'book' },
    { id: 'profil', label: 'Profil & Peranan', icon: 'user' }
  ];

  const bottomItems = [
    { id: 'utama', label: 'Utama', icon: 'home' },
    { id: 'muqaranah', label: 'Muqaranah', icon: 'scale' },
    { id: 'tanya', label: 'Tanya', icon: 'chat' },
    { id: 'ilmu', label: 'Ilmu', icon: 'book' },
    { id: 'profil', label: 'Profil', icon: 'user' }
  ];

  return `
    <div class="app-outer">
      <header class="demo-topbar">
        <div class="demo-topbar-left">
          <span class="demo-pill">Prototaip Mizan</span>
          <span class="demo-topbar-text">Semua kandungan ialah data contoh untuk paparan reka bentuk.</span>
        </div>
        <div class="demo-topbar-actions">
          <label for="topbar-role-select" class="hide-on-mobile" style="font-size:12px;color:rgba(255,255,255,0.72);">Peranan:</label>
          <select id="topbar-role-select" class="topbar-select" aria-label="Tukar peranan demo">
            ${ROLES.map(
              (r) => `<option value="${r.id}" ${r.id === state.roleId ? 'selected' : ''}>${escapeHtml(r.name)}</option>`
            ).join('')}
          </select>

          <button class="topbar-btn hide-on-mobile ${state.phonePreview ? 'active' : ''}" data-action="toggle-phone-preview" title="Tukar antara paparan web penuh dan bingkai telefon">
            ${iconSpan(state.phonePreview ? 'monitor' : 'phone', 'icon-sm')}
            <span>${state.phonePreview ? 'Mod Web' : 'Mod Telefon'}</span>
          </button>

          <button class="topbar-btn" data-action="go-splash" title="Kembali ke skrin Splash">
            ${iconSpan('logout', 'icon-sm')}
            <span class="hide-on-mobile">Splash</span>
          </button>
        </div>
      </header>

      <div class="app-shell">
        <aside class="sidebar" aria-label="Navigasi utama">
          <div class="sidebar-brand islamic-pattern">
            <div class="sidebar-logo">${icons.scale}</div>
            <div>
              <h1>Mizan</h1>
              <span>Neraca Fatwa &amp; Ilmiah</span>
            </div>
          </div>

          <nav class="sidebar-nav">
            ${navItems
              .map((item) => {
                const isActive = !state.selectedScholarId && !state.selectedFatwaId && state.tab === item.id;
                return `
                <button class="nav-item ${isActive ? 'active' : ''}" data-action="nav-tab" data-tab="${item.id}">
                  <span class="nav-item-main">
                    ${iconSpan(item.icon)}
                    <span>${item.label}</span>
                  </span>
                  ${item.tag ? `<span class="nav-tag">${item.tag}</span>` : ''}
                </button>`;
              })
              .join('')}
          </nav>

          <div class="sidebar-footer">
            ${
              role.canPublishFatwa
                ? `<button class="sidebar-cta" data-action="open-publish">${iconSpan('plus', 'icon-sm')} Terbit Fatwa / Pendapat</button>`
                : ''
            }
            <button class="sidebar-user" data-action="nav-tab" data-tab="profil" style="width:100%;text-align:left;">
              <span class="avatar-circle">${escapeHtml(role.avatar)}</span>
              <div class="sidebar-user-meta">
                <div class="sidebar-user-name">${escapeHtml(role.userName)}</div>
                <div class="sidebar-user-role">${escapeHtml(role.badge)}</div>
              </div>
            </button>
          </div>
        </aside>

        <main class="main-stage">
          ${renderMainContent()}
        </main>

        <aside class="right-rail" aria-label="Info sampingan">
          <div class="rail-halal-card islamic-pattern">
            <div class="rail-halal-kicker">Pembeza Industri Halal</div>
            <h3>Zon Halal</h3>
            <p>Fatwa produk, ramuan, sembelihan, gelatin, perisa &amp; farmasi dalam satu ruang khas.</p>
            <button class="rail-halal-btn" data-action="nav-tab" data-tab="halal">
              <span>Terokai Zon Halal</span>
              ${iconSpan('chevronRight', 'icon-sm')}
            </button>
          </div>

          <div class="rail-card">
            <h3>Asatizah Disahkan</h3>
            <div class="scholar-mini-list">
              ${SCHOLARS.map(
                (s) => `
                <button class="scholar-mini-row" data-action="open-scholar" data-id="${s.id}">
                  <span class="avatar-circle sm">${escapeHtml(s.initials)}</span>
                  <div class="scholar-mini-info">
                    <div class="scholar-mini-name">
                      <span>${escapeHtml(s.name)}</span>
                      <span class="badge-verified">${icons.verified}</span>
                    </div>
                    <div class="scholar-mini-title">${escapeHtml(s.title)}</div>
                  </div>
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="rail-card">
            <h3>Peraturan Platform</h3>
            <ul class="rules-list">
              <li><span class="rule-dot"></span><span>Sumber dan dalil wajib disertakan bagi setiap terbitan.</span></li>
              <li><span class="rule-dot"></span><span>Adab ikhtilaf: tiada takfir atau serangan peribadi.</span></li>
              <li><span class="rule-dot"></span><span>Sistem laporan dan semakan moderator aktif.</span></li>
            </ul>
          </div>

          <div class="disclaimer-box">
            <strong>Penafian:</strong> Mizan ialah ruang rujukan dan perbincangan ilmiah, bukan pengganti mufti atau pihak berautoriti bagi kes khusus.
          </div>
        </aside>

        <nav class="mobile-bottom-nav" aria-label="Navigasi bawah">
          ${bottomItems
            .map((item) => {
              const isActive = !state.selectedScholarId && !state.selectedFatwaId && state.tab === item.id;
              return `
              <button class="bottom-nav-btn ${isActive ? 'active' : ''}" data-action="nav-tab" data-tab="${item.id}">
                ${iconSpan(item.icon)}
                <span>${item.label}</span>
              </button>`;
            })
            .join('')}
        </nav>
      </div>
    </div>
  `;
}

// =========================================================
// RENDER: MODALS
// =========================================================
function renderModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  if (!state.modal) {
    root.innerHTML = '';
    return;
  }

  let title = '';
  let body = '';

  if (state.modal.type === 'login' || state.modal.type === 'register') {
    const isRegister = state.modal.type === 'register';
    title = isRegister ? 'Daftar Akaun Mizan (Demo)' : 'Log Masuk ke Mizan';
    body = `
      <form id="auth-modal-form">
        ${
          isRegister
            ? `<div class="form-group"><label>Nama Penuh</label><input class="form-input" placeholder="Mohamad Faizul Hazeem" required /></div>`
            : ''
        }
        <div class="form-group">
          <label>E-mel</label>
          <input type="email" class="form-input" value="faizul@mizan.demo" required />
        </div>
        <div class="form-group">
          <label>Kata Laluan</label>
          <input type="password" class="form-input" value="••••••••" required />
        </div>
        <div class="form-group">
          <label>Pilih Peranan Demo</label>
          <select id="auth-role-select" class="form-select">
            ${ROLES.map((r) => `<option value="${r.id}">${escapeHtml(r.name)} — ${escapeHtml(r.permissions)}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn-primary-full" style="margin-top:6px;">
          ${isRegister ? 'Cipta Akaun & Masuk' : 'Log Masuk Sekarang'}
        </button>
      </form>
    `;
  } else if (state.modal.type === 'qawaid') {
    const item = findKnowledgeItem(state.modal.payload);
    if (!item) {
      root.innerHTML = '';
      return;
    }
    const related = state.fatwas.filter((f) => item.relatedFatwaIds.includes(f.id));
    title = item.title;
    body = `
      <div class="arabic-display">${escapeHtml(item.arabic)}</div>
      <div class="ringkasan-box" style="margin-bottom:14px;">
        <div class="detail-section-label">Maksud Ringkas</div>
        <p>${escapeHtml(item.shortDesc)}</p>
      </div>
      <div class="detail-section-label">Huraian</div>
      <p class="fatwa-summary" style="margin-bottom:14px;">${escapeHtml(item.explanation)}</p>
      <div class="detail-section-label">Contoh Aplikasi dalam Fatwa</div>
      <p class="fatwa-summary" style="margin-bottom:16px;">${escapeHtml(item.example)}</p>
      <div class="detail-section-label">Fatwa Berkaitan (${related.length})</div>
      <div class="card-stack" style="gap:8px;">
        ${related
          .map(
            (f) => `
            <button class="qawaid-card" style="padding:12px 14px;" data-action="open-fatwa-from-modal" data-id="${f.id}">
              <div class="qawaid-card-body">
                <div style="font-weight:700;font-size:13.5px;color:var(--ink-900);">${escapeHtml(f.title)}</div>
                <div style="font-size:12px;color:var(--ink-500);">${escapeHtml(f.credibility)} · ${escapeHtml(f.authorName)}</div>
              </div>
              <span style="color:var(--ink-400);">${iconSpan('chevronRight', 'icon-sm')}</span>
            </button>`
          )
          .join('')}
      </div>
    `;
  } else if (state.modal.type === 'publish') {
    title = 'Terbit Fatwa / Pendapat Ilmiah';
    body = `
      <form id="publish-fatwa-form">
        <div class="form-group">
          <label>Tajuk Fatwa / Isu</label>
          <input id="pub-title" class="form-input" placeholder="cth: Hukum Penggunaan Bahan X dalam Produk Halal" required />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group">
            <label>Label Kredibiliti</label>
            <select id="pub-cred" class="form-select">
              <option value="Fatwa Rasmi">Fatwa Rasmi</option>
              <option value="Pendapat Ilmiah">Pendapat Ilmiah</option>
            </select>
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <select id="pub-cat" class="form-select">
              <option value="Halal">Halal</option>
              <option value="Muamalat">Muamalat</option>
              <option value="Ibadah">Ibadah</option>
              <option value="Kontemporari">Kontemporari</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Ringkasan Mudah (2–3 baris bahasa harian)</label>
          <textarea id="pub-summary" class="form-textarea" rows="3" placeholder="Terangkan intipati hukum dalam bahasa mudah difahami orang awam..." required></textarea>
        </div>
        <div class="form-group">
          <label>Dalil &amp; Sandaran (Wajib mengikut peraturan platform)</label>
          <textarea id="pub-dalil" class="form-textarea" rows="2" placeholder="Nas Al-Quran, hadis, keputusan muzakarah atau rujukan kitab fiqh..." required></textarea>
        </div>
        <div class="form-group">
          <label>Kaedah Fiqh Utama</label>
          <select id="pub-qawaid" class="form-select">
            ${KNOWLEDGE_LIBRARY.qawaid.map((q) => `<option value="${q.id}|${escapeHtml(q.title)}">${escapeHtml(q.title)}</option>`).join('')}
          </select>
        </div>
        <button type="submit" class="btn-primary-full" style="margin-top:4px;">Terbitkan ke Suapan Mizan</button>
      </form>
    `;
  } else if (state.modal.type === 'answer') {
    const q = state.questions.find((item) => item.id === state.modal.payload);
    if (!q) {
      root.innerHTML = '';
      return;
    }
    title = 'Jawab Soalan Pengguna';
    body = `
      <div class="ringkasan-box" style="margin-bottom:14px;">
        <div class="detail-section-label">Soalan (${escapeHtml(q.topic)})</div>
        <p>${escapeHtml(q.question)}</p>
      </div>
      <form id="answer-question-form" data-id="${q.id}">
        <div class="form-group">
          <label>Jawapan Ilmiah</label>
          <textarea id="ans-text" class="form-textarea" rows="4" placeholder="Tulis jawapan jelas dan mudah difahami..." required></textarea>
        </div>
        <div class="form-group">
          <label>Dalil &amp; Kaedah Fiqh (Wajib)</label>
          <input id="ans-dalil" class="form-input" placeholder="cth: Kaedah Al-Yaqin la yazulu bil-syak & garis panduan halal" required />
        </div>
        <button type="submit" class="btn-primary-full" style="margin-top:4px;">Hantar Jawapan Disahkan</button>
      </form>
    `;
  } else if (state.modal.type === 'notifications') {
    title = 'Notifikasi Mizan';
    body = `
      <div class="card-stack" style="gap:10px;">
        ${state.notifications
          .map(
            (n) => `
            <button class="qawaid-card" style="padding:13px 15px;align-items:flex-start;" data-action="open-notification" data-id="${n.id}">
              <span class="rule-dot" style="margin-top:6px;background:${n.unread ? 'var(--emerald-700)' : 'var(--cream-300)'};"></span>
              <div class="qawaid-card-body">
                <div style="font-weight:700;font-size:13.5px;color:var(--ink-900);margin-bottom:2px;">${escapeHtml(n.title)}</div>
                <div style="font-size:12.5px;color:var(--ink-500);margin-bottom:4px;">${escapeHtml(n.body)}</div>
                <div style="font-size:11px;color:var(--ink-400);">${escapeHtml(n.timeAgo)}</div>
              </div>
            </button>`
          )
          .join('')}
      </div>
    `;
  }

  root.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal-backdrop">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="modal-header">
          <h3>${escapeHtml(title)}</h3>
          <button class="icon-btn-circle" style="width:34px;height:34px;" data-action="close-modal" aria-label="Tutup">
            ${iconSpan('close', 'icon-sm')}
          </button>
        </div>
        <div class="modal-body">${body}</div>
      </div>
    </div>
  `;
}

// =========================================================
// MASTER RENDER
// =========================================================
function render() {
  document.body.classList.toggle('phone-preview-mode', state.screen === 'app' && state.phonePreview);

  const appEl = document.getElementById('app');
  if (state.screen === 'splash') {
    appEl.innerHTML = renderSplash();
  } else {
    appEl.innerHTML = renderAppShell();
  }
  renderModal();
}

// =========================================================
// EVENT DELEGATION
// =========================================================
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  // Avoid closing modal when clicking inside modal-card
  if (action === 'close-modal-backdrop') {
    if (e.target !== target) return;
    state.modal = null;
    renderModal();
    return;
  }

  switch (action) {
    case 'open-login':
      state.modal = { type: 'login' };
      renderModal();
      break;
    case 'open-register':
      state.modal = { type: 'register' };
      renderModal();
      break;
    case 'close-modal':
      state.modal = null;
      renderModal();
      break;
    case 'enter-guest':
      state.roleId = 'pengguna';
      state.screen = 'app';
      render();
      showToast('Selamat datang ke Mizan sebagai Tetamu.');
      break;
    case 'enter-role':
      state.roleId = target.dataset.role;
      state.screen = 'app';
      render();
      showToast(`Log masuk demo sebagai ${currentRole().name}.`);
      break;
    case 'go-splash':
      state.screen = 'splash';
      state.selectedFatwaId = null;
      state.selectedScholarId = null;
      render();
      break;
    case 'toggle-phone-preview':
      state.phonePreview = !state.phonePreview;
      render();
      break;
    case 'nav-tab':
      state.tab = target.dataset.tab;
      state.selectedFatwaId = null;
      state.selectedScholarId = null;
      state.showStatusHistory = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'set-category':
      state.selectedCategory = target.dataset.category;
      render();
      break;
    case 'set-credibility':
      state.selectedCredibility = target.dataset.cred;
      render();
      break;
    case 'reset-filters':
      state.searchQuery = '';
      state.selectedCategory = 'Semua';
      state.selectedCredibility = 'Semua';
      render();
      break;
    case 'open-fatwa':
      state.selectedFatwaId = target.dataset.id;
      state.selectedScholarId = null;
      state.showStatusHistory = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'open-fatwa-from-modal':
      state.modal = null;
      state.selectedFatwaId = target.dataset.id;
      state.selectedScholarId = null;
      state.showStatusHistory = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'close-fatwa':
      state.selectedFatwaId = null;
      state.showStatusHistory = false;
      render();
      break;
    case 'toggle-history':
      state.showStatusHistory = !state.showStatusHistory;
      render();
      break;
    case 'toggle-bookmark': {
      const id = target.dataset.id;
      if (state.savedFatwaIds.has(id)) {
        state.savedFatwaIds.delete(id);
        showToast('Dikeluarkan daripada senarai disimpan.');
      } else {
        state.savedFatwaIds.add(id);
        showToast('Fatwa disimpan ke Profil anda.');
      }
      render();
      break;
    }
    case 'share-fatwa':
      showToast('Pautan rujukan fatwa disalin untuk perkongsian.');
      break;
    case 'open-scholar':
      state.selectedScholarId = target.dataset.id;
      state.scholarTab = 'pendapat';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'close-scholar':
      state.selectedScholarId = null;
      render();
      break;
    case 'set-scholar-tab':
      state.scholarTab = target.dataset.tab;
      render();
      break;
    case 'toggle-follow': {
      const sid = target.dataset.id;
      if (state.followedScholarIds.has(sid)) {
        state.followedScholarIds.delete(sid);
        showToast('Berhenti mengikuti asatizah.');
      } else {
        state.followedScholarIds.add(sid);
        showToast('Anda kini mengikuti kemas kini asatizah ini.');
      }
      render();
      break;
    }
    case 'open-muqaranah-issue':
      state.selectedMuqaranahId = target.dataset.id || 'muq-etanol';
      state.selectedFatwaId = null;
      state.selectedScholarId = null;
      state.tab = 'muqaranah';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'select-muqaranah':
      state.selectedMuqaranahId = target.dataset.id;
      render();
      break;
    case 'set-muq-view':
      state.muqaranahView = target.dataset.view;
      render();
      break;
    case 'set-ask-topic':
      state.askTopic = target.dataset.topic;
      render();
      break;
    case 'set-tanya-tab':
      state.tanyaTab = target.dataset.tab;
      render();
      break;
    case 'toggle-qa-expand': {
      const qid = target.dataset.id;
      if (state.expandedQuestionIds.has(qid)) state.expandedQuestionIds.delete(qid);
      else state.expandedQuestionIds.add(qid);
      render();
      break;
    }
    case 'open-answer-modal':
      state.modal = { type: 'answer', payload: target.dataset.id };
      renderModal();
      break;
    case 'set-ilmu-tab':
      state.ilmuTab = target.dataset.tab;
      render();
      break;
    case 'open-qawaid':
      state.modal = { type: 'qawaid', payload: target.dataset.id };
      renderModal();
      break;
    case 'toggle-halal-cat':
      state.halalCategory = state.halalCategory === target.dataset.id ? null : target.dataset.id;
      render();
      break;
    case 'quick-halal-search':
      state.halalSearch = target.dataset.term || '';
      render();
      break;
    case 'reset-halal':
      state.halalCategory = null;
      state.halalSearch = '';
      render();
      break;
    case 'switch-role':
      state.roleId = target.dataset.role;
      render();
      showToast(`Peranan ditukar kepada ${currentRole().name}.`);
      break;
    case 'set-profil-tab':
      state.profilTab = target.dataset.tab;
      render();
      break;
    case 'open-publish':
      state.modal = { type: 'publish' };
      renderModal();
      break;
    case 'open-notifications':
      state.notifications.forEach((n) => (n.unread = false));
      state.modal = { type: 'notifications' };
      render();
      break;
    case 'open-notification': {
      const notif = state.notifications.find((n) => n.id === target.dataset.id);
      state.modal = null;
      if (notif?.targetFatwaId) {
        state.selectedFatwaId = notif.targetFatwaId;
      } else if (notif?.targetTab) {
        state.tab = notif.targetTab;
        state.selectedFatwaId = null;
      }
      render();
      break;
    }
    case 'like-comment': {
      const cid = target.dataset.id;
      if (state.likedCommentIds.has(cid)) state.likedCommentIds.delete(cid);
      else state.likedCommentIds.add(cid);
      render();
      break;
    }
    case 'report-comment': {
      const fatwa = state.fatwas.find((f) => f.id === target.dataset.fatwa);
      const comment = fatwa?.comments.find((c) => c.id === target.dataset.id);
      if (comment && !comment.reported) {
        comment.reported = true;
        state.reports.unshift({
          id: 'rep-' + Date.now(),
          fatwaTitle: fatwa.title,
          commentAuthor: comment.authorName,
          commentText: comment.body,
          reason: 'Laporan pengguna · Semakan Adab Ikhtilaf',
          timeAgo: 'Baru sebentar',
          status: 'pending'
        });
        render();
        showToast('Laporan dihantar ke Panel Moderasi.');
      }
      break;
    }
    case 'resolve-report': {
      const rep = state.reports.find((r) => r.id === target.dataset.id);
      if (rep) {
        rep.status = target.dataset.decision === 'remove' ? 'removed' : 'dismissed';
        render();
        showToast(
          target.dataset.decision === 'remove'
            ? 'Komen dipadam dan amaran adab direkodkan.'
            : 'Laporan ditutup — komen dikekalkan.'
        );
      }
      break;
    }
  }
});

// Live search & select handlers without breaking typing focus
document.addEventListener('input', (e) => {
  if (e.target.id === 'feed-search-input') {
    state.searchQuery = e.target.value;
    const container = document.getElementById('feed-results-container');
    if (container) container.innerHTML = renderFeedListHtml();
  } else if (e.target.id === 'halal-search-input') {
    state.halalSearch = e.target.value;
    const container = document.getElementById('halal-results-container');
    if (container) container.innerHTML = renderHalalListHtml();
  } else if (e.target.id === 'ask-textarea') {
    state.askDraft = e.target.value;
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'topbar-role-select') {
    state.roleId = e.target.value;
    render();
    showToast(`Peranan ditukar kepada ${currentRole().name}.`);
  }
});

// Form submissions
document.addEventListener('submit', (e) => {
  if (e.target.id === 'auth-modal-form') {
    e.preventDefault();
    const roleSelect = document.getElementById('auth-role-select');
    if (roleSelect) state.roleId = roleSelect.value;
    state.modal = null;
    state.screen = 'app';
    render();
    showToast(`Selamat datang, ${currentRole().userName}!`);
  } else if (e.target.id === 'comment-form') {
    e.preventDefault();
    const fatwa = state.fatwas.find((f) => f.id === state.selectedFatwaId);
    const bodyInput = document.getElementById('comment-body-input');
    const dalilInput = document.getElementById('comment-dalil-input');
    const counterCheck = document.getElementById('comment-counter-check');
    const text = bodyInput?.value.trim();
    if (!fatwa || !text) return;

    const role = currentRole();
    fatwa.comments.unshift({
      id: 'c-' + Date.now(),
      authorName: role.userName,
      authorInitials: role.avatar,
      roleBadge: role.badge,
      isCounterOpinion: Boolean(counterCheck?.checked),
      timeAgo: 'Baru sebentar',
      body: text,
      dalilNote: dalilInput?.value.trim() || '',
      likes: 0,
      reported: false
    });
    render();
    showToast('Ulasan anda telah diterbitkan.');
  } else if (e.target.id === 'ask-form') {
    e.preventDefault();
    const text = state.askDraft.trim();
    if (!text) return;
    const role = currentRole();
    state.questions.unshift({
      id: 'q-' + Date.now(),
      topic: state.askTopic,
      question: text,
      askedBy: role.userName,
      timeAgo: 'Baru sebentar',
      status: 'pending',
      isMine: true,
      answer: null
    });
    state.askDraft = '';
    state.tanyaTab = 'saya';
    render();
    showToast('Soalan anda telah dihantar kepada panel asatizah!');
  } else if (e.target.id === 'publish-fatwa-form') {
    e.preventDefault();
    const title = document.getElementById('pub-title').value.trim();
    const credibility = document.getElementById('pub-cred').value;
    const category = document.getElementById('pub-cat').value;
    const summary = document.getElementById('pub-summary').value.trim();
    const dalil = document.getElementById('pub-dalil').value.trim();
    const [qId, qLabel] = document.getElementById('pub-qawaid').value.split('|');

    const role = currentRole();
    const newFatwa = {
      id: 'fatwa-' + Date.now(),
      credibility,
      status: 'Terpakai',
      timeAgo: 'Baru sebentar',
      dateLabel: '28 Nov 2026',
      reference: 'Rujukan CTH/2026/NEW',
      category,
      halalZoneId: category === 'Halal' ? 'alkohol-etanol' : null,
      title,
      authorId: 'jawatankuasa-fatwa',
      authorName: role.userName,
      authorInitials: role.avatar,
      authorVerified: true,
      summary,
      easySummary: summary,
      dalil: [dalil],
      qawaidIds: [qId],
      qawaidLabels: [qLabel],
      muqaranahId: 'muq-etanol',
      viewsCount: 2,
      statusHistory: [{ date: '28 Nov 2026', status: 'Terpakai', note: 'Diterbitkan secara langsung dalam prototaip.' }],
      comments: []
    };

    state.fatwas.unshift(newFatwa);
    state.modal = null;
    state.tab = 'utama';
    state.selectedCategory = 'Semua';
    state.selectedCredibility = 'Semua';
    state.selectedFatwaId = null;
    render();
    showToast('Fatwa baharu berjaya diterbitkan!');
  } else if (e.target.id === 'answer-question-form') {
    e.preventDefault();
    const qid = e.target.dataset.id;
    const q = state.questions.find((item) => item.id === qid);
    const ansText = document.getElementById('ans-text').value.trim();
    const ansDalil = document.getElementById('ans-dalil').value.trim();
    if (!q || !ansText) return;

    const role = currentRole();
    q.status = 'answered';
    q.answer = {
      scholarId: 'ustaz-contoh',
      scholarName: role.userName,
      scholarInitials: role.avatar,
      badge: role.badge,
      preview: ansText.length > 130 ? ansText.slice(0, 128) + '...' : ansText,
      fullText: ansText,
      dalil: ansDalil,
      qawaidLabel: 'Al-Yaqin la yazulu bil-syak'
    };
    state.modal = null;
    state.tanyaTab = 'terjawab';
    render();
    showToast('Jawapan disahkan telah diterbitkan!');
  }
});

// Keyboard Escape closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.modal) {
    state.modal = null;
    renderModal();
  }
});

// Boot
render();
