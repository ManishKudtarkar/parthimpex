export type PillarId =
  | 'market-strategy'
  | 'licensing-compliance'
  | 'incentives-finance'
  | 'training-desk';

export interface ServicePillar {
  id: PillarId;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  sla: string;
  slaTone: 'emerald' | 'sky' | 'amber' | 'crimson';
  deliverables: string[];
  outcomes: string;
}

export interface ServiceItem {
  id: string;
  pillarId: PillarId;
  pillarLabel: string;
  title: string;
  shortDescription: string;
  sla: string;
  image: string;
  deliverables: string[];
  idealFor: string;
  featured?: 'large' | 'compact';
  eyebrow?: string;
}

export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface EngagementModel {
  id: string;
  tag: string;
  name: string;
  subtitle: string;
  timeline: string;
  bestFor: string;
  featured?: boolean;
  includes: string[];
  ctaLabel: string;
}

export interface TradeResource {
  id: string;
  badge: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  highlights: string[];
  body: string[];
  checklist?: string[];
}

export interface Testimonial {
  id: string;
  highlight: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
  industry: string;
  initial: string;
}

export interface CaseStudy {
  id: string;
  tag: string;
  metric: string;
  title: string;
  client: string;
  challenge: string;
  approach: string;
  outcome: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  hint: string;
  options: { label: string; score: number }[];
}

export const SITE = {
  name: 'Meridian Trade Advisory',
  shortName: 'Meridian Trade',
  tagline: 'Export Consulting & Global Trade Advisory',
  estLine: 'EST. 2012 · LICENSED CHA PARTNERS · PAN INDIA',
  phone: '+91 98200 44110',
  phoneRaw: '+919xxxxxxxxxx',
  phoneSecondary: '+91 98200 44119',
  whatsappNumber: '919820044110',
  whatsappDefaultMsg:
    'Hello Meridian Trade Advisory, I would like to book a Free Export Readiness Assessment for my business.',
  email: 'advisory@meridiantrade.in',
  address: 'Suite 408, Trade Tower Annexe, Bandra Kurla Complex, Mumbai 400051, India',
  hours: 'Mon – Sat: 9:30 AM – 6:30 PM IST · Sunday: Closed',
};

export const HERO_STATS = [
  { value: '12+', label: 'Years Experience' },
  { value: '42+', label: 'Global Markets Covered' },
  { value: '₹180+ Cr', label: 'Incentives & Claims' },
  { value: 'PAN India', label: 'Advisory Coverage' },
];

export const CREDIBILITY_SCHEMES = [
  'IEC',
  'RCMC',
  'AD Code',
  'RoDTEP',
  'Duty Drawback',
  'DFIA',
  'EPCG',
  'ECGC',
  'BIS / CDSCO',
  'Incoterms 2020',
];

