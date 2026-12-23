(function (global) {
  const DEVELOPERS = {
    'susara-senarathne': {
      id: 'susara-senarathne',
      name: 'Susara Senarathne',
      role: 'Founder & Lead Systems Architect',
      location: 'Kurunegala & Kandy, Sri Lanka',
      initials: 'SS',
      bio: 'Full-stack software engineer specializing in high-speed POS terminals, custom multi-branch ERP platforms, e-commerce sync engines, and browser-based Sri Lankan business tools like CurtissTax.',
      skills: ['POS Systems', 'ERP Architecture', 'E-Commerce Sync', 'PHP / Laravel', 'JavaScript / Electron', 'MySQL'],
      socials: [
        { label: 'WhatsApp ↗', url: 'https://wa.me/94707082300?text=Hi%20Susara%2C%20I%27d%20like%20to%20discuss%20a%20project.' },
        { label: 'Email ↗', url: 'mailto:trycurtiss@gmail.com' },
        { label: 'CurtissTax ↗', url: 'https://taxinvoice.trycurtiss.com' }
      ]
    },
    'santech': {
      id: 'santech',
      name: 'Santech',
      role: 'Partner Engineering Studio',
      location: 'Sri Lanka',
      initials: 'ST',
      bio: 'Engineering partner focused on luxury brand websites, salon booking systems, multi-branch AI-assisted ERP platforms, educational LMS portals, and high-trust e-commerce experiences.',
      skills: ['Luxury E-Commerce', 'Booking Platforms', 'Multi-Branch ERP', 'AI OCR Workflows', 'LMS Portals', 'Local SEO'],
      socials: [
        { label: 'WhatsApp ↗', url: 'https://wa.me/94707082300?text=Hi%20Curtiss%2C%20I%27d%20like%20to%20discuss%20a%20Santech%20solution.' },
        { label: 'Email ↗', url: 'mailto:trycurtiss@gmail.com' }
      ]
    }
  };

  const PARTNERS = [
    { name: 'Kandy Kids', logo: 'partners/Kandy Kids Logo.png' },
    { name: 'Falcon Stationery', logo: 'partners/Falcon Logo.png' },
    { name: 'DMA Auto', logo: 'partners/DMA Logo.png' },
    { name: 'Agri Pro', logo: 'partners/Agri Pro Logo.png' },
    { name: 'Queen Nails by Dil', logo: 'partners/Queen Nail by Dill Logo.png' },
    { name: 'Nail Lounge Kurunegala', logo: 'partners/Nail Longe Logo.png' },
    { name: 'Tiny Togs Baby Care', logo: 'partners/Tiny Togs Baby Care Logo.png' }
  ];

  const PROJECTS = [
    {
      slug: 'curtisstax',
      title: 'CurtissTax',
      developerId: 'susara-senarathne',
      filterGroup: 'web',
      categoryLabel: 'Flagship Web App / SaaS',
      metric: 'Live · taxinvoice.trycurtiss.com',
      url: 'https://taxinvoice.trycurtiss.com',
      logo: null,
      featured: true,
      shortDesc: 'Instant browser-based Sri Lankan tax invoice generator with automatic VAT/tax calculation and print-ready PDF output.',
      overview: 'CurtissTax is our flagship web application built for Sri Lankan businesses that need fast, compliant tax invoices without wrestling with spreadsheets or formatting. Generate sequential, print-ready VAT & SSCL invoices directly in your browser in under a minute.',
      highlights: [
        'Instant browser-based Sri Lankan VAT & SSCL calculation',
        'Sequential invoice numbering and clean print-ready PDF export',
        'Saved business & customer profiles for repeat billing',
        'Zero installation required — live at taxinvoice.trycurtiss.com'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #262626;padding-bottom:0.35rem;margin-bottom:0.35rem;font-weight:700;"><span>TAX INVOICE #0148</span><span>LKR 171,100</span></div><div style="display:flex;justify-content:space-between;color:#a3a3a3;"><span>VAT (18%)</span><span>LKR 26,100</span></div>'
    },
    {
      slug: 'kandy-kids-pos',
      title: 'Kandy Kids POS System',
      developerId: 'susara-senarathne',
      filterGroup: 'pos',
      categoryLabel: 'POS System',
      metric: 'Retail & Apparel · Live Sync',
      url: null,
      logo: 'partners/Kandy Kids Logo.png',
      shortDesc: 'Retail point-of-sale billing, inventory tracking, and sales reporting built for fast counter operations.',
      overview: 'Custom retail POS system engineered for Kandy Kids to handle high-volume apparel, baby care, and toy checkouts. Tightly connected to their online store so every counter sale updates web stock in real time.',
      highlights: [
        'Fast barcode scanning & size/color variant selection',
        '80mm thermal receipt printing & cash drawer integration',
        'Real-time inventory sync with Kandy Kids E-Commerce',
        'Daily cashier shift closings, returns, and profit reports'
      ],
      miniPreview: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.3rem;margin-bottom:0.35rem;"><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Kids Tee · 1,850</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Baby Set · 2,400</div></div><div style="display:flex;justify-content:space-between;font-weight:800;border-top:1px solid #d4d4d4;padding-top:0.25rem;"><span>80mm Thermal Ready</span><span>SYNCED</span></div>'
    },
    {
      slug: 'kandy-kids-ecommerce',
      title: 'Kandy Kids E-Commerce Website',
      developerId: 'susara-senarathne',
      filterGroup: 'web',
      categoryLabel: 'E-Commerce',
      metric: 'Mobile-First · POS Synced',
      url: null,
      logo: 'partners/Kandy Kids Logo.png',
      shortDesc: 'Online shopping platform seamlessly synced with Kandy Kids POS inventory.',
      overview: 'Mobile-first online storefront designed for parents shopping across Sri Lanka. Directly linked to Kandy Kids POS inventory so out-of-stock sizes never oversell and online orders flow straight into fulfillment.',
      highlights: [
        'Mobile-first catalog with age, size, and category filters',
        'Real-time stock sync with the physical shop POS',
        'Cash on Delivery (COD), bank transfer & WhatsApp order support',
        'Automated order status tracking & invoice generation'
      ],
      miniPreview: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.25rem;margin-bottom:0.35rem;"><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Apparel</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Toys</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Gear</div></div><div style="display:flex;justify-content:space-between;font-weight:700;"><span>Cart &amp; Checkout</span><span>LIVE STOCK</span></div>'
    },
    {
      slug: 'dma-pos',
      title: 'DMA POS System',
      developerId: 'susara-senarathne',
      filterGroup: 'pos',
      categoryLabel: 'POS System',
      metric: 'Fast Counter Billing',
      url: null,
      logo: 'partners/DMA Logo.png',
      shortDesc: 'Streamlined billing, barcode checkout, customer tracking, and daily profit reporting for retail.',
      overview: 'Reliable point-of-sale system built for DMA to speed up counter billing, track customer credit accounts, monitor low-stock items, and give owners clear daily profit visibility.',
      highlights: [
        'High-speed barcode & quick-search item billing',
        'Cash, card, and customer credit balance tracking',
        'Automated low-stock alerts and supplier reorder lists',
        'Daily net profit, tax, and cashier shift summaries'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;"><span>Bill #DMA-0892</span><span>Cash / Card</span></div><div style="display:flex;justify-content:space-between;font-weight:800;"><span>Low-Stock Alerts</span><span>ON</span></div>'
    },
    {
      slug: 'falcon-stationery-erp',
      title: 'Falcon Stationery ERP System',
      developerId: 'susara-senarathne',
      filterGroup: 'erp',
      categoryLabel: 'ERP System',
      metric: 'Wholesale · Multi-Module',
      url: null,
      logo: 'partners/Falcon Logo.png',
      shortDesc: 'End-to-end ERP managing purchasing, wholesale inventory, suppliers, billing, and business reports.',
      overview: 'Comprehensive ERP platform built for Falcon Stationery to unify wholesale stock control, supplier purchasing (PO & GRN), credit invoicing, and management reporting across thousands of stationery SKUs.',
      highlights: [
        'Purchase orders (PO), GRNs, and supplier payable ledgers',
        'Wholesale invoicing, credit limits, and aging statements',
        'Real-time stock valuation across warehouses and counters',
        'Seamless integration with Falcon POS terminals'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>GRN #402 · Suppliers</span><span>+1,200 SKUs</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Wholesale Credit</span><span>A/R &amp; Stock Sync</span></div>'
    },
    {
      slug: 'agri-co-op',
      title: 'Agri Co OP System',
      developerId: 'susara-senarathne',
      filterGroup: 'erp',
      categoryLabel: 'ERP / Co-Op',
      metric: 'Member & Stock Ledgers',
      url: null,
      logo: 'partners/Agri Pro Logo.png',
      shortDesc: 'Centralized management system for agricultural co-operative member records, stock, and daily transactions.',
      overview: 'Purpose-built ERP and member management platform for agricultural co-operatives. Replaces manual ledgers with transparent member accounts, input distribution tracking, harvest collection, and audit-ready financial reports.',
      highlights: [
        'Member registration, share ledgers, and transaction histories',
        'Fertilizer, seed, and agricultural input stock control',
        'Daily collection, payout, and loan/credit tracking',
        'Role-based access for clerks, managers, and auditors'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>Member #M-1048</span><span>Active Ledger</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Collection &amp; Inputs</span><span>Audit Ready</span></div>'
    },
    {
      slug: 'falcon-pos',
      title: 'Falcon POS System',
      developerId: 'susara-senarathne',
      filterGroup: 'pos',
      categoryLabel: 'POS System',
      metric: 'High-SKU Stationery',
      url: null,
      logo: 'partners/Falcon Logo.png',
      shortDesc: 'High-speed stationery counter POS built to handle large SKU catalogs alongside Falcon ERP.',
      overview: 'Counter-ready POS terminal engineered for Falcon Stationery to bill thousands of stationery items rapidly with both retail and wholesale pricing tiers, connected directly to Falcon ERP.',
      highlights: [
        'Instant barcode & SKU search across large stationery catalogs',
        'Retail & wholesale tier pricing right at checkout',
        'Thermal receipt & tax invoice printing',
        'Live stock & sales sync with Falcon Stationery ERP'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;"><span>Scan: 890123456</span><span>A4 Book × 10</span></div><div style="display:flex;justify-content:space-between;font-weight:800;"><span>Retail &amp; Wholesale</span><span>LKR 4,500</span></div>'
    },
    {
      slug: 'queen-nails-by-dil',
      title: 'Queen Nails by Dil',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Website & Booking',
      metric: 'Live · queennails.lk',
      url: 'https://queennails.lk',
      logo: 'partners/Queen Nail by Dill Logo.png',
      shortDesc: 'Mobile-first luxury nail salon website in Kurunegala with service catalog, nail-art gallery, client reviews, local SEO, and digital booking passes.',
      overview: 'A luxury mobile-first salon website built for Queen Nails by Dil in Kurunegala. Designed to convert social media visitors into confirmed appointments with a curated service catalog, nail-art gallery, verified client reviews, local SEO, and digital booking passes.',
      highlights: [
        'Mobile-first luxury UI with curated nail-art gallery',
        'Structured service catalog with transparent pricing',
        'Digital booking passes & instant appointment flow',
        'Local SEO optimization & client review showcase'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>queennails.lk</span><span>Kurunegala</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Digital Booking Pass</span><span>Gallery &amp; SEO</span></div>'
    },
    {
      slug: 'nail-lounge-kurunegala',
      title: 'Nail Lounge Kurunegala',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Website & Booking',
      metric: 'Live · naillounge.lk',
      url: 'https://naillounge.lk',
      logo: 'partners/Nail Longe Logo.png',
      shortDesc: 'Editorial salon booking website with custom styling, responsive service menus, 20/50 Loyalty Club booking flow, and WhatsApp booking integration.',
      overview: 'Editorial salon booking experience crafted for Nail Lounge Kurunegala. Combines high-fashion typography and responsive service menus with their signature 20/50 Loyalty Club booking flow and direct WhatsApp appointment integration.',
      highlights: [
        'Editorial layout with custom styling & responsive menus',
        'Integrated 20/50 Loyalty Club booking flow',
        'One-tap WhatsApp booking confirmation',
        'Fast mobile load speed for Instagram & TikTok traffic'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>naillounge.lk</span><span>20/50 Loyalty Club</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Service Menus</span><span>WhatsApp Booking</span></div>'
    },
    {
      slug: 'new-ms-tyre-traders',
      title: 'New M.S Tyre Traders',
      developerId: 'santech',
      filterGroup: 'erp',
      categoryLabel: 'Multi-Branch ERP',
      metric: 'Live · ms.santechit.net',
      url: 'https://ms.santechit.net',
      logo: null,
      shortDesc: 'Centralized tyre distribution and financial management system with AI OCR invoice scanning, unified credit control, cheque tracking, fleet dispatch sheets, route beats, and WhatsApp alerts.',
      overview: 'Enterprise multi-branch tyre distribution and financial management ERP built for New M.S Tyre Traders. Automates supplier invoice entry with AI OCR scanning while unifying credit control, cheque tracking, fleet dispatch sheets, route beats, and automated WhatsApp alerts.',
      highlights: [
        'AI OCR invoice scanning for rapid stock & cost entry',
        'Unified multi-branch credit control & cheque tracking',
        'Fleet dispatch sheets and sales route beat management',
        'Automated WhatsApp alerts for invoices & due payments'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>AI OCR · Credit Control</span><span>Multi-Branch</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Fleet Dispatch &amp; Cheques</span><span>WhatsApp Alerts</span></div>'
    },
    {
      slug: 'museum-academy',
      title: 'Museum Academy',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Web Platform / LMS',
      metric: 'Live · museummaho.com',
      url: 'https://museummaho.com',
      logo: null,
      shortDesc: 'Educational academy management portal featuring weekly timetables, tutor directory, role-based dashboards (admin, teachers, students, parents), attendance, marks, and performance analytics.',
      overview: 'Full-featured educational academy web platform and LMS for Museum Academy. Provides public weekly timetables and a tutor directory alongside dedicated role-based dashboards for admins, teachers, students, and parents to track attendance, exam marks, and performance analytics.',
      highlights: [
        'Role-based dashboards for Admin, Teachers, Students & Parents',
        'Interactive weekly timetables & tutor directory',
        'Digital attendance tracking & exam marks management',
        'Student performance analytics and progress reporting'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>museummaho.com</span><span>4 Role Dashboards</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Timetables &amp; Attendance</span><span>Marks Analytics</span></div>'
    },
    {
      slug: 'gempire',
      title: 'Gempire',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'E-Commerce',
      metric: 'Live · gempire.lk',
      url: 'https://gempire.lk',
      logo: null,
      shortDesc: 'Dark-themed luxury e-commerce platform and vault for certified unheated Ceylon sapphires and rubies, featuring GIA/GRS/CGL certification details, inquiry flows, and a gemology journal.',
      overview: 'High-trust, dark-themed luxury e-commerce platform and digital vault for Gempire, showcasing certified unheated Ceylon sapphires and rubies. Built with detailed GIA/GRS/CGL certification displays, direct collector inquiry flows, and an editorial gemology journal.',
      highlights: [
        'Dark-themed luxury vault UI for high-value gemstones',
        'GIA / GRS / CGL certification specs & provenance details',
        'Direct collector inquiry & private viewing flows',
        'Integrated editorial gemology journal'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>gempire.lk</span><span>GIA / GRS / CGL</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Ceylon Sapphires Vault</span><span>Gemology Journal</span></div>'
    }
  ];

  global.CURTISS_DATA = {
    DEVELOPERS: DEVELOPERS,
    PARTNERS: PARTNERS,
    PROJECTS: PROJECTS
  };
})(window);
