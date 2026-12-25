(function (global) {
  const DEVELOPERS = {
    'susara-senarathne': {
      id: 'susara-senarathne',
      name: 'Susara Senarathne',
      role: 'Founder & Lead Systems Architect',
      location: 'Kurunegala, Sri Lanka 🇱🇰',
      birthday: '2006.04.19',
      whatsappDisplay: '076 140 7875',
      whatsappUrl: 'https://wa.me/94761407875',
      email: 'its.susara@gmail.com',
      initials: 'SS',
      bio: 'Full-stack software engineer specializing in high-speed POS terminals, custom multi-branch ERP platforms, e-commerce sync engines, and browser-based Sri Lankan business tools like CurtissTax.',
      skills: ['POS Systems', 'ERP Architecture', 'E-Commerce Sync', 'PHP / Laravel', 'JavaScript / Electron', 'MySQL'],
      socials: [
        { label: 'WhatsApp ↗', url: 'https://wa.me/94761407875', primary: true },
        { label: 'Email ↗', url: 'mailto:its.susara@gmail.com' },
        { label: 'GitHub ↗', url: 'https://github.com/susar-aa' },
        { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/in/susara-senarathne-121ba5312/' },
        { label: 'Instagram ↗', url: 'https://www.instagram.com/susar.aa/' },
        { label: 'Facebook ↗', url: 'https://www.facebook.com/profile.php?id=61590768809448' },
        { label: 'TikTok ↗', url: 'https://www.tiktok.com/@susar.aa' },
        { label: 'Snapchat ↗', url: 'https://www.snapchat.com/@susara-aa?share_id=ktomX62K8vk&locale=en-GB' },
        { label: 'CurtissTax ↗', url: 'https://taxinvoice.trycurtiss.com' }
      ]
    },
    'santech': {
      id: 'santech',
      name: 'Ishanga Mallawaarachchi',
      brandName: 'Santech',
      brandUrl: 'https://santechit.net',
      role: 'Founder & Partner Engineer · Santech',
      location: 'Kurunegala, Sri Lanka 🇱🇰',
      email: 'ishangamallawaarachchi@gmail.com',
      initials: 'IM',
      bio: 'Founder of Santech, specializing in luxury brand websites, salon booking systems, multi-branch AI-assisted ERP platforms, educational LMS portals, and high-trust e-commerce experiences.',
      skills: ['Luxury E-Commerce', 'Booking Platforms', 'Multi-Branch ERP', 'AI OCR Workflows', 'LMS Portals', 'Local SEO'],
      socials: [
        { label: 'Santech.net ↗', url: 'https://santechit.net', primary: true },
        { label: 'Email ↗', url: 'mailto:ishangamallawaarachchi@gmail.com' },
        { label: 'Instagram ↗', url: 'https://www.instagram.com/itzme.santa_?avpt=MWN4eXpnNGs2YXVjNA==' },
        { label: 'Facebook ↗', url: 'https://www.facebook.com/share/1W6HMGgCia/?mibextid=wwXIfr' },
        { label: 'TikTok ↗', url: 'https://www.tiktok.com/@santech_it?_r=1&_t=ZS-9CTSDZ3iwYp' }
      ]
    }
  };

  const PARTNERS = [
    {
      name: 'Kandy Kids',
      logo: 'partners/Kandy Kids Logo.png',
      industry: 'Kids Apparel & Baby Care',
      location: 'Kandy, Sri Lanka',
      summary: 'High-volume retail store and online storefront powered by a unified Curtiss POS and e-commerce inventory sync.',
      projectSlug: 'kandy-kids-pos'
    },
    {
      name: 'Falcon Stationery',
      logo: 'partners/Falcon Logo.png',
      industry: 'Wholesale & Retail Stationery',
      location: 'Sri Lanka',
      summary: 'Large-SKU stationery distributor running end-to-end wholesale purchasing, stock control, and counter billing on Falcon ERP & POS.',
      projectSlug: 'falcon-stationery-erp'
    },
    {
      name: 'DMA Auto',
      logo: 'partners/DMA Logo.png',
      industry: 'Automotive & Retail',
      location: 'Sri Lanka',
      summary: 'Streamlined counter billing, barcode inventory control, customer credit tracking, and daily profit reporting.',
      projectSlug: 'dma-pos'
    },
    {
      name: 'Agri Pro',
      logo: 'partners/Agri Pro Logo.png',
      industry: 'Agricultural Co-Operative',
      location: 'Sri Lanka',
      summary: 'Centralized co-operative platform managing member ledgers, agricultural inputs, harvest collection, and audit reporting.',
      projectSlug: 'agri-co-op'
    },
    {
      name: 'Queen Nails by Dil',
      logo: 'partners/Queen Nail by Dill Logo.png',
      industry: 'Luxury Beauty & Nail Salon',
      location: 'Kurunegala, Sri Lanka',
      summary: 'Mobile-first salon website featuring service catalogs, nail-art gallery, client reviews, local SEO, and digital booking passes.',
      projectSlug: 'queen-nails-by-dil'
    },
    {
      name: 'Nail Lounge Kurunegala',
      logo: 'partners/Nail Longe Logo.png',
      industry: 'Nail Salon & Loyalty Club',
      location: 'Kurunegala, Sri Lanka',
      summary: 'Editorial salon booking website with responsive service menus, 20/50 Loyalty Club flow, and WhatsApp booking.',
      projectSlug: 'nail-lounge-kurunegala'
    },
    {
      name: 'Tiny Togs Baby Care',
      logo: 'partners/Tiny Togs Baby Care Logo.png',
      industry: 'Baby Care & Retail',
      location: 'Sri Lanka',
      summary: 'Retail brand partner supported with tailored point-of-sale and inventory management workflows.',
      projectSlug: null
    }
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
      allowIframe: true,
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
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #262626;padding-bottom:0.35rem;margin-bottom:0.35rem;font-weight:700;"><span>TAX INVOICE #0148</span><span>LKR 171,100</span></div><div style="display:flex;justify-content:space-between;color:#a3a3a3;"><span>VAT (18%)</span><span>LKR 26,100</span></div>',
      businessProfile: {
        name: 'CurtissTax',
        industry: 'Tax & Invoicing SaaS',
        location: 'Islandwide, Sri Lanka',
        about: 'CurtissTax helps Sri Lankan businesses, freelancers, and VAT-registered companies issue clean, compliant tax invoices in seconds without manual spreadsheet formatting.',
        services: ['VAT & SSCL Invoicing', 'Print-Ready PDF Export', 'Business Profile Presets', 'Instant Browser Access']
      }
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
      miniPreview: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.3rem;margin-bottom:0.35rem;"><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Kids Tee · 1,850</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;font-weight:700;">Baby Set · 2,400</div></div><div style="display:flex;justify-content:space-between;font-weight:800;border-top:1px solid #d4d4d4;padding-top:0.25rem;"><span>80mm Thermal Ready</span><span>SYNCED</span></div>',
      businessProfile: {
        name: 'Kandy Kids',
        industry: 'Kids Apparel, Toys & Baby Care',
        location: 'Kandy, Sri Lanka',
        about: 'Kandy Kids is a popular family retail destination offering quality kids clothing, newborn essentials, school gear, and toys in Kandy and islandwide.',
        services: ['Kids Clothing', 'Baby Care Essentials', 'School Bags & Gear', 'In-Store & Online Shopping']
      }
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
      miniPreview: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.25rem;margin-bottom:0.35rem;"><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Apparel</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Toys</div><div style="background:#fff;border:1px solid #e5e5e5;padding:0.25rem;text-align:center;">Gear</div></div><div style="display:flex;justify-content:space-between;font-weight:700;"><span>Cart &amp; Checkout</span><span>LIVE STOCK</span></div>',
      businessProfile: {
        name: 'Kandy Kids',
        industry: 'Kids Apparel & E-Commerce',
        location: 'Kandy & Islandwide Delivery',
        about: 'Kandy Kids brings trusted children’s fashion, baby care products, and toys online with real-time stock accuracy and islandwide delivery across Sri Lanka.',
        services: ['Online Kids Store', 'Islandwide COD Delivery', 'Baby & Toddler Apparel', 'Toys & Nursery Gear']
      }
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
      miniPreview: '<div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;"><span>Bill #DMA-0892</span><span>Cash / Card</span></div><div style="display:flex;justify-content:space-between;font-weight:800;"><span>Low-Stock Alerts</span><span>ON</span></div>',
      businessProfile: {
        name: 'DMA Auto',
        industry: 'Automotive & Retail',
        location: 'Sri Lanka',
        about: 'DMA Auto serves vehicle owners and workshops with fast counter service, spare parts availability, and transparent customer billing.',
        services: ['Auto Parts & Accessories', 'Fast Counter Billing', 'Customer Credit Accounts', 'Stock Tracking']
      }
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
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>GRN #402 · Suppliers</span><span>+1,200 SKUs</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Wholesale Credit</span><span>A/R &amp; Stock Sync</span></div>',
      businessProfile: {
        name: 'Falcon Stationery (Pvt) Ltd',
        industry: 'Wholesale & Retail Stationery',
        location: 'Sri Lanka',
        about: 'Falcon Stationery supplies schools, offices, and bookshops with thousands of stationery, paper, and office supply products at wholesale and retail scale.',
        services: ['Wholesale Stationery', 'Office & School Supplies', 'Bulk B2B Orders', 'Multi-Tier Pricing']
      }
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
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>Member #M-1048</span><span>Active Ledger</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Collection &amp; Inputs</span><span>Audit Ready</span></div>',
      businessProfile: {
        name: 'Agri Pro / Agri Co-Op',
        industry: 'Agricultural Co-Operative',
        location: 'Sri Lanka',
        about: 'Supporting local farmers and agricultural communities with organized input supply, harvest collection, member savings/credit ledgers, and transparent governance.',
        services: ['Member Accounts', 'Fertilizer & Seed Supply', 'Harvest Collection', 'Co-Op Financial Ledgers']
      }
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
      miniPreview: '<div style="display:flex;justify-content:space-between;background:#fff;border:1px solid #e5e5e5;padding:0.25rem;margin-bottom:0.3rem;font-weight:700;"><span>Scan: 890123456</span><span>A4 Book × 10</span></div><div style="display:flex;justify-content:space-between;font-weight:800;"><span>Retail &amp; Wholesale</span><span>LKR 4,500</span></div>',
      businessProfile: {
        name: 'Falcon Stationery (Pvt) Ltd',
        industry: 'Stationery Retail & Wholesale',
        location: 'Sri Lanka',
        about: 'Falcon Stationery delivers rapid counter service for retail shoppers and bulk stationery buyers backed by real-time ERP inventory.',
        services: ['Fast Counter Checkout', 'School & Office Supplies', 'Bulk Stationery Billing', 'ERP Stock Sync']
      }
    },
    {
      slug: 'queen-nails-by-dil',
      title: 'Queen Nails by Dil',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Website & Booking',
      metric: 'Live · queennails.lk',
      url: 'https://queennails.lk',
      allowIframe: true,
      logo: 'partners/Queen Nail by Dill Logo.png',
      shortDesc: 'Mobile-first luxury nail salon website in Kurunegala with service catalog, nail-art gallery, client reviews, local SEO, and digital booking passes.',
      overview: 'A luxury mobile-first salon website built for Queen Nails by Dil in Kurunegala. Designed to convert social media visitors into confirmed appointments with a curated service catalog, nail-art gallery, verified client reviews, local SEO, and digital booking passes.',
      highlights: [
        'Mobile-first luxury UI with curated nail-art gallery',
        'Structured service catalog with transparent pricing',
        'Digital booking passes & instant appointment flow',
        'Local SEO optimization & client review showcase'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>queennails.lk</span><span>Kurunegala</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Digital Booking Pass</span><span>Gallery &amp; SEO</span></div>',
      businessProfile: {
        name: 'Queen Nails by Dil',
        industry: 'Luxury Nail Salon & Beauty Studio',
        location: 'Kurunegala, Sri Lanka',
        about: 'Queen Nails by Dil is a premier luxury nail studio in Kurunegala known for bespoke nail art, gel extensions, bridal nail styling, and hygienic salon care with instant digital booking passes.',
        services: ['Gel Manicures & Pedicures', 'Acrylic & Polygel Extensions', 'Bridal & Custom Nail Art', 'Digital Booking Passes']
      }
    },
    {
      slug: 'nail-lounge-kurunegala',
      title: 'Nail Lounge Kurunegala',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Website & Booking',
      metric: 'Live · naillounge.lk',
      url: 'https://naillounge.lk',
      allowIframe: true,
      logo: 'partners/Nail Longe Logo.png',
      shortDesc: 'Editorial salon booking website with custom styling, responsive service menus, 20/50 Loyalty Club booking flow, and WhatsApp booking integration.',
      overview: 'Editorial salon booking experience crafted for Nail Lounge Kurunegala. Combines high-fashion typography and responsive service menus with their signature 20/50 Loyalty Club booking flow and direct WhatsApp appointment integration.',
      highlights: [
        'Editorial layout with custom styling & responsive menus',
        'Integrated 20/50 Loyalty Club booking flow',
        'One-tap WhatsApp booking confirmation',
        'Fast mobile load speed for Instagram & TikTok traffic'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>naillounge.lk</span><span>20/50 Loyalty Club</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Service Menus</span><span>WhatsApp Booking</span></div>',
      businessProfile: {
        name: 'Nail Lounge Kurunegala',
        industry: 'Editorial Nail Studio & Beauty',
        location: 'Kurunegala, Sri Lanka',
        about: 'Nail Lounge Kurunegala offers modern nail care, signature treatments, and an exclusive 20/50 Loyalty Club rewarding repeat clients with seamless WhatsApp appointment booking.',
        services: ['Signature Nail Care', '20/50 Loyalty Club', 'Custom Nail Extensions', 'WhatsApp Appointments']
      }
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
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>AI OCR · Credit Control</span><span>Multi-Branch</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Fleet Dispatch &amp; Cheques</span><span>WhatsApp Alerts</span></div>',
      businessProfile: {
        name: 'New M.S Tyre Traders',
        industry: 'Multi-Branch Tyre Distribution',
        location: 'Sri Lanka',
        about: 'New M.S Tyre Traders is a multi-branch tyre distributor managing wholesale dealer networks, fleet dispatches, credit accounts, and route-based deliveries.',
        services: ['Wholesale Tyre Distribution', 'Multi-Branch Supply', 'Dealer Credit & Cheques', 'Fleet Route Dispatch']
      }
    },
    {
      slug: 'museum-academy',
      title: 'Museum Academy',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Web Platform / LMS',
      metric: 'Live · museummaho.com',
      url: 'https://museummaho.com',
      allowIframe: true,
      logo: null,
      shortDesc: 'Educational academy management portal featuring weekly timetables, tutor directory, role-based dashboards (admin, teachers, students, parents), attendance, marks, and performance analytics.',
      overview: 'Full-featured educational academy web platform and LMS for Museum Academy. Provides public weekly timetables and a tutor directory alongside dedicated role-based dashboards for admins, teachers, students, and parents to track attendance, exam marks, and performance analytics.',
      highlights: [
        'Role-based dashboards for Admin, Teachers, Students & Parents',
        'Interactive weekly timetables & tutor directory',
        'Digital attendance tracking & exam marks management',
        'Student performance analytics and progress reporting'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>museummaho.com</span><span>4 Role Dashboards</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Timetables &amp; Attendance</span><span>Marks Analytics</span></div>',
      businessProfile: {
        name: 'Museum Academy',
        industry: 'Higher Education & Tuition Academy',
        location: 'Maho, Sri Lanka',
        about: 'Museum Academy in Maho connects students, parents, and expert tutors through structured weekly timetables, live attendance tracking, exam analytics, and dedicated learning portals.',
        services: ['Weekly Class Timetables', 'Expert Tutor Directory', 'Student & Parent Portals', 'Attendance & Exam Analytics']
      }
    },
    {
      slug: 'gempire',
      title: 'Gempire',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'E-Commerce',
      metric: 'Live · gempire.lk',
      url: 'https://gempire.lk',
      allowIframe: true,
      logo: null,
      shortDesc: 'Dark-themed luxury e-commerce platform and vault for certified unheated Ceylon sapphires and rubies, featuring GIA/GRS/CGL certification details, inquiry flows, and a gemology journal.',
      overview: 'High-trust, dark-themed luxury e-commerce platform and digital vault for Gempire, showcasing certified unheated Ceylon sapphires and rubies. Built with detailed GIA/GRS/CGL certification displays, direct collector inquiry flows, and an editorial gemology journal.',
      highlights: [
        'Dark-themed luxury vault UI for high-value gemstones',
        'GIA / GRS / CGL certification specs & provenance details',
        'Direct collector inquiry & private viewing flows',
        'Integrated editorial gemology journal'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>gempire.lk</span><span>GIA / GRS / CGL</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>Ceylon Sapphires Vault</span><span>Gemology Journal</span></div>',
      businessProfile: {
        name: 'Gempire',
        industry: 'Certified Luxury Gemstones',
        location: 'Sri Lanka & International',
        about: 'Gempire curates rare, unheated Ceylon sapphires and rubies accompanied by GIA, GRS, and CGL certification, offering collectors a trusted digital vault and gemology journal.',
        services: ['Unheated Ceylon Sapphires', 'Certified Rubies', 'GIA / GRS / CGL Reports', 'Private Collector Inquiries']
      }
    },
    {
      slug: 'anura-world-trading',
      title: 'Anura World Trading',
      developerId: 'santech',
      filterGroup: 'web',
      categoryLabel: 'Corporate / Export Website',
      metric: 'Live · anuraworldtrading.lk',
      url: 'https://anuraworldtrading.lk',
      allowIframe: true,
      logo: null,
      shortDesc: 'Corporate export website for Anura World Trading (Pvt) Ltd (Maho, Sri Lanka), showcasing Ceylon agricultural commodities to global markets.',
      overview: 'Corporate export website engineered for Anura World Trading (Pvt) Ltd in Maho, Sri Lanka, connecting Ceylon agricultural commodities to international B2B buyers with a filterable catalog, food-safety certifications, and direct export desk inquiry tools.',
      highlights: [
        'Filterable commodity catalog (Pulses & Grains, Spices, Fruits, Vegetables, Industrial)',
        'HACCP, ISO 22000 & Organic certification showcase',
        'Global reach metrics (500+ farmers, 50+ countries)',
        'Multi-step B2B trade inquiry form, Trade Assistant chat & WhatsApp export desk'
      ],
      miniPreview: '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #d4d4d4;padding-bottom:0.25rem;margin-bottom:0.25rem;font-weight:700;"><span>anuraworldtrading.lk</span><span>HACCP · ISO 22000</span></div><div style="display:flex;justify-content:space-between;color:#525252;"><span>500+ Farmers · 50+ Countries</span><span>B2B Export Desk</span></div>',
      businessProfile: {
        name: 'Anura World Trading (Pvt) Ltd',
        industry: 'Agricultural Commodities & Global Export',
        location: 'Maho, Sri Lanka',
        about: 'Anura World Trading (Pvt) Ltd exports certified Ceylon agricultural commodities—including pulses, grains, spices, fruits, and vegetables—sourced from 500+ local farmers to buyers across 50+ countries.',
        services: ['Pulses & Grains Export', 'Ceylon Spices', 'Fresh Fruits & Vegetables', 'HACCP / ISO 22000 Certified']
      }
    }
  ];

  global.CURTISS_DATA = {
    DEVELOPERS: DEVELOPERS,
    PARTNERS: PARTNERS,
    PROJECTS: PROJECTS
  };
})(window);
