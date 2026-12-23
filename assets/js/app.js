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

  // ---- Portfolio Data & Filter (Home Page) ----
  const PROJECTS = [
    {
      id: 'curtisstax',
      title: 'CurtissTax',
      category: 'web',
      tag: 'Flagship Web App',
      metric: 'Live · taxinvoice.trycurtiss.com',
      desc: 'Instant browser-based Sri Lankan tax invoice generator with automatic VAT/SSCL math and print-ready PDF output.',
      ctaLabel: 'Open Site ↗',
      url: 'https://taxinvoice.trycurtiss.com',
      featured: true,
      miniPreview: `
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #262626;padding-bottom:0.35rem;margin-bottom:0.35rem;font-weight:700;">
          <span>TAX INVOICE #0148</span><span>LKR 171,100</span>
        </div>
        <div style="display:flex;justify-content:space-between;color:#a3a3a3;">
          <span>VAT (18%)</span><span>LKR 26,100</span>
        </div>
      `,
      highlights: [
        'Instant browser-based Sri Lankan VAT & SSCL invoice calculation',
        'Sequential invoice numbering and clean PDF export',
        'Zero installation — live at taxinvoice.trycurtiss.com'
      ]
    },
    {
      id: 'kandy-kids-pos',
      title: 'Kandy Kids POS System',
      category: 'pos',
      tag: 'POS System',
      metric: 'Retail & Apparel · Live Sync',
      desc: 'High-volume retail point-of-sale billing, barcode checkout, and real-time stock tracking synced with online orders.',
      ctaLabel: 'Try Live POS Demo →',
      url: 'pos.html#pos-demo',
      miniPreview: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.3rem;margin-bottom:0.35rem;">
          <div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Kids Tee · 1,850</div>
          <div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Baby Set · 2,400</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:800;border-top:1px solid #d4d4d4;padding-top:0.25rem;">
          <span>80mm Thermal Ready</span><span>SYNCED</span>
        </div>
      `,
      highlights: [
        'Barcode & size/color variant billing at the counter',
        'Automatic stock deduction shared with Kandy Kids E-Commerce',
        'Daily cashier shift closing & profit summaries'
      ]
    },
    {
      id: 'kandy-kids-web',
      title: 'Kandy Kids E-Commerce',
      category: 'web',
      tag: 'E-Commerce Website',
      metric: 'Mobile-First · POS Synced',
      desc: 'Full online shopping platform connected directly to retail shop inventory for zero-oversell order fulfillment.',
      ctaLabel: 'Explore Websites →',
      url: 'websites.html',
      miniPreview: `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.25rem;margin-bottom:0.35rem;">
          <div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Apparel</div>
          <div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Toys</div>
          <div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Gear</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:700;">
          <span>Cart &amp; COD / PayHere</span><span>LIVE STOCK</span>
        </div>
      `,
      highlights: [
        'Mobile-first storefront with category & age filters',
        'Real-time inventory sync with Kandy Kids POS',
        'WhatsApp & online checkout workflows'
      ]
    },
    {
      id: 'falcon-erp',
      title: 'Falcon Stationery ERP System',
      category: 'erp',
      tag: 'ERP System',
      metric: 'Wholesale · Multi-Module',
      desc: 'End-to-end ERP managing purchasing, wholesale inventory, suppliers, credit billing, and business reports.',
      ctaLabel: 'Explore ERP Solutions →',
      url: 'erp.html',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;">
          <span>GRN #402 · Suppliers</span><span>+1,200 SKUs</span>
        </div>
        <div style="display:flex;justify-content:space-between;color:#525252;">
          <span>Wholesale Credit</span><span>A/R &amp; Stock Sync</span>
        </div>
      `,
      highlights: [
        'Purchase orders (PO), GRNs, and supplier payable tracking',
        'Wholesale invoicing, credit limits, and aging statements',
        'Connected directly to Falcon POS counters'
      ]
    },
    {
      id: 'falcon-pos',
      title: 'Falcon POS System',
      category: 'pos',
      tag: 'POS System',
      metric: 'High-SKU Stationery',
      desc: 'Fast stationery counter POS built to handle thousands of SKUs alongside the Falcon ERP backend.',
      ctaLabel: 'Try Live POS Demo →',
      url: 'pos.html#pos-demo',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;">
          <span>Scan: 890123456</span><span>A4 Book × 10</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:800;">
          <span>Retail &amp; Wholesale Price</span><span>LKR 4,500</span>
        </div>
      `,
      highlights: [
        'Instant barcode lookup across thousands of stationery SKUs',
        'Retail & wholesale tier pricing at checkout',
        'Direct stock & sales sync with Falcon Stationery ERP'
      ]
    },
    {
      id: 'agri-coop',
      title: 'Agri Co OP System',
      category: 'erp',
      tag: 'Co-Op / ERP',
      metric: 'Member & Stock Ledgers',
      desc: 'Centralized platform for agricultural co-operative member accounts, collection, stock, and transparent reporting.',
      ctaLabel: 'Explore ERP Solutions →',
      url: 'erp.html',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;">
          <span>Member #M-1048</span><span>Active Ledger</span>
        </div>
        <div style="display:flex;justify-content:space-between;color:#525252;">
          <span>Collection &amp; Inputs</span><span>Audit Ready</span>
        </div>
      `,
      highlights: [
        'Member registration, share ledgers, and transaction history',
        'Fertilizer/seed distribution & harvest collection tracking',
        'Committee-ready financial & stock summaries'
      ]
    },
    {
      id: 'dma-pos',
      title: 'DMA POS System',
      category: 'pos',
      tag: 'POS System',
      metric: 'Fast Counter Billing',
      desc: 'Reliable retail & auto parts billing, barcode scanning, customer credit tracking, and daily profit reporting.',
      ctaLabel: 'Try Live POS Demo →',
      url: 'pos.html#pos-demo',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;">
          <span>Bill #DMA-0892</span><span>Cash / Card</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-weight:800;">
          <span>Low-Stock Alerts</span><span>ON</span>
        </div>
      `,
      highlights: [
        'Fast counter billing with cash, card, and credit tracking',
        'Real-time stock alerts and supplier reorder tracking',
        'Daily net profit & cashier shift reports'
      ]
    },
    {
      id: 'curtiss-books',
      title: 'CurtissBooks',
      category: 'erp',
      tag: 'Accounting Software',
      metric: 'Desktop & Local DB · P&L',
      desc: 'Dedicated business bookkeeping and accounting platform for ledgers, expenses, invoicing, and financial statements.',
      ctaLabel: 'Explore ERP & Books →',
      url: 'erp.html',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;">
          <span>Profit &amp; Loss</span><span>Trial Balance</span>
        </div>
        <div style="display:flex;justify-content:space-between;color:#525252;">
          <span>Double-Entry Ledger</span><span>Offline DB</span>
        </div>
      `,
      highlights: [
        'Double-entry accounting, chart of accounts, and journal entries',
        'Expense tracking, customer/supplier ledgers, and P&L reports',
        'Fast desktop performance with local database reliability'
      ]
    },
    {
      id: 'curtiss-sms',
      title: 'CurtissSMS',
      category: 'web',
      tag: 'Messaging Platform',
      metric: 'Bulk SMS · OTP & Alerts',
      desc: 'Business SMS gateway and campaign platform for order alerts, OTP verification, and customer notifications.',
      ctaLabel: 'Explore Web & SaaS →',
      url: 'websites.html',
      miniPreview: `
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;">
          <span>Sender ID: CURTISS</span><span>99.4% Delivered</span>
        </div>
        <div style="display:flex;justify-content:space-between;color:#525252;">
          <span>POS Receipts &amp; OTP API</span><span>REST Ready</span>
        </div>
      `,
      highlights: [
        'Transactional SMS alerts for POS invoices & e-commerce orders',
        'OTP verification API for web and mobile apps',
        'Targeted bulk promotional campaigns with delivery logs'
      ]
    }
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const portfolioFilters = document.getElementById('portfolioFilters');
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectModalBtn = document.getElementById('closeProjectModalBtn');

  function openProjectPreview(id) {
    const p = PROJECTS.find(item => item.id === id);
    if (!p || !projectModal || !projectModalBody) return;
    const isExternal = p.url.startsWith('http');
    const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    projectModalBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
        <span class="card-tag" style="background:#000;color:#fff;border-color:#000;">${escapeHtml(p.tag)}</span>
        <span class="mono-num" style="font-size:0.75rem;color:#525252;font-weight:700;">${escapeHtml(p.metric)}</span>
      </div>
      <h3 class="heading-tight" style="font-size:1.5rem;margin:0 0 0.5rem;">${escapeHtml(p.title)}</h3>
      <p style="font-size:0.9375rem;color:#525252;margin:0 0 1rem;line-height:1.6;">${escapeHtml(p.desc)}</p>
      <div style="border:1px solid #d4d4d4;background:#f7f7f7;padding:1rem;margin-bottom:1.25rem;" class="mono-num">
        <div class="preview-dots">
          <span class="preview-dot"></span><span class="preview-dot"></span><span class="preview-dot"></span>
          <span style="font-size:0.65rem;color:#737373;margin-left:0.25rem;text-transform:uppercase;font-weight:700;">System UI Preview</span>
        </div>
        ${p.miniPreview}
      </div>
      <ul style="list-style:none;padding:0;margin:0 0 1.5rem;display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;">
        ${p.highlights.map(h => `<li style="display:flex;gap:0.5rem;"><strong style="color:#000;">✓</strong><span>${escapeHtml(h)}</span></li>`).join('')}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
        <a href="${escapeHtml(p.url)}"${targetAttr} class="btn btn-primary">${escapeHtml(p.ctaLabel)}</a>
        <a href="https://wa.me/94707082300?text=${encodeURIComponent('Hi Curtiss, I would like a demo/details for ' + p.title + '.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Request Demo on WhatsApp ↗</a>
      </div>
    `;
    projectModal.classList.add('open');
  }

  function renderPortfolio(filter) {
    if (!portfolioGrid) return;
    const items = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    portfolioGrid.innerHTML = items.map(p => {
      const isDark = Boolean(p.featured);
      const cardCls = isDark ? 'card card-lift card-dark' : 'card card-lift';
      const tagCls = isDark ? 'card-tag card-tag-dark' : 'card-tag';
      const textStyle = isDark ? 'color:#d4d4d4;' : 'color:#525252;';
      const metricStyle = isDark ? 'color:#a3a3a3;' : 'color:#737373;';
      const borderStyle = isDark ? 'border-color:#262626;' : '';
      const isExternal = p.url.startsWith('http');
      const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';

      return `
        <article class="${cardCls}">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
              <span class="${tagCls}">${escapeHtml(p.tag)}</span>
              <span class="mono-num" style="font-size:0.7rem;font-weight:700;${metricStyle}">${escapeHtml(p.metric)}</span>
            </div>
            <h3 style="font-size:1.25rem;font-weight:800;letter-spacing:-0.02em;margin:1rem 0 0;">${escapeHtml(p.title)}</h3>
            <p style="margin-top:0.5rem;font-size:0.875rem;line-height:1.55;${textStyle}">${escapeHtml(p.desc)}</p>
            <div class="preview-frame mono-num">
              <div class="preview-dots">
                <span class="preview-dot"></span><span class="preview-dot"></span><span class="preview-dot"></span>
              </div>
              ${p.miniPreview}
            </div>
          </div>
          <div class="card-footer-link" style="${borderStyle}">
            <a href="${escapeHtml(p.url)}"${targetAttr}>${escapeHtml(p.ctaLabel)}</a>
            <button type="button" data-preview-id="${escapeHtml(p.id)}" style="background:none;border:0;color:inherit;font-size:0.75rem;font-weight:700;text-decoration:underline;cursor:pointer;">Preview</button>
          </div>
        </article>
      `;
    }).join('');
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

    portfolioGrid.addEventListener('click', function (e) {
      const prevBtn = e.target.closest('[data-preview-id]');
      if (prevBtn) {
        openProjectPreview(prevBtn.getAttribute('data-preview-id'));
      }
    });

    if (closeProjectModalBtn && projectModal) {
      closeProjectModalBtn.addEventListener('click', () => projectModal.classList.remove('open'));
      projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) projectModal.classList.remove('open');
      });
    }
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
        window.location.href = `mailto:hello@trycurtiss.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    }
  }

  // ---- Live CurtissPOS Embed Loader (pos.html) ----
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
