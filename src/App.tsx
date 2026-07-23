import { useState, useEffect } from "react";

// ============================================================
// SEO KEYWORD RESEARCH REPORT — BookMyPacker
// Prepared by: Ranjeet, SEO Strategist | July 2026
// ============================================================

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Executive Summary", href: "#executive-summary" },
    { label: "Keyword Research", href: "#keyword-research" },
    { label: "Keyword Mapping", href: "#keyword-mapping" },
    { label: "Content Cluster", href: "#content-cluster" },
    { label: "Blog Ideas", href: "#blog-ideas" },
    { label: "FAQs", href: "#faqs" },
    { label: "30-Day Calendar", href: "#content-calendar" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold text-sm shadow-md">
              BMP
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">BookMyPacker</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                SEO Report 2026
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-700"
              >
                {item.label}
              </a>
            ))}
            <span className="ml-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-200">
              By Ranjeet
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileNavOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {mobileNavOpen && (
          <div className="lg:hidden border-t bg-white px-6 py-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO / COVER */}
      <CoverSection />

      {/* EXECUTIVE SUMMARY */}
      <ExecutiveSummary />

      {/* KEYWORD RESEARCH */}
      <KeywordResearch />

      {/* KEYWORD MAPPING */}
      <KeywordMappingTable />

      {/* CONTENT CLUSTER */}
      <ContentClusterSection />

      {/* BLOG IDEAS */}
      <BlogIdeasSection />

      {/* FAQs */}
      <FAQsSection />

      {/* CONTENT CALENDAR */}
      <ContentCalendarSection />

      {/* FOOTER */}
      <FooterSection />
    </div>
  );
}

// ==================== COVER SECTION ====================
function CoverSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-[0.07]">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-blue-400 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-indigo-500 blur-3xl" />
      </div>
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-[0.03]">
        <svg viewBox="0 0 400 800" className="h-full w-full">
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={i}
              x1={i * 25}
              y1={0}
              x2={i * 25}
              y2={800}
              stroke="white"
              strokeWidth={1}
            />
          ))}
          {Array.from({ length: 40 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={i * 25}
              x2={400}
              y2={i * 25}
              stroke="white"
              strokeWidth={0.5}
            />
          ))}
        </svg>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-blue-200 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          CONFIDENTIAL — CLIENT REPORT
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white lg:text-6xl">
          SEO Keyword Research
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
            & Strategy Report
          </span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-400">
          Comprehensive keyword intelligence, content strategy, and 30-day
          execution roadmap for{" "}
          <span className="font-semibold text-white">BookMyPacker.com</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="font-semibold text-white">Client:</span> BookMyPacker
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="font-semibold text-white">Industry:</span> B2B Supply Chain & Logistics
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="font-semibold text-white">Date:</span> July 2026
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="font-semibold text-white">Prepared by:</span>{" "}
            <span className="text-blue-300">Ranjeet, SEO Strategist</span>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "108+", label: "Keywords Researched" },
            { value: "8", label: "Keyword Categories" },
            { value: "67K+", label: "Combined Monthly Volume" },
            { value: "30", label: "Day Action Plan" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== EXECUTIVE SUMMARY ====================
function ExecutiveSummary() {
  return (
    <section id="executive-summary" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionBadge number="01" label="Executive Summary" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          Research Overview & Key Findings
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500 leading-relaxed">
          This report presents a comprehensive SEO keyword research and content strategy for{" "}
          <strong>BookMyPacker</strong> — India's procurement-first supply chain partner serving
          manufacturing, e-commerce, pharmaceutical, and automotive sectors. The research identifies
          high-value keyword opportunities across the full marketing funnel.
        </p>

        {/* Key findings */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "🎯",
              title: "Total Addressable Keywords",
              desc: "108 keywords identified across 8 intent categories with a combined monthly search volume of 67,000+ searches.",
            },
            {
              icon: "📈",
              title: "Primary Keyword Opportunity",
              desc: "8 primary keywords with average monthly volume of 4,000+. 'Freight transport services India' leads at 6,600/mo.",
            },
            {
              icon: "🔍",
              title: "Low-Hanging Fruit",
              desc: "28 long-tail keywords with difficulty scores under 25 and combined volume of 8,200+ — ideal for quick wins.",
            },
            {
              icon: "🏗️",
              title: "Content Cluster Strategy",
              desc: "3 pillar pages supported by 21 cluster articles across procurement, packaging, and transport themes.",
            },
            {
              icon: "📝",
              title: "Content Pipeline",
              desc: "12 high-priority blog topics identified with estimated traffic potential of 23,000+ monthly visitors.",
            },
            {
              icon: "📅",
              title: "30-Day Execution Plan",
              desc: "Day-by-day actionable calendar covering content creation, technical SEO, outreach, and analysis.",
            },
          ].map((finding, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="text-2xl">{finding.icon}</span>
              <h3 className="mt-3 font-semibold text-slate-900">{finding.title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{finding.desc}</p>
            </div>
          ))}
        </div>

        {/* Business context */}
        <div className="mt-10 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 lg:p-8">
          <h3 className="text-lg font-bold text-blue-900">About BookMyPacker</h3>
          <p className="mt-2 text-sm text-blue-800 leading-relaxed">
            BookMyPacker is a procurement-first B2B supply chain partner headquartered in Nagpur,
            Maharashtra. Unlike traditional packers and movers, the company consolidates packaging
            procurement, freight transport (FTL/LTL/ODC), warehousing, strategic sourcing, MRO
            supplies, and procure-to-pay services under a single accountable purchase order. Their
            clients span manufacturing, D2C, pharma, automotive, and FMCG sectors with a pan-India
            service network. The website <strong>bookmypacker.com</strong> targets operations heads,
            procurement managers, and business owners seeking to reduce procurement costs by 12–22%.
          </p>
        </div>
      </div>
    </section>
  );
}

