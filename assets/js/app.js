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

  // ---- Solutions Dropdown (Hover Grace Delay, Keyboard & Click) ----
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    let closeTimer = null;

    function setOpen(open) {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      dd.classList.toggle('open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }

    dd.addEventListener('mouseenter', () => setOpen(true));
    dd.addEventListener('mouseleave', () => {
      closeTimer = setTimeout(() => setOpen(false), 260);
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!dd.classList.contains('open'));
    });
    document.addEventListener('click', (e) => {
      if (!dd.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dd.classList.contains('open')) {
        setOpen(false);
        trigger.focus();
      }
    });
  });

  // ---- Portfolio, Partners, Project Detail & Developer Profile (from CURTISS_DATA) ----
  const DATA = window.CURTISS_DATA || { DEVELOPERS: {}, PARTNERS: [], PROJECTS: [] };
  const PROJECTS = DATA.PROJECTS || [];
  const DEVELOPERS = DATA.DEVELOPERS || {};
  const PARTNERS = DATA.PARTNERS || [];

  function scaleWebPreviewIframes(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.web-preview-iframe').forEach(frame => {
      const vp = frame.parentElement;
      if (vp && vp.clientWidth > 0) {
        const s = vp.clientWidth / 1280;
        frame.style.transform = `scale(${s.toFixed(4)})`;
      }
    });
  }

  function buildWebPreviewHtml(p) {
    const domainLabel = p.url ? p.url.replace(/^https?:\/\//, '') : 'kandykids.lk';
    const viewportHtml = p.allowIframe && p.url
      ? `<iframe src="${escapeHtml(p.url)}" title="${escapeHtml(p.title)} Homepage Preview" class="web-preview-iframe" loading="lazy" tabindex="-1"></iframe>`
      : p.url
      ? `<img src="assets/previews/${escapeHtml(p.slug)}.webp" alt="${escapeHtml(p.title)} Homepage Preview" class="web-preview-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
         <div style="display:none;padding:1.25rem;height:100%;flex-direction:column;justify-content:space-between;background:linear-gradient(135deg,#f5f5f5 0%,#e5e5e5 100%);color:#171717;">
           <div style="display:flex;justify-content:space-between;align-items:center;">
             <span style="font-size:0.7rem;font-weight:800;text-transform:uppercase;">${escapeHtml(domainLabel)}</span>
             <span style="font-size:0.65rem;font-weight:700;background:#000;color:#fff;padding:0.15rem 0.45rem;">LIVE SITE</span>
           </div>
           <div>
             <div style="font-size:1.15rem;font-weight:900;line-height:1.15;">${escapeHtml(p.title)}</div>
             <div style="font-size:0.75rem;color:#525252;margin-top:0.35rem;">${escapeHtml(p.categoryLabel)}</div>
           </div>
           <div style="font-size:0.7rem;color:#737373;">Click to view project &amp; open live site ↗</div>
         </div>`
      : `<div style="padding:1.25rem;height:100%;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(135deg,#fff7ed 0%,#ffe4e6 100%);color:#171717;">
           <div style="display:flex;justify-content:space-between;align-items:center;">
             <strong style="font-size:0.95rem;">Kandy Kids</strong>
             <span style="font-size:0.65rem;font-weight:700;background:#000;color:#fff;padding:0.15rem 0.45rem;">POS SYNCED</span>
           </div>
           <div>
             <div style="font-size:1.1rem;font-weight:900;line-height:1.15;">Kids Apparel, Toys &amp; Baby Care</div>
             <div style="font-size:0.7rem;color:#525252;margin-top:0.35rem;">Live Stock · COD &amp; Online Checkout</div>
           </div>
           <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.35rem;font-size:0.65rem;font-weight:700;text-align:center;">
             <div style="background:#fff;padding:0.35rem;border:1px solid #fed7aa;">Apparel</div>
             <div style="background:#fff;padding:0.35rem;border:1px solid #fecdd3;">Toys</div>
             <div style="background:#fff;padding:0.35rem;border:1px solid #fde68a;">Baby Care</div>
           </div>
         </div>`;

    return `
      <div class="web-preview-shell">
        <div class="web-preview-bar">
          <div class="preview-dots" style="margin:0;">
            <span class="preview-dot"></span><span class="preview-dot"></span><span class="preview-dot"></span>
          </div>
          <span class="mono-num">${escapeHtml(domainLabel)}</span>
        </div>
        <div class="web-preview-viewport">
          ${viewportHtml}
        </div>
      </div>
    `;
  }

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

    const previewHtml = p.filterGroup === 'web'
      ? buildWebPreviewHtml(p)
      : '';

    return `
      <a href="projects/${encodeURIComponent(p.slug)}" class="${cardCls}">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;min-height:36px;">
            <span class="${tagCls}">${escapeHtml(p.categoryLabel)}</span>
            ${logoHtml}
          </div>
          <h3 style="font-size:1.25rem;font-weight:800;letter-spacing:-0.02em;margin:1rem 0 0;">${escapeHtml(p.title)}</h3>
          <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.55;${textStyle}">${escapeHtml(p.shortDesc)}</p>
          ${previewHtml}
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
    const items = (filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.filterGroup === filter))
      .slice()
      .sort((a, b) => a.title.localeCompare(b.title));
    portfolioGrid.innerHTML = items.map(buildProjectCardHtml).join('');
    scaleWebPreviewIframes(portfolioGrid);
  }

  if (portfolioGrid && portfolioFilters) {
    renderPortfolio('all');
    window.addEventListener('resize', () => scaleWebPreviewIframes(portfolioGrid), { passive: true });
    portfolioFilters.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      portfolioFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.getAttribute('data-filter'));
    });
  }

  // ---- Dynamic Project Grids on Websites & POS Pages ----
  const websitesShowcaseGrid = document.getElementById('websitesShowcaseGrid');
  if (websitesShowcaseGrid && PROJECTS.length) {
    const webProjects = PROJECTS
      .filter(p => p.filterGroup === 'web')
      .sort((a, b) => a.title.localeCompare(b.title));

    websitesShowcaseGrid.innerHTML = webProjects.map(buildProjectCardHtml).join('');
    scaleWebPreviewIframes(websitesShowcaseGrid);
    window.addEventListener('resize', () => scaleWebPreviewIframes(websitesShowcaseGrid), { passive: true });
  }

  const posProjectsGrid = document.getElementById('posProjectsGrid');
  if (posProjectsGrid && PROJECTS.length) {
    const posProjects = PROJECTS
      .filter(p => p.filterGroup === 'pos')
      .sort((a, b) => a.title.localeCompare(b.title));
    posProjectsGrid.innerHTML = posProjects.map(buildProjectCardHtml).join('');
  }

  const erpProjectsGrid = document.getElementById('erpProjectsGrid');
  if (erpProjectsGrid && PROJECTS.length) {
    const erpProjects = PROJECTS
      .filter(p => p.filterGroup === 'erp')
      .sort((a, b) => a.title.localeCompare(b.title));
    erpProjectsGrid.innerHTML = erpProjects.map(buildProjectCardHtml).join('');
  }

  // ---- Shared Draggable Infinite Marquee Helper ----
  function initInfiniteMarquee(marqueeEl, trackEl, speedPx) {
    if (!marqueeEl || !trackEl) return;
    let isPaused = false;
    let isDragging = false;
    let startX = 0;
    let scrollStart = 0;
    let didDrag = false;
    let floatScroll = 0;

    marqueeEl.addEventListener('mouseenter', () => { isPaused = true; });
    marqueeEl.addEventListener('mouseleave', () => {
      isPaused = false;
      isDragging = false;
      marqueeEl.classList.remove('is-dragging');
    });

    marqueeEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      didDrag = false;
      startX = e.clientX;
      scrollStart = marqueeEl.scrollLeft;
      marqueeEl.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) didDrag = true;
      marqueeEl.scrollLeft = scrollStart - dx;
      floatScroll = marqueeEl.scrollLeft;
    });

    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      marqueeEl.classList.remove('is-dragging');
    });

    trackEl.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        didDrag = false;
      }
    });

    function tick() {
      const half = trackEl.scrollWidth / 2;
      if (!isPaused && !isDragging && half > 0) {
        floatScroll += speedPx;
        if (floatScroll >= half) {
          floatScroll -= half;
        }
        marqueeEl.scrollLeft = floatScroll;
      } else {
        floatScroll = marqueeEl.scrollLeft;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ---- Partners Marquee (index.html) & Partners Page (partners.html) ----
  const partnersMarquee = document.getElementById('partnersMarquee');
  const partnersGrid = document.getElementById('partnersGrid');
  if (partnersMarquee && partnersGrid && PARTNERS.length) {
    const doubled = [...PARTNERS, ...PARTNERS];
    partnersGrid.innerHTML = doubled.map(partner => {
      const inner = `<img src="${escapeHtml(partner.logo)}" alt="${escapeHtml(partner.name)}" draggable="false" decoding="async">`;
      return partner.projectSlug
        ? `<a href="projects/${encodeURIComponent(partner.projectSlug)}" class="partner-logo-card" title="${escapeHtml(partner.name)}" draggable="false">${inner}</a>`
        : `<a href="partners" class="partner-logo-card" title="${escapeHtml(partner.name)}" draggable="false">${inner}</a>`;
    }).join('');
    initInfiniteMarquee(partnersMarquee, partnersGrid, 0.65);
  }

  // ---- Technology Stack Marquee (index.html) ----
  const techMarquee = document.getElementById('techMarquee');
  const techTrack = document.getElementById('techTrack');
  if (techMarquee && techTrack) {
    const TECH_STACK = [
      { name: 'Java', icon: 'java/java-original.svg', bg: '#f4f3ef' },
      { name: 'Android', icon: 'android/android-original.svg', bg: '#eefaf2' },
      { name: 'PHP', icon: 'php/php-original.svg', bg: '#f0f0f8' },
      { name: 'Laravel', icon: 'laravel/laravel-original.svg', bg: '#fff1f0' },
      { name: 'MySQL', icon: 'mysql/mysql-original.svg', bg: '#eef5fa' },
      { name: 'PostgreSQL', icon: 'postgresql/postgresql-original.svg', bg: '#eef3fb' },
      { name: 'Firebase', icon: 'firebase/firebase-original.svg', bg: '#fff8e6' },
      { name: 'HTML5', icon: 'html5/html5-original.svg', bg: '#fff0eb' },
      { name: 'CSS3', icon: 'css3/css3-original.svg', bg: '#ebf5fc' },
      { name: 'JavaScript', icon: 'javascript/javascript-original.svg', bg: '#fefbe6' },
      { name: 'TypeScript', icon: 'typescript/typescript-original.svg', bg: '#ebf3fb' },
      { name: 'Node.js', icon: 'nodejs/nodejs-original.svg', bg: '#eef8ee' },
      { name: 'React / React Native', icon: 'react/react-original.svg', bg: '#ebf9fe' },
      { name: 'Electron', icon: 'electron/electron-original.svg', bg: '#edf6f7' },
      { name: 'Flutter', icon: 'flutter/flutter-original.svg', bg: '#ebf5fc' },
      { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original.svg', bg: '#f3ebff' },
      { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original.svg', bg: '#ebfafc' }
    ];
    const doubledTech = [...TECH_STACK, ...TECH_STACK];
    techTrack.innerHTML = doubledTech.map(t => `
      <div class="tech-tile" title="${escapeHtml(t.name)}" style="--tile-bg:${t.bg};">
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${t.icon}" alt="${escapeHtml(t.name)}" draggable="false" loading="lazy">
      </div>
    `).join('');
    initInfiniteMarquee(techMarquee, techTrack, 0.55);
  }

  const partnersPageGrid = document.getElementById('partnersPageGrid');
  if (partnersPageGrid && PARTNERS.length) {
    partnersPageGrid.innerHTML = PARTNERS.map(partner => {
      const footerLink = partner.projectSlug
        ? `<a href="projects/${encodeURIComponent(partner.projectSlug)}">View Project Details →</a>`
        : `<a href="https://wa.me/94707082300?text=${encodeURIComponent('Hi Curtiss, I saw ' + partner.name + ' on your partners page and want a similar solution.')}" target="_blank" rel="noopener noreferrer">Discuss Similar Build ↗</a>`;

      return `
        <article class="card card-lift">
          <div>
            <div style="height:84px;display:flex;align-items:center;margin-bottom:1.25rem;">
              <img src="${escapeHtml(partner.logo)}" alt="${escapeHtml(partner.name)}" style="max-height:72px;max-width:170px;object-fit:contain;">
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
              <span class="card-tag">${escapeHtml(partner.industry)}</span>
              <span style="font-size:0.75rem;color:var(--subtle);font-weight:600;">${escapeHtml(partner.location)}</span>
            </div>
            <h2 style="font-size:1.25rem;font-weight:800;margin:0;">${escapeHtml(partner.name)}</h2>
            <p style="margin-top:0.5rem;font-size:0.875rem;color:var(--muted);line-height:1.6;">${escapeHtml(partner.summary)}</p>
          </div>
          <div class="card-footer-link">
            ${footerLink}
          </div>
        </article>
      `;
    }).join('');
  }

  // ---- Project Detail Page (project.html) ----
  const projectDetailRoot = document.getElementById('projectDetailRoot');
  if (projectDetailRoot && PROJECTS.length) {
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/\/projects\/([a-zA-Z0-9-]+)/);
    const slug = params.get('slug') || (pathMatch ? pathMatch[1] : '') || PROJECTS[0].slug;
    const p = PROJECTS.find(item => item.slug === slug) || PROJECTS[0];
    const dev = DEVELOPERS[p.developerId] || DEVELOPERS['susara-senarathne'];

    document.title = `${p.title} — ${p.categoryLabel} | Curtiss.`;
    const pageUrl = `https://trycurtiss.com/projects/${p.slug}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', p.shortDesc);
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', pageUrl);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${p.title} — ${p.categoryLabel} | Curtiss.`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', p.shortDesc);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          name: p.title,
          description: p.overview,
          url: p.url || pageUrl,
          creator: { '@type': 'Person', name: dev.name }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trycurtiss.com/' },
            { '@type': 'ListItem', position: 2, name: p.title, item: pageUrl }
          ]
        }
      ]
    });
    document.head.appendChild(ld);

    const waText = `Hi Curtiss, I'm interested in a solution similar to ${p.title}.`;
    const liveBtnHtml = p.url
      ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">Visit Live Site ↗</a>`
      : '';
    const logoHeaderHtml = p.logo
      ? `<div style="margin-bottom:1.5rem;"><img src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.title)}" style="max-height:64px;max-width:200px;object-fit:contain;"></div>`
      : '';

    const webPreviewTrackHtml = p.filterGroup === 'web' ? `
      <div id="webProjectScrollTrack" class="pos-scroll-track" data-web-src="${escapeHtml(p.allowIframe && p.url ? p.url : '')}">
        <section class="pos-inline-section bg-surface">
          <div id="webProjectInner" class="container" style="max-width:96rem;width:100%;">
            <div id="webProjectContainer" class="pos-inline-frame-box">
              ${p.allowIframe && p.url
                ? `<iframe id="webProjectFrame" title="${escapeHtml(p.title)} Live Website" class="pos-stage-frame" style="display:block;"></iframe>`
                : p.url
                ? `<img src="assets/previews/${escapeHtml(p.slug)}.webp" alt="${escapeHtml(p.title)} Live Preview" class="web-preview-img" style="width:100%;height:100%;object-fit:cover;object-position:top center;">`
                : `<div style="padding:3rem;height:100%;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(135deg,#fff7ed 0%,#ffe4e6 100%);color:#171717;">
                     <div style="display:flex;justify-content:space-between;align-items:center;">
                       <strong style="font-size:1.5rem;">Kandy Kids E-Commerce</strong>
                       <span style="font-size:0.75rem;font-weight:800;background:#000;color:#fff;padding:0.3rem 0.75rem;">POS INVENTORY SYNCED</span>
                     </div>
                     <div>
                       <div style="font-size:clamp(1.75rem,3vw,2.75rem);font-weight:900;line-height:1.1;">Kids Apparel, Toys &amp; Baby Care</div>
                       <p style="font-size:1rem;color:#525252;margin-top:0.75rem;max-width:36rem;">Mobile-first online shopping experience synced directly with Kandy Kids POS counters.</p>
                     </div>
                     <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;font-size:0.875rem;font-weight:800;text-align:center;">
                       <div style="background:#fff;padding:1rem;border:1px solid #fed7aa;">Apparel</div>
                       <div style="background:#fff;padding:1rem;border:1px solid #fecdd3;">Toys</div>
                       <div style="background:#fff;padding:1rem;border:1px solid #fde68a;">Baby Care</div>
                     </div>
                   </div>`
              }
            </div>
          </div>
        </section>
      </div>
    ` : '';

    const biz = p.businessProfile || {
      name: p.title,
      industry: p.categoryLabel,
      location: 'Sri Lanka',
      about: p.overview,
      services: p.highlights
    };
    const bizLogoHtml = p.logo
      ? `<img src="${escapeHtml(p.logo)}" alt="${escapeHtml(biz.name)} Logo" style="max-height:76px;max-width:190px;object-fit:contain;">`
      : `<div class="dev-avatar" style="width:68px;height:68px;font-size:1.35rem;">${escapeHtml(biz.name.slice(0, 2).toUpperCase())}</div>`;

    const businessSpotlightHtml = `
      <section class="section-pad">
        <div class="container">
          <div class="card card-featured" style="padding:2.25rem;">
            <div class="grid-12" style="align-items:center;gap:2rem;">
              <div class="col-span-8">
                <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;margin-bottom:1.25rem;">
                  ${bizLogoHtml}
                  <div>
                    <p class="eyebrow" style="margin-bottom:0.25rem;">Featured Client Business · ${escapeHtml(biz.industry)}</p>
                    <h2 class="heading-tight" style="font-size:clamp(1.6rem,3vw,2.25rem);margin:0;">${escapeHtml(biz.name)}</h2>
                    <div style="font-size:0.8125rem;color:var(--subtle);font-weight:600;margin-top:0.25rem;">${escapeHtml(biz.location)}</div>
                  </div>
                </div>
                <p style="font-size:0.9375rem;color:var(--muted);line-height:1.65;margin:0 0 1.25rem;">${escapeHtml(biz.about)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
                  ${(biz.services || []).map(s => `<span class="card-tag">${escapeHtml(s)}</span>`).join('')}
                </div>
              </div>
              <div class="col-span-4" style="display:flex;flex-direction:column;gap:0.75rem;align-items:stretch;">
                ${p.url ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">Visit ${escapeHtml(biz.name)} ↗</a>` : ''}
                <a href="https://wa.me/94707082300?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                  Build Similar for Your Business ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    projectDetailRoot.innerHTML = `
      <section class="hero-pad">
        <div class="container">
          <a href="./#home-work" class="breadcrumb">← Back to Portfolio</a>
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

      ${webPreviewTrackHtml}

      ${businessSpotlightHtml}

      <section class="section-pad bg-surface">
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
            <a href="developers/${encodeURIComponent(dev.id)}" class="btn btn-primary">
              Visit Developer Profile →
            </a>
          </div>
        </div>
      </section>

      <section class="section-pad" style="border-bottom:0;">
        <div class="container">
          <p class="eyebrow">Related Solutions</p>
          <h2 class="heading-tight section-title" style="margin-bottom:2rem;">More ${escapeHtml(p.categoryLabel)} projects.</h2>
          <div class="grid-3">
            ${PROJECTS.filter(item => item.slug !== p.slug && item.filterGroup === p.filterGroup).slice(0, 3).map(buildProjectCardHtml).join('')}
          </div>
        </div>
      </section>
    `;
    scaleWebPreviewIframes(projectDetailRoot);
    window.addEventListener('resize', () => scaleWebPreviewIframes(projectDetailRoot), { passive: true });
  }

  // ---- Developer Profile Page (developer.html) ----
  const developerProfileRoot = document.getElementById('developerProfileRoot');
  if (developerProfileRoot) {
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/\/developers\/([a-zA-Z0-9-]+)/);
    const devId = params.get('id') || (pathMatch ? pathMatch[1] : '') || 'susara-senarathne';
    const dev = DEVELOPERS[devId] || DEVELOPERS['susara-senarathne'];
    const devProjects = PROJECTS
      .filter(p => p.developerId === dev.id)
      .sort((a, b) => a.title.localeCompare(b.title));

    document.title = `${dev.name} — Developer Profile | Curtiss.`;
    const devUrl = `https://trycurtiss.com/developers/${dev.id}`;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dev.bio);
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', devUrl);

    const devLd = document.createElement('script');
    devLd.type = 'application/ld+json';
    devLd.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          name: dev.name,
          jobTitle: dev.role,
          url: devUrl
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trycurtiss.com/' },
            { '@type': 'ListItem', position: 2, name: dev.name, item: devUrl }
          ]
        }
      ]
    });
    document.head.appendChild(devLd);

    developerProfileRoot.innerHTML = `
      <section class="hero-pad">
        <div class="container">
          <a href="./#home-work" class="breadcrumb">← Back to Portfolio</a>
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
              <div class="hero-actions" style="margin-top:2rem;gap:0.65rem;">
                ${dev.socials.map((s, idx) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${idx === 0 || s.primary ? 'btn-primary' : 'btn-outline'}">${escapeHtml(s.label)}</a>`).join('')}
              </div>
            </div>
            <div class="col-span-4 hero-aside">
              ${dev.brandName ? `
                <div class="eyebrow" style="margin-bottom:0.4rem;">Brand / Studio</div>
                <div style="font-weight:800;font-size:1.05rem;margin-bottom:1.25rem;">
                  ${dev.brandUrl ? `<a href="${escapeHtml(dev.brandUrl)}" target="_blank" rel="noopener noreferrer" class="underline-link">${escapeHtml(dev.brandName)} ↗</a>` : escapeHtml(dev.brandName)}
                </div>
              ` : ''}
              <div class="eyebrow" style="margin-bottom:0.4rem;">Location</div>
              <div style="font-weight:700;margin-bottom:1.25rem;">${escapeHtml(dev.location)}</div>
              ${dev.birthday ? `<div class="eyebrow" style="margin-bottom:0.4rem;">Birthday</div><div class="mono-num" style="font-weight:700;margin-bottom:1.25rem;">${escapeHtml(dev.birthday)}</div>` : ''}
              ${(dev.whatsappDisplay || dev.email) ? `
                <div class="eyebrow" style="margin-bottom:0.4rem;">Direct Contact</div>
                <div style="display:flex;flex-direction:column;gap:0.35rem;font-weight:700;margin-bottom:1.25rem;">
                  ${dev.whatsappDisplay ? `<a href="${escapeHtml(dev.whatsappUrl || '#')}" target="_blank" rel="noopener noreferrer" class="underline-link mono-num">${escapeHtml(dev.whatsappDisplay)} (WhatsApp)</a>` : ''}
                  ${dev.email ? `<a href="mailto:${escapeHtml(dev.email)}" class="underline-link">${escapeHtml(dev.email)}</a>` : ''}
                </div>
              ` : ''}
              <div style="padding-top:1.25rem;border-top:1px solid var(--line);">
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
          <div class="portfolio-masonry">
            ${devProjects.map(buildProjectCardHtml).join('')}
          </div>
        </div>
      </section>
    `;
    scaleWebPreviewIframes(developerProfileRoot);
    window.addEventListener('resize', () => scaleWebPreviewIframes(developerProfileRoot), { passive: true });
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

  // ---- Server-Backed Project Inquiry Form (contact.html) ----
  const projectInquiryForm = document.getElementById('projectInquiryForm');
  if (projectInquiryForm) {
    const ciStatus = document.getElementById('ciStatus');
    const ciSubmitBtn = document.getElementById('ciSubmitBtn');

    projectInquiryForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (ciStatus) {
        ciStatus.className = 'form-status';
        ciStatus.textContent = '';
      }
      if (ciSubmitBtn) {
        ciSubmitBtn.disabled = true;
        ciSubmitBtn.textContent = 'Submitting...';
      }

      const payload = Object.fromEntries(new FormData(projectInquiryForm).entries());
      try {
        const res = await fetch('api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          if (ciStatus) {
            ciStatus.className = 'form-status success';
            ciStatus.innerHTML = `${escapeHtml(data.message)} ${data.whatsapp_url ? `<a href="${escapeHtml(data.whatsapp_url)}" target="_blank" rel="noopener noreferrer" class="underline-link" style="margin-left:0.5rem;">Also send on WhatsApp ↗</a>` : ''}`;
          }
          projectInquiryForm.reset();
        } else {
          throw new Error(data.message || 'Could not submit inquiry.');
        }
      } catch (err) {
        if (ciStatus) {
          ciStatus.className = 'form-status error';
          ciStatus.textContent = err.message || 'Submission failed. Please WhatsApp 070 708 2300 directly.';
        }
      } finally {
        if (ciSubmitBtn) {
          ciSubmitBtn.disabled = false;
          ciSubmitBtn.textContent = 'Submit Project Inquiry →';
        }
      }
    });
  }

  // ---- Inquiry Form (WhatsApp) ----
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
  }

  // ---- Live CurtissPOS Embed & Scroll-to-Fullscreen Showcase (pos.html) ----
  const realPosFrame = document.getElementById('realPosFrame');
  const realPosPlaceholder = document.getElementById('realPosPlaceholder');
  function loadRealPosIframe() {
    if (!realPosFrame) return;
    if (!realPosFrame.getAttribute('src')) {
      realPosFrame.setAttribute('src', '/demo-pos/pos.php');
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

  let gisScriptLoading = false;
  function ensureGisScriptLoaded() {
    if (window.google && window.google.accounts && window.google.accounts.id) return;
    if (gisScriptLoading || document.querySelector('script[src*="accounts.google.com/gsi/client"]')) return;
    gisScriptLoading = true;
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  function renderGisButtonInto(containerEl, noticeEl) {
    if (!containerEl) return;
    ensureGisScriptLoaded();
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

  // ---- Inline POS, Admin & Website Live Experiences (pos.html & project.html) ----
  const webProjectTrackEl = document.getElementById('webProjectScrollTrack');
  const isLocalSubfolder = window.location.pathname.includes('/Curtiss%20Software%20Solutions/') || window.location.pathname.includes('/Curtiss Software Solutions/');
  const demoBase = isLocalSubfolder ? 'demo-pos/' : '/demo-pos/';
  const showcaseConfigs = [
    {
      trackId: 'posScrollTrack',
      innerId: 'posEmbedInner',
      containerId: 'realPosContainer',
      gateId: 'posAuthGate',
      gisId: 'gisButtonContainer',
      noticeId: 'gisNotice',
      frameId: 'stagePosFrame',
      src: demoBase + 'pos.php',
      requireAuth: false
    },
    {
      trackId: 'adminScrollTrack',
      innerId: 'adminEmbedInner',
      containerId: 'adminRealContainer',
      gateId: 'adminAuthGate',
      gisId: 'adminGisButtonContainer',
      noticeId: null,
      frameId: 'stageAdminFrame',
      src: demoBase + 'dashboard.php',
      requireAuth: false
    }
  ];

  if (webProjectTrackEl) {
    showcaseConfigs.push({
      trackId: 'webProjectScrollTrack',
      innerId: 'webProjectInner',
      containerId: 'webProjectContainer',
      gateId: null,
      gisId: null,
      noticeId: null,
      frameId: 'webProjectFrame',
      src: webProjectTrackEl.getAttribute('data-web-src') || '',
      requireAuth: false
    });
  }

  const activeTracks = showcaseConfigs
    .map(cfg => ({
      ...cfg,
      track: document.getElementById(cfg.trackId),
      inner: document.getElementById(cfg.innerId),
      container: document.getElementById(cfg.containerId),
      gate: cfg.gateId ? document.getElementById(cfg.gateId) : null,
      gis: cfg.gisId ? document.getElementById(cfg.gisId) : null,
      notice: cfg.noticeId ? document.getElementById(cfg.noticeId) : null,
      frame: cfg.frameId ? document.getElementById(cfg.frameId) : null,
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

    function canAccessTrack(t) {
      return !t.requireAuth || Boolean(getDemoUser());
    }

    function loadTrackFrameIfNear(t, trackRect) {
      if (!canAccessTrack(t) || !t.frame || !t.src || t.frame.getAttribute('src')) return;
      if (trackRect.top < window.innerHeight * 0.85 && trackRect.bottom > 0) {
        t.frame.setAttribute('src', t.src);
      }
    }

    function unlockTrack(t) {
      if (!canAccessTrack(t)) return;
      if (t.gate) t.gate.classList.add('hidden');
      if (t.frame) {
        t.frame.style.display = 'block';
        t.frame.style.opacity = '1';
        loadTrackFrameIfNear(t, t.track.getBoundingClientRect());
        if (!t.container.querySelector('.preview-interact-hint')) {
          const hint = document.createElement('div');
          hint.className = 'preview-interact-hint';
          hint.textContent = 'Click inside preview to interact & scroll';
          t.container.appendChild(hint);
        }
      }
    }

    function unlockAllTracks() {
      activeTracks.forEach(unlockTrack);
    }

    onAuthUnlockCallbacks.push(unlockAllTracks);

    // Click inside preview container to enable scrolling/interacting inside the iframe
    activeTracks.forEach(t => {
      t.container.addEventListener('click', () => {
        if (!canAccessTrack(t)) return;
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

    // Initialize tracks: public tracks unlock immediately; auth-gated tracks check login
    activeTracks.forEach(t => {
      if (canAccessTrack(t)) {
        unlockTrack(t);
      } else if (t.gis) {
        renderGisButtonInto(t.gis, t.notice);
      }
    });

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
        t.container.style.setProperty('--clip-x', `${insetX.toFixed(1)}px`);
        t.container.style.setProperty('--clip-y', `${insetY.toFixed(1)}px`);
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