export const INDUSTRIES_SERVED = [
  'Precision Engineering & Fasteners',
  'Textiles & Home Furnishings',
  'Specialty Chemicals & APIs',
  'Processed Foods & Spices',
  'Pharmaceuticals & Medical Devices',
  'Auto Components & Electronics',
  'Handicrafts & Building Materials',
  'D2C Cross-Border Brands',
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'market-strategy',
    number: '01',
    title: 'Market Research & Buyer Strategy',
    shortTitle: 'Market & Buyer Strategy',
    eyebrow: 'PILLAR 01 · ENTRY & GROWTH',
    tagline:
      'Validate HS code demand, select winning target markets, map distributor or B2B channels, and price exports accurately before spending on trade fairs.',
    sla: '2–3 Weeks',
    slaTone: 'sky',
    deliverables: [
      'HS code demand & tariff validation',
      'Entry channel mapping (distributors, B2B, e-commerce)',
      'Buyer qualification & verification playbooks',
      'Incoterms 2020 & landed-cost pricing',
    ],
    outcomes: 'Enter markets with verified import demand and zero pricing leaks.',
  },
  {
    id: 'licensing-compliance',
    number: '02',
    title: 'Licensing, Compliance & Documentation',
    shortTitle: 'Licensing & Compliance',
    eyebrow: 'PILLAR 02 · STATUTORY SETUP',
    tagline:
      'End-to-end DGFT registration, product certifications, shipping bill accuracy cross-checks, and notice/audit response alongside licensed CHAs.',
    sla: '24–72 Hours Filing',
    slaTone: 'emerald',
    deliverables: [
      'IEC, RCMC & port AD Code registration',
      'Product certifications (BIS, CDSCO, FSSAI)',
      'Pre-shipment trade paper cross-checks',
      'Customs notice, SCN & audit response support',
    ],
    outcomes: 'Clean port clearances and audit-ready export documentation from Day 1.',
  },
  {
    id: 'incentives-finance',
    number: '03',
    title: 'Incentives, Finance & Risk Control',
    shortTitle: 'Incentives & Risk Control',
    eyebrow: 'PILLAR 03 · MARGINS & PROTECTION',
    tagline:
      'Protect margins on every container with RoDTEP, Duty Drawback, and DFIA monetization, paired with LC reviews, ECGC cover, and FX hedging models.',
    sla: 'Same-Week Audit',
    slaTone: 'crimson',
    deliverables: [
      'RoDTEP, Duty Drawback & DFIA claims',
      'Letter of Credit (LC) vetting & discrepancy checks',
      'ECGC buyer credit insurance structuring',
      'FX risk & landed-cost margin modeling',
    ],
    outcomes: 'Recover every eligible rupee while insulating receivables from buyer default.',
  },
  {
    id: 'training-desk',
    number: '04',
    title: 'Training & Outsourced Export Desk',
    shortTitle: 'Export Desk & Training',
    eyebrow: 'PILLAR 04 · EXECUTION PARTNER',
    tagline:
      'Upskill your internal dispatch team or plug in our senior trade officers on a monthly retainer for day-to-day export coordination and compliance.',
    sla: 'Ongoing Retainer',
    slaTone: 'amber',
    deliverables: [
      'In-house export team capability workshops',
      'Day-to-day CHA & freight forwarder coordination',
      'Monthly compliance & incentive tracking dashboard',
      'Dedicated trade officer for buyer correspondence',
    ],
    outcomes: 'Run an institutional-grade export desk without full-time executive overhead.',
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'rodtep-drawback',
    pillarId: 'incentives-finance',
    pillarLabel: 'Incentives & Risk Control',
    eyebrow: 'EXPORT INCENTIVES · RODTEP & DRAWBACK',
    title: 'RoDTEP, Duty Drawback & DFIA Claim Recovery',
    shortDescription:
      'Audit tariff lines, correct shipping bill declarations, and generate electronic duty credit scrips on ICEGATE with full documentation governance.',
    sla: 'Same-Week Filing',
    image: '/images/hero-port.jpg',
    featured: 'large',
    idealFor: 'Active exporters leaving 2%–5% margin unclaimed or facing stuck shipping bills.',
    deliverables: [
      'HSN-wise RoDTEP & DBK rate verification against FTP 2023 notifications',
      'ICEGATE scroll tracking & shipping bill mismatch rectification',
      'DFIA license application, norm alignment & transferable scrip filing',
      'Quarterly unclaimed incentive reconciliation report',
    ],
  },
  {
    id: 'licensing-iec-rcmc',
    pillarId: 'licensing-compliance',
    pillarLabel: 'Licensing & Compliance',
    eyebrow: 'STATUTORY SETUP · IEC, RCMC & AD CODE',
    title: 'IEC, RCMC, AD Code & Certification Desk',
    shortDescription:
      'Complete export passport setup, Export Promotion Council memberships, port AD Code registration, and mandatory product clearances (BIS, CDSCO, FSSAI).',
    sla: '2–4 Working Days',
    image: '/images/trade-desk.jpg',
    featured: 'large',
    idealFor: 'First-time exporters, manufacturers launching new lines, and multi-port shippers.',
    deliverables: [
      'IEC registration, annual DGFT profile renewal & branch linkage',
      'RCMC filings across FIEO, EEPC, Chemexcil, APEDA & EPCs',
      'AD Code & IFSC bank registration across sea/air ports on ICEGATE',
      'BIS, CDSCO, FSSAI Central & Free Sale Certificate coordination',
    ],
  },
  {
    id: 'hs-market-validation',
    pillarId: 'market-strategy',
    pillarLabel: 'Market & Buyer Strategy',
    eyebrow: 'HS CODE & DEMAND',
    title: 'HS Code Demand Validation',
    shortDescription:
      'Country-wise import volume analysis, tariff duty checks, FTA advantage mapping, and landed-cost benchmarking for your product line.',
    sla: '5–7 Working Days',
    image: '/images/container-yard.jpg',
    featured: 'compact',
    idealFor: 'Manufacturers shortlisting their top 3 export countries.',
    deliverables: [
      'Top 10 importing markets ranked by growth and margin',
      'Applied import tariffs & Indian FTA preference analysis',
      'Competitor pricing band & port-of-entry benchmark',
    ],
  },
  {
    id: 'entry-channel-mapping',
    pillarId: 'market-strategy',
    pillarLabel: 'Market & Buyer Strategy',
    eyebrow: 'CHANNEL STRATEGY',
    title: 'Entry Channel & Buyer Mapping',
    shortDescription:
      'Structured route-to-market across regional distributors, direct B2B accounts, buying houses, and cross-border e-commerce marketplaces.',
    sla: '10–14 Working Days',
    image: '/images/advisory-boardroom.jpg',
    featured: 'compact',
    idealFor: 'Brands ready to build predictable export pipeline.',
    deliverables: [
      'Channel comparison: Distributor vs. Direct B2B vs. E-Commerce',
      'Verified buyer qualification checklist & red-flag screen',
      'Outreach cadence, MOQ tiers & sample dispatch protocol',
    ],
  },
  {
    id: 'incoterms-landed-cost',
    pillarId: 'market-strategy',
    pillarLabel: 'Market & Buyer Strategy',
    eyebrow: 'PRICING ARCHITECTURE',
    title: 'Incoterms & Landed-Cost Models',
    shortDescription:
      'Eliminate quote surprises with accurate EXW, FOB, CIF, and DDP pricing sheets built around freight, insurance, duties, and incentives.',
    sla: '3–5 Working Days',
    image: '/images/jnpt-terminal.jpg',
    featured: 'compact',
    idealFor: 'Sales teams quoting international RFQs under tight margins.',
    deliverables: [
      'Editable FOB/CIF/DDP quotation calculator workbook',
      'Responsibility & risk transfer matrix per Incoterms 2020',
      'Payment term structuring aligned with working capital',
    ],
  },
  {
    id: 'trade-paper-crosscheck',
    pillarId: 'licensing-compliance',
    pillarLabel: 'Licensing & Compliance',
    eyebrow: 'PRE-SHIPMENT QA',
    title: 'Trade Paper Cross-Checks',
    shortDescription:
      'Pre-filing audit of commercial invoices, packing lists, certificates of origin, and draft shipping bills to prevent port holds and lost claims.',
    sla: '24 Hours Turnaround',
    image: '/images/executive-counsel.jpg',
    featured: 'compact',
    idealFor: 'Exporters shipping high-value containers or under Letters of Credit.',
    deliverables: [
      'Invoice–Packing List–Shipping Bill line-item parity check',
      'Correct scheme code (`RoDTEP` / `DBK` / `AA`) verification',
      'Preferential Certificate of Origin & legalization review',
    ],
  },
  {
    id: 'notice-audit-defense',
    pillarId: 'licensing-compliance',
    pillarLabel: 'Licensing & Compliance',
    eyebrow: 'CUSTOMS & DGFT',
    title: 'Notice & Audit Response Support',
    shortDescription:
      'Drafting technical replies to customs queries, DGFT deficiency memos, EPCG EODC pendency, and IGST refund holds alongside legal counsel.',
    sla: '48 Hours Assessment',
    image: '/images/port-specialist.jpg',
    idealFor: 'Exporters with pending notices, frozen refunds, or aged licenses.',
    deliverables: [
      'Chronological docket reconstruction & discrepancy memo',
      'Technical reply drafting with supporting FTP citations',
      'Coordination with licensed CHAs and jurisdictional offices',
    ],
  },
  {
    id: 'lc-ecgc-risk',
    pillarId: 'incentives-finance',
    pillarLabel: 'Incentives & Risk Control',
    eyebrow: 'FINANCE & RISK',
    title: 'LC Vetting, ECGC & FX Protection',
    shortDescription:
      'Clause-by-clause Letter of Credit checks, ECGC policy selection, and currency exposure planning so revenue translates safely to bank cash.',
    sla: '24–48 Hours Review',
    image: '/images/advisory-boardroom.jpg',
    idealFor: 'Exporters shipping on DA/DP terms or opening new buyer accounts.',
    deliverables: [
      'LC draft discrepancy audit before shipment dispatch',
      'ECGC buyer credit limit & policy structuring',
      'Forward cover & FX sensitivity margin template',
    ],
  },
  {
    id: 'epcg-advance-auth',
    pillarId: 'incentives-finance',
    pillarLabel: 'Incentives & Risk Control',
    eyebrow: 'DUTY EXEMPTION',
    title: 'EPCG & Advance Authorisation',
    shortDescription:
      'Zero-duty machinery and raw-material import licensing, export obligation tracking, installation certificates, and clean EODC redemption.',
    sla: '3–5 Working Days',
    image: '/images/container-yard.jpg',
    idealFor: 'Manufacturing exporters expanding plant capacity or importing inputs.',
    deliverables: [
      'Duty-saved benefit modeling vs. export obligation commitment',
      'Online DGFT application & SION / ad-hoc norm mapping',
      'EODC closure tracking and bond cancellation follow-up',
    ],
  },
  {
    id: 'team-training',
    pillarId: 'training-desk',
    pillarLabel: 'Training & Outsourced Export Desk',
    eyebrow: 'CAPABILITY BUILDING',
    title: 'Export Team Training Workshops',
    shortDescription:
      'Practical, SOP-driven training for founders, commercial teams, and dispatch staff covering documentation, Incoterms, LC handling, and incentives.',
    sla: '2-Day Intensive',
    image: '/images/executive-counsel.jpg',
    idealFor: 'SMEs formalizing an in-house export department.',
    deliverables: [
      'Custom SOP binder matched to your product HS codes',
      'Live walkthrough of invoice, shipping bill & ICEGATE checks',
      'Buyer negotiation, Incoterms & payment-risk simulations',
    ],
  },
  {
    id: 'outsourced-desk',
    pillarId: 'training-desk',
    pillarLabel: 'Training & Outsourced Export Desk',
    eyebrow: 'MONTHLY RETAINER',
    title: 'Outsourced Export Desk Retainer',
    shortDescription:
      'Your dedicated senior trade officer handling day-to-day shipment compliance, CHA coordination, scheme claims, and monthly reporting.',
    sla: 'Same-Day Desk Access',
    image: '/images/jnpt-terminal.jpg',
    idealFor: 'Growing exporters shipping 2–40+ containers per month.',
    deliverables: [
      'Assigned trade officer on WhatsApp, email & weekly review calls',
      'CHA, freight forwarder & bank e-BRC follow-up management',
      'Monthly compliance health, RoDTEP & drawdown MIS report',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'PHASE 1 · WEEK 1',
    title: 'Export Audit',
    description:
      'We inspect your product HSN codes, current registrations, past shipping bills, target geographies, and margin leakages to build an honest gap report.',
    deliverable: 'Export Readiness & Incentive Gap Memo',
  },
  {
    number: '02',
    phase: 'PHASE 2 · WEEKS 2–3',
    title: 'Compliance & Setup',
    description:
      'IEC, RCMC, port AD Code, certifications, scheme mappings, and pre-shipment documentation SOPs are executed alongside our licensed CHA partners.',
    deliverable: 'Audit-Ready Compliance & Documentation Pack',
  },
  {
    number: '03',
    phase: 'PHASE 3 · WEEKS 3–6',
    title: 'Market & Buyer Execution',
    description:
      'Validated target market list, landed-cost FOB/CIF/DDP pricing sheet, LC/ECGC protection terms, and qualified buyer outreach workflow go live.',
    deliverable: 'Go-To-Market Blueprint & Pricing Sheet',
  },
  {
    number: '04',
    phase: 'PHASE 4 · ONGOING',
    title: 'Ongoing Advisory',
    description:
      'Continuous shipping bill cross-checks, RoDTEP/Drawback realization tracking, regulatory notice defense, and monthly compliance MIS.',
    deliverable: 'Dedicated Outsourced Export Desk',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'compliance-setup',
    tag: 'ONE-TIME ENGAGEMENT',
    name: 'Compliance & Licensing Setup',
    subtitle: 'Ideal for first-time exporters and new manufacturing lines needing fast, error-free statutory readiness.',
    timeline: '7–14 Working Days',
    bestFor: 'New Exporters & Setup',
    includes: [
      'IEC registration / profile update & port AD Code linkage',
      'Relevant Export Promotion Council (RCMC) filing',
      'HS code verification & applicable incentive mapping',
      'Standard invoice, packing list & draft shipping bill templates',
      '1-on-1 compliance handover call with licensed CHA guidance',
    ],
    ctaLabel: 'Request Setup Quote',
  },
  {
    id: 'project-launch',
    tag: 'MOST POPULAR',
    name: 'Project-Based Market Launch',
    subtitle: 'End-to-end roadmap covering market validation, compliance setup, pricing, risk control, and first shipment readiness.',
    timeline: '4–6 Weeks',
    bestFor: 'Manufacturers Entering New Markets',
    featured: true,
    includes: [
      'Everything in Compliance & Licensing Setup',
      'Top-3 target country HS demand & tariff study',
      'Entry channel mapping & buyer qualification playbook',
      'FOB / CIF / DDP landed-cost pricing calculator',
      'LC clause checklist & ECGC credit risk structuring',
      'Live review of your first 3 commercial shipments',
    ],
    ctaLabel: 'Book Strategy Call',
  },
  {
    id: 'export-desk-retainer',
    tag: 'ONGOING ADVISORY',
    name: 'Monthly Export Desk Retainer',
    subtitle: 'Dedicated outsourced trade desk managing day-to-day filings, incentives, CHA coordination, and notice defense.',
    timeline: 'Quarterly / Annual Retainer',
    bestFor: 'Active Exporters (2+ Shipments/Mo)',
    includes: [
      'Dedicated senior trade officer & SLA-backed WhatsApp desk',
      'Pre-shipment invoice, packing list & shipping bill cross-check',
      'RoDTEP, Duty Drawback, DFIA & e-BRC reconciliation',
      'Customs query, DGFT deficiency & audit response support',
      'Monthly executive MIS on incentives, compliance & FX risk',
      'Quarterly team training & policy update briefing',
    ],
    ctaLabel: 'Discuss Retainer',
  },
];

