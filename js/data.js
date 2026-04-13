/* ═══════════════════════════════════════════════════
   DATA — Products & Features
   ═══════════════════════════════════════════════════ */

const PRODUCTS_DATA = [
  {
    id: 'switches',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3"/>
      <circle cx="12" cy="10" r="2.5"/>
      <line x1="12" y1="12.5" x2="12" y2="17"/>
    </svg>`,
    title: 'Switches',
    description: 'Premium toggle, modular, and rotary switches designed for smooth operation and lasting durability. ISI certified.',
    tag: 'Best Seller'
  },
  {
    id: 'sockets',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="3"/>
      <circle cx="9" cy="10" r="1.5"/>
      <circle cx="15" cy="10" r="1.5"/>
      <circle cx="12" cy="15" r="1.5"/>
    </svg>`,
    title: 'Sockets',
    description: 'Multi-pin power sockets with shock-proof design, child safety shutters, and high current capacity for modern homes.',
    tag: 'Safety First'
  },
  {
    id: 'fan-regulators',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>
    </svg>`,
    title: 'Fan Regulators',
    description: 'Step and electronic fan speed regulators with smooth control, low noise operation, and energy-efficient design.',
    tag: 'Energy Saver'
  },
  {
    id: 'modular-plates',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <rect x="6" y="7" width="4" height="4" rx="1"/>
      <rect x="14" y="7" width="4" height="4" rx="1"/>
      <rect x="6" y="13" width="4" height="4" rx="1"/>
      <rect x="14" y="13" width="4" height="4" rx="1"/>
    </svg>`,
    title: 'Modular Plates',
    description: 'Elegant face plates in various sizes and finishes. Available in 1M to 18M configurations with modern aesthetics.',
    tag: 'Custom Sizes'
  },
  {
    id: 'surface-boxes',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>`,
    title: 'Surface Boxes',
    description: 'Robust PVC and metal surface boxes for outdoor and exposed wiring. Weather-resistant with perfect fitment.',
    tag: 'Heavy Duty'
  }
];

const FEATURES_DATA = [
  {
    icon: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    title: 'High Quality Materials',
    description: 'We use only premium-grade virgin polycarbonate and fire-retardant materials, ensuring every product meets the highest safety standards.'
  },
  {
    icon: `<svg viewBox="0 0 24 24"><path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`,
    title: 'Durable & Long Lasting',
    description: 'Engineered to withstand years of daily use. Our products are tested for 50,000+ switching cycles, ensuring exceptional longevity.'
  },
  {
    icon: `<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    title: 'Trusted Manufacturer',
    description: 'With over 15 years in the industry, Rohit Industries is a name synonymous with trust and reliability across India.'
  },
  {
    icon: `<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    title: 'Wide Product Range',
    description: 'From basic switches to premium modular systems — over 500+ SKUs to serve residential, commercial, and industrial needs.'
  }
];