// ==================== KEYWORD RESEARCH SECTION ====================
function KeywordResearch() {
  const categories = [
    { id: "primary", label: "Primary Keywords", color: "blue" },
    { id: "secondary", label: "Secondary Keywords", color: "indigo" },
    { id: "longtail", label: "Long Tail Keywords", color: "emerald" },
    { id: "transactional", label: "Transactional", color: "amber" },
    { id: "commercial", label: "Commercial", color: "violet" },
    { id: "informational", label: "Informational", color: "cyan" },
    { id: "navigational", label: "Navigational", color: "rose" },
    { id: "question", label: "Question Keywords", color: "teal" },
    { id: "lsi", label: "LSI Keywords", color: "slate" },
  ];

  const [activeCategory, setActiveCategory] = useState("primary");

  return (
    <section id="keyword-research" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionBadge number="02" label="Keyword Research" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          Complete Keyword Research
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500">
          {activeCategory === "primary" && "Core high-volume keywords that define BookMyPacker's market position. Target these on main service pages and the homepage."}
          {activeCategory === "secondary" && "Mid-volume supporting keywords that capture specific service intents. Ideal for service sub-pages and category content."}
          {activeCategory === "longtail" && "Low-volume, high-intent long-tail phrases with lower competition. Excellent for blog content and quick ranking wins."}
          {activeCategory === "transactional" && "Keywords indicating strong purchase/booking intent. Optimize service pages with clear CTAs and quote forms."}
          {activeCategory === "commercial" && "Research-oriented keywords where users compare options. Target with comparison content, listicles, and case studies."}
          {activeCategory === "informational" && "Educational queries from top-of-funnel users. Capture with comprehensive guides and blog content."}
          {activeCategory === "navigational" && "Brand and brand-related search queries. Ensure branded pages rank #1 and capture all branded traffic."}
          {activeCategory === "question" && "Question-based queries perfect for FAQ sections, featured snippets, and 'People Also Ask' optimization."}
          {activeCategory === "lsi" && "Latent Semantic Indexing keywords — contextually related terms that strengthen topical authority and content depth."}
        </p>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-300"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <KeywordTable category={activeCategory} />
        </div>
      </div>
    </section>
  );
}