export const TRADE_RESOURCES: TradeResource[] = [
  {
    id: 'rodtep-checklist-2026',
    badge: 'CHECKLIST',
    category: 'Incentives',
    readTime: '5 min read',
    date: 'Nov 2026',
    title: 'RoDTEP & Duty Drawback Pre-Shipment Checklist for Indian Exporters',
    excerpt:
      'One unchecked shipping bill declaration can lock out ₹2–5 Lakhs per quarter. Verify these 8 checkpoints before Let Export Order (LEO).',
    image: '/images/hero-port.jpg',
    highlights: [
      'Mandatory declaration of intent (`Y`) under scheme code before LEO',
      'HSN 8-digit parity between commercial invoice and shipping bill',
      'Checking sector-specific RoDTEP value caps per unit (kg/pcs)',
    ],
    body: [
      'RoDTEP (Remission of Duties and Taxes on Exported Products) credits are generated electronically on ICEGATE—but only if the shipping bill carries accurate scheme flags at the time of filing.',
      'Across audited engineering, chemical, and textile exporters, the top three reasons claims stall are: missing the Yes declaration for RoDTEP intent, mapping an outdated 8-digit HSN tariff line, and mismatched unit-of-quantity (UQC) between invoice and customs portal.',
      'Our pre-shipment QA protocol checks every draft shipping bill 24 hours before handover to your CHA, reducing post-LEO amendment cycles by over 90%.',
    ],
    checklist: [
      'Confirm active AD Code registration at the exact port of loading',
      'Verify 8-digit HSN matches latest Appendix 4R RoDTEP schedule',
      'Cross-check unit-of-quantity (KG vs NOS vs MTR) against value cap',
      'Confirm correct Drawback serial number alongside RoDTEP flag',
      'Reconcile FOB value excluding freight and insurance separately',
      'Archive signed packing list, invoice, and LEO copy for e-BRC closing',
    ],
  },
  {
    id: 'hs-code-validation-guide',
    badge: 'GUIDE',
    category: 'Market Strategy',
    readTime: '6 min read',
    date: 'Oct 2026',
    title: 'How to Validate Export Demand Using 6-Digit HS Codes Before Spending on Buyers',
    excerpt:
      'Skip guesswork and expensive trade fairs. Use import-flow volume, tariff advantage, and buyer concentration signals to shortlist 3 winning markets.',
    image: '/images/container-yard.jpg',
    highlights: [
      'Separate genuine repeat demand from one-off commodity spikes',
      'Leverage India’s active FTAs (UAE CEPA, Australia ECTA, ASEAN)',
      'Estimate landed-cost competitiveness against China, Vietnam & Turkey',
    ],
    body: [
      'Many first-time Indian manufacturers select target countries based on familiarity rather than verified HS-code import demand.',
      'A disciplined market validation sprint starts by pulling 3 years of bilateral import flows at the 6-digit HS level, checking average unit values (AUV), confirming non-tariff certifications (CE, FDA, SASO, BIS equivalents), and comparing applied duty under Indian FTAs.',
      'Once narrowed to three markets, map whether repeat orders flow through stocking distributors, direct OEM buyers, or specialty marketplaces before committing travel or exhibition budgets.',
    ],
    checklist: [
      'Lock down exact 6-digit global HS code & 8-digit Indian ITC-HS',
      'Compare 3-year CAGR of target countries’ imports from India vs. peers',
      'Check mandatory destination certifications & labeling laws',
      'Benchmark CIF landed cost against incumbent supplier nations',
    ],
  },
  {
    id: 'incoterms-2020-cheatsheet',
    badge: 'CHEAT SHEET',
    category: 'Pricing & Risk',
    readTime: '4 min read',
    date: 'Sep 2026',
    title: 'Incoterms 2020 Cheat Sheet: Avoiding Margin & Liability Traps on EXW, FOB, CIF & DDP',
    excerpt:
      'A plain-English breakdown of cost split, marine insurance, export clearance, and risk transfer points for Indian SME commercial teams.',
    image: '/images/trade-desk.jpg',
    highlights: [
      'Never quote DDP without a registered importer-of-record partner',
      'Remember risk transfers at ship’s rail on FOB/CIF—even if freight is prepaid',
      'Align LC documentation clauses precisely with chosen Incoterm',
    ],
    body: [
      'Quoting the wrong Incoterm is one of the fastest ways to erode an export order’s margin. First-time exporters frequently offer DDP pricing to win a buyer, only to discover unexpected destination VAT, customs brokerage, and demurrage liabilities.',
      'For Indian sea shipments, FOB (JNPT/Mundra/Chennai) offers the cleanest control boundary for newcomers, while CIF lets established shippers retain freight negotiations and marine insurance cover.',
      'Always pair every quote with the named place and edition—for example, `FOB Nhava Sheva, India (Incoterms 2020)`—to eliminate ambiguity in disputes or bank LC scrutiny.',
    ],
    checklist: [
      'EXW: Buyer handles export clearance—avoid if claiming RoDTEP/GST refund yourself',
      'FOB: You handle export clearance & origin port loading; buyer picks ocean freight',
      'CIF: You pay ocean freight & minimum insurance; risk still shifts at loading port',
      'DDP: Maximum seller liability—use only with verified customs partner abroad',
    ],
  },
  {
    id: 'shipping-bill-mismatch-playbook',
    badge: 'PLAYBOOK',
    category: 'Compliance',
    readTime: '7 min read',
    date: 'Aug 2026',
    title: 'Fixing Shipping Bill Mismatches to Unlock Frozen IGST Refunds & RoDTEP Scrips',
    excerpt:
      'Practical resolution steps for SB001, SB005, and invoice mismatch errors on ICEGATE—without waiting months for manual port intervention.',
    image: '/images/jnpt-terminal.jpg',
    highlights: [
      'Diagnose GST vs. Customs portal mismatches (`SB005` / `SB003`) rapidly',
      'When to file Section 149 amendment vs. officer-level reconciliation',
      'Prevent repeat holds by enforcing invoice numbering standards',
    ],
    body: [
      'Thousands of Indian exporters have working capital locked inside ICEGATE simply because a GST return invoice number, taxable value, or GSTIN did not match the shipping bill field exactly.',
      'The recovery path begins with downloading the exact error code from ICEGATE Public Enquiry, mapping each mismatched shipping bill line against GSTR-1 Table 6A, and submitting structured reconciliation evidence with your jurisdictional customs officer.',
      'Pairing this cleanup with a pre-filing check eliminates future holds and accelerates cash turnaround.',
    ],
    checklist: [
      'Export ICEGATE error report and group by code (SB001 / SB005 / SB006)',
      'Verify exact invoice serial match between GSTR-1 Table 6A and Shipping Bill',
      'Check taxable value & IGST amount rounding tolerance',
      'Submit structured reconciliation letter through licensed CHA',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'engineering-rodtep-fix',
    tag: 'COMPLIANCE & INCENTIVES',
    metric: '₹24.6 Lakhs Recovered',
    title: 'How we helped an engineering exporter fix a shipping bill mismatch and claim RoDTEP',
    client: 'Precision Fasteners & Flanges Manufacturer · Pune, Maharashtra',
    challenge:
      'Over 11 months, 38 export shipping bills carried a mismatched HSN sub-classification and missing RoDTEP declaration flag due to unreviewed CHA filings, stalling both Duty Drawback parity and ICEGATE scrip generation.',
    approach:
      'Our compliance desk audited every commercial invoice against the latest ITC-HS schedule, built a line-by-line reconciliation docket, coordinated Section 149 amendments alongside our licensed CHA partner, and implemented a 24-hour pre-LEO review SOP.',
    outcome:
      '₹24.6 Lakhs in pending RoDTEP & Drawback credits unlocked within 6 weeks, zero shipping bill errors across the next 60+ containers, and predictable quarterly scrip realization.',
  },
  {
    id: 'chemical-eu-market-entry',
    tag: 'MARKET & BUYER STRATEGY',
    metric: '3 New Export Markets',
    title: 'Structuring EU & Middle East entry for a specialty chemical SME',
    client: 'Industrial Additives Exporter · Ankleshwar, Gujarat',
    challenge:
      'Strong domestic capacity but stalled first-time exports after receiving vague buyer inquiries and losing margin on misquoted CIF freight and LC payment terms.',
    approach:
      'Completed HS code demand validation across 12 countries, built an editable FOB/CIF landed-cost pricing model factoring RoDTEP and ECGC cover, and introduced LC discrepancy vetting prior to dispatch.',
    outcome:
      'Signed trial container contracts across UAE, Netherlands, and Poland within 4 months while safeguarding a 6.4% higher net contribution margin per shipment.',
  },
  {
    id: 'textile-export-desk',
    tag: 'OUTSOURCED EXPORT DESK',
    metric: '98% On-Time Clearances',
    title: 'Replacing ad-hoc paperwork with a retainer-based export desk',
    client: 'Home Furnishings & Cotton Exporter · Panipat, Haryana',
    challenge:
      'Frequent last-minute port demurrage, delayed e-BRC closures blocking bank packing credit, and founders spending 15+ hours a week chasing forwarders and compliance certificates.',
    approach:
      'Deployed a dedicated senior trade officer under our Monthly Export Desk Retainer, standardizing pre-shipment cross-checks, bank reconciliation, and monthly management MIS reporting.',
    outcome:
      '98% clean on-time port clearances, zero overdue e-BRC warnings, and 14 hours/week reclaimed for buyer acquisition and production scale.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    highlight: '₹24.6 Lakhs Recovered',
    quote:
      'Our shipping bills were stuck on a recurring HSN mismatch for nearly a year. Meridian audited 38 dockets, worked straight with our CHA, and unlocked our RoDTEP credits without a single surprise.',
    name: 'Rajeshwar Kulkarni',
    role: 'Managing Director',
    company: 'Apex Precision Components',
    location: 'Pune, Maharashtra',
    industry: 'Engineering & Fasteners',
    initial: 'R',
  },
  {
    id: 't2',
    highlight: 'Zero LC Discrepancies',
    quote:
      'Having a legitimate advisor who checks our Letter of Credit drafts and landed-cost sheets before we commit prices saved us twice from costly buyer-side clauses. Worth every rupee.',
    name: 'Meera Nair',
    role: 'Export Head',
    company: 'Malabar Botanicals & Extracts',
    location: 'Kochi, Kerala',
    industry: 'Spices & Essential Oils',
    initial: 'M',
  },
  {
    id: 't3',
    highlight: '14 Hrs/Week Saved',
    quote:
      'Instead of hiring a full-time senior export manager, we moved to Meridian’s Outsourced Export Desk. Documentation, e-BRC tracking, and incentive filings now run like clockwork.',
    name: 'Ankit Jindal',
    role: 'Partner',
    company: 'Verve Home Textiles',
    location: 'Panipat, Haryana',
    industry: 'Textiles & Furnishings',
    initial: 'A',
  },
  {
    id: 't4',
    highlight: '3 Markets Validated',
    quote:
      'Their HS code demand report stopped us from overspending on the wrong European trade show and redirected us to higher-margin distributors in the UAE and Netherlands.',
    name: 'Harshil Patel',
    role: 'Director',
    company: 'SynthCore Specialty Labs',
    location: 'Vadodara, Gujarat',
    industry: 'Specialty Chemicals',
    initial: 'H',
  },
  {
    id: 't5',
    highlight: '4-Day Setup SLA',
    quote:
      'Clear pricing, honest credentials, and realistic timelines. They completed our IEC update, RCMC, and JNPT AD Code linkage cleanly in four working days.',
    name: 'Divya Subramanian',
    role: 'Founder',
    company: 'Kaveri MedTech Supplies',
    location: 'Chennai, Tamil Nadu',
    industry: 'Medical Devices',
    initial: 'D',
  },
  {
    id: 't6',
    highlight: 'Audit Resolved Cleanly',
    quote:
      'When a customs classification query landed on our desk, Meridian built a calm, technical, citation-backed response alongside legal counsel. Everything closed within three weeks.',
    name: 'Vikramaditya Rao',
    role: 'CFO',
    company: 'Deccan Agro Exports',
    location: 'Hyderabad, Telangana',
    industry: 'Processed Foods',
    initial: 'V',
  },
];

export const FAQS = [
  {
    q: 'How is an independent export consultancy different from a freight forwarder or CHA?',
    a: 'A freight forwarder moves cargo and a licensed CHA executes port clearance—they focus on shipping execution, not strategy or margin protection. We sit on your side of the table as your trade navigator: validating markets, double-checking every shipping bill before filing, structuring incentives (RoDTEP, Drawback, DFIA), vetting LCs/ECGC, and working collaboratively alongside your existing or our partner licensed CHAs.',
  },
  {
    q: 'Do you guarantee buyers or instant government incentive payouts?',
    a: 'No credible advisor makes unrealistic guarantees. What we deliver are transparent, SLA-backed processes: verified HS-code market demand data, qualified buyer screening playbooks, compliant documentation cross-checks, and accurate scheme filings so your claims clear cleanly under Foreign Trade Policy rules.',
  },
  {
    q: 'I am a first-time Indian manufacturer. Which engagement model should I start with?',
    a: 'Most first-time exporters start with either our Compliance & Licensing Setup (7–14 days for IEC, RCMC, AD Code, and documentation templates) or the Project-Based Market Launch (4–6 weeks including HS validation, landed-cost pricing, and first-shipment handholding). Our free 30-minute Export Assessment will pinpoint the leanest starting point.',
  },
  {
    q: 'Can you fix stuck RoDTEP scrips, Duty Drawback holds, or customs notices from past shipments?',
    a: 'Yes. We run a structured docket audit reviewing shipping bills, GSTR-1 filings, HSN codes, and ICEGATE error codes (such as SB001/SB005) to prepare accurate reconciliation submissions and coordinate amendments alongside licensed CHAs.',
  },
  {
    q: 'Do you work with exporters outside Mumbai?',
    a: 'Yes—we serve manufacturers, merchant exporters, and D2C brands PAN India (Pune, Surat, Ahmedabad, Vadodara, Chennai, Kochi, Hyderabad, Bengaluru, NCR, and Panipat) via our digital document desk, video reviews, and port-level CHA partner network.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'regs',
    question: 'What is your current export registration status?',
    hint: 'IEC, RCMC, AD Code & GST LUT readiness',
    options: [
      { label: 'No IEC yet — exploring exports for the first time', score: 0 },
      { label: 'Have IEC, but missing RCMC / AD Code / LUT', score: 15 },
      { label: 'IEC, RCMC, AD Code & GST LUT are all active', score: 25 },
    ],
  },
  {
    id: 'hsn',
    question: 'How well-validated is your product HS Code & target market?',
    hint: 'Demand volume, tariffs & destination certifications',
    options: [
      { label: 'Not sure of exact 8-digit HSN or best countries', score: 0 },
      { label: 'Know HSN, shortlisted 1–2 countries informally', score: 15 },
      { label: 'Validated demand, tariff rates & required certs (BIS/FDA/CE)', score: 25 },
    ],
  },
  {
    id: 'pricing',
    question: 'Are you quoting with Incoterms 2020 & landed-cost models?',
    hint: 'FOB / CIF / DDP accuracy including incentives',
    options: [
      { label: 'Quoting rough ex-factory prices + guesswork freight', score: 0 },
      { label: 'Using FOB/CIF, but not factoring RoDTEP/Drawback/FX', score: 15 },
      { label: 'Full landed-cost sheet with Incoterms, FX & risk buffers', score: 25 },
    ],
  },
  {
    id: 'incentives',
    question: 'How do you track export incentives & buyer payment risk?',
    hint: 'RoDTEP, Drawback, LC vetting & ECGC cover',
    options: [
      { label: 'Relying purely on forwarder/CHA without double-checking', score: 5 },
      { label: 'Filing claims occasionally, no LC/ECGC process yet', score: 15 },
      { label: 'Pre-shipment audits + active incentive & credit risk cover', score: 25 },
    ],
  },
];
