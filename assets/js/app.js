(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatLKR(n) {
    return 'LKR ' + Number(n || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  // ---- Mobile Menu + Escape Key ----
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (menuIconOpen) menuIconOpen.style.display = open ? 'none' : 'block';
    if (menuIconClose) menuIconClose.style.display = open ? 'block' : 'none';
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      setMobileMenu(!isOpen);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });
  }

  // ---- Portfolio, Partners, Project Detail & Developer Profile (from CURTISS_DATA) ----
  const DATA = window.CURTISS_DATA || { DEVELOPERS: {}, PARTNERS: [], PROJECTS: [] };
  const PROJECTS = DATA.PROJECTS || [];
  const DEVELOPERS = DATA.DEVELOPERS || {};
  const PARTNERS = DATA.PARTNERS || [];

  function buildProjectCardHtml(p) {
    const dev = DEVELOPERS[p.developerId] || { name: 'Curtiss', id: p.developerId };
    const isDark = Boolean(p.featured);
    const cardCls = isDark ? 'card card-lift card-dark project-card-link' : 'card card-lift project-card-link';
    const tagCls = isDark ? 'card-tag card-tag-dark' : 'card-tag';
    const textStyle = isDark ? 'color:#d4d4d4;' : 'color:#525252;';
    const metricStyle = isDark ? 'color:#a3a3a3;' : 'color:#737373;';
    const borderStyle = isDark ? 'border-color:#262626;' : '';
    const logoHtml = p.logo
      ? `<img src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.title)} logo" class="project-logo-badge" loading="lazy">`
      : `<span class="mono-num" style="font-size:0.7rem;font-weight:700;${metricStyle}">${escapeHtml(p.metric)}</span>`;

    return `
      <a href="project.html?slug=${encodeURIComponent(p.slug)}" class="${cardCls}">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;min-height:36px;">
            <span class="${tagCls}">${escapeHtml(p.categoryLabel)}</span>
            ${logoHtml}
          </div>
          <h3 style="font-size:1.25rem;font-weight:800;letter-spacing:-0.02em;margin:1rem 0 0;">${escapeHtml(p.title)}</h3>
          <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.55;${textStyle}">${escapeHtml(p.shortDesc)}</p>
          <div class="preview-frame mono-num">
            <div class="preview-dots">
              <span class="preview-dot"></span><span class="preview-dot"></span><span class="preview-dot"></span>
            </div>
            ${p.miniPreview}
          </div>
        </div>
        <div class="card-footer-link" style="${borderStyle}">
          <span>View Project Details →</span>
          <span style="font-size:0.75rem;font-weight:600;${metricStyle}">By ${escapeHtml(dev.name)}</span>
        </div>
      </a>
    `;
  }

  const portfolioGrid = document.getElementById('portfolioGrid');
  const portfolioFilters = document.getElementById('portfolioFilters');

  function renderPortfolio(filter) {
    if (!portfolioGrid) return;
    const items = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.filterGroup === filter);
    portfolioGrid.innerHTML = items.map(buildProjectCardHtml).join('');
  }

  if (portfolioGrid && portfolioFilters) {
    renderPortfolio('all');
    portfolioFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      portfolioFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.getAttribute('data-filter'));
    });
  }

  // ---- Partners Strip (index.html) ----
  const partnersGrid = document.getElementById('partnersGrid');
  if (partnersGrid && PARTNERS.length) {
    partnersGrid.innerHTML = PARTNERS.map(partner => `
      <div class="partner-logo-card" title="${escapeHtml(partner.name)}">
        <img src="${escapeHtml(partner.logo)}" alt="${escapeHtml(partner.name)}" loading="lazy">
      </div>
    `).join('');
  }

  // ---- Project Detail Page (project.html) ----
  const projectDetailRoot = document.getElementById('projectDetailRoot');
  if (projectDetailRoot && PROJECTS.length) {
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/\/projects\/([a-zA-Z0-9-]+)/);
    const slug = params.get('slug') || (pathMatch ? pathMatch[1] : '') || PROJECTS[0].slug;
    const p = PROJECTS.find(item => item.slug === slug) || PROJECTS[0];
    const dev = DEVELOPERS[p.developerId] || DEVELOPERS['susara-senarathne'];

    document.title = `${p.title} — Curtiss Software Solutions`;

    const waText = `Hi Curtiss, I'm interested in a solution similar to ${p.title}.`;
    const liveBtnHtml = p.url
      ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">Visit Live Site ↗</a>`
      : '';
    const logoHeaderHtml = p.logo
      ? `<div style="margin-bottom:1.5rem;"><img src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.title)}" style="max-height:64px;max-width:200px;object-fit:contain;"></div>`
      : '';

    projectDetailRoot.innerHTML = `
      <section class="hero-pad">
        <div class="container">
          <a href="index.html#home-work" class="breadcrumb">← Back to Portfolio</a>
          <div class="grid-12" style="align-items:start;">
            <div class="col-span-7">
              ${logoHeaderHtml}
              <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:1rem;">
                <span class="card-tag" style="background:#000;color:#fff;border-color:#000;">${escapeHtml(p.categoryLabel)}</span>
                <span class="mono-num" style="font-size:0.75rem;font-weight:700;color:var(--subtle);">${escapeHtml(p.metric)}</span>
              </div>
              <h1 class="display-tight" style="font-size:clamp(2.4rem,5vw,4.25rem);">${escapeHtml(p.title)}</h1>
              <p class="hero-sub" style="margin-top:1.5rem;">${escapeHtml(p.overview)}</p>
              <div class="hero-actions">
                ${liveBtnHtml}
                <a href="https://wa.me/94707082300?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn ${p.url ? 'btn-outline' : 'btn-primary'} btn-lg">
                  Request Similar Solution on WhatsApp ↗
                </a>
              </div>
            </div>
            <div class="col-span-5">
              <div class="card card-featured card-surface" style="padding:2rem;">
                <div class="eyebrow" style="margin-bottom:0.75rem;">System Preview</div>
                <div class="preview-frame mono-num" style="margin-top:0;background:#ffffff;padding:1.25rem;">
                  <div class="preview-dots">
                    <span class="preview-dot"></span><span class="preview-dot"></span><span class="preview-dot"></span>
                  </div>
                  ${p.miniPreview}
                </div>
                <div style="margin-top:1.75rem;padding-top:1.5rem;border-top:1px solid var(--line-dark);">
                  <div class="eyebrow" style="margin-bottom:0.75rem;">Key Highlights</div>
                  <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.625rem;font-size:0.875rem;color:#262626;">
                    ${p.highlights.map(h => `<li style="display:flex;gap:0.5rem;"><strong style="color:#000;">✓</strong><span>${escapeHtml(h)}</span></li>`).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-pad bg-surface" style="border-bottom:0;">
        <div class="container">
          <div class="card card-featured" style="padding:2.25rem;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;">
            <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
              <div class="dev-avatar">${escapeHtml(dev.initials)}</div>
              <div>
                <div class="eyebrow" style="margin-bottom:0.25rem;">Developer Attribution</div>
                <h2 class="heading-tight" style="font-size:1.5rem;margin:0;">Developed by ${escapeHtml(dev.name)}</h2>
                <p style="margin:0.35rem 0 0;font-size:0.875rem;color:var(--muted);max-width:36rem;">${escapeHtml(dev.role)} · ${escapeHtml(dev.location)}</p>
              </div>
            </div>
            <a href="developer.html?id=${encodeURIComponent(dev.id)}" class="btn btn-primary">
              Visit Developer Profile →
            </a>
          </div>
        </div>
      </section>
    `;
  }

  // ---- Developer Profile Page (developer.html) ----
  const developerProfileRoot = document.getElementById('developerProfileRoot');
  if (developerProfileRoot) {
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/\/developers\/([a-zA-Z0-9-]+)/);
    const devId = params.get('id') || (pathMatch ? pathMatch[1] : '') || 'susara-senarathne';
    const dev = DEVELOPERS[devId] || DEVELOPERS['susara-senarathne'];
    const devProjects = PROJECTS.filter(p => p.developerId === dev.id);

    document.title = `${dev.name} — Developer Profile | Curtiss.`;

    developerProfileRoot.innerHTML = `
      <section class="hero-pad">
        <div class="container">
          <a href="index.html#home-work" class="breadcrumb">← Back to Portfolio</a>
          <div class="grid-12" style="align-items:start;">
            <div class="col-span-8">
              <div style="display:flex;align-items:center;gap:1.25rem;margin-bottom:1.5rem;flex-wrap:wrap;">
                <div class="dev-avatar">${escapeHtml(dev.initials)}</div>
                <div>
                  <p class="eyebrow" style="margin-bottom:0.25rem;">${escapeHtml(dev.role)}</p>
                  <h1 class="display-tight" style="font-size:clamp(2.25rem,5vw,4rem);">${escapeHtml(dev.name)}</h1>
                </div>
              </div>
              <p class="hero-sub" style="margin-top:0.5rem;">${escapeHtml(dev.bio)}</p>
              <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.5rem;">
                ${dev.skills.map(s => `<span class="card-tag">${escapeHtml(s)}</span>`).join('')}
              </div>
              <div class="hero-actions" style="margin-top:2rem;">
                ${dev.socials.map((s, idx) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn ${idx === 0 ? 'btn-primary' : 'btn-outline'}">${escapeHtml(s.label)}</a>`).join('')}
              </div>
            </div>
            <div class="col-span-4 hero-aside">
              <div class="eyebrow" style="margin-bottom:0.5rem;">Location</div>
              <div style="font-weight:700;margin-bottom:1.5rem;">${escapeHtml(dev.location)}</div>
              <div style="padding-top:1.5rem;border-top:1px solid var(--line);">
                <div class="mono-num" style="font-size:2.5rem;font-weight:900;letter-spacing:-0.03em;">${devProjects.length}</div>
                <div style="font-size:0.75rem;color:var(--subtle);margin-top:0.25rem;">Published portfolio projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-pad bg-surface" style="border-bottom:0;">
        <div class="container">
          <p class="eyebrow">Portfolio</p>
          <h2 class="heading-tight section-title" style="margin-bottom:2rem;">Projects by ${escapeHtml(dev.name)}</h2>
          <div class="grid-3">
            ${devProjects.map(buildProjectCardHtml).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ---- FAQ Accordion ----
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('open', !expanded);
    });
  });

  // ---- Inquiry Form (WhatsApp + Email) ----
  const inquiryForm = document.getElementById('whatsappInquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const biz = document.getElementById('inqBusiness').value.trim();
      const service = document.getElementById('inqService').value;
      const details = document.getElementById('inqDetails').value.trim();
      let msg = `Hi Curtiss, I'm interested in: ${service}.`;
      if (biz) msg += `\nBusiness: ${biz}`;
      if (details) msg += `\nDetails: ${details}`;
      const url = `https://wa.me/94707082300?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    const emailBtn = document.getElementById('emailInquiryBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        const biz = document.getElementById('inqBusiness').value.trim();
        const service = document.getElementById('inqService').value;
        const details = document.getElementById('inqDetails').value.trim();
        const subject = `Project Inquiry: ${service}${biz ? ' — ' + biz : ''}`;
        let body = `Hi Curtiss Team,\n\nI'm interested in: ${service}.`;
        if (biz) body += `\nBusiness Name: ${biz}`;
        if (details) body += `\nRequirements:\n${details}`;
        window.location.href = `mailto:trycurtiss@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }
  }

  // ---- Live CurtissPOS Embed & Scroll-to-Fullscreen Showcase (pos.html) ----
  const realPosFrame = document.getElementById('realPosFrame');
  const realPosPlaceholder = document.getElementById('realPosPlaceholder');
  function loadRealPosIframe() {
    if (!realPosFrame) return;
    if (!realPosFrame.getAttribute('src')) {
      realPosFrame.setAttribute('src', '../CurtissPOS%20Demo/POS/pos.php');
    }
    if (realPosPlaceholder) realPosPlaceholder.style.display = 'none';
    realPosFrame.style.display = 'block';
  }
  const loadRealPosBtn = document.getElementById('loadRealPosBtn');
  const loadRealPosBtn2 = document.getElementById('loadRealPosBtn2');
  if (loadRealPosBtn) loadRealPosBtn.addEventListener('click', loadRealPosIframe);
  if (loadRealPosBtn2) loadRealPosBtn2.addEventListener('click', loadRealPosIframe);

  // ---- Site-wide Google Demo User (localStorage) ----
  const GOOGLE_CLIENT_ID = '463635801469-mfavpg13r27mlusgvpjk3u95fsqtoj9f.apps.googleusercontent.com';
  let gisInitialized = false;
  let onAuthUnlockCallbacks = [];

  function getDemoUser() {
    try {
      const raw = localStorage.getItem('curtiss_demo_user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function decodeJwtPayload(token) {
    const part = token.split('.')[1];
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(base64).split('').map(c =>
      '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    ).join(''));
    return JSON.parse(json);
  }

  function renderGisButtonInto(containerEl, noticeEl) {
    if (!containerEl) return;
    if (window.google && window.google.accounts && window.google.accounts.id) {
      if (!gisInitialized) {
        gisInitialized = true;
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: function (response) {
            try {
              const payload = decodeJwtPayload(response.credential);
              localStorage.setItem('curtiss_demo_user', JSON.stringify({
                name: payload.name || payload.email,
                email: payload.email || ''
              }));
              renderHeaderAuth();
              closeSiteAuthModal();
              onAuthUnlockCallbacks.forEach(fn => fn());
            } catch (err) {
              if (noticeEl) {
                noticeEl.style.display = 'block';
                noticeEl.textContent = 'Google sign-in failed. Please try again.';
              }
            }
          }
        });
      }
      containerEl.innerHTML = '';
      window.google.accounts.id.renderButton(containerEl, {
        theme: 'outline',
        size: 'large',
        type: 'standard',
        shape: 'rectangular',
        text: 'signin_with',
        width: 280
      });
    } else {
      setTimeout(() => renderGisButtonInto(containerEl, noticeEl), 300);
    }
  }

  function closeSiteAuthModal() {
    const modal = document.getElementById('siteAuthModal');
    if (modal) modal.classList.remove('open');
  }

  function openSiteAuthModal() {
    let modal = document.getElementById('siteAuthModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'siteAuthModal';
      modal.className = 'modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal-box" style="max-width:26rem;text-align:center;padding:2rem;">
          <div class="badge-live" style="margin-bottom:0.875rem;"><span class="dot-live"></span>Curtiss Account</div>
          <h3 class="heading-tight" style="font-size:1.5rem;margin:0 0 0.5rem;">Sign in to Curtiss.</h3>
          <p style="font-size:0.875rem;color:#525252;margin:0 0 1.5rem;line-height:1.55;">
            Sign in with Google to access live interactive demos across the site.
          </p>
          <div id="siteModalGisBtn" style="display:flex;justify-content:center;min-height:44px;"></div>
          <button type="button" id="siteModalCloseBtn" style="margin-top:1.25rem;background:none;border:0;font-size:0.8125rem;font-weight:700;color:#525252;text-decoration:underline;cursor:pointer;">Cancel</button>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSiteAuthModal();
      });
      document.getElementById('siteModalCloseBtn').addEventListener('click', closeSiteAuthModal);
    }
    modal.classList.add('open');
    renderGisButtonInto(document.getElementById('siteModalGisBtn'), null);
  }

  function renderHeaderAuth() {
    const user = getDemoUser();
    const headerCta = document.querySelector('.header-cta');
    if (!headerCta) return;

    const existing = document.getElementById('siteUserBadge');
    if (existing) existing.remove();
    const existingBtn = document.getElementById('headerSignInBtn');
    if (existingBtn) existingBtn.remove();

    let wrap = document.getElementById('headerRightGroup');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'headerRightGroup';
      wrap.style.cssText = 'display:none;align-items:center;gap:0.75rem;flex-shrink:0;';
      if (window.innerWidth >= 900) wrap.style.display = 'inline-flex';
      window.addEventListener('resize', () => {
        wrap.style.display = window.innerWidth >= 900 ? 'inline-flex' : 'none';
      });
      headerCta.parentNode.insertBefore(wrap, headerCta);
      wrap.appendChild(headerCta);
    }

    if (user) {
      const badge = document.createElement('div');
      badge.id = 'siteUserBadge';
      badge.style.cssText = 'display:inline-flex;align-items:center;gap:0.5rem;font-size:0.75rem;font-weight:700;color:#000;border:1px solid #d4d4d4;padding:0.45rem 0.75rem;background:#fafafa;';
      badge.innerHTML = `<span class="dot-live"></span><span>${escapeHtml(user.name || user.email)}</span><button type="button" id="siteSignOutBtn" style="background:none;border:0;color:#737373;text-decoration:underline;cursor:pointer;font-size:0.7rem;padding:0;margin-left:0.25rem;">Sign out</button>`;
      wrap.insertBefore(badge, headerCta);

      document.getElementById('siteSignOutBtn').addEventListener('click', () => {
        localStorage.removeItem('curtiss_demo_user');
        window.location.reload();
      });
    } else {
      const signInBtn = document.createElement('button');
      signInBtn.id = 'headerSignInBtn';
      signInBtn.type = 'button';
      signInBtn.className = 'btn btn-outline btn-sm';
      signInBtn.textContent = 'Sign in';
      signInBtn.addEventListener('click', openSiteAuthModal);
      wrap.insertBefore(signInBtn, headerCta);
    }
  }
  renderHeaderAuth();

  // ---- Inline POS & Admin Dashboard Experiences (pos.html) ----
  const showcaseConfigs = [
    {
      trackId: 'posScrollTrack',
      innerId: 'posEmbedInner',
      containerId: 'realPosContainer',
      gateId: 'posAuthGate',
      gisId: 'gisButtonContainer',
      noticeId: 'gisNotice',
      frameId: 'stagePosFrame',
      src: '../CurtissPOS%20Demo/POS/pos.php'
    },
    {
      trackId: 'adminScrollTrack',
      innerId: 'adminEmbedInner',
      containerId: 'adminRealContainer',
      gateId: 'adminAuthGate',
      gisId: 'adminGisButtonContainer',
      noticeId: null,
      frameId: 'stageAdminFrame',
      src: '../CurtissPOS%20Demo/POS/dashboard.php'
    }
  ];

  const activeTracks = showcaseConfigs
    .map(cfg => ({
      ...cfg,
      track: document.getElementById(cfg.trackId),
      inner: document.getElementById(cfg.innerId),
      container: document.getElementById(cfg.containerId),
      gate: document.getElementById(cfg.gateId),
      gis: document.getElementById(cfg.gisId),
      notice: cfg.noticeId ? document.getElementById(cfg.noticeId) : null,
      frame: document.getElementById(cfg.frameId),
      currentE: 0,
      targetE: 0
    }))
    .filter(t => t.track && t.container);

  if (activeTracks.length) {
    // Prevent iframe autofocus from jumping the page on initial load
    if ('scrollRestoration' in history && !window.location.hash) {
      history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }

    function loadTrackFrameIfNear(t, trackRect) {
      if (!getDemoUser() || !t.frame || t.frame.getAttribute('src')) return;
      if (trackRect.top < window.innerHeight * 0.85 && trackRect.bottom > 0) {
        t.frame.setAttribute('src', t.src);
      }
    }

    function unlockAllTracks() {
      if (!getDemoUser()) return;
      activeTracks.forEach(t => {
        if (t.gate) t.gate.classList.add('hidden');
        if (t.frame) {
          t.frame.style.display = 'block';
          t.frame.style.opacity = '1';
          loadTrackFrameIfNear(t, t.track.getBoundingClientRect());
        }
      });
    }

    onAuthUnlockCallbacks.push(unlockAllTracks);

    // Click inside preview container to enable scrolling/interacting inside the iframe
    activeTracks.forEach(t => {
      t.container.addEventListener('click', () => {
        if (!getDemoUser()) return;
        activeTracks.forEach(other => {
          if (other !== t) other.container.classList.remove('is-interactive');
        });
        t.container.classList.add('is-interactive');
      });
    });

    // Click outside or press Escape to return scroll control to the main page
    document.addEventListener('click', (e) => {
      activeTracks.forEach(t => {
        if (!t.container.contains(e.target)) {
          t.container.classList.remove('is-interactive');
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        activeTracks.forEach(t => t.container.classList.remove('is-interactive'));
      }
    });

    if (getDemoUser()) {
      unlockAllTracks();
    } else {
      activeTracks.forEach(t => renderGisButtonInto(t.gis, t.notice));
    }

    let animRunning = false;

    function computeTargets() {
      let anyInView = false;
      activeTracks.forEach(t => {
        const trackRect = t.track.getBoundingClientRect();
        loadTrackFrameIfNear(t, trackRect);
        const scrollable = t.track.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;

        const p = Math.min(1, Math.max(0, -trackRect.top / scrollable));
        const inView = trackRect.top < window.innerHeight * 0.5 && trackRect.bottom > window.innerHeight * 0.35;
        if (inView) {
          anyInView = true;
        } else {
          t.container.classList.remove('is-interactive');
        }

        let expand = 0;
        if (p > 0 && p < 0.42) {
          expand = p / 0.42;
        } else if (p >= 0.42 && p <= 0.66) {
          expand = 1;
        } else if (p > 0.66 && p < 1) {
          expand = 1 - (p - 0.66) / 0.34;
        }
        // Smoothstep target
        t.targetE = expand * expand * (3 - 2 * expand);
      });

      document.body.classList.toggle('hide-top-nav', anyInView);
    }

    function tickAnimations() {
      let needsNextFrame = false;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const basePadX = Math.max(16, (vw - Math.min(vw - 32, 1488)) / 2);
      const basePadY = 24;

      activeTracks.forEach(t => {
        const diff = t.targetE - t.currentE;
        if (Math.abs(diff) > 0.0008) {
          t.currentE += diff * 0.14;
          needsNextFrame = true;
        } else {
          t.currentE = t.targetE;
        }

        const e = t.currentE;
        // GPU-composited scale + clip-path inset (zero iframe reflow)
        const scale = 0.94 + 0.06 * e;
        const insetX = Math.max(0, (1 - e) * basePadX);
        const insetY = Math.max(0, (1 - e) * basePadY);

        t.container.style.transform = `scale(${scale.toFixed(4)})`;
        t.container.style.clipPath = `inset(${insetY.toFixed(1)}px ${insetX.toFixed(1)}px ${insetY.toFixed(1)}px ${insetX.toFixed(1)}px)`;
        t.container.style.setProperty('--frame-border-opacity', String(Math.max(0, 1 - e * 1.3)));
      });

      if (needsNextFrame) {
        requestAnimationFrame(tickAnimations);
      } else {
        animRunning = false;
      }
    }

    function startAnimLoop() {
      computeTargets();
      if (!animRunning) {
        animRunning = true;
        requestAnimationFrame(tickAnimations);
      }
    }

    window.addEventListener('scroll', startAnimLoop, { passive: true });
    window.addEventListener('resize', startAnimLoop, { passive: true });
    startAnimLoop();
  }

  // ---- Smooth Scroll Reveal for Cards & Headings ----
  const revealTargets = document.querySelectorAll('.card, .section-title');
  if (revealTargets.length && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(el => {
      el.classList.add('reveal-on-scroll');
      revealObs.observe(el);
    });
  }

  // ---- POS Interactive Simulator (pos.html) ----
  const posCartList = document.getElementById('posCartList');
  if (posCartList) {
    const posCart = {};
    const posTotalEl = document.getElementById('posTotal');
    const posDiscountEl = document.getElementById('posDiscount');
    const posPaymentEl = document.getElementById('posPayment');
    const posClearBtn = document.getElementById('posClearBtn');
    const posPrintBtn = document.getElementById('posPrintBtn');
    const receiptModal = document.getElementById('receiptModal');
    const receiptBody = document.getElementById('receiptBody');
    const closeReceiptBtn = document.getElementById('closeReceiptBtn');

    function calcPosTotals() {
      const entries = Object.values(posCart);
      const subtotal = entries.reduce((sum, i) => sum + i.qty * i.price, 0);
      const discPct = Math.min(50, Math.max(0, Number(posDiscountEl ? posDiscountEl.value : 0) || 0));
      const discAmt = subtotal * (discPct / 100);
      return { entries, subtotal, discPct, discAmt, total: subtotal - discAmt };
    }

    function renderPosCart() {
      const { entries, total } = calcPosTotals();
      if (!entries.length) {
        posCartList.innerHTML = '<div style="color:#737373;font-style:italic;">No items scanned yet. Tap an item above.</div>';
        posTotalEl.textContent = formatLKR(0);
        return;
      }
      posCartList.innerHTML = entries.map(item => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.25rem 0;">
          <span style="flex:1;">${escapeHtml(item.name)}</span>
          <div style="display:inline-flex;align-items:center;gap:0.35rem;">
            <button type="button" class="qty-btn" data-pos-dec="${escapeHtml(item.name)}" aria-label="Decrease quantity">-</button>
            <span style="min-width:1.25rem;text-align:center;font-weight:700;">${item.qty}</span>
            <button type="button" class="qty-btn" data-pos-inc="${escapeHtml(item.name)}" aria-label="Increase quantity">+</button>
          </div>
          <span style="min-width:5.5rem;text-align:right;font-weight:700;color:#000;">${formatLKR(item.qty * item.price)}</span>
        </div>
      `).join('');
      posTotalEl.textContent = formatLKR(total);
    }

    document.querySelectorAll('.pos-item-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const name = btn.getAttribute('data-pos-item');
        const price = Number(btn.getAttribute('data-pos-price'));
        if (!posCart[name]) posCart[name] = { name, price, qty: 0 };
        posCart[name].qty += 1;
        renderPosCart();
      });
    });

    posCartList.addEventListener('click', function (e) {
      const inc = e.target.closest('[data-pos-inc]');
      const dec = e.target.closest('[data-pos-dec]');
      if (inc) {
        const k = inc.getAttribute('data-pos-inc');
        if (posCart[k]) posCart[k].qty += 1;
        renderPosCart();
      } else if (dec) {
        const k = dec.getAttribute('data-pos-dec');
        if (posCart[k]) {
          posCart[k].qty -= 1;
          if (posCart[k].qty <= 0) delete posCart[k];
        }
        renderPosCart();
      }
    });

    if (posDiscountEl) posDiscountEl.addEventListener('input', renderPosCart);
    if (posClearBtn) {
      posClearBtn.addEventListener('click', function () {
        Object.keys(posCart).forEach(k => delete posCart[k]);
        if (posDiscountEl) posDiscountEl.value = '0';
        renderPosCart();
      });
    }

    if (posPrintBtn && receiptModal && receiptBody) {
      posPrintBtn.addEventListener('click', function () {
        const { entries, subtotal, discPct, discAmt, total } = calcPosTotals();
        if (!entries.length) return;
        const payMethod = posPaymentEl ? posPaymentEl.value : 'Cash';
        receiptBody.innerHTML = `
          <div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:0.75rem;margin-bottom:0.75rem;">
            <div style="font-weight:900;font-size:1rem;">CURTISS POS DEMO</div>
            <div style="font-size:0.75rem;color:#525252;">80mm Thermal Receipt Preview</div>
          </div>
          <div style="font-size:0.75rem;space-y:0.25rem;border-bottom:1px dashed #000;padding-bottom:0.75rem;margin-bottom:0.75rem;">
            ${entries.map(i => `<div style="display:flex;justify-content:space-between;margin-bottom:0.25rem;"><span>${escapeHtml(i.name)} × ${i.qty}</span><span>${formatLKR(i.qty * i.price)}</span></div>`).join('')}
          </div>
          <div style="font-size:0.75rem;">
            <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><span>${formatLKR(subtotal)}</span></div>
            ${discPct > 0 ? `<div style="display:flex;justify-content:space-between;"><span>Discount (${discPct}%)</span><span>-${formatLKR(discAmt)}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;"><span>Payment</span><span>${escapeHtml(payMethod)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:900;font-size:0.95rem;border-top:2px solid #000;margin-top:0.5rem;padding-top:0.5rem;"><span>TOTAL</span><span>${formatLKR(total)}</span></div>
          </div>
        `;
        receiptModal.classList.add('open');
      });

      if (closeReceiptBtn) {
        closeReceiptBtn.addEventListener('click', () => receiptModal.classList.remove('open'));
      }
      receiptModal.addEventListener('click', (e) => {
        if (e.target === receiptModal) receiptModal.classList.remove('open');
      });
    }
  }

  // ---- ERP Module Switcher (erp.html) ----
  const erpTabs = document.getElementById('erpTabs');
  const erpPanel = document.getElementById('erpPanel');
  if (erpTabs && erpPanel) {
    const ERP_MODULES = {
      inventory: {
        title: 'Inventory & Warehousing',
        subtitle: 'Real-time visibility across every shelf, warehouse, and branch.',
        bullets: [
          'Stock-in (GRN), stock-out, and inter-branch transfer workflows',
          'SKU, barcode, batch, and expiry date tracking',
          'Automated low-stock alerts and reorder planning',
          'Live valuation reports across all locations'
        ]
      },
      purchasing: {
        title: 'Purchasing & Suppliers',
        subtitle: 'Keep procurement clean, approved, and profitable.',
        bullets: [
          'Supplier profiles, price history, and credit terms',
          'Purchase orders (PO) mapped directly to GRNs',
          'Outstanding payable tracking and payment reminders',
          'Cost-change tracking for retail & wholesale margins'
        ]
      },
      accounting: {
        title: 'Accounting & Invoicing',
        subtitle: 'Know your exact cash flow, receivables, and tax obligations.',
        bullets: [
          'Customer credit invoices, receipts, and aging statements',
          'Daily expenses, bank/cash ledger, and profit & loss summaries',
          'Clean integration with CurtissTax for VAT/tax invoices',
          'Export-ready audit trails for accountants'
        ]
      },
      coop: {
        title: 'Co-Op & Member Management',
        subtitle: 'Purpose-built workflows like our Agri Co OP System.',
        bullets: [
          'Member registration, accounts, and transaction histories',
          'Collection, distribution, and inventory tracking',
          'Transparent ledgers and committee-ready reporting',
          'Role-based access for clerks, managers, and auditors'
        ]
      },
      hr: {
        title: 'HR, Attendance & Payroll',
        subtitle: 'Manage staff across single shops or multiple outlets.',
        bullets: [
          'Employee directory, shifts, and attendance logs',
          'Salary calculations, advances, and deductions',
          'EPF/ETF-ready payroll summary sheets',
          'Commission tracking for sales teams'
        ]
      }
    };

    function renderErpModule(key) {
      const mod = ERP_MODULES[key] || ERP_MODULES.inventory;
      erpPanel.innerHTML = `
        <div class="eyebrow">ERP Module</div>
        <h3 class="heading-tight" style="font-size:1.75rem;">${escapeHtml(mod.title)}</h3>
        <p style="margin-top:0.5rem;font-size:0.9375rem;color:#525252;">${escapeHtml(mod.subtitle)}</p>
        <ul style="list-style:none;padding:0;margin:1.5rem 0 0;display:flex;flex-direction:column;gap:0.75rem;font-size:0.875rem;color:#262626;">
          ${mod.bullets.map(b => `<li style="display:flex;align-items:flex-start;gap:0.75rem;"><span style="font-weight:900;color:#000;">✓</span><span>${escapeHtml(b)}</span></li>`).join('')}
        </ul>
        <a href="https://wa.me/94707082300?text=${encodeURIComponent('Hi Curtiss, I want to learn more about the ' + mod.title + ' ERP module.')}"
           target="_blank" rel="noopener noreferrer"
           class="btn btn-primary" style="margin-top:2rem;">
          <span>Ask About This Module</span><span>↗</span>
        </a>
      `;
    }

    renderErpModule('inventory');
    erpTabs.addEventListener('click', function (e) {
      const tab = e.target.closest('.erp-tab');
      if (!tab) return;
      erpTabs.querySelectorAll('.erp-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderErpModule(tab.getAttribute('data-erp'));
    });
  }

  // ---- CurtissTax Multi-Item Live Preview (curtisstax.html) ----
  const taxLinesContainer = document.getElementById('taxLinesContainer');
  if (taxLinesContainer) {
    let taxItems = [
      { desc: 'Software License & Support', qty: 1, price: 50000 },
      { desc: 'Annual Maintenance', qty: 1, price: 15000 }
    ];

    const addTaxLineBtn = document.getElementById('addTaxLineBtn');

    function renderTaxControls() {
      taxLinesContainer.innerHTML = taxItems.map((item, idx) => `
        <div style="border:1px solid #d4d4d4;background:#ffffff;padding:0.75rem;display:grid;gap:0.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <input type="text" data-tax-idx="${idx}" data-tax-field="desc" value="${escapeHtml(item.desc)}" placeholder="Item description" class="form-control" style="padding:0.45rem 0.6rem;">
            ${taxItems.length > 1 ? `<button type="button" data-tax-remove="${idx}" class="qty-btn" aria-label="Remove item">×</button>` : ''}
          </div>
          <div style="display:grid;grid-template-columns:1fr 2fr;gap:0.5rem;">
            <input type="number" min="1" data-tax-idx="${idx}" data-tax-field="qty" value="${item.qty}" class="form-control mono-num" style="padding:0.45rem 0.6rem;" aria-label="Quantity">
            <input type="number" min="0" data-tax-idx="${idx}" data-tax-field="price" value="${item.price}" class="form-control mono-num" style="padding:0.45rem 0.6rem;" aria-label="Unit Price LKR">
          </div>
        </div>
      `).join('');
    }

    function updateTaxPreview() {
      const supplier = document.getElementById('taxSupplier').value.trim() || 'Your Business (Pvt) Ltd';
      const client = document.getElementById('taxClient').value.trim() || 'Customer Name';
      const vatRate = Math.max(0, Number(document.getElementById('taxRate').value) || 0);
      const ssclRate = document.getElementById('taxSscl').checked ? 2.5 : 0;

      const subtotal = taxItems.reduce((sum, i) => sum + (Math.max(0, i.qty) * Math.max(0, i.price)), 0);
      const sscl = subtotal * (ssclRate / 100);
      const vat = (subtotal + sscl) * (vatRate / 100);
      const total = subtotal + sscl + vat;

      document.getElementById('prevSupplier').textContent = supplier;
      document.getElementById('prevClient').textContent = client;
      document.getElementById('prevLines').innerHTML = taxItems.map(i => `
        <div style="display:flex;justify-content:space-between;gap:1rem;padding:0.4rem 0;">
          <div>
            <div style="font-weight:600;color:#000;">${escapeHtml(i.desc || 'Item')}</div>
            <div style="font-size:0.75rem;color:#737373;">${i.qty} × ${formatLKR(i.price)}</div>
          </div>
          <div style="font-weight:700;color:#000;flex-shrink:0;">${formatLKR(i.qty * i.price)}</div>
        </div>
      `).join('');

      document.getElementById('prevSubtotal').textContent = formatLKR(subtotal);
      const ssclRow = document.getElementById('prevSsclRow');
      if (ssclRow) {
        ssclRow.style.display = ssclRate > 0 ? 'flex' : 'none';
        document.getElementById('prevSscl').textContent = formatLKR(sscl);
      }
      document.getElementById('prevVatLabel').textContent = `VAT (${vatRate}%)`;
      document.getElementById('prevVat').textContent = formatLKR(vat);
      document.getElementById('prevTotal').textContent = formatLKR(total);
    }

    taxLinesContainer.addEventListener('input', function (e) {
      const idx = e.target.getAttribute('data-tax-idx');
      const field = e.target.getAttribute('data-tax-field');
      if (idx === null || !field) return;
      taxItems[Number(idx)][field] = field === 'desc' ? e.target.value : Number(e.target.value) || 0;
      updateTaxPreview();
    });

    taxLinesContainer.addEventListener('click', function (e) {
      const rem = e.target.closest('[data-tax-remove]');
      if (!rem) return;
      taxItems.splice(Number(rem.getAttribute('data-tax-remove')), 1);
      renderTaxControls();
      updateTaxPreview();
    });

    if (addTaxLineBtn) {
      addTaxLineBtn.addEventListener('click', function () {
        taxItems.push({ desc: 'Additional Item', qty: 1, price: 10000 });
        renderTaxControls();
        updateTaxPreview();
      });
    }

    ['taxSupplier', 'taxClient', 'taxRate', 'taxSscl'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateTaxPreview);
        el.addEventListener('change', updateTaxPreview);
      }
    });

    renderTaxControls();
    updateTaxPreview();
  }
})();