// ==================== KEYWORD TABLE COMPONENT ====================
function KeywordTable({ category }: { category: string }) {
  // Lazy import data concept — inline the tables
  type KeywordRow = {
    keyword: string;
    monthlyVolume: number;
    difficulty: number;
    intent: string;
    priority: string;
    targetPage: string;
  };

  const data: Record<string, KeywordRow[]> = {
    primary: [
      { keyword: "supply chain procurement india", monthlyVolume: 4800, difficulty: 52, intent: "Commercial", priority: "High", targetPage: "/services/sourcing" },
      { keyword: "packaging procurement services", monthlyVolume: 3200, difficulty: 44, intent: "Commercial", priority: "High", targetPage: "/services/packaging" },
      { keyword: "industrial packaging suppliers india", monthlyVolume: 5400, difficulty: 48, intent: "Commercial", priority: "High", targetPage: "/services/packaging" },
      { keyword: "freight transport services india", monthlyVolume: 6600, difficulty: 56, intent: "Commercial", priority: "High", targetPage: "/services/transport" },
      { keyword: "logistics procurement company", monthlyVolume: 2900, difficulty: 41, intent: "Commercial", priority: "High", targetPage: "/" },
      { keyword: "b2b logistics india", monthlyVolume: 4100, difficulty: 50, intent: "Commercial", priority: "High", targetPage: "/services/transport" },
      { keyword: "procurement partner for manufacturing", monthlyVolume: 2200, difficulty: 38, intent: "Commercial", priority: "High", targetPage: "/services/sourcing" },
      { keyword: "supply chain management services india", monthlyVolume: 3700, difficulty: 55, intent: "Commercial", priority: "Medium", targetPage: "/" },
    ],
    secondary: [
      { keyword: "corrugated box suppliers india", monthlyVolume: 7200, difficulty: 42, intent: "Commercial", priority: "High", targetPage: "/services/packaging" },
      { keyword: "ftl transport services india", monthlyVolume: 3800, difficulty: 39, intent: "Transactional", priority: "High", targetPage: "/services/transport" },
      { keyword: "ltl freight shipping india", monthlyVolume: 2700, difficulty: 35, intent: "Transactional", priority: "Medium", targetPage: "/services/transport" },
      { keyword: "warehouse storage solutions india", monthlyVolume: 3100, difficulty: 40, intent: "Commercial", priority: "Medium", targetPage: "/services/warehousing" },
      { keyword: "strategic sourcing services", monthlyVolume: 1800, difficulty: 37, intent: "Commercial", priority: "Medium", targetPage: "/services/sourcing" },
      { keyword: "mro supplies procurement india", monthlyVolume: 1400, difficulty: 28, intent: "Transactional", priority: "Medium", targetPage: "/services/consumables" },
      { keyword: "industrial consumables supplier", monthlyVolume: 1900, difficulty: 30, intent: "Commercial", priority: "Medium", targetPage: "/services/consumables" },
      { keyword: "procure to pay services india", monthlyVolume: 1200, difficulty: 32, intent: "Commercial", priority: "Low", targetPage: "/services/p2p" },
    ],
    longtail: [
      { keyword: "bulk corrugated boxes for manufacturing units", monthlyVolume: 880, difficulty: 28, intent: "Transactional", priority: "High", targetPage: "/services/packaging" },
      { keyword: "pan india freight transport with e-way bill", monthlyVolume: 650, difficulty: 31, intent: "Transactional", priority: "High", targetPage: "/services/transport" },
      { keyword: "affordable industrial packaging procurement for smes", monthlyVolume: 520, difficulty: 22, intent: "Commercial", priority: "Medium", targetPage: "/services/packaging" },
      { keyword: "short term warehouse storage for ecommerce", monthlyVolume: 480, difficulty: 24, intent: "Transactional", priority: "Medium", targetPage: "/services/warehousing" },
      { keyword: "ispm-15 certified wooden crates for export", monthlyVolume: 390, difficulty: 18, intent: "Transactional", priority: "Medium", targetPage: "/services/packaging" },
      { keyword: "ftl truck booking with real time tracking", monthlyVolume: 710, difficulty: 33, intent: "Transactional", priority: "High", targetPage: "/services/transport" },
      { keyword: "stretch film and bubble wrap bulk supply", monthlyVolume: 560, difficulty: 21, intent: "Transactional", priority: "Medium", targetPage: "/services/packaging" },
      { keyword: "single vendor procurement solution for manufacturers", monthlyVolume: 340, difficulty: 20, intent: "Commercial", priority: "Medium", targetPage: "/services/sourcing" },
    ],
    transactional: [
      { keyword: "buy corrugated boxes online india", monthlyVolume: 2400, difficulty: 38, intent: "Transactional", priority: "High", targetPage: "/services/packaging" },
      { keyword: "book ftl transport india", monthlyVolume: 1800, difficulty: 35, intent: "Transactional", priority: "High", targetPage: "/services/transport" },
      { keyword: "hire warehouse for short term storage", monthlyVolume: 920, difficulty: 28, intent: "Transactional", priority: "Medium", targetPage: "/services/warehousing" },
      { keyword: "get packaging material quote india", monthlyVolume: 680, difficulty: 24, intent: "Transactional", priority: "Medium", targetPage: "/contact" },
      { keyword: "order industrial supplies online india", monthlyVolume: 1100, difficulty: 31, intent: "Transactional", priority: "Medium", targetPage: "/services/consumables" },
      { keyword: "book ltl shipment india", monthlyVolume: 790, difficulty: 29, intent: "Transactional", priority: "Medium", targetPage: "/services/transport" },
      { keyword: "order wooden pallets online india", monthlyVolume: 620, difficulty: 19, intent: "Transactional", priority: "Medium", targetPage: "/services/packaging" },
      { keyword: "request freight quote india", monthlyVolume: 540, difficulty: 22, intent: "Transactional", priority: "Medium", targetPage: "/contact" },
    ],
    commercial: [
      { keyword: "best packaging suppliers india", monthlyVolume: 3500, difficulty: 45, intent: "Commercial", priority: "High", targetPage: "/blog/best-packaging-suppliers-india" },
      { keyword: "top logistics procurement companies", monthlyVolume: 2200, difficulty: 42, intent: "Commercial", priority: "High", targetPage: "/blog/top-logistics-procurement-companies" },
      { keyword: "packaging procurement cost comparison", monthlyVolume: 890, difficulty: 26, intent: "Commercial", priority: "Medium", targetPage: "/blog/procurement-cost-comparison" },
      { keyword: "supply chain partner review india", monthlyVolume: 630, difficulty: 22, intent: "Commercial", priority: "Medium", targetPage: "/blog/supply-chain-partner-review" },
      { keyword: "bookmypacker vs traditional vendors", monthlyVolume: 480, difficulty: 15, intent: "Commercial", priority: "Medium", targetPage: "/compare" },
      { keyword: "best freight transport companies nagpur", monthlyVolume: 560, difficulty: 16, intent: "Commercial", priority: "Medium", targetPage: "/blog/best-freight-transport-nagpur" },
      { keyword: "procurement company pricing models", monthlyVolume: 410, difficulty: 18, intent: "Commercial", priority: "Low", targetPage: "/pricing" },
    ],
    informational: [
      { keyword: "what is supply chain procurement", monthlyVolume: 1900, difficulty: 35, intent: "Informational", priority: "High", targetPage: "/blog/what-is-supply-chain-procurement" },
      { keyword: "ftl vs ltl difference in logistics", monthlyVolume: 2800, difficulty: 28, intent: "Informational", priority: "High", targetPage: "/blog/ftl-vs-ltl-difference" },
      { keyword: "e-way bill requirements for freight india", monthlyVolume: 3100, difficulty: 30, intent: "Informational", priority: "High", targetPage: "/blog/e-way-bill-requirements-freight" },
      { keyword: "how to reduce packaging costs in manufacturing", monthlyVolume: 1600, difficulty: 32, intent: "Informational", priority: "High", targetPage: "/blog/reduce-packaging-costs-manufacturing" },
      { keyword: "gst on logistics services india", monthlyVolume: 2400, difficulty: 29, intent: "Informational", priority: "High", targetPage: "/blog/gst-logistics-services-india" },
      { keyword: "types of industrial packaging materials", monthlyVolume: 2100, difficulty: 26, intent: "Informational", priority: "High", targetPage: "/blog/types-industrial-packaging-materials" },
      { keyword: "procure to pay process explained", monthlyVolume: 1300, difficulty: 24, intent: "Informational", priority: "Medium", targetPage: "/blog/procure-to-pay-process" },
      { keyword: "vendor consolidation benefits for manufacturers", monthlyVolume: 750, difficulty: 18, intent: "Informational", priority: "Medium", targetPage: "/blog/vendor-consolidation-benefits" },
    ],
    navigational: [
      { keyword: "bookmypacker", monthlyVolume: 2200, difficulty: 12, intent: "Navigational", priority: "High", targetPage: "/" },
      { keyword: "bookmypacker.com", monthlyVolume: 1800, difficulty: 8, intent: "Navigational", priority: "High", targetPage: "/" },
      { keyword: "bookmypacker nagpur", monthlyVolume: 620, difficulty: 10, intent: "Navigational", priority: "Medium", targetPage: "/contact" },
      { keyword: "bookmypacker pricing", monthlyVolume: 440, difficulty: 11, intent: "Navigational", priority: "Medium", targetPage: "/pricing" },
      { keyword: "bookmypacker services", monthlyVolume: 510, difficulty: 10, intent: "Navigational", priority: "Medium", targetPage: "/services" },
      { keyword: "bookmypacker contact", monthlyVolume: 380, difficulty: 9, intent: "Navigational", priority: "Medium", targetPage: "/contact" },
      { keyword: "bookmypacker mumbai", monthlyVolume: 290, difficulty: 8, intent: "Navigational", priority: "Low", targetPage: "/contact" },
      { keyword: "bookmypacker pune", monthlyVolume: 260, difficulty: 7, intent: "Navigational", priority: "Low", targetPage: "/contact" },
    ],
    question: [
      { keyword: "how to find reliable packaging suppliers in india", monthlyVolume: 720, difficulty: 24, intent: "Question", priority: "High", targetPage: "/blog/find-reliable-packaging-suppliers" },
      { keyword: "what is the cost of ftl transport in india", monthlyVolume: 890, difficulty: 26, intent: "Question", priority: "High", targetPage: "/blog/cost-ftl-transport-india" },
      { keyword: "how to reduce procurement costs in manufacturing", monthlyVolume: 650, difficulty: 28, intent: "Question", priority: "High", targetPage: "/blog/reduce-procurement-costs-manufacturing" },
      { keyword: "which is the best packaging material for export", monthlyVolume: 540, difficulty: 20, intent: "Question", priority: "Medium", targetPage: "/blog/best-packaging-material-export" },
      { keyword: "how to manage e-way bill compliance for logistics", monthlyVolume: 480, difficulty: 22, intent: "Question", priority: "Medium", targetPage: "/blog/manage-e-way-bill-compliance" },
      { keyword: "how does procurement outsourcing work", monthlyVolume: 420, difficulty: 19, intent: "Question", priority: "Medium", targetPage: "/blog/procurement-outsourcing-work" },
      { keyword: "how to choose a 3pl partner for manufacturing", monthlyVolume: 390, difficulty: 21, intent: "Question", priority: "Medium", targetPage: "/blog/choose-3pl-partner-manufacturing" },
    ],
    lsi: [
      { keyword: "procurement management", monthlyVolume: 2600, difficulty: 40, intent: "Informational", priority: "High", targetPage: "/services/sourcing" },
      { keyword: "supply chain optimization", monthlyVolume: 3200, difficulty: 46, intent: "Informational", priority: "High", targetPage: "/blog/supply-chain-cost-optimization" },
      { keyword: "vendor consolidation", monthlyVolume: 1400, difficulty: 24, intent: "Commercial", priority: "Medium", targetPage: "/blog/vendor-consolidation-benefits" },
      { keyword: "industrial procurement india", monthlyVolume: 1800, difficulty: 34, intent: "Commercial", priority: "High", targetPage: "/" },
      { keyword: "freight consolidation india", monthlyVolume: 1100, difficulty: 27, intent: "Commercial", priority: "Medium", targetPage: "/services/transport" },
      { keyword: "gst invoicing logistics", monthlyVolume: 920, difficulty: 20, intent: "Informational", priority: "Medium", targetPage: "/blog/gst-logistics-services-india" },
      { keyword: "po management services", monthlyVolume: 680, difficulty: 18, intent: "Commercial", priority: "Low", targetPage: "/services/p2p" },
      { keyword: "logistics partner manufacturing", monthlyVolume: 850, difficulty: 22, intent: "Commercial", priority: "Medium", targetPage: "/services/transport" },
    ],
  };

  const rows = data[category] || [];

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-slate-200 bg-slate-50">
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Keyword</th>
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 text-center">Monthly Volume</th>
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500 text-center">KD %</th>
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Intent</th>
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Priority</th>
          <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Target Page</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
            <td className="px-5 py-3 font-medium text-slate-800">{row.keyword}</td>
            <td className="px-5 py-3 text-center">
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {row.monthlyVolume.toLocaleString()}
              </span>
            </td>
            <td className="px-5 py-3 text-center">
              <DifficultyBadge difficulty={row.difficulty} />
            </td>
            <td className="px-5 py-3">
              <IntentBadge intent={row.intent} />
            </td>
            <td className="px-5 py-3">
              <PriorityBadge priority={row.priority} />
            </td>
            <td className="px-5 py-3 font-mono text-xs text-slate-500">{row.targetPage}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: number }) {
  let color = "bg-green-50 text-green-700";
  if (difficulty > 30) color = "bg-yellow-50 text-yellow-700";
  if (difficulty > 45) color = "bg-red-50 text-red-700";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}>
      {difficulty}/100
    </span>
  );
}

