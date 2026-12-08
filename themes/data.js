/* Shared content for the theme samples. One source of truth so every sample shows the same facts.
   Existing copy is taken from the live portfolio / master resume. Entries marked NEW were added Dec 8, 2026. */
window.AX = {
  name: "Alex Xiao",
  first: "Alex",
  last: "Xiao",
  role: "Growth and product operator",
  school: "UC Berkeley IEOR '28",
  location: "Berkeley, California",
  status: "Open to product management, supply chain, forward-deployed and growth roles",
  updated: "Dec 2026",
  lede: "Growth and product operator. I build the acquisition engine, ship the product changes that make it convert, then automate what's left.",
  ledeLong: "Growth and product operator. I build the acquisition engine, ship the product changes that make it convert, then automate what's left: <b>from 1,000 to 150,000 users</b> at Ditto, <b>50M+ organic views</b> across six startups, and <b>1,800+ hours a year</b> of recruiting work removed at Salesforce. UC Berkeley IEOR '28. Next up: <b>Power Electronics Purchasing at Tesla</b>, Spring 2027.",
  statement: "I turn attention into users and users into evidence. Campus campaigns, creator programs and short-form experiments feed the funnel; interviews, A/B tests and dashboards decide what gets built.",
  links: {
    email: "alexxiao1227@gmail.com",
    linkedin: "https://www.linkedin.com/in/alexxiao1227/",
    resume: "../Alex-Xiao-Resume.pdf",
    content: "https://alexxiao1227.github.io/content-portfolio/",
    site: "https://alexxiao1227.github.io/",
    phone: "(669) 207-7781",
    avatar: "../avatar.jpg"
  },
  stats: [
    { n: 150, suffix: "K+", display: "150K+", label: "organic users scaled at Ditto" },
    { n: 50, suffix: "M+", display: "50M+", label: "organic views across 6 startups" },
    { n: 1800, suffix: "+", display: "1,800+", label: "hours / year automated at Salesforce" }
  ],
  next: {
    co: "Tesla", domain: "tesla.com",
    title: "Power Electronics Purchasing Intern",
    where: "Palo Alto, CA", when: "Spring 2027", start: "2027-01-11T00:00:00-08:00",
    scope: ["PO, shipment & delivery tracking", "NPI & resourcing projects", "Should-cost models", "Directed-buy pricing, Tier 2–3", "Supplier cost reduction"]
  },
  press: ["Bloomberg", "Los Angeles Times", "New York Post"],
  /* Roles running now. First three are NEW. */
  now: [
    { co: "Scouty", domain: "tryscouty.com", role: "Campaign Manager · Infinilearn (YC W27)", since: "Nov 2026", kpi: "320K+", kpiLabel: "views on the Infinilearn campaign since Nov 16", isNew: true },
    { co: "Eazo", domain: "eazo.ai", role: "U.S. Growth (contract)", since: "Nov 2026", kpi: "@EazoAgent", kpiLabel: "mascot account on X, run daily", isNew: true },
    { co: "HNCH", domain: "helloping.ai", role: "Product Intern · Cerebral Labs", since: "Dec 2026", kpi: "iOS", kpiLabel: "build testing and brand content", isNew: true },
    { co: "Jobright", domain: "jobright.ai", role: "Product Growth & Events", since: "Oct 2026", kpi: "2M → 3M+", kpiLabel: "users during tenure" },
    { co: "Launchpoint", domain: "launchpointhq.com", role: "Campaign Manager · Suno, Pump.fun", since: "Sep 2026", kpi: "10M+", kpiLabel: "organic views; 13.4K creator posts" },
    { co: "Nike × Cal Athletics", domain: "nike.com", role: "Supply Chain & Procurement Analyst", since: "Aug 2026", kpi: "Tier 1–4", kpiLabel: "apparel supplier network mapped" },
    { co: "Uber", domain: "uber.com", role: "Uber One Brand Ambassador", since: "Mar 2026", kpi: "700+", kpiLabel: "student subscribers" }
  ],
  /* Full record, newest first. tags: supply | product | growth | ai */
  roles: [
    { co: "Tesla", domain: "tesla.com", title: "Power Electronics Purchasing Intern", when: "Jan 2027 – May 2027", sig: "Incoming · Palo Alto", tags: ["supply"], incoming: true,
      bullets: ["Selected by two Tesla purchasing teams; joining Power Electronics Purchasing for Spring 2027.", "Will own purchase order, shipment and delivery tracking, lead NPI and resourcing projects, and build should-cost models for Tier 2 and Tier 3 components."] },
    { co: "Scouty", domain: "tryscouty.com", title: "Campaign Manager", when: "Nov 2026 – Present", sig: "Infinilearn (YC W27) · 320K+ views", tags: ["growth"], isNew: true,
      bullets: ["Run creator UGC campaigns end to end for Scouty's clients, starting with Infinilearn (YC W27), a free multiplayer math RPG for grades 3–9.", "Infinilearn: 460+ tracked posts and 320K+ views across TikTok, Instagram, YouTube Shorts and Facebook from a 10-creator roster since Nov 16. Weekly views went from 52K to 149K in two weeks.", "Rewrote the creator brief to speak to parents and teachers, the people who actually sign kids up, instead of students."] },
    { co: "Eazo", domain: "eazo.ai", title: "U.S. Growth (Contract)", when: "Nov 2026 – Present", sig: "X · UGC · user testing", tags: ["growth", "product"], isNew: true,
      bullets: ["Run U.S. growth for Eazo, an AI platform for turning ideas into games, tools and interactive apps without code, working async with the product and GTM team in China.", "Run the @EazoAgent mascot account on X day to day, and drafted the U.S. creator UGC test plan."] },
    { co: "HNCH", domain: "helloping.ai", title: "Product Intern · Cerebral Labs", when: "Dec 2026 – Present", sig: "Consumer iOS · product + content", tags: ["product", "growth"], isNew: true,
      bullets: ["Product intern on HNCH, an iOS app for discovering and acting on takes across style, sports, markets and deals.", "Test new builds ahead of release, flag confusing flows and copy to the product team, and own content ideas for the brand account."] },
    { co: "Jobright", domain: "jobright.ai", title: "Product Growth and Events", when: "Oct 2026 – Present", sig: "+1M users", tags: ["growth", "product"],
      bullets: ["Helped grow Jobright from 2M to 3M+ users with growth content campaigns and on-the-ground events.", "Organized an SF Tech Week showcase drawing 1,000+ applicants, 200+ vetted AI builders and 16 startups representing $25B+ in combined valuation."] },
    { co: "Launchpoint", domain: "launchpointhq.com", title: "Campaign Manager · Suno & Pump.fun", when: "Sep 2026 – Present", sig: "10M+ views · 13.4K posts", tags: ["growth"],
      bullets: ["Managed UGC creator campaigns for Pump.fun and Suno, driving 10M+ organic views, 365K+ engagements and 13.4K+ creator posts.", "Screened and managed a pipeline of 1,000+ creator applicants and built the draft approval flow between creators, Launchpoint and the brand team."] },
    { co: "Nike × Cal Athletics", domain: "nike.com", title: "Supply Chain & Procurement Analyst", when: "Aug 2026 – Present", sig: "Tier 1–4 mapping · Scope 3", tags: ["supply"],
      bullets: ["Mapped Tier 1–4 apparel supplier networks for Cal Athletics by reconciling a 3,197-row factory disclosure database against Nike's 712-location 2026 Manufacturing Map.", "Modeled Scope 3 emissions per athlete, per season, and built multi-criteria supplier decision matrices."] },
    { co: "Salesforce", domain: "salesforce.com", title: "AI Optimization Intern · Talent Attraction", when: "Jun 2026 – Aug 2026", sig: "1,800 hrs/yr saved · CEO-level ask", tags: ["ai", "product"],
      bullets: ["Engineered an API-based HackerRank → Google Sheets integration in Apps Script, eliminating 36,500 manual clicks and saving ~1,800 hours annually across four regions.", "Authored competitive intelligence and a Campus Ambassador proposal that directly informed a budget ask presented to CEO Marc Benioff.", "Prototyped agentic solutions using the Claude API and Agentforce; earned Agentblazer Champion."] },
    { co: "Salesforce AI Research", domain: "salesforce.com", title: "Brand & Marketing Intern", when: "Mar 2026 – May 2026", sig: "TDX · 20K-follower X account", tags: ["growth", "ai"],
      bullets: ["Selected to represent Salesforce at TDX Developer Conference, embedded with AI Research to lead marketing across X, short-form content and brand positioning.", "Owned X strategy for Salesforce AI Research (20,000 followers)."] },
    { co: "Polymath Arena", domain: "", logo: "../polymath.png", title: "Co-founder, Head of Product", when: "Jun 2025 – Jun 2026", sig: "10K students · $20K MRR", tags: ["product", "growth"],
      bullets: ["Co-founded a gamified SAT/ACT prep platform; scaled to 10,000 students, 15M+ organic views and $20K MRR on $500/mo burn. Advised by Sal Khan.", "Won 1st place at Wharton and 2nd at Princeton TigerLaunch; raised $20K pre-seed."] },
    { co: "Cluely · swsh · DoorList · TurboLearn AI", domain: "cluely.com", title: "GTM Engineer", when: "Jun 2025 – Apr 2026", sig: "38M views in 6 weeks", tags: ["growth"],
      bullets: ["Cluely: managed a viral UGC campaign that produced 1,500+ videos in six weeks, amassing 38M+ TikTok views and adding 220K+ followers.", "swsh: invented and led the fan-account growth strategy, a 20× lift; 3M+ views in four weeks.", "DoorList: directed the March Madness influencer and social campaign, 2M+ views."] },
    { co: "Ditto", domain: "ditto.ai", title: "Founding Head of Growth & Regional Product Manager, NorCal", when: "Jun 2025 – Mar 2026", sig: "150K+ users · 15 colleges", tags: ["growth", "product"],
      bullets: ["Scaled California outreach and onboarding to 150,000+ organic users across 15+ U.S. colleges within two semesters.", "Quadrupled the user base from 1,000 to 4,000 in one month and captured 20% of UC Berkeley as active users.", "Simplified profile creation from 7 steps to 4, lifting onboarding completion from 58% to 69% in an A/B test."] },
    { co: "Agnes AI", domain: "agnes.ai", title: "Head of U.S. Public Relations & Product Launch", when: "Sep 2025 – Feb 2026", sig: "$100M valuation · 3M users", tags: ["growth", "product"],
      bullets: ["Led the U.S. market launch for Agnes AI ($100M valuation, 3M users) through integrated GTM, UGC and PR workstreams."] },
    { co: "Global Entrepreneurs Hub", domain: "joinglocommunity.com", title: "Agency Founder · GLO Creators", when: "Sep 2025 – Feb 2026", sig: "100+ professionals · $100K+ deals", tags: ["growth"],
      bullets: ["Founded a referral-based talent agency within GLO, connecting 100+ vetted professionals with startups and generating $100K+ in deals."] },
    { co: "Uber", domain: "uber.com", title: "Uber One Brand Ambassador", when: "Mar 2026 – Present", sig: "700+ subscribers", tags: ["growth"],
      bullets: ["Acquired 700+ new Uber One for Students subscribers, increasing regional penetration by 20%."] }
  ],
  content: {
    videos: 18, views: "7.1M", total: "50M+",
    blurb: "Every video I filmed, scripted or directed, with live view counts, plus the campaigns I ran end to end.",
    campaigns: [
      { name: "Cluely", stat: "38M+", label: "TikTok views in six weeks" },
      { name: "Launchpoint · Pump.fun + Suno", stat: "10M+", label: "organic views" },
      { name: "Capri Sun collab", stat: "2.2M", label: "views on one TikTok" },
      { name: "Infinilearn (YC W27)", stat: "320K+", label: "views, live campaign", isNew: true }
    ]
  },
  capabilities: [
    { group: "Product & growth", items: ["Product management", "User research", "MVP scoping", "A/B testing", "Go-to-market", "Creator & UGC programs", "Funnel & retention analysis"] },
    { group: "Technical & data", items: ["Python", "SQL", "Java", "Pandas", "Tableau", "Google Apps Script", "APIs & data pipelines"] },
    { group: "AI & automation", items: ["Claude API", "Claude Code", "Agentforce", "Agentic workflow design", "Workflow automation", "Prompt engineering"] },
    { group: "Supply chain & OR", items: ["Supplier network mapping", "Strategic sourcing", "Cost modeling", "NPI", "Scope 3 & ESG", "Linear optimization", "Forecasting"] }
  ],
  certs: ["Salesforce Agentblazer Champion", "Anthropic: Building with the Claude API", "Anthropic: Claude Code in Action", "Google Project Management"],
  education: { school: "University of California, Berkeley", degree: "B.A. Industrial Engineering & Operations Research", when: "Expected May 2028" },
  contactLine: "At Tesla in Palo Alto from January 2027. Fastest reply is email.",
  logo: function (r) { return r.logo || (r.co === "HNCH" ? "../hnch.jpg" : null) || ("https://www.google.com/s2/favicons?domain=" + r.domain + "&sz=128"); }
};
