/* ============================================================
   Portfolio – Main JS
   Reads data.json and renders all sections dynamically
   ============================================================ */

let DATA = null;

// ── Bootstrap ────────────────────────────────────────────────
async function init() {
  try {
    const res = await fetch('./data.json');
    DATA = await res.json();
    render();
    initNav();
    initTicker();
    initFilters();
    initScrollReveal();
  } catch (e) {
    console.error('Không tải được data.json:', e);
  }
}

// ── Render all sections ───────────────────────────────────────
function render() {
  renderHero();
  renderAbout();
  renderAchievements();
  renderProjects();
  renderSkills();
  renderContact();
  renderFooter();
}

// ── Hero ─────────────────────────────────────────────────────
function renderHero() {
  const p = DATA.profile;
  const names = p.full_name.split(' ');
  const lastName = names.pop();
  const firstName = names.join(' ');

  document.getElementById('hero-name').innerHTML =
    `${firstName} <span>${lastName}</span>`;
  document.getElementById('hero-title').textContent = p.title;
  document.getElementById('hero-bio').textContent = p.bio_short;

  // Stats
  const highlights = DATA.achievements.filter(a => a.highlight).length;
  const activeProj = DATA.projects.filter(p => p.status === 'active').length;
  const researchCount = DATA.achievements.filter(a => a.type === 'research').length;

  document.getElementById('stat-achievements').textContent = DATA.achievements.length + '+';
  document.getElementById('stat-projects').textContent = activeProj;
  document.getElementById('stat-research').textContent = researchCount;

  // CTA email
  const ctaEmail = document.getElementById('cta-email');
  if (ctaEmail && p.email_public) ctaEmail.href = `mailto:${p.email_public}`;
  const emailDisplay = document.getElementById('contact-email-btn');
  if (emailDisplay) emailDisplay.href = `mailto:${p.email}`;
}

// ── About ─────────────────────────────────────────────────────
function renderAbout() {
  const p = DATA.profile;
  const edu = DATA.education[0];

  document.getElementById('about-bio').textContent = p.bio_long;

  const metaEl = document.getElementById('about-meta');
  const items = [
    { icon: '🎓', key: 'Trường', val: p.institution },
    { icon: '📚', key: 'Chuyên ngành', val: `${edu.degree} (${edu.program_code})` },
    { icon: '📍', key: 'Địa điểm', val: p.location },
    { icon: '📧', key: 'Email', val: p.email || 'Liên hệ qua form' },
    { icon: '⚡', key: 'Trạng thái', val: 'Đang tìm kiếm cơ hội thực tập / hợp tác' },
  ];

  metaEl.innerHTML = items.map(i => `
    <div class="meta-row reveal">
      <div class="meta-icon">${i.icon}</div>
      <div>
        <div class="meta-key">${i.key}</div>
        <div class="meta-val">${i.val}</div>
      </div>
    </div>
  `).join('');
}

// ── Achievements ──────────────────────────────────────────────
const TYPE_ICONS = {
  research: '🔬',
  award: '🏆',
  leadership: '🎯',
  extracurricular: '📢',
  volunteer: '🤝',
};