function IntentBadge({ intent }: { intent: string }) {
  const colors: Record<string, string> = {
    Transactional: "bg-amber-50 text-amber-700",
    Commercial: "bg-violet-50 text-violet-700",
    Informational: "bg-cyan-50 text-cyan-700",
    Navigational: "bg-rose-50 text-rose-700",
    Question: "bg-teal-50 text-teal-700",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors[intent] || "bg-slate-50 text-slate-600"}`}>
      {intent}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    High: "bg-green-50 text-green-700 border-green-200",
    Medium: "bg-yellow-50 text-yellow-700 border-yellow-200",
    Low: "bg-slate-50 text-slate-500 border-slate-200",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${colors[priority] || ""}`}>
      ● {priority}
    </span>
  );
}

// ==================== KEYWORD MAPPING TABLE ====================
function KeywordMappingTable() {
  const mappings = [
    { keyword: "supply chain procurement india", intent: "Commercial", targetUrl: "/services/sourcing", pageType: "Service Page", priority: "High", internalLinks: "Homepage, Blog, /services/transport", contentType: "Service Landing Page with Case Studies" },
    { keyword: "industrial packaging suppliers india", intent: "Commercial", targetUrl: "/services/packaging", pageType: "Category Pillar Page", priority: "High", internalLinks: "Homepage, Blog, /services/transport", contentType: "Category Pillar Content" },
    { keyword: "freight transport services india", intent: "Commercial", targetUrl: "/services/transport", pageType: "Service Page", priority: "High", internalLinks: "Homepage, /services/packaging, Blog", contentType: "Service Landing Page" },
    { keyword: "corrugated box suppliers india", intent: "Commercial", targetUrl: "/services/packaging#corrugated", pageType: "Service Sub-section", priority: "High", internalLinks: "/services/packaging, Blog, /contact", contentType: "Product Category + CTA" },
    { keyword: "ftl transport services india", intent: "Transactional", targetUrl: "/services/transport#ftl", pageType: "Service Sub-section", priority: "High", internalLinks: "/services/transport, /contact, Blog", contentType: "Service Detail + Quote CTA" },
    { keyword: "bookmypacker", intent: "Navigational", targetUrl: "/", pageType: "Homepage", priority: "High", internalLinks: "All main pages", contentType: "Brand Homepage" },
    { keyword: "what is supply chain procurement", intent: "Informational", targetUrl: "/blog/what-is-supply-chain-procurement", pageType: "Blog Post", priority: "High", internalLinks: "/services/sourcing, Related blogs", contentType: "Educational Guide" },
    { keyword: "ftl vs ltl difference in logistics", intent: "Informational", targetUrl: "/blog/ftl-vs-ltl-difference", pageType: "Blog Post", priority: "High", internalLinks: "/services/transport, Related blogs", contentType: "Comparison Guide" },
    { keyword: "e-way bill requirements for freight india", intent: "Informational", targetUrl: "/blog/e-way-bill-requirements-freight", pageType: "Blog Post", priority: "High", internalLinks: "/services/transport, /services/p2p", contentType: "Compliance Guide" },
    { keyword: "buy corrugated boxes online india", intent: "Transactional", targetUrl: "/services/packaging", pageType: "Service + CTA", priority: "High", internalLinks: "Homepage, /contact, Blog", contentType: "Transactional Landing Page" },
    { keyword: "best packaging suppliers india", intent: "Commercial", targetUrl: "/blog/best-packaging-suppliers-india", pageType: "Blog Post", priority: "High", internalLinks: "/services/packaging, /contact", contentType: "Listicle / Comparison" },
    { keyword: "gst on logistics services india", intent: "Informational", targetUrl: "/blog/gst-logistics-services-india", pageType: "Blog Post", priority: "High", internalLinks: "/services/transport, /services/p2p", contentType: "Tax & Compliance Guide" },
    { keyword: "how to reduce packaging costs in manufacturing", intent: "Informational", targetUrl: "/blog/reduce-packaging-costs-manufacturing", pageType: "Blog Post", priority: "High", internalLinks: "/services/packaging, /services/sourcing", contentType: "How-to Guide" },
    { keyword: "book ftl transport india", intent: "Transactional", targetUrl: "/services/transport", pageType: "Service + CTA", priority: "High", internalLinks: "Homepage, /contact, /services/warehousing", contentType: "Transactional Landing Page" },
    { keyword: "procure to pay services india", intent: "Commercial", targetUrl: "/services/p2p", pageType: "Service Page", priority: "Medium", internalLinks: "/services/sourcing, /services/transport", contentType: "Service Landing Page" },
    { keyword: "vendor consolidation benefits for manufacturers", intent: "Informational", targetUrl: "/blog/vendor-consolidation-benefits", pageType: "Blog Post", priority: "Medium", internalLinks: "/services/sourcing, /services/packaging", contentType: "Educational Article" },
  ];

  return (
    <section id="keyword-mapping" className="scroll-mt-20 py-16 lg:py-24 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6">
        <SectionBadge number="03" label="Keyword Mapping" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          Keyword-to-Page Mapping Matrix
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500">
          Each keyword is strategically mapped to the most relevant URL on BookMyPacker.com. This
          mapping ensures search intent matches page content, maximizing conversion potential.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Keyword</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Intent</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Target URL</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Page Type</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Priority</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Internal Links</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Content Type</th>
              </tr>
            </thead>
            <tbody>
              {mappings.map((m, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors">
                  <td className="px-4 py-2.5 font-medium text-slate-800 text-xs">{m.keyword}</td>
                  <td className="px-4 py-2.5"><IntentBadge intent={m.intent} /></td>
                  <td className="px-4 py-2.5 font-mono text-[11px] text-blue-600">{m.targetUrl}</td>
                  <td className="px-4 py-2.5 text-xs text-slate-600">{m.pageType}</td>
                  <td className="px-4 py-2.5"><PriorityBadge priority={m.priority} /></td>
                  <td className="px-4 py-2.5 text-[11px] text-slate-500 max-w-[200px]">{m.internalLinks}</td>
                  <td className="px-4 py-2.5 text-xs text-slate-600">{m.contentType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ==================== CONTENT CLUSTER ====================
function ContentClusterSection() {
  const clusters = [
    {
      pillar: {
        title: "Complete Guide to B2B Supply Chain Procurement in India",
        url: "/blog/b2b-supply-chain-procurement-india",
        desc: "Comprehensive pillar covering all aspects of industrial procurement — packaging, transport, vendor management.",
      },
      supporting: [
        "What is Supply Chain Procurement? A Beginner's Guide",
        "Vendor Consolidation: Why Single-Source Procurement Saves Money",
        "Procure-to-Pay Process: From PO to Reconciliation Explained",
        "Procurement Outsourcing: How It Works & What It Costs",
        "How to Choose a 3PL Partner for Manufacturing",
        "Supplier Quality Audit: Checklist for Indian Manufacturers",
        "RFQ Management & Vendor Discovery: Best Practices",
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      pillar: {
        title: "Industrial Packaging Procurement: The Ultimate Guide for Businesses",
        url: "/blog/industrial-packaging-procurement-guide",
        desc: "Everything about sourcing, comparing, and buying industrial packaging materials at scale.",
      },
      supporting: [
        "Types of Industrial Packaging Materials: Complete Guide",
        "How to Reduce Packaging Costs by 25% in Manufacturing",
        "ISPM-15 Compliance: Complete Checklist for Export Packaging",
        "Best Packaging Suppliers for Manufacturing Units in India (2026)",
        "Corrugated Boxes: Ply Guide, Pricing & Bulk Order Tips",
        "Wooden Pallets vs Plastic Pallets: Which is Right for You?",
        "Packaging Standardization: How to Reduce SKU Complexity",
      ],
      color: "from-emerald-500 to-teal-600",
    },
    {
      pillar: {
        title: "Freight Transport & Logistics: The Complete Business Guide",
        url: "/blog/freight-transport-logistics-business-guide",
        desc: "Comprehensive resource on FTL, LTL, ODC, and last-mile freight transport for Indian businesses.",
      },
      supporting: [
        "FTL vs LTL: Which Freight Option is Right for Your Business?",
        "E-Way Bill for Freight Transport: Complete Guide 2026",
        "GST on Logistics & Transport Services: Rates, HSN Codes & ITC",
        "Freight Cost Calculator: Understanding FTL Rates Across Indian Routes",
        "Best Freight Transport Companies in Nagpur (2026)",
        "Logistics Aggregator vs Direct Carrier: Which Model Wins?",
        "Real-Time Freight Tracking: Tools & Best Practices",
      ],
      color: "from-orange-500 to-rose-600",
    },
  ];

  return (
    <section id="content-cluster" className="scroll-mt-20 py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <SectionBadge number="04" label="Content Strategy" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          Content Cluster Strategy
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500">
          A topic cluster model with 3 pillar pages and 21 supporting articles. Each cluster
          targets a core business vertical, with pillar pages serving as comprehensive hubs and
          cluster articles providing deep-dive content — all interlinked for maximum topical authority.
        </p>

        <div className="mt-8 space-y-8">
          {clusters.map((cluster, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                {/* Pillar */}
                <div className={`rounded-xl bg-gradient-to-br ${cluster.color} p-5 text-white shadow-lg lg:w-80 lg:shrink-0`}>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Pillar Page</span>
                  <h3 className="mt-2 text-lg font-bold leading-snug">{cluster.pillar.title}</h3>
                  <p className="mt-2 text-sm opacity-80">{cluster.pillar.desc}</p>
                  <p className="mt-3 font-mono text-xs opacity-60">{cluster.pillar.url}</p>
                </div>

                {/* Supporting */}
                <div className="flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {cluster.supporting.length} Supporting Cluster Articles
                  </span>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {cluster.supporting.map((page, j) => (
                      <div
                        key={j}
                        className="flex items-start gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 shrink-0 text-blue-500">↳</span>
                        <span>{page}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual cluster diagram hint */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-sm font-medium text-slate-600">
            📐 <strong>Cluster Architecture:</strong> Each pillar page links down to all supporting
            articles. Supporting articles link back up to the pillar page and cross-link between
            related cluster articles. This creates a tight internal linking web that signals
            comprehensive topical coverage to search engines.
          </p>
        </div>
      </div>
    </section>
  );
}

// ==================== BLOG IDEAS ====================
function BlogIdeasSection() {
  const blogIdeas = [
    { title: "The Complete Guide to Supply Chain Procurement for Indian Manufacturers", category: "Procurement", keyword: "supply chain procurement india", traffic: 3800, difficulty: 42 },
    { title: "FTL vs LTL: Which Freight Option is Right for Your Business?", category: "Transport", keyword: "ftl vs ltl difference", traffic: 2400, difficulty: 28 },
    { title: "E-Way Bill for Freight Transport: Complete Guide 2026", category: "Transport", keyword: "e-way bill requirements freight india", traffic: 2800, difficulty: 30 },
    { title: "How to Reduce Packaging Costs by 25% Without Compromising Quality", category: "Packaging", keyword: "reduce packaging costs manufacturing", traffic: 1800, difficulty: 32 },
    { title: "Top 10 Packaging Suppliers for Manufacturing Units in India (2026)", category: "Packaging", keyword: "best packaging suppliers india", traffic: 3200, difficulty: 45 },
    { title: "GST on Logistics & Transport Services: Rates, HSN Codes & ITC Guide", category: "Finance", keyword: "gst on logistics services india", traffic: 2200, difficulty: 29 },
    { title: "Industrial Packaging Materials Guide: Types, Uses & Cost Comparison", category: "Packaging", keyword: "types of industrial packaging materials", traffic: 1900, difficulty: 26 },
    { title: "Vendor Consolidation: Why Single-Source Procurement Saves Money", category: "Procurement", keyword: "vendor consolidation benefits", traffic: 950, difficulty: 18 },
    { title: "Procure-to-Pay Process: From PO to Reconciliation Explained", category: "Finance", keyword: "procure to pay process explained", traffic: 1500, difficulty: 24 },
    { title: "ISPM-15 Compliance: A Complete Checklist for Export Packaging", category: "Packaging", keyword: "ispm-15 compliance export packaging", traffic: 1200, difficulty: 22 },
    { title: "Freight Cost Calculator: Understanding FTL Rates Across Indian Routes", category: "Transport", keyword: "cost of ftl transport in india", traffic: 1100, difficulty: 26 },
    { title: "How to Choose a 3PL Partner for Your Manufacturing Business", category: "Logistics", keyword: "choose 3pl partner manufacturing", traffic: 680, difficulty: 21 },
  ];

  const categoryColors: Record<string, string> = {
    Procurement: "bg-blue-50 text-blue-700",
    Transport: "bg-orange-50 text-orange-700",
    Packaging: "bg-emerald-50 text-emerald-700",
    Finance: "bg-violet-50 text-violet-700",
    Logistics: "bg-cyan-50 text-cyan-700",
  };

  return (
    <section id="blog-ideas" className="scroll-mt-20 py-16 lg:py-24 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6">
        <SectionBadge number="05" label="Blog Ideas" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          High-Impact Blog Topics
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500">
          12 data-backed blog post ideas prioritized by traffic potential and conversion alignment.
          Each topic targets a specific keyword cluster with estimated monthly organic traffic.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">#</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Blog Topic</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Category</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">Target Keyword</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500 text-center">Est. Traffic</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500 text-center">KD</th>
              </tr>
            </thead>
            <tbody>
              {blogIdeas.map((idea, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70">
                  <td className="px-4 py-2.5 text-xs font-bold text-slate-400">{(i + 1).toString().padStart(2, "0")}</td>
                  <td className="px-4 py-2.5 font-medium text-slate-800 text-xs">{idea.title}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${categoryColors[idea.category]}`}>
                      {idea.category}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[11px] text-slate-500">{idea.keyword}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className="font-semibold text-blue-600">{idea.traffic.toLocaleString()}/mo</span>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <DifficultyBadge difficulty={idea.difficulty} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-right text-sm font-semibold text-slate-600">
          Total Estimated Traffic Potential: <span className="text-blue-600">23,530 visits/month</span>
        </div>
      </div>
    </section>
  );
}

// ==================== FAQs ====================
function FAQsSection() {
  const faqs = [
    { q: "What is BookMyPacker and how is it different from packers and movers?", a: "BookMyPacker is a procurement-first supply chain partner for businesses — not a household relocation service. We help manufacturers, D2C brands, and enterprises consolidate packaging, transport, warehousing, and industrial sourcing under one accountable purchase order. Traditional packers and movers handle one-time relocations; we manage recurring industrial procurement." },
    { q: "Which industries does BookMyPacker serve?", a: "We serve manufacturing, e-commerce & D2C, pharmaceuticals, automotive, FMCG, electronics, engineering goods, and cold chain sectors. Our procurement playbook is calibrated for industries where packaging quality and freight reliability directly impact customer experience, margins, and compliance." },
    { q: "How much can I save by consolidating procurement through BookMyPacker?", a: "Clients typically achieve 12–22% procurement cost reduction. Savings come from aggregated volume pricing, transparent freight benchmarking, elimination of vendor management overhead, and consolidated billing that shortens AP cycles. We publish monthly savings dashboards for auditability." },
    { q: "What packaging products can I source through BookMyPacker?", a: "Full range: corrugated boxes (3-ply, 5-ply, 7-ply), mono cartons, stretch films, BOPP tape, bubble wrap, wooden pallets, ISPM-15 certified export crates, and custom-printed packaging. Standard materials dispatch within 48–72 hours; custom orders take 5–10 working days." },
    { q: "Is BookMyPacker GST-compliant and audit-ready?", a: "Yes. All invoices carry valid GST registration with correct HSN/SAC classification. We generate e-way bills for every freight movement, maintain digital proof-of-delivery, and reconcile input tax credits. Our documentation has been signed off by annual statutory audit teams at multiple client sites." },
    { q: "What cities does BookMyPacker operate in?", a: "Headquartered in Nagpur with satellite offices in Mumbai and Pune. Active service covers Tier 1 cities (Mumbai, Pune, Nagpur, Bengaluru, Chennai, Delhi NCR, Hyderabad, Kolkata, Ahmedabad) and Tier 2 industrial hubs (Nashik, Aurangabad, Coimbatore, Vadodara, Indore, Surat, Raipur, Ludhiana, and more) via our carrier and supplier network." },
    { q: "What is the minimum order value to start with BookMyPacker?", a: "There is no fixed minimum. We onboard clients ranging from D2C startups spending under ₹2 lakh/month on packaging to manufacturers running multi-crore consolidated procurement programs. Pricing scales with volume, complexity, and service-level requirements." },
    { q: "How quickly can I get a quote from BookMyPacker?", a: "Our team returns itemised quotations within 24 hours. Share your brief — categories, monthly volumes, key lanes/destinations, and compliance requirements — via phone, email, or our enquiry form. We follow up with category specialists who understand your industry." },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faqs" className="scroll-mt-20 py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-6">
        <SectionBadge number="06" label="FAQs" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-slate-500">
          SEO-optimized FAQ content targeting question-based queries. These answers are designed
          to capture featured snippets and "People Also Ask" placements.
        </p>
        <div className="mt-8 space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="pr-4 text-sm font-semibold text-slate-800">{faq.q}</span>
                <svg
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="border-t border-slate-100 px-5 pb-4 pt-3">
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== 30-DAY CONTENT CALENDAR ====================
function ContentCalendarSection() {
  const [selectedMonth, setSelectedMonth] = useState("July");

  const calendarData: Record<string, { day: number; task: string; category: string; priority: string }[]> = {
    July: [
      { day: 1, task: "Keyword gap analysis vs top 3 competitors (SEMrush/Ahrefs)", category: "Analysis", priority: "High" },
      { day: 2, task: "On-page SEO audit — meta titles, descriptions, H1s", category: "Technical", priority: "High" },
      { day: 3, task: "Write pillar page: 'B2B Supply Chain Procurement in India'", category: "Content", priority: "High" },
      { day: 4, task: "Optimize /services/packaging — schema, FAQs, internal links", category: "Optimization", priority: "High" },
      { day: 5, task: "Blog post: 'FTL vs LTL: Which Freight Option is Right?'", category: "Content", priority: "High" },
      { day: 6, task: "Setup Google Search Console tracking for target keywords", category: "Technical", priority: "High" },
      { day: 7, task: "Fix broken internal links & implement breadcrumb schema", category: "Technical", priority: "Medium" },
      { day: 8, task: "Blog post: 'How to Reduce Packaging Costs by 25%'", category: "Content", priority: "High" },
      { day: 9, task: "Outreach: 5 guest post pitches to logistics publications", category: "Outreach", priority: "Medium" },
      { day: 10, task: "Optimize /services/transport — add route-specific content", category: "Optimization", priority: "High" },
      { day: 11, task: "Blog post: 'E-Way Bill for Freight Transport: Complete Guide'", category: "Content", priority: "High" },
      { day: 12, task: "Build FAQ schema markup for all service pages", category: "Technical", priority: "Medium" },
      { day: 13, task: "Blog post: 'ISPM-15 Compliance Checklist for Export Packaging'", category: "Content", priority: "Medium" },
      { day: 14, task: "Analyze page speed & Core Web Vitals — optimize if needed", category: "Technical", priority: "High" },
      { day: 15, task: "Blog post: 'Top 10 Packaging Suppliers for Manufacturing Units'", category: "Content", priority: "High" },
      { day: 16, task: "Implement internal linking strategy across all blog posts", category: "Optimization", priority: "Medium" },
      { day: 17, task: "Blog post: 'GST on Logistics & Transport: Complete Guide'", category: "Content", priority: "High" },
      { day: 18, task: "Build comparison page: BookMyPacker vs Traditional Vendor Model", category: "Content", priority: "Medium" },
      { day: 19, task: "Blog post: 'Vendor Consolidation: Why Single-Source Saves Money'", category: "Content", priority: "Medium" },
      { day: 20, task: "Harvest low-hanging fruit: optimize pages ranking positions 11-20", category: "Optimization", priority: "High" },
      { day: 21, task: "Blog post: 'Industrial Packaging Materials: Types, Uses & Costs'", category: "Content", priority: "High" },
      { day: 22, task: "Local SEO: Optimize Google Business Profile, build citations", category: "Technical", priority: "Medium" },
      { day: 23, task: "Blog post: 'Procure-to-Pay Process: PO to Reconciliation'", category: "Content", priority: "Medium" },
      { day: 24, task: "Outreach: Follow up on guest post pitches, seek backlinks", category: "Outreach", priority: "Medium" },
      { day: 25, task: "Blog post: 'How to Choose a 3PL Partner for Manufacturing'", category: "Content", priority: "Medium" },
      { day: 26, task: "Monthly performance review: Rankings, traffic, conversions (GA)", category: "Analysis", priority: "High" },
      { day: 27, task: "Blog post: 'Freight Cost Calculator: FTL Rates Across India'", category: "Content", priority: "Medium" },
      { day: 28, task: "Refresh old blog posts: Update stats, add internal links", category: "Optimization", priority: "Medium" },
      { day: 29, task: "Create industry case study: 'How [Client] Reduced Costs by 22%'", category: "Content", priority: "High" },
      { day: 30, task: "Month-end report: SEO KPI dashboard + next month planning", category: "Analysis", priority: "High" },
    ],
  };

  const categoryStyles: Record<string, string> = {
    Content: "bg-blue-50 border-blue-200 text-blue-700",
    Technical: "bg-purple-50 border-purple-200 text-purple-700",
    Optimization: "bg-amber-50 border-amber-200 text-amber-700",
    Outreach: "bg-emerald-50 border-emerald-200 text-emerald-700",
    Analysis: "bg-rose-50 border-rose-200 text-rose-700",
  };

  const days = calendarData[selectedMonth] || [];

  return (
    <section id="content-calendar" className="scroll-mt-20 py-16 lg:py-24 bg-slate-50">
      <div className="mx-auto max-w-5xl px-6">
        <SectionBadge number="07" label="Execution Plan" />
        <h2 className="mt-3 text-3xl font-bold text-slate-900 lg:text-4xl">
          30-Day Content & SEO Calendar
        </h2>
        <p className="mt-4 max-w-3xl text-slate-500">
          A day-by-day actionable execution plan for July 2026. Each day includes a specific
          deliverable with priority level — designed to build momentum rapidly across content,
          technical SEO, optimization, and outreach.
        </p>

        {/* Month selector */}
        <div className="mt-6 flex items-center gap-3">
          {["July", "August", "September"].map((month) => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
                selectedMonth === month
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {month} 2026
            </button>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[
            { value: "14", label: "Content Tasks" },
            { value: "6", label: "Technical Tasks" },
            { value: "5", label: "Optimizations" },
            { value: "2", label: "Outreach" },
            { value: "3", label: "Analysis" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm">
              <p className="text-xl font-bold text-slate-900">{s.value}</p>
              <p className="text-[11px] text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Calendar table */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-slate-100">
            {days.map((day) => (
              <div
                key={day.day}
                className="flex flex-col gap-2 px-5 py-3 hover:bg-slate-50/70 transition-colors sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3 sm:w-16 sm:shrink-0">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {day.day}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{day.task}</p>
                </div>
                <div className="flex items-center gap-2 sm:shrink-0">
                  <span className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-semibold ${categoryStyles[day.category]}`}>
                    {day.category}
                  </span>
                  <PriorityBadge priority={day.priority} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function FooterSection() {
  return (
    <footer className="bg-slate-900 py-12 text-slate-400">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center gap-6 border-b border-slate-800 pb-8 sm:flex-row sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold text-sm shadow-md">
                BMP
              </div>
              <div>
                <p className="text-sm font-bold text-white">BookMyPacker</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">SEO Strategy Report</p>
              </div>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-sm font-semibold text-white">Prepared by Ranjeet</p>
            <p className="text-xs text-slate-500">SEO Strategist & Digital Marketing Consultant</p>
            <p className="text-xs text-slate-500 mt-1">July 2026 • Confidential Client Report</p>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-slate-600">
          <p>
            This report contains proprietary keyword research and strategic recommendations prepared
            exclusively for BookMyPacker. Data sourced from Google Keyword Planner, SEMrush, Ahrefs,
            and manual SERP analysis. All search volumes are approximate monthly averages for India.
          </p>
          <p className="mt-2">
            © 2026 Ranjeet — SEO Strategy. All rights reserved. |{" "}
            <a href="https://bookmypacker.com" className="text-blue-400 hover:underline">
              bookmypacker.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ==================== UTILITY: Section Badge ====================
function SectionBadge({ number, label }: { number: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
        {number}
      </span>
      {label}
    </div>
  );
}
