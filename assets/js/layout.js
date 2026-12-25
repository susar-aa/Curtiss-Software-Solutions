(function () {
  const cleanPath = (window.location.pathname || '').replace(/\/+$/, '');
  const parts = cleanPath.split('/').filter(Boolean);
  const lastSeg = (parts[parts.length - 1] || '').replace(/\.html$/, '');
  const parentSeg = parts.length >= 2 ? parts[parts.length - 2] : '';
  const knownPages = ['pos', 'erp', 'websites', 'custom-software', 'curtisstax', 'about', 'contact', 'partners', 'project', 'developer', 'privacy', 'terms', 'brand-kit'];
  let slug = knownPages.includes(lastSeg) ? lastSeg : 'index';
  if (parentSeg === 'projects') slug = 'project';
  if (parentSeg === 'developers') slug = 'developer';
  const isSolutionsPage = ['pos', 'erp', 'websites', 'custom-software', 'curtisstax'].includes(slug);
  const isHome = slug === 'index';

  function activeCls(cond) {
    return cond ? ' active' : '';
  }

  function ariaCurrent(cond) {
    return cond ? ' aria-current="page"' : '';
  }

  const headerHtml = `
    <div class="container nav-bar">
      <a href="./" class="brand-wordmark">Curtiss.</a>

      <nav aria-label="Primary" class="desktop-nav">
        <a href="./" class="nav-link${activeCls(isHome)}"${ariaCurrent(isHome)}>Home</a>
        <div class="nav-dropdown">
          <button type="button" class="nav-link nav-dropdown-trigger${activeCls(isSolutionsPage)}" aria-expanded="false">
            <span>Solutions</span><span aria-hidden="true">▾</span>
          </button>
          <div class="nav-dropdown-menu" role="menu">
            <a href="pos" class="nav-dropdown-item" role="menuitem"><span>POS Systems</span><span>→</span></a>
            <a href="erp" class="nav-dropdown-item" role="menuitem"><span>ERP Solutions</span><span>→</span></a>
            <a href="websites" class="nav-dropdown-item" role="menuitem"><span>Websites &amp; E-Commerce</span><span>→</span></a>
            <a href="custom-software" class="nav-dropdown-item" role="menuitem"><span>Mobile Apps &amp; Custom</span><span>→</span></a>
            <a href="curtisstax" class="nav-dropdown-item" role="menuitem"><span>CurtissTax</span><span class="badge-live"><span class="dot-live"></span>Live</span></a>
          </div>
        </div>
        <a href="${isHome ? '#home-work' : './#home-work'}" class="nav-link">Our Work</a>
        <a href="about" class="nav-link${activeCls(slug === 'about')}"${ariaCurrent(slug === 'about')}>About Us</a>
        <a href="contact" class="nav-link${activeCls(slug === 'contact')}"${ariaCurrent(slug === 'contact')}>Contact</a>
      </nav>

      <a href="contact" class="btn btn-primary btn-sm header-cta">
        <span>Let's Talk ↗</span>
      </a>

      <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false" aria-controls="mobileMenu">
        <svg id="menuIconOpen" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="square" d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
        <svg id="menuIconClose" width="20" height="20" style="display:none;" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="square" d="M6 6l12 12M6 18L18 6"/>
        </svg>
      </button>
    </div>

    <div id="mobileMenu" class="mobile-drawer">
      <div class="mobile-drawer-links">
        <a href="./" class="mobile-drawer-link${activeCls(isHome)}">Home</a>
        <a href="pos" class="mobile-drawer-link${activeCls(slug === 'pos')}">POS Systems</a>
        <a href="erp" class="mobile-drawer-link${activeCls(slug === 'erp')}">ERP Solutions</a>
        <a href="websites" class="mobile-drawer-link${activeCls(slug === 'websites')}">Websites &amp; E-Commerce</a>
        <a href="custom-software" class="mobile-drawer-link${activeCls(slug === 'custom-software')}">Mobile Apps &amp; Custom</a>
        <a href="curtisstax" class="mobile-drawer-link${activeCls(slug === 'curtisstax')}">
          <span>CurtissTax</span>
          <span class="badge-live"><span class="dot-live"></span>Live</span>
        </a>
        <a href="about" class="mobile-drawer-link${activeCls(slug === 'about')}">About Us</a>
        <a href="contact" class="mobile-drawer-link${activeCls(slug === 'contact')}">Contact</a>
        <a href="https://wa.me/94707082300?text=Hi%20Curtiss%2C%20I%27d%20like%20to%20discuss%20a%20software%20solution%20for%20my%20business."
           target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="margin-top:0.75rem;">
          WhatsApp 070 708 2300 ↗
        </a>
      </div>
    </div>
  `;

  const footerHtml = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-wordmark">Curtiss.</div>
          <p style="font-size:0.875rem;color:var(--subtle);margin-top:0.5rem;">Software built for your business.</p>
          <p style="font-size:0.75rem;color:var(--subtle);margin-top:0.75rem;">Kurunegala, Sri Lanka</p>
        </div>
        <div>
          <div class="eyebrow" style="margin-bottom:0.75rem;">Solutions</div>
          <ul class="footer-list">
            <li><a href="pos">POS Systems</a></li>
            <li><a href="erp">ERP Solutions</a></li>
            <li><a href="websites">Websites &amp; E-Commerce</a></li>
            <li><a href="custom-software">Mobile Apps &amp; Custom</a></li>
          </ul>
        </div>
        <div>
          <div class="eyebrow" style="margin-bottom:0.75rem;">Company &amp; Developers</div>
          <ul class="footer-list">
            <li><a href="about">About Us</a></li>
            <li><a href="partners">Brand Partners</a></li>
            <li><a href="developers/susara-senarathne">Susara Senarathne</a></li>
            <li><a href="developers/santech">Ishanga Mallawaarachchi</a></li>
            <li><a href="curtisstax" style="font-weight:700;color:#000;">CurtissTax</a></li>
          </ul>
        </div>
        <div>
          <div class="eyebrow" style="margin-bottom:0.75rem;">Contact</div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;font-weight:700;">
            <a href="https://wa.me/94707082300" target="_blank" rel="noopener noreferrer" class="underline-link mono-num">070 708 2300</a>
            <a href="mailto:trycurtiss@gmail.com" class="underline-link">trycurtiss@gmail.com</a>
          </div>
          <div style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.8125rem;font-weight:700;">
            <a href="https://share.google/MMUkx0UYosJhYsLCp" target="_blank" rel="noopener noreferrer" class="underline-link">Google Profile ↗</a>
            <a href="https://www.facebook.com/trycurtiss" target="_blank" rel="noopener noreferrer" class="underline-link">Facebook ↗</a>
            <a href="https://www.instagram.com/trycurtiss" target="_blank" rel="noopener noreferrer" class="underline-link">Instagram ↗</a>
          </div>
          <div style="margin-top:0.85rem;display:flex;gap:0.75rem;font-size:0.75rem;color:var(--subtle);">
            <a href="privacy" class="underline-link">Privacy Policy</a>
            <a href="terms" class="underline-link">Terms</a>
          </div>
        </div>
      </div>
      <div style="padding-top:1.5rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;font-size:0.75rem;color:var(--subtle);">
        <div>© 2026 Curtiss Software Solutions. All rights reserved.</div>
        <div>Software built for your business.</div>
      </div>
    </div>
  `;

  const headerEl = document.querySelector('header.site-header');
  if (headerEl) {
    headerEl.innerHTML = headerHtml;
  }

  const footerEl = document.querySelector('footer.site-footer');
  if (footerEl) {
    footerEl.innerHTML = footerHtml;
  }
})();
