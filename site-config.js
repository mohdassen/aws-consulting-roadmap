/**
 * ─────────────────────────────────────────────────────────────
 *  MOHAMMAD DASSEN — CLOUD ARCHITECT SITE CONFIG
 *  Single source of truth for all content cards & navigation.
 *  Edit via admin.html — changes persist in localStorage.
 * ─────────────────────────────────────────────────────────────
 */

window.SITE_CONFIG = {

  owner: {
    name:     "Mohammad Dassen",
    title:    "AWS Cloud Architect & Strategic Consultant",
    role:     "Senior IT Infrastructure Specialist · Cloud Advisory · Riyadh, Saudi Arabia",
    location: "Riyadh, KSA",
    linkedin: "https://www.linkedin.com/in/mohdassen/",
    email:    "moh.dassen@gmail.com",
    stats: [
      { num: "20+",  label: "Years Experience" },
      { num: "39",   label: "Tools Published"  },
      { num: "18mo", label: "AWS Mastery Plan"  },
      { num: "5",    label: "ADGO Framework Phases" }
    ],
    chips: [
      { label: "🏅 AWS Certified",       color: "gold"   },
      { label: "20+ Years Experience",   color: "green"  },
      { label: "Vision 2030 Aligned",    color: "blue"   },
      { label: "Strategic Consulting",   color: "purple" },
      { label: "📍 Riyadh, KSA",         color: "default"}
    ],
    clients: [
      { name: "Princess Nourah bint Abdulrahman University", sub: "Data Center Migration · Cloud Advisory" },
      { name: "Imam Mohammad Ibn Saud Islamic University",   sub: "Cloud Adoption Plan · Governance 2026–2027" },
      { name: "Edarat Cloud",                                sub: "Oracle RAC DR Advisory" }
    ]
  },

  /**
   * CARDS — each card appears on the home page.
   * Fields:
   *   id       : unique slug (used as URL key)
   *   title    : card title
   *   desc     : short description
   *   icon     : emoji
   *   color    : purple | gold | green | blue | red | orange | teal
   *   status   : live | soon
   *   url      : filename (for live) or "#" (for soon)
   *   type     : label shown above title
   *   tags     : array of tag strings
   *   isNew    : true/false — shows NEW badge
   *   topic    : category for grouping (Tools | Learning | Compliance | Coming Soon)
   *   order    : display order (lower = first)
   */
  cards: [
    {
      id:     "aws-roadmap",
      title:  "AWS Solutions Architect — 18-Month Mastery Roadmap",
      desc:   "A complete, structured 5-phase learning pathway from Cloud Foundations to Strategic Consulting. Includes certification targets, domain mapping, and resource recommendations.",
      icon:   "🏛️",
      color:  "gold",
      status: "live",
      url:    "aws-roadmap.html",
      type:   "Interactive Roadmap",
      tags:   ["SAA-C03", "SAP-C02", "5 Phases", "18 Months"],
      isNew:  false,
      topic:  "Learning",
      order:  1
    },
    {
      id:     "cloud-advisory",
      title:  "Cloud Advisory — Strategic Consulting Mastery",
      desc:   "An 8-module step-by-step curriculum covering Well-Architected Reviews, Cloud Governance, Executive Communication, TCO Analysis, CCoE Leadership, Risk & Compliance, and APN practice building.",
      icon:   "🎓",
      color:  "purple",
      status: "live",
      url:    "cloud-advisory.html",
      type:   "Interactive Curriculum",
      tags:   ["WAF Reviews", "FinOps", "Executive Briefing", "APN"],
      isNew:  false,
      topic:  "Learning",
      order:  2
    },
    {
      id:     "cloud-best-practices",
      title:  "Cloud Best Practices — Complete Professional Guide",
      desc:   "Comprehensive, consultant-grade reference covering all four domains: Architecture & Design, Security & Compliance, Cost Optimization & FinOps, and Cloud Governance & Operations.",
      icon:   "📋",
      color:  "blue",
      status: "live",
      url:    "cloud-best-practices.html",
      type:   "Professional Reference",
      tags:   ["Architecture", "Security", "FinOps", "Governance"],
      isNew:  false,
      topic:  "Learning",
      order:  3
    },
    {
      id:     "nca-pdpl-compliance",
      title:  "NCA & PDPL Cloud Compliance Checklist",
      desc:   "Interactive compliance checklist mapping AWS controls to Saudi Arabia's NCA Cybersecurity Controls (CCC), PDPL, NDMO Cloud Policy, and Cloud Operations standards — with live compliance scoring.",
      icon:   "🇸🇦",
      color:  "red",
      status: "live",
      url:    "nca-pdpl-compliance.html",
      type:   "Compliance Checklist",
      tags:   ["NCA CCC", "PDPL", "NDMO", "40+ Controls"],
      isNew:  true,
      topic:  "Compliance",
      order:  4
    },
    {
      id:     "tco-calculator",
      title:  "Cloud TCO Calculator — AWS vs On-Premises",
      desc:   "Interactive Total Cost of Ownership calculator comparing on-premises vs AWS Cloud. Generates executive-ready ROI analysis, payback period, sensitivity analysis, and client briefing in SAR.",
      icon:   "💰",
      color:  "green",
      status: "live",
      url:    "tco-calculator.html",
      type:   "Financial Advisory Tool",
      tags:   ["TCO Analysis", "ROI", "Executive Report", "SAR"],
      isNew:  true,
      topic:  "Tools",
      order:  5
    },
    {
      id:     "war-template",
      title:  "Well-Architected Review Template",
      desc:   "A structured WAR executive deliverable template — ready to customize and present to clients. Covers all 6 pillars with risk heat map, findings, and improvement roadmap.",
      icon:   "🏗️",
      color:  "orange",
      status: "soon",
      url:    "#",
      type:   "Consulting Deliverable",
      tags:   ["WAF", "6 Pillars", "Client Report"],
      isNew:  false,
      topic:  "Tools",
      order:  6
    },
    {
      id:     "governance-builder",
      title:  "Cloud Governance Framework Builder",
      desc:   "Interactive tool for designing and documenting a cloud governance framework — covering FinOps, security, tagging strategy, and multi-account design. Outputs a client-ready governance document.",
      icon:   "🌱",
      color:  "purple",
      status: "live",
      url:    "cloud-governance.html",
      type:   "Governance Tool",
      tags:   ["Governance", "Control Tower", "Landing Zone"],
      isNew:  false,
      topic:  "Tools",
      order:  7
    },
    {
      id:     "maturity-assessment",
      title:  "Cloud Maturity Assessment Tool",
      desc:   "Interactive maturity assessment across 5 cloud dimensions — evaluating your organization's cloud readiness and generating a prioritized improvement roadmap aligned with AWS best practices.",
      icon:   "📊",
      color:  "blue",
      status: "soon",
      url:    "#",
      type:   "Assessment Tool",
      tags:   ["Maturity Model", "Assessment", "Roadmap"],
      isNew:  false,
      topic:  "Tools",
      order:  8
    },
    {
      id:     "nca-gap",
      title:  "NCA & PDPL Cloud Gap Assessment (EN/AR)",
      desc:   "Bilingual English/Arabic self-assessment across 8 control families with maturity scoring, radar chart and a prioritised 90-day remediation plan. Export to Word or PDF.",
      icon:   "🛡️",
      color:  "red",
      status: "live",
      url:    "nca-gap-assessment.html",
      type:   "Compliance Tool",
      tags:   ["NCA ECC/CCC","PDPL","Arabic"],
      isNew:  true,
      topic:  "Compliance",
      order:  9
    },
    {
      id:     "migration-6r",
      title:  "Migration Readiness (6R) Assessment",
      desc:   "Classify your application portfolio into Retire, Retain, Repurchase, Rehost, Replatform or Refactor and get a three-wave migration plan with portfolio chart.",
      icon:   "🚚",
      color:  "blue",
      status: "live",
      url:    "migration-readiness.html",
      type:   "Migration Tool",
      tags:   ["6R","Migration","Wave Plan"],
      isNew:  true,
      topic:  "Tools",
      order:  10
    },
    {
      id:     "scp-generator",
      title:  "SCP & Terraform Guardrail Generator",
      desc:   "Select NCA-aligned guardrails and generate valid Service Control Policy JSON, Terraform and AWS CLI — auto-split to fit the 5,120-byte SCP limit.",
      icon:   "🔒",
      color:  "teal",
      status: "live",
      url:    "scp-generator.html",
      type:   "IaC Tool",
      tags:   ["SCP","Terraform","Guardrails"],
      isNew:  true,
      topic:  "Tools",
      order:  11
    },
    {
      id:     "ccoe-charter",
      title:  "Cloud Center of Excellence Charter Builder",
      desc:   "Define mission, pillars, team, RACI, cadence, funding and KPIs and export a board-ready CCoE charter.",
      icon:   "🏛️",
      color:  "gold",
      status: "live",
      url:    "ccoe-charter.html",
      type:   "Operating Model",
      tags:   ["CCoE","RACI","Operating Model"],
      isNew:  true,
      topic:  "Tools",
      order:  12
    },
    {
      id:     "proposal-sow",
      title:  "Proposal & SOW Generator (SAR)",
      desc:   "Scope and price an advisory engagement in SAR with 15% VAT, milestones and deliverables. Export a client-ready proposal.",
      icon:   "📄",
      color:  "green",
      status: "live",
      url:    "proposal-sow.html",
      type:   "Consulting Toolkit",
      tags:   ["Proposal","SOW","SAR"],
      isNew:  true,
      topic:  "Tools",
      order:  13
    },
    {
      id:     "work-with-me",
      title:  "Work With Me — Advisory Engagements",
      desc:   "Fixed-scope AWS advisory: 5-day Well-Architected Review, NCA/PDPL gap assessment and governance workshop for Saudi organisations.",
      icon:   "🤝",
      color:  "purple",
      status: "live",
      url:    "work-with-me.html",
      type:   "Services",
      tags:   ["Consulting","Riyadh","Engagements"],
      isNew:  true,
      topic:  "Tools",
      order:  14
    },
    {
      id:     "readiness",
      title:  "Cloud Readiness Scorecard",
      desc:   "Twelve questions, three minutes: score your organisation across strategy, security, operations, cost, people and migration and download a shareable result card.",
      icon:   "📋",
      color:  "gold",
      status: "live",
      url:    "readiness-scorecard.html",
      type:   "Free Assessment",
      tags:   ["Readiness","Scorecard","Quick"],
      isNew:  true,
      topic:  "Tools",
      order:  15
    },
    {
      id:     "war-scan",
      title:  "Well-Architected Quick Scan",
      desc:   "A 30-question scan across the six Well-Architected pillars with a risk rating per pillar and prioritised focus areas.",
      icon:   "🏗️",
      color:  "blue",
      status: "live",
      url:    "war-quick-scan.html",
      type:   "Assessment",
      tags:   ["Well-Architected","Risk","Pillars"],
      isNew:  true,
      topic:  "Tools",
      order:  16
    },
    {
      id:     "roi",
      title:  "Engagement ROI Estimator",
      desc:   "Turn your cloud spend into payback period and 3-year return, with editable assumptions and a break-even chart.",
      icon:   "📈",
      color:  "green",
      status: "live",
      url:    "roi-estimator.html",
      type:   "Business Case",
      tags:   ["FinOps","ROI","SAR"],
      isNew:  true,
      topic:  "Tools",
      order:  17
    },
    {
      id:     "cost-compare",
      title:  "Regional Cost Comparison",
      desc:   "Compare one workload across AWS regions and an on-premises baseline over your contract horizon, with editable price assumptions.",
      icon:   "🌍",
      color:  "teal",
      status: "live",
      url:    "cost-compare.html",
      type:   "FinOps Tool",
      tags:   ["Regions","TCO","Bahrain/UAE"],
      isNew:  true,
      topic:  "Tools",
      order:  18
    },
    {
      id:     "landing-zone",
      title:  "Landing Zone Designer",
      desc:   "Design your AWS Organizations OU and account structure with a live diagram, then export Terraform and a design document.",
      icon:   "🏗️",
      color:  "purple",
      status: "live",
      url:    "landing-zone-designer.html",
      type:   "Architecture Tool",
      tags:   ["Landing Zone","Organizations","Terraform"],
      isNew:  true,
      topic:  "Tools",
      order:  19
    },
    {
      id:     "nca-mapper",
      title:  "NCA → AWS Config Rule Mapper",
      desc:   "Map NCA and PDPL control themes to AWS Config managed rules; export Terraform, CloudFormation and an evidence matrix.",
      icon:   "🧩",
      color:  "red",
      status: "live",
      url:    "nca-config-mapper.html",
      type:   "Compliance Automation",
      tags:   ["NCA","AWS Config","Evidence"],
      isNew:  true,
      topic:  "Compliance",
      order:  20
    },
    {
      id:     "dr-planner",
      title:  "Disaster Recovery Planner",
      desc:   "Set RTO and RPO per system and get the recommended AWS DR pattern, indicative cost band and a test plan.",
      icon:   "🛟",
      color:  "orange",
      status: "live",
      url:    "dr-planner.html",
      type:   "Resilience Tool",
      tags:   ["DR","RTO/RPO","Resilience"],
      isNew:  true,
      topic:  "Tools",
      order:  21
    },
    {
      id:     "nca-explorer",
      title:  "NCA & PDPL Control Explorer (EN/AR)",
      desc:   "Search bilingual control themes with suggested AWS actions and Config rule mappings, in English or Arabic.",
      icon:   "🔎",
      color:  "red",
      status: "live",
      url:    "nca-control-explorer.html",
      type:   "Reference",
      tags:   ["NCA","PDPL","Arabic"],
      isNew:  true,
      topic:  "Compliance",
      order:  22
    },
    {
      id:     "case-study",
      title:  "Case Study Builder",
      desc:   "Turn a completed engagement into a client-safe case study with metrics, approach and optional anonymisation.",
      icon:   "📚",
      color:  "gold",
      status: "live",
      url:    "case-study-builder.html",
      type:   "Consulting Toolkit",
      tags:   ["Case Study","Portfolio"],
      isNew:  true,
      topic:  "Tools",
      order:  23
    },
    {
      id:     "tracker",
      title:  "Engagement Status Tracker",
      desc:   "Track milestones with a timeline and RAG status and export a professional client status report.",
      icon:   "🗓️",
      color:  "blue",
      status: "live",
      url:    "engagement-tracker.html",
      type:   "Consulting Toolkit",
      tags:   ["Status Report","RAG","Milestones"],
      isNew:  true,
      topic:  "Tools",
      order:  24
    },
    {
      id:     "brief",
      title:  "Saudi Cloud Brief — Newsletter",
      desc:   "NCA/PDPL updates, AWS announcements and practical tips for Saudi cloud teams, with a composer for each issue.",
      icon:   "✉️",
      color:  "green",
      status: "live",
      url:    "cloud-brief.html",
      type:   "Newsletter",
      tags:   ["Newsletter","Updates"],
      isNew:  true,
      topic:  "Learning",
      order:  25
    },
    {
      id:     "bill-shock",
      title:  "Cloud Bill Shock Simulator",
      desc:   "Watch an unmanaged cloud bill burn money in real time, then switch on FinOps levers and see the waste fall.",
      icon:   "💸",
      color:  "gold",
      status: "live",
      url:    "bill-shock.html",
      type:   "Interactive",
      tags:   ["FinOps", "Savings", "Simulator"],
      isNew:  true,
      topic:  "Tools",
      order:  26
    },
    {
      id:     "framework",
      title:  "Dassen ADGO Framework",
      desc:   "Assess, Design, Govern, Optimise: a four-phase framework linking every free tool to the deliverables it produces.",
      icon:   "🧭",
      color:  "blue",
      status: "live",
      url:    "framework.html",
      type:   "Framework",
      tags:   ["Framework", "Governance", "Vision 2030"],
      isNew:  true,
      topic:  "Services",
      order:  27
    },
    {
      id:     "arch-battle",
      title:  "Architecture Battle",
      desc:   "Two AWS designs, five criteria and your own weights: see which architecture wins for your priorities.",
      icon:   "⚔️",
      color:  "blue",
      status: "live",
      url:    "architecture-battle.html",
      type:   "Interactive",
      tags:   ["Architecture", "Trade-offs"],
      isNew:  true,
      topic:  "Tools",
      order:  28
    },
    {
      id:     "scenario-game",
      title:  "Ask the Architect: Scenario Game",
      desc:   "Three high-pressure cloud scenarios with real trade-offs. Balance security, cost, resilience and reputation.",
      icon:   "🎮",
      color:  "gold",
      status: "live",
      url:    "scenario-game.html",
      type:   "Training",
      tags:   ["Game", "Incident", "Training"],
      isNew:  true,
      topic:  "Learning",
      order:  29
    },
    {
      id:     "migration-map",
      title:  "Migration Path & Data Residency",
      desc:   "A schematic animation of workloads moving to AWS regions with an indicative data-classification residency guide.",
      icon:   "🗺️",
      color:  "blue",
      status: "live",
      url:    "migration-map.html",
      type:   "Interactive",
      tags:   ["Migration", "Residency"],
      isNew:  true,
      topic:  "Tools",
      order:  30
    },
    {
      id:     "toolkits",
      title:  "Executive Toolkits",
      desc:   "Three bundled toolkits for governance, migration and compliance evidence, each downloadable as a checklist pack.",
      icon:   "🧰",
      color:  "gold",
      status: "live",
      url:    "toolkits.html",
      type:   "Toolkit",
      tags:   ["Toolkit", "Checklist"],
      isNew:  true,
      topic:  "Tools",
      order:  31
    },
    {
      id:     "certificate",
      title:  "Roadmap Progress Certificate",
      desc:   "Tick completed roadmap phases and download a shareable, self-attested progress card.",
      icon:   "🎓",
      color:  "gold",
      status: "live",
      url:    "certificate.html",
      type:   "Learning",
      tags:   ["Learning", "Certificate"],
      isNew:  true,
      topic:  "Learning",
      order:  32
    },
    {
      id:     "insights",
      title:  "Cloud Decision Insights",
      desc:   "One-minute decision cases with trade-offs explained, plus monthly public office hours.",
      icon:   "💡",
      color:  "blue",
      status: "live",
      url:    "insights.html",
      type:   "Insights",
      tags:   ["Insights", "Decisions"],
      isNew:  true,
      topic:  "Learning",
      order:  33
    },
    {
      id:     "cloud-city",
      title:  "Explore the Cloud City",
      desc:   "An interactive isometric city where every building opens a governance, security, cost or migration tool.",
      icon:   "🏙️",
      color:  "gold",
      status: "live",
      url:    "cloud-city.html",
      type:   "Interactive",
      tags:   ["Explore", "Visual"],
      isNew:  true,
      topic:  "Tools",
      order:  34
    },
    {
      id:     "arch-builder",
      title:  "Architecture Builder",
      desc:   "Click AWS building blocks into a layered design and watch indicative cost, resilience and NCA/PDPL theme coverage update live.",
      icon:   "🧱",
      color:  "blue",
      status: "live",
      url:    "architecture-builder.html",
      type:   "Interactive",
      tags:   ["Architecture", "NCA", "Cost"],
      isNew:  true,
      topic:  "Tools",
      order:  35
    },
    {
      id:     "before-after",
      title:  "Before & After: Chaos to Governed AWS",
      desc:   "Drag a slider from a tangled on-premises estate to a governed landing zone, then watch a guardrail block a risky action.",
      icon:   "🔀",
      color:  "gold",
      status: "live",
      url:    "before-after.html",
      type:   "Visual",
      tags:   ["Landing zone", "Guardrails"],
      isNew:  true,
      topic:  "Tools",
      order:  36
    },
    {
      id:     "health-report",
      title:  "Cloud Governance Health Report",
      desc:   "Combine your saved scores into a branded board-ready report with priorities and a 90-day plan. Save as PDF.",
      icon:   "📑",
      color:  "gold",
      status: "live",
      url:    "health-report.html",
      type:   "Report",
      tags:   ["Report", "PDF", "90-day plan"],
      isNew:  true,
      topic:  "Tools",
      order:  37
    },
    {
      id:     "wave-sim",
      title:  "Migration Wave Simulator",
      desc:   "Plan waves on a Gantt timeline with team capacity, contingency and cost, plus a risk heatmap.",
      icon:   "📆",
      color:  "blue",
      status: "live",
      url:    "wave-simulator.html",
      type:   "Interactive",
      tags:   ["Migration", "Gantt", "Cost"],
      isNew:  true,
      topic:  "Tools",
      order:  38
    },
    {
      id:     "exec-dash",
      title:  "Executive KPI Dashboard Generator",
      desc:   "Enter cloud KPIs and targets and get a one-page board dashboard with gauges and RAG status. Download as PNG or PDF.",
      icon:   "📊",
      color:  "gold",
      status: "live",
      url:    "exec-dashboard.html",
      type:   "Report",
      tags:   ["Dashboard", "KPIs"],
      isNew:  true,
      topic:  "Tools",
      order:  39
    },
    {
      id:     "policy-pack",
      title:  "Policy-as-Code Pack Builder",
      desc:   "Pick NCA/PDPL themes and download a ZIP with Terraform Config rules, an SCP baseline and an evidence matrix.",
      icon:   "📦",
      color:  "blue",
      status: "live",
      url:    "policy-pack.html",
      type:   "Builder",
      tags:   ["Terraform", "SCP", "Evidence"],
      isNew:  true,
      topic:  "Tools",
      order:  40
    },
    {
      id:     "store",
      title:  "Templates, Reports & Programmes",
      desc:   "Free sample templates plus waitlist for governance packs, a cohort programme and a retainer.",
      icon:   "🛍️",
      color:  "gold",
      status: "live",
      url:    "store.html",
      type:   "Resources",
      tags:   ["Templates", "Programme"],
      isNew:  true,
      topic:  "Services",
      order:  41
    }
  ],

  roadmap: [
    { phase:"Phase 1 · Months 1–2",  title:"Cloud Foundations",            cert:"Target: AWS Cloud Practitioner (CLF-C02)",              dot:"🌱", color:"#f59e0b,#d97706" },
    { phase:"Phase 2 · Months 3–5",  title:"Associate Architecture",       cert:"Target: AWS Solutions Architect Associate (SAA-C03)",   dot:"🔧", color:"#3b82f6,#2563eb" },
    { phase:"Phase 3 · Months 6–10", title:"Professional Architecture",    cert:"Target: AWS Solutions Architect Professional (SAP-C02)",dot:"🏗️", color:"#8b5cf6,#7c3aed" },
    { phase:"Phase 4 · Months 11–14",title:"Specialization — Security + AI/ML", cert:"Target: AWS Security Specialty · AWS ML Specialty", dot:"⚡", color:"#10b981,#059669" },
    { phase:"Phase 5 · Months 15–18",title:"Strategic Consulting Mastery", cert:"Target: APN Consulting Partner · AWS Ambassador Track",  dot:"🏆", color:"#ef4444,#dc2626" }
  ]
};

/**
 * Merge localStorage overrides (from admin panel) into config.
 */
(function mergeAdminOverrides() {
  try {
    const stored = localStorage.getItem('md_site_cards');
    if (stored) {
      window.SITE_CONFIG.cards = JSON.parse(stored);
    }
    const storedOwner = localStorage.getItem('md_site_owner');
    if (storedOwner) {
      Object.assign(window.SITE_CONFIG.owner, JSON.parse(storedOwner));
    }
  } catch(e) { /* silently ignore */ }
})();