function renderAchievements() {
  const container = document.getElementById('ach-grid');
  container.innerHTML = DATA.achievements.map(a => `
    <div class="ach-card ${a.highlight ? 'highlight' : ''} reveal" data-type="${a.type}">
      <div class="ach-icon">${TYPE_ICONS[a.type] || '📌'}</div>
      <div class="ach-body">
        <div class="ach-meta">
          <span class="ach-category">${a.category}</span>
          <span class="ach-year">${a.year}</span>
          <span class="ach-status ${a.status}">${a.status === 'ongoing' ? 'Đang diễn ra' : 'Hoàn thành'}</span>
        </div>
        <div class="ach-title">${a.title}</div>
        ${a.subtitle ? `<div class="ach-subtitle">${a.subtitle}</div>` : ''}
        <div class="ach-desc">${a.description}</div>
        ${a.tags?.length ? `
          <div class="ach-tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        ` : ''}
      </div>
    </div>
  `).join('');
}

// ── Filter buttons ────────────────────────────────────────────
function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.filter;
      document.querySelectorAll('.ach-card').forEach(card => {
        card.style.display = (type === 'all' || card.dataset.type === type) ? '' : 'none';
      });
    });
  });
}

// ── Projects ──────────────────────────────────────────────────
function renderProjects() {
  const container = document.getElementById('proj-grid');
  container.innerHTML = DATA.projects.map(p => `
    <div class="proj-card reveal">
      <div class="proj-status ${p.status}">
        ${p.status === 'active' ? 'Đang triển khai' : 'Hoàn thành'}
      </div>
      <div class="proj-name">${p.name}</div>
      <div class="proj-desc">${p.description}</div>
      <div class="ach-tags">${(p.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </div>
  `).join('');
}

// ── Skills ────────────────────────────────────────────────────
const LEVEL_VN = { advanced: 'Thành thạo', intermediate: 'Tốt', native: 'Bản ngữ' };

function renderSkills() {
  // Technical
  document.getElementById('skills-technical').innerHTML =
    DATA.skills.technical.map(s => `
      <div class="skill-item">
        <span class="skill-name">${s.name}</span>
        <span class="skill-level ${s.level}">${LEVEL_VN[s.level]}</span>
      </div>
    `).join('');

  // Finance
  document.getElementById('skills-finance').innerHTML =
    DATA.skills.finance.map(s => `<div class="skill-chip">${s}</div>`).join('');

  // Languages
  document.getElementById('skills-lang').innerHTML =
    DATA.skills.languages.map(l => `
      <div class="skill-item">
        <span class="skill-name">${l.name}</span>
        <span class="skill-level ${l.level}">${LEVEL_VN[l.level] || l.level}</span>
      </div>
    `).join('');
}

// ── Contact ───────────────────────────────────────────────────
function renderContact() {
  const p = DATA.profile;
  const c = DATA.contact;

  const emailBtn = document.getElementById('email-cta');
  if (emailBtn) emailBtn.href = `mailto:${c.email_public || p.email}`;

  // Available for chips
  const chipsEl = document.getElementById('contact-chips');
  if (chipsEl && c.available_for) {
    chipsEl.innerHTML = c.available_for.map(v => `<span class="contact-chip">${v}</span>`).join('');
  }

  // Social links
  const socialEl = document.getElementById('social-row');
  if (socialEl && p.social_links) {
    const links = [
      { key: 'linkedin', icon: '🔗', label: 'LinkedIn' },
      { key: 'github',   icon: '💻', label: 'GitHub' },
      { key: 'facebook', icon: '📘', label: 'Facebook' },
    ].filter(l => p.social_links[l.key]);
    socialEl.innerHTML = links.map(l => `
      <a href="${p.social_links[l.key]}" target="_blank" rel="noopener" class="social-link">
        ${l.icon} ${l.label}
      </a>
    `).join('');
  }
}

// ── Footer ────────────────────────────────────────────────────
function renderFooter() {
  const p = DATA.profile;
  const year = new Date().getFullYear();
  document.getElementById('footer-text').innerHTML =
    `© ${year} <span>${p.full_name}</span>. Được xây dựng với ☕ tại TP. HCM.`;
}

// ── Ticker Tape ───────────────────────────────────────────────
function initTicker() {
  const items = [
    { label: 'NIM BIDV',    val: '3.24%',  cls: 'val-up' },
    { label: 'NIM VCB',     val: '3.41%',  cls: 'val-up' },
    { label: 'NIM TCB',     val: '4.28%',  cls: 'val-up' },
    { label: 'ROE HBB',     val: '18.5%',  cls: 'val-up' },
    { label: 'CAR VN avg',  val: '12.3%',  cls: 'val-neutral' },
    { label: 'NPL toàn ngành', val: '1.92%', cls: 'val-neutral' },
    { label: 'LDR VCB',     val: '78.6%',  cls: 'val-neutral' },
    { label: 'NIM MBB',     val: '4.01%',  cls: 'val-up' },
    { label: 'GDP VN 2024', val: '+7.09%', cls: 'val-up' },
    { label: 'Lạm phát',    val: '3.63%',  cls: 'val-neutral' },
    { label: 'Lãi suất TCV',val: '4.50%',  cls: 'val-neutral' },
    { label: 'VN-Index',    val: '1,285',  cls: 'val-up' },
  ];

  const html = items.map(i => `
    <span class="ticker-item">
      <span class="label">${i.label}</span>
      <span class="${i.cls}">${i.val}</span>
    </span>
    <span class="ticker-dot">·</span>
  `).join('');

  // Duplicate for infinite scroll
  const track = document.getElementById('ticker-track');
  track.innerHTML = html + html;
}

// ── Sticky Nav ────────────────────────────────────────────────
function initNav() {
  const nav = document.getElementById('main-nav');
  const links = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);

    // Active link highlight
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

// ── Scroll Reveal ─────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Re-observe after dynamic render
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
  }, 100);
}

document.addEventListener('DOMContentLoaded', init);
