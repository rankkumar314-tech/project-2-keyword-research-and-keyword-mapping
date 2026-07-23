// ============================================================
// SEO KEYWORD RESEARCH REPORT — BookMyPacker
// Prepared by: Ranjeet, SEO Strategist
// Date: July 2026
// Client: https://bookmypacker.com/
// ============================================================

export interface Keyword {
  keyword: string;
  monthlyVolume: number;
  difficulty: number; // 0-100
  intent: 'Transactional' | 'Commercial' | 'Informational' | 'Navigational' | 'Question';
  priority: 'High' | 'Medium' | 'Low';
  targetPage: string;
}

export interface KeywordMapping {
  keyword: string;
  intent: string;
  targetUrl: string;
  pageType: string;
  priority: string;
  internalLinks: string;
  contentType: string;
}

export interface BlogIdea {
  title: string;
  category: string;
  targetKeyword: string;
  estimatedTraffic: number;
  difficulty: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CalendarDay {
  day: number;
  date: string;
  task: string;
  category: 'Content' | 'Technical' | 'Outreach' | 'Analysis' | 'Optimization';
  status: 'Planned' | 'In Progress' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
}

// ==================== PRIMARY KEYWORDS ====================
export const primaryKeywords: Keyword[] = [
  {
    keyword: "supply chain procurement india",
    monthlyVolume: 4800,
    difficulty: 52,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "packaging procurement services",
    monthlyVolume: 3200,
    difficulty: 44,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/packaging"
  },
  {
    keyword: "industrial packaging suppliers india",
    monthlyVolume: 5400,
    difficulty: 48,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/packaging"
  },
  {
    keyword: "freight transport services india",
    monthlyVolume: 6600,
    difficulty: 56,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "logistics procurement company",
    monthlyVolume: 2900,
    difficulty: 41,
    intent: "Commercial",
    priority: "High",
    targetPage: "/"
  },
  {
    keyword: "b2b logistics india",
    monthlyVolume: 4100,
    difficulty: 50,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "procurement partner for manufacturing",
    monthlyVolume: 2200,
    difficulty: 38,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "supply chain management services india",
    monthlyVolume: 3700,
    difficulty: 55,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/"
  },
];

// ==================== SECONDARY KEYWORDS ====================
export const secondaryKeywords: Keyword[] = [
  {
    keyword: "corrugated box suppliers india",
    monthlyVolume: 7200,
    difficulty: 42,
    intent: "Commercial",
    priority: "High",
    targetPage: "/services/packaging"
  },
  {
    keyword: "ftl transport services india",
    monthlyVolume: 3800,
    difficulty: 39,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "ltl freight shipping india",
    monthlyVolume: 2700,
    difficulty: 35,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/transport"
  },
  {
    keyword: "warehouse storage solutions india",
    monthlyVolume: 3100,
    difficulty: 40,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/warehousing"
  },
  {
    keyword: "strategic sourcing services",
    monthlyVolume: 1800,
    difficulty: 37,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "mro supplies procurement india",
    monthlyVolume: 1400,
    difficulty: 28,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/consumables"
  },
  {
    keyword: "industrial consumables supplier",
    monthlyVolume: 1900,
    difficulty: 30,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/consumables"
  },
  {
    keyword: "procure to pay services india",
    monthlyVolume: 1200,
    difficulty: 32,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/p2p"
  },
  {
    keyword: "wooden pallets supplier india",
    monthlyVolume: 2600,
    difficulty: 26,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
  {
    keyword: "export packaging solutions india",
    monthlyVolume: 2100,
    difficulty: 34,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
];

// ==================== LONG TAIL KEYWORDS ====================
export const longTailKeywords: Keyword[] = [
  {
    keyword: "bulk corrugated boxes for manufacturing units",
    monthlyVolume: 880,
    difficulty: 28,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/packaging"
  },
  {
    keyword: "pan india freight transport with e-way bill",
    monthlyVolume: 650,
    difficulty: 31,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "affordable industrial packaging procurement for smes",
    monthlyVolume: 520,
    difficulty: 22,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
  {
    keyword: "short term warehouse storage for ecommerce",
    monthlyVolume: 480,
    difficulty: 24,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/warehousing"
  },
  {
    keyword: "ispm-15 certified wooden crates for export",
    monthlyVolume: 390,
    difficulty: 18,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
  {
    keyword: "single vendor procurement solution for manufacturers",
    monthlyVolume: 340,
    difficulty: 20,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "gst compliant logistics invoicing services",
    monthlyVolume: 290,
    difficulty: 16,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/p2p"
  },
  {
    keyword: "monthly packaging material supply contract",
    monthlyVolume: 420,
    difficulty: 19,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
  {
    keyword: "ftl truck booking with real time tracking",
    monthlyVolume: 710,
    difficulty: 33,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "dedicated fleet management for factories",
    monthlyVolume: 380,
    difficulty: 25,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/transport"
  },
  {
    keyword: "rfq management vendor discovery india",
    monthlyVolume: 260,
    difficulty: 15,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "stretch film and bubble wrap bulk supply",
    monthlyVolume: 560,
    difficulty: 21,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
];

// ==================== TRANSACTIONAL KEYWORDS ====================
export const transactionalKeywords: Keyword[] = [
  {
    keyword: "buy corrugated boxes online india",
    monthlyVolume: 2400,
    difficulty: 38,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/packaging"
  },
  {
    keyword: "book ftl transport india",
    monthlyVolume: 1800,
    difficulty: 35,
    intent: "Transactional",
    priority: "High",
    targetPage: "/services/transport"
  },
  {
    keyword: "hire warehouse for short term storage",
    monthlyVolume: 920,
    difficulty: 28,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/warehousing"
  },
  {
    keyword: "get packaging material quote india",
    monthlyVolume: 680,
    difficulty: 24,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/contact"
  },
  {
    keyword: "order industrial supplies online india",
    monthlyVolume: 1100,
    difficulty: 31,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/consumables"
  },
  {
    keyword: "request freight quote india",
    monthlyVolume: 540,
    difficulty: 22,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/contact"
  },
  {
    keyword: "book ltl shipment india",
    monthlyVolume: 790,
    difficulty: 29,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/transport"
  },
  {
    keyword: "procurement outsourcing india pricing",
    monthlyVolume: 430,
    difficulty: 20,
    intent: "Transactional",
    priority: "Low",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "order wooden pallets online india",
    monthlyVolume: 620,
    difficulty: 19,
    intent: "Transactional",
    priority: "Medium",
    targetPage: "/services/packaging"
  },
  {
    keyword: "bulk packaging material purchase order",
    monthlyVolume: 380,
    difficulty: 17,
    intent: "Transactional",
    priority: "Low",
    targetPage: "/services/packaging"
  },
];

// ==================== COMMERCIAL KEYWORDS ====================
export const commercialKeywords: Keyword[] = [
  {
    keyword: "best packaging suppliers india",
    monthlyVolume: 3500,
    difficulty: 45,
    intent: "Commercial",
    priority: "High",
    targetPage: "/blog/best-packaging-suppliers-india"
  },
  {
    keyword: "top logistics procurement companies",
    monthlyVolume: 2200,
    difficulty: 42,
    intent: "Commercial",
    priority: "High",
    targetPage: "/blog/top-logistics-procurement-companies"
  },
  {
    keyword: "bookmypacker vs traditional vendors",
    monthlyVolume: 480,
    difficulty: 15,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/compare"
  },
  {
    keyword: "packaging procurement cost comparison",
    monthlyVolume: 890,
    difficulty: 26,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/blog/procurement-cost-comparison"
  },
  {
    keyword: "supply chain partner review india",
    monthlyVolume: 630,
    difficulty: 22,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/blog/supply-chain-partner-review"
  },
  {
    keyword: "procurement company pricing models",
    monthlyVolume: 410,
    difficulty: 18,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/pricing"
  },
  {
    keyword: "logistics aggregator vs direct carrier",
    monthlyVolume: 370,
    difficulty: 20,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/blog/aggregator-vs-direct-carrier"
  },
  {
    keyword: "best freight transport companies nagpur",
    monthlyVolume: 560,
    difficulty: 16,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/blog/best-freight-transport-nagpur"
  },
];

// ==================== INFORMATIONAL KEYWORDS ====================
export const informationalKeywords: Keyword[] = [
  {
    keyword: "what is supply chain procurement",
    monthlyVolume: 1900,
    difficulty: 35,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/what-is-supply-chain-procurement"
  },
  {
    keyword: "how to reduce packaging costs in manufacturing",
    monthlyVolume: 1600,
    difficulty: 32,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/reduce-packaging-costs-manufacturing"
  },
  {
    keyword: "ftl vs ltl difference in logistics",
    monthlyVolume: 2800,
    difficulty: 28,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/ftl-vs-ltl-difference"
  },
  {
    keyword: "e-way bill requirements for freight india",
    monthlyVolume: 3100,
    difficulty: 30,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/e-way-bill-requirements-freight"
  },
  {
    keyword: "ispm-15 compliance for export packaging",
    monthlyVolume: 980,
    difficulty: 22,
    intent: "Informational",
    priority: "Medium",
    targetPage: "/blog/ispm-15-compliance-export"
  },
  {
    keyword: "procure to pay process explained",
    monthlyVolume: 1300,
    difficulty: 24,
    intent: "Informational",
    priority: "Medium",
    targetPage: "/blog/procure-to-pay-process"
  },
  {
    keyword: "vendor consolidation benefits for manufacturers",
    monthlyVolume: 750,
    difficulty: 18,
    intent: "Informational",
    priority: "Medium",
    targetPage: "/blog/vendor-consolidation-benefits"
  },
  {
    keyword: "types of industrial packaging materials",
    monthlyVolume: 2100,
    difficulty: 26,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/types-industrial-packaging-materials"
  },
  {
    keyword: "supply chain cost optimization strategies",
    monthlyVolume: 1400,
    difficulty: 33,
    intent: "Informational",
    priority: "Medium",
    targetPage: "/blog/supply-chain-cost-optimization"
  },
  {
    keyword: "gst on logistics services india",
    monthlyVolume: 2400,
    difficulty: 29,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/gst-logistics-services-india"
  },
];

// ==================== NAVIGATIONAL KEYWORDS ====================
export const navigationalKeywords: Keyword[] = [
  {
    keyword: "bookmypacker",
    monthlyVolume: 2200,
    difficulty: 12,
    intent: "Navigational",
    priority: "High",
    targetPage: "/"
  },
  {
    keyword: "bookmypacker.com",
    monthlyVolume: 1800,
    difficulty: 8,
    intent: "Navigational",
    priority: "High",
    targetPage: "/"
  },
  {
    keyword: "bookmypacker nagpur",
    monthlyVolume: 620,
    difficulty: 10,
    intent: "Navigational",
    priority: "Medium",
    targetPage: "/contact"
  },
  {
    keyword: "bookmypacker pricing",
    monthlyVolume: 440,
    difficulty: 11,
    intent: "Navigational",
    priority: "Medium",
    targetPage: "/pricing"
  },
  {
    keyword: "bookmypacker contact",
    monthlyVolume: 380,
    difficulty: 9,
    intent: "Navigational",
    priority: "Medium",
    targetPage: "/contact"
  },
  {
    keyword: "bookmypacker services",
    monthlyVolume: 510,
    difficulty: 10,
    intent: "Navigational",
    priority: "Medium",
    targetPage: "/services"
  },
  {
    keyword: "bookmypacker mumbai",
    monthlyVolume: 290,
    difficulty: 8,
    intent: "Navigational",
    priority: "Low",
    targetPage: "/contact"
  },
  {
    keyword: "bookmypacker pune",
    monthlyVolume: 260,
    difficulty: 7,
    intent: "Navigational",
    priority: "Low",
    targetPage: "/contact"
  },
];

// ==================== QUESTION KEYWORDS ====================
export const questionKeywords: Keyword[] = [
  {
    keyword: "how to find reliable packaging suppliers in india",
    monthlyVolume: 720,
    difficulty: 24,
    intent: "Question",
    priority: "High",
    targetPage: "/blog/find-reliable-packaging-suppliers"
  },
  {
    keyword: "what is the cost of ftl transport in india",
    monthlyVolume: 890,
    difficulty: 26,
    intent: "Question",
    priority: "High",
    targetPage: "/blog/cost-ftl-transport-india"
  },
  {
    keyword: "how to reduce procurement costs in manufacturing",
    monthlyVolume: 650,
    difficulty: 28,
    intent: "Question",
    priority: "High",
    targetPage: "/blog/reduce-procurement-costs-manufacturing"
  },
  {
    keyword: "which is the best packaging material for export",
    monthlyVolume: 540,
    difficulty: 20,
    intent: "Question",
    priority: "Medium",
    targetPage: "/blog/best-packaging-material-export"
  },
  {
    keyword: "how to manage e-way bill compliance for logistics",
    monthlyVolume: 480,
    difficulty: 22,
    intent: "Question",
    priority: "Medium",
    targetPage: "/blog/manage-e-way-bill-compliance"
  },
  {
    keyword: "how does procurement outsourcing work",
    monthlyVolume: 420,
    difficulty: 19,
    intent: "Question",
    priority: "Medium",
    targetPage: "/blog/procurement-outsourcing-work"
  },
  {
    keyword: "what are ispm 15 requirements for wooden packaging",
    monthlyVolume: 360,
    difficulty: 16,
    intent: "Question",
    priority: "Medium",
    targetPage: "/blog/ispm-15-requirements-wooden-packaging"
  },
  {
    keyword: "how to choose a 3pl partner for manufacturing",
    monthlyVolume: 390,
    difficulty: 21,
    intent: "Question",
    priority: "Medium",
    targetPage: "/blog/choose-3pl-partner-manufacturing"
  },
  {
    keyword: "how much does warehousing cost per pallet in india",
    monthlyVolume: 310,
    difficulty: 14,
    intent: "Question",
    priority: "Low",
    targetPage: "/blog/warehousing-cost-per-pallet-india"
  },
  {
    keyword: "why consolidate vendors for industrial procurement",
    monthlyVolume: 280,
    difficulty: 13,
    intent: "Question",
    priority: "Low",
    targetPage: "/blog/consolidate-vendors-industrial-procurement"
  },
];

// ==================== LSI KEYWORDS ====================
export const lsiKeywords: Keyword[] = [
  {
    keyword: "procurement management",
    monthlyVolume: 2600,
    difficulty: 40,
    intent: "Informational",
    priority: "High",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "vendor consolidation",
    monthlyVolume: 1400,
    difficulty: 24,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/blog/vendor-consolidation-benefits"
  },
  {
    keyword: "supply chain optimization",
    monthlyVolume: 3200,
    difficulty: 46,
    intent: "Informational",
    priority: "High",
    targetPage: "/blog/supply-chain-cost-optimization"
  },
  {
    keyword: "freight consolidation india",
    monthlyVolume: 1100,
    difficulty: 27,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/transport"
  },
  {
    keyword: "industrial procurement india",
    monthlyVolume: 1800,
    difficulty: 34,
    intent: "Commercial",
    priority: "High",
    targetPage: "/"
  },
  {
    keyword: "po management services",
    monthlyVolume: 680,
    difficulty: 18,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/p2p"
  },
  {
    keyword: "gst invoicing logistics",
    monthlyVolume: 920,
    difficulty: 20,
    intent: "Informational",
    priority: "Medium",
    targetPage: "/blog/gst-logistics-services-india"
  },
  {
    keyword: "rate benchmarking procurement",
    monthlyVolume: 540,
    difficulty: 16,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "category sourcing specialist",
    monthlyVolume: 470,
    difficulty: 15,
    intent: "Commercial",
    priority: "Low",
    targetPage: "/services/sourcing"
  },
  {
    keyword: "supplier quality audit india",
    monthlyVolume: 390,
    difficulty: 14,
    intent: "Informational",
    priority: "Low",
    targetPage: "/blog/supplier-quality-audit"
  },
  {
    keyword: "logistics partner manufacturing",
    monthlyVolume: 850,
    difficulty: 22,
    intent: "Commercial",
    priority: "Medium",
    targetPage: "/services/transport"
  },
  {
    keyword: "packaging standardization procurement",
    monthlyVolume: 320,
    difficulty: 12,
    intent: "Informational",
    priority: "Low",
    targetPage: "/blog/packaging-standardization"
  },
];

// ==================== KEYWORD MAPPING ====================
export const keywordMapping: KeywordMapping[] = [
  {
    keyword: "supply chain procurement india",
    intent: "Commercial",
    targetUrl: "/services/sourcing",
    pageType: "Service Page",
    priority: "High",
    internalLinks: "Homepage, Blog posts, /services/transport, /services/packaging",
    contentType: "Service Landing Page with Case Studies"
  },
  {
    keyword: "industrial packaging suppliers india",
    intent: "Commercial",
    targetUrl: "/services/packaging",
    pageType: "Service Page",
    priority: "High",
    internalLinks: "Homepage, Blog, /services/transport, /services/sourcing",
    contentType: "Category Pillar Page"
  },
  {
    keyword: "freight transport services india",
    intent: "Commercial",
    targetUrl: "/services/transport",
    pageType: "Service Page",
    priority: "High",
    internalLinks: "Homepage, /services/packaging, /services/warehousing, Blog",
    contentType: "Service Landing Page"
  },
  {
    keyword: "corrugated box suppliers india",
    intent: "Commercial",
    targetUrl: "/services/packaging#corrugated",
    pageType: "Service Sub-section",
    priority: "High",
    internalLinks: "/services/packaging, Blog posts, /contact",
    contentType: "Product Category Page"
  },
  {
    keyword: "ftl transport services india",
    intent: "Transactional",
    targetUrl: "/services/transport#ftl",
    pageType: "Service Sub-section",
    priority: "High",
    internalLinks: "/services/transport, /contact, Blog",
    contentType: "Service Detail + CTA"
  },
  {
    keyword: "bookmypacker",
    intent: "Navigational",
    targetUrl: "/",
    pageType: "Homepage",
    priority: "High",
    internalLinks: "All main pages",
    contentType: "Brand Homepage"
  },
  {
    keyword: "what is supply chain procurement",
    intent: "Informational",
    targetUrl: "/blog/what-is-supply-chain-procurement",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/sourcing, /services/packaging, Related blogs",
    contentType: "Educational Blog Post"
  },
  {
    keyword: "how to reduce packaging costs in manufacturing",
    intent: "Informational",
    targetUrl: "/blog/reduce-packaging-costs-manufacturing",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/packaging, /services/sourcing, Related blogs",
    contentType: "How-to Guide"
  },
  {
    keyword: "ftl vs ltl difference in logistics",
    intent: "Informational",
    targetUrl: "/blog/ftl-vs-ltl-difference",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/transport, Related blogs",
    contentType: "Comparison Guide"
  },
  {
    keyword: "e-way bill requirements for freight india",
    intent: "Informational",
    targetUrl: "/blog/e-way-bill-requirements-freight",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/transport, /services/p2p, Related blogs",
    contentType: "Compliance Guide"
  },
  {
    keyword: "buy corrugated boxes online india",
    intent: "Transactional",
    targetUrl: "/services/packaging",
    pageType: "Service Page + CTA",
    priority: "High",
    internalLinks: "Homepage, /contact, Blog",
    contentType: "Transactional Landing Page"
  },
  {
    keyword: "book ftl transport india",
    intent: "Transactional",
    targetUrl: "/services/transport",
    pageType: "Service Page + CTA",
    priority: "High",
    internalLinks: "Homepage, /contact, /services/warehousing",
    contentType: "Transactional Landing Page"
  },
  {
    keyword: "best packaging suppliers india",
    intent: "Commercial",
    targetUrl: "/blog/best-packaging-suppliers-india",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/packaging, /contact, Related blogs",
    contentType: "Listicle / Comparison Post"
  },
  {
    keyword: "gst on logistics services india",
    intent: "Informational",
    targetUrl: "/blog/gst-logistics-services-india",
    pageType: "Blog Post",
    priority: "High",
    internalLinks: "/services/transport, /services/p2p",
    contentType: "Tax & Compliance Guide"
  },
  {
    keyword: "vendor consolidation benefits for manufacturers",
    intent: "Informational",
    targetUrl: "/blog/vendor-consolidation-benefits",
    pageType: "Blog Post",
    priority: "Medium",
    internalLinks: "/services/sourcing, /services/packaging",
    contentType: "Educational Article"
  },
  {
    keyword: "procure to pay services india",
    intent: "Commercial",
    targetUrl: "/services/p2p",
    pageType: "Service Page",
    priority: "Medium",
    internalLinks: "/services/sourcing, /services/transport, Blog",
    contentType: "Service Landing Page"
  },
];

// ==================== BLOG IDEAS ====================
export const blogIdeas: BlogIdea[] = [
  {
    title: "The Complete Guide to Supply Chain Procurement for Indian Manufacturers",
    category: "Procurement",
    targetKeyword: "supply chain procurement india",
    estimatedTraffic: 3800,
    difficulty: 42
  },
  {
    title: "FTL vs LTL: Which Freight Option is Right for Your Business?",
    category: "Transport",
    targetKeyword: "ftl vs ltl difference",
    estimatedTraffic: 2400,
    difficulty: 28
  },
  {
    title: "How to Reduce Packaging Costs by 25% Without Compromising Quality",
    category: "Packaging",
    targetKeyword: "reduce packaging costs manufacturing",
    estimatedTraffic: 1800,
    difficulty: 32
  },
  {
    title: "ISPM-15 Compliance: A Complete Checklist for Export Packaging",
    category: "Packaging",
    targetKeyword: "ispm-15 compliance export packaging",
    estimatedTraffic: 1200,
    difficulty: 22
  },
  {
    title: "E-Way Bill for Freight Transport: Complete Guide 2026",
    category: "Transport",
    targetKeyword: "e-way bill requirements freight india",
    estimatedTraffic: 2800,
    difficulty: 30
  },
  {
    title: "Vendor Consolidation: Why Single-Source Procurement Saves Money",
    category: "Procurement",
    targetKeyword: "vendor consolidation benefits",
    estimatedTraffic: 950,
    difficulty: 18
  },
  {
    title: "Top 10 Packaging Suppliers for Manufacturing Units in India (2026)",
    category: "Packaging",
    targetKeyword: "best packaging suppliers india",
    estimatedTraffic: 3200,
    difficulty: 45
  },
  {
    title: "Procure-to-Pay Process: From PO to Reconciliation Explained",
    category: "Finance",
    targetKeyword: "procure to pay process explained",
    estimatedTraffic: 1500,
    difficulty: 24
  },
  {
    title: "GST on Logistics & Transport Services: Rates, HSN Codes & ITC Guide",
    category: "Finance",
    targetKeyword: "gst on logistics services india",
    estimatedTraffic: 2200,
    difficulty: 29
  },
  {
    title: "How to Choose a 3PL Partner for Your Manufacturing Business",
    category: "Logistics",
    targetKeyword: "choose 3pl partner manufacturing",
    estimatedTraffic: 680,
    difficulty: 21
  },
  {
    title: "Industrial Packaging Materials Guide: Types, Uses & Cost Comparison",
    category: "Packaging",
    targetKeyword: "types of industrial packaging materials",
    estimatedTraffic: 1900,
    difficulty: 26
  },
  {
    title: "Freight Cost Calculator: Understanding FTL Rates Across Indian Routes",
    category: "Transport",
    targetKeyword: "cost of ftl transport in india",
    estimatedTraffic: 1100,
    difficulty: 26
  },
];

// ==================== FAQs ====================
export const faqs: FAQ[] = [
  {
    question: "What is BookMyPacker and how is it different from packers and movers?",
    answer: "BookMyPacker is a procurement-first supply chain partner for businesses — not a household relocation service. We help manufacturers, D2C brands, and enterprises consolidate packaging, transport, warehousing, and industrial sourcing under one accountable purchase order. Traditional packers and movers handle one-time relocations; we manage recurring industrial procurement."
  },
  {
    question: "Which industries does BookMyPacker serve?",
    answer: "We serve manufacturing, e-commerce & D2C, pharmaceuticals, automotive, FMCG, electronics, engineering goods, and cold chain sectors. Our procurement playbook is calibrated for industries where packaging quality and freight reliability directly impact customer experience, margins, and compliance."
  },
  {
    question: "How much can I save by consolidating procurement through BookMyPacker?",
    answer: "Clients typically achieve 12–22% procurement cost reduction. Savings come from aggregated volume pricing, transparent freight benchmarking, elimination of vendor management overhead, and consolidated billing that shortens AP cycles. We publish monthly savings dashboards for auditability."
  },
  {
    question: "What packaging products can I source through BookMyPacker?",
    answer: "Full range: corrugated boxes (3-ply, 5-ply, 7-ply), mono cartons, stretch films, BOPP tape, bubble wrap, wooden pallets, ISPM-15 certified export crates, and custom-printed packaging. Standard materials dispatch within 48–72 hours; custom orders take 5–10 working days."
  },
  {
    question: "Is BookMyPacker GST-compliant and audit-ready?",
    answer: "Yes. All invoices carry valid GST registration with correct HSN/SAC classification. We generate e-way bills for every freight movement, maintain digital proof-of-delivery, and reconcile input tax credits. Our documentation has been signed off by annual statutory audit teams at multiple client sites."
  },
  {
    question: "What cities does BookMyPacker operate in?",
    answer: "Headquartered in Nagpur with satellite offices in Mumbai and Pune. Active service covers Tier 1 cities (Mumbai, Pune, Nagpur, Bengaluru, Chennai, Delhi NCR, Hyderabad, Kolkata, Ahmedabad) and Tier 2 industrial hubs (Nashik, Aurangabad, Coimbatore, Vadodara, Indore, Surat, Raipur, Ludhiana, and more) via our carrier and supplier network."
  },
  {
    question: "What is the minimum order value to start with BookMyPacker?",
    answer: "There is no fixed minimum. We onboard clients ranging from D2C startups spending under ₹2 lakh/month on packaging to manufacturers running multi-crore consolidated procurement programs. Pricing scales with volume, complexity, and service-level requirements."
  },
  {
    question: "How quickly can I get a quote from BookMyPacker?",
    answer: "Our team returns itemised quotations within 24 hours. Share your brief — categories, monthly volumes, key lanes/destinations, and compliance requirements — via phone, email, or our enquiry form. We follow up with category specialists who understand your industry."
  },
];

// ==================== CONTENT CALENDAR (30 DAYS) ====================
export const contentCalendar: CalendarDay[] = [
  { day: 1, date: "2026-07-01", task: "Keyword gap analysis vs top 3 competitors (using SEMrush/Ahrefs)", category: "Analysis", status: "Planned", priority: "High" },
  { day: 2, date: "2026-07-02", task: "On-page SEO audit of all service pages — meta titles, descriptions, H1s", category: "Technical", status: "Planned", priority: "High" },
  { day: 3, date: "2026-07-03", task: "Write pillar page: 'Complete Guide to B2B Supply Chain Procurement in India'", category: "Content", status: "Planned", priority: "High" },
  { day: 4, date: "2026-07-04", task: "Optimize /services/packaging — add schema markup, FAQs, internal links", category: "Optimization", status: "Planned", priority: "High" },
  { day: 5, date: "2026-07-05", task: "Create blog post: 'FTL vs LTL: Which Freight Option is Right for Your Business?'", category: "Content", status: "Planned", priority: "High" },
  { day: 6, date: "2026-07-06", task: "Setup Google Search Console tracking for target keywords", category: "Technical", status: "Planned", priority: "High" },
  { day: 7, date: "2026-07-07", task: "Fix broken internal links & implement breadcrumb schema", category: "Technical", status: "Planned", priority: "Medium" },
  { day: 8, date: "2026-07-08", task: "Create blog post: 'How to Reduce Packaging Costs by 25%'", category: "Content", status: "Planned", priority: "High" },
  { day: 9, date: "2026-07-09", task: "Outreach: 5 guest post pitches to manufacturing/logistics publications", category: "Outreach", status: "Planned", priority: "Medium" },
  { day: 10, date: "2026-07-10", task: "Optimize /services/transport — add route-specific content, CTAs", category: "Optimization", status: "Planned", priority: "High" },
  { day: 11, date: "2026-07-11", task: "Create blog post: 'E-Way Bill for Freight Transport: Complete Guide 2026'", category: "Content", status: "Planned", priority: "High" },
  { day: 12, date: "2026-07-12", task: "Build FAQ schema markup for all service pages", category: "Technical", status: "Planned", priority: "Medium" },
  { day: 13, date: "2026-07-13", task: "Create blog post: 'ISPM-15 Compliance Checklist for Export Packaging'", category: "Content", status: "Planned", priority: "Medium" },
  { day: 14, date: "2026-07-14", task: "Analyze page speed & Core Web Vitals — optimize if needed", category: "Technical", status: "Planned", priority: "High" },
  { day: 15, date: "2026-07-15", task: "Create blog post: 'Top 10 Packaging Suppliers for Manufacturing Units in India'", category: "Content", status: "Planned", priority: "High" },
  { day: 16, date: "2026-07-16", task: "Implement internal linking strategy across all blog posts", category: "Optimization", status: "Planned", priority: "Medium" },
  { day: 17, date: "2026-07-17", task: "Create blog post: 'GST on Logistics & Transport Services: Complete Guide'", category: "Content", status: "Planned", priority: "High" },
  { day: 18, date: "2026-07-18", task: "Build comparison landing page: BookMyPacker vs Traditional Vendor Model", category: "Content", status: "Planned", priority: "Medium" },
  { day: 19, date: "2026-07-19", task: "Create blog post: 'Vendor Consolidation: Why Single-Source Procurement Saves Money'", category: "Content", status: "Planned", priority: "Medium" },
  { day: 20, date: "2026-07-20", task: "Harvest low-hanging fruit: Optimize pages ranking positions 11-20", category: "Optimization", status: "Planned", priority: "High" },
  { day: 21, date: "2026-07-21", task: "Create blog post: 'Industrial Packaging Materials: Types, Uses & Cost Comparison'", category: "Content", status: "Planned", priority: "High" },
  { day: 22, date: "2026-07-22", task: "Local SEO: Optimize Google Business Profile, build local citations", category: "Technical", status: "Planned", priority: "Medium" },
  { day: 23, date: "2026-07-23", task: "Create blog post: 'Procure-to-Pay Process: PO to Reconciliation Explained'", category: "Content", status: "Planned", priority: "Medium" },
  { day: 24, date: "2026-07-24", task: "Outreach: Follow up on guest post pitches & seek backlink opportunities", category: "Outreach", status: "Planned", priority: "Medium" },
  { day: 25, date: "2026-07-25", task: "Create blog post: 'How to Choose a 3PL Partner for Manufacturing'", category: "Content", status: "Planned", priority: "Medium" },
  { day: 26, date: "2026-07-26", task: "Monthly performance review: Rankings, traffic, conversions (Google Analytics)", category: "Analysis", status: "Planned", priority: "High" },
  { day: 27, date: "2026-07-27", task: "Create blog post: 'Freight Cost Calculator: Understanding FTL Rates Across India'", category: "Content", status: "Planned", priority: "Medium" },
  { day: 28, date: "2026-07-28", task: "Refresh old blog posts: Update stats, add new internal links, improve CTAs", category: "Optimization", status: "Planned", priority: "Medium" },
  { day: 29, date: "2026-07-29", task: "Create industry case study: 'How [Client] Reduced Procurement Costs by 22%'", category: "Content", status: "Planned", priority: "High" },
  { day: 30, date: "2026-07-30", task: "Month-end report: SEO KPI dashboard for client + next month planning", category: "Analysis", status: "Planned", priority: "High" },
];

// ==================== CONTENT CLUSTER ====================
export interface ContentClusterItem {
  pillarPage: {
    title: string;
    url: string;
    description: string;
  };
  supportingPages: {
    title: string;
    url: string;
    cluster: string;
  }[];
}

export const contentClusters: ContentClusterItem[] = [
  {
    pillarPage: {
      title: "Complete Guide to B2B Supply Chain Procurement in India",
      url: "/blog/b2b-supply-chain-procurement-india",
      description: "Comprehensive pillar page covering all aspects of industrial procurement — from packaging to transport to vendor management."
    },
    supportingPages: [
      { title: "What is Supply Chain Procurement? A Beginner's Guide", url: "/blog/what-is-supply-chain-procurement", cluster: "Fundamentals" },
      { title: "Vendor Consolidation: Why Single-Source Procurement Saves Money", url: "/blog/vendor-consolidation-benefits", cluster: "Strategy" },
      { title: "Procure-to-Pay Process: From PO to Reconciliation Explained", url: "/blog/procure-to-pay-process", cluster: "Operations" },
      { title: "Procurement Outsourcing: How It Works & What It Costs", url: "/blog/procurement-outsourcing-work", cluster: "Operations" },
      { title: "How to Choose a 3PL Partner for Manufacturing", url: "/blog/choose-3pl-partner-manufacturing", cluster: "Strategy" },
      { title: "Supplier Quality Audit: Checklist for Indian Manufacturers", url: "/blog/supplier-quality-audit", cluster: "Operations" },
      { title: "RFQ Management & Vendor Discovery: Best Practices", url: "/blog/rfq-management-vendor-discovery", cluster: "Strategy" },
    ]
  },
  {
    pillarPage: {
      title: "Industrial Packaging Procurement: The Ultimate Guide for Businesses",
      url: "/blog/industrial-packaging-procurement-guide",
      description: "Everything businesses need to know about sourcing, comparing, and buying industrial packaging materials at scale."
    },
    supportingPages: [
      { title: "Types of Industrial Packaging Materials: Complete Guide", url: "/blog/types-industrial-packaging-materials", cluster: "Fundamentals" },
      { title: "How to Reduce Packaging Costs by 25% in Manufacturing", url: "/blog/reduce-packaging-costs-manufacturing", cluster: "Cost Optimization" },
      { title: "ISPM-15 Compliance: Complete Checklist for Export Packaging", url: "/blog/ispm-15-compliance-export", cluster: "Compliance" },
      { title: "Best Packaging Suppliers for Manufacturing Units in India (2026)", url: "/blog/best-packaging-suppliers-india", cluster: "Vendor Selection" },
      { title: "Corrugated Boxes: Ply Guide, Pricing & Bulk Order Tips", url: "/blog/corrugated-boxes-ply-guide-pricing", cluster: "Product Deep-Dive" },
      { title: "Wooden Pallets vs Plastic Pallets: Which is Right for You?", url: "/blog/wooden-vs-plastic-pallets", cluster: "Product Comparison" },
      { title: "Packaging Standardization: How to Reduce SKU Complexity", url: "/blog/packaging-standardization", cluster: "Strategy" },
    ]
  },
  {
    pillarPage: {
      title: "Freight Transport & Logistics: The Complete Business Guide",
      url: "/blog/freight-transport-logistics-business-guide",
      description: "A comprehensive resource on FTL, LTL, ODC, and last-mile freight transport for Indian businesses."
    },
    supportingPages: [
      { title: "FTL vs LTL: Which Freight Option is Right for Your Business?", url: "/blog/ftl-vs-ltl-difference", cluster: "Fundamentals" },
      { title: "E-Way Bill for Freight Transport: Complete Guide 2026", url: "/blog/e-way-bill-requirements-freight", cluster: "Compliance" },
      { title: "GST on Logistics & Transport Services: Rates, HSN Codes & ITC", url: "/blog/gst-logistics-services-india", cluster: "Compliance" },
      { title: "Freight Cost Calculator: Understanding FTL Rates Across Indian Routes", url: "/blog/cost-ftl-transport-india", cluster: "Cost" },
      { title: "Best Freight Transport Companies in Nagpur (2026)", url: "/blog/best-freight-transport-nagpur", cluster: "Vendor Selection" },
      { title: "Logistics Aggregator vs Direct Carrier: Which Model Wins?", url: "/blog/aggregator-vs-direct-carrier", cluster: "Strategy" },
      { title: "Real-Time Freight Tracking: Tools & Best Practices", url: "/blog/real-time-freight-tracking", cluster: "Technology" },
    ]
  },
];
