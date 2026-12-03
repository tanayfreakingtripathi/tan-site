// All site copy lives here. Edit this file to change text, links and projects.

export const site = {
  name: "Tanay",
  fullName: "Tanay Tripathi",
  role: "Fractional CMO · Growth Leader",
  location: "Berlin",
  url: "https://tanay.click",
  email: "tanay.tripathi@hotmail.com",
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  github: "https://github.com/tanayfreakingtripathi",
  year: 2026, // update yearly
  tagline:
    "I’m Tanay, a fractional CMO in Berlin. For 10+ years I’ve led marketing teams and budgets at Rocket Internet and companies like Grover, Lingoda and Advocado. I help founders set the strategy, build the team and turn marketing spend into growth.",
};

export const stats = [
  { value: "10+ yrs", label: "leading marketing at growing companies" },
  { value: "€1M/mo", label: "largest marketing budget managed" },
  { value: "~40 people", label: "largest team led" },
]

export const expertise = [
  {
    title: "Strategy & leadership",
    body: "A clear marketing plan tied to your business goals, the right budget split, and a team that knows what to do. I’ve led teams of up to around 40 people.",
  },
  {
    title: "Brand, TV & creative",
    body: "Campaigns people remember, from the idea to finished TV and video ads with agencies, and proof that they actually move sales.",
  },
  {
    title: "Paid advertising",
    body: "Ads on Meta, Google, TikTok and LinkedIn that bring customers at a cost that makes sense, with budgets from small tests to €1M a month.",
  },
  {
    title: "Website & SEO",
    body: "A website that ranks on Google and turns visitors into customers. I’ve led SEO teams and rebuilt whole sites for search.",
  },
  {
    title: "Data you can trust",
    body: "Tracking and reporting that show what each euro returns, set up cleanly and in line with GDPR.",
  },
  {
    title: "AI & automation",
    body: "Practical AI that saves your team hours each week, from research to ad copy to customer emails.",
  },
];

export const audiences = [
  {
    title: "Start-ups and scale-ups without a CMO",
    body: "You’re growing, marketing is spread across a few people or agencies, and nobody owns the whole picture. I step in part-time and take ownership.",
  },
  {
    title: "Teams between leaders",
    body: "Your head of marketing left or you’re still hiring. I keep things moving as an interim lead and help you find the right permanent hire.",
  },
  {
    title: "Companies that need a reset",
    body: "Spend is going up but results aren’t. I find out what’s working, cut what isn’t and set up a plan the team can run with.",
  },
];

export type Role = { org: string; role: string; period: string; highlights?: string[] };

export const experience: Role[] = [
  {
    org: "Health-tech scale-up, Berlin",
    role: "Sr. Performance Marketing Manager",
    period: "2026 – now",
  },
  {
    org: "Linkjuiced, Berlin",
    role: "Fractional CMO",
    period: "2023 – now",
    highlights: [
      "Global Sports Group: led traditional channels, category management, design and content",
      "Global Sports Group Meta: +10% ROAS, €1M+ yearly media efficiency",
      "Jurafuchs: −40% Meta CAC, +12% CTR, +20% organic ASO",
      "Built AdSpy, an LLM-powered competitor ad intelligence tool",
    ],
  },
  {
    org: "Advocado, Berlin",
    role: "Director of Growth",
    period: "2021 – 2023",
    highlights: ["Led a 5-person growth team, incl. SEO and content, to +25% YoY", "Restructured the whole website for SEO with engineering", "Owned paid, CRM (HubSpot) and GDPR-compliant tracking"],
  },
  {
    org: "Nuglow, Berlin",
    role: "Co-founder & Managing Director",
    period: "2019 – 2021",
    highlights: ["Built go-to-market, website, PR and retail partnerships from zero"],
  },
  {
    org: "Grover (Rocket Internet)",
    role: "Global Campaign Manager",
    period: "2018 – 2019",
    highlights: ["Owned €1M/year TV, producing spots with creative agencies", "€250k/month omnichannel budget across regions", "Measured brand impact with Latana and TV-to-Meta correlation"],
  },
  {
    org: "Lingoda (Rocket Internet)",
    role: "Head of Marketing",
    period: "2016 – 2018",
    highlights: ["Led an 8-person team and €150k/month acquisition budget", "Language Marathon campaign: +25% MoM revenue"],
  },
  {
    org: "Rocket Internet",
    role: "Senior Marketing Analyst",
    period: "2014 – 2016",
    highlights: ["Managed €1M/month performance budget for Jumia"],
  },
  {
    org: "Accenture, Mumbai",
    role: "Associate Software Engineer",
    period: "2011 – 2013",
    highlights: ["Siebel CRM and Ab Initio ETL"],
  },
]

export type Project = {
  slug: string;
  title: string;
  kind: "Client work" | "Leadership" | "Brand & TV" | "Product" | "Automation" | "Open source";
  summary: string;
  points: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "global-sports-group",
    title: "Leading marketing at Global Sports Group",
    kind: "Leadership",
    summary: "Fractional CMO role spanning far more than performance: traditional channels, category management, design, content and creative production.",
    points: [
      "Led traditional marketing channels, category management, and the design and content teams",
      "Ran creative and production work end to end, from idea to finished assets",
      "Meta paid social: +10% ROAS and over €1M in yearly media efficiency",
      "Structured hook and communication testing, adapted for YouTube",
    ],
    stack: ["Team lead", "Creative production", "Category management", "Meta Ads"],
  },
  {
    slug: "jurafuchs",
    title: "Cutting acquisition cost for Jurafuchs",
    kind: "Client work",
    summary: "Paid social and app store growth for a legal-education app.",
    points: ["−40% Meta CAC", "+12% CTR", "+20% organic app store visibility (ASO)"],
    stack: ["Meta Ads", "ASO", "Creators"],
  },
  {
    slug: "advocado",
    title: "Leading growth at Advocado",
    kind: "Leadership",
    summary: "Director of Growth for a legal-tech scale-up, owning marketing end to end and reporting to leadership.",
    points: [
      "Led a 5-person team across performance, SEO, content and CRM",
      "+25% year-on-year growth from paid, owned and earned working together",
      "Restructured the whole website for SEO and built it into the product roadmap",
      "Rebuilt the channel mix and GDPR-compliant tracking (Cookiebot, GTM)",
    ],
    stack: ["Team lead", "SEO", "HubSpot", "Meta · SEA · LinkedIn"],
  },
  {
    slug: "grover-tv",
    title: "TV and brand at Grover",
    kind: "Brand & TV",
    summary: "Global campaigns for a Rocket Internet scale-up, from TV production to proving its effect online.",
    points: [
      "Owned a €1M/year TV budget and produced spots with creative agencies",
      "Measured brand lift with Latana surveys",
      "Built my own method correlating TV and Meta performance to isolate brand effect",
      "€250k/month omnichannel budget; +6% month-on-month growth",
    ],
    stack: ["TV", "Brand", "Latana", "Segment · Snowflake"],
  },
  {
    slug: "lingoda",
    title: "Head of Marketing at Lingoda",
    kind: "Leadership",
    summary: "Built and led the marketing team of a fast-growing online language school.",
    points: [
      "Led an 8-person team and a €150k/month acquisition budget",
      "Created the Lingoda Language Marathon: +25% revenue month-on-month",
      "Set up the team structure, reporting and test-and-learn model",
    ],
    stack: ["Team lead", "Campaigns", "Paid acquisition"],
  },
  {
    slug: "adspy",
    title: "AdSpy: competitor ad intelligence",
    kind: "Product",
    summary:
      "A self-hosted app that turns competitors' Google and Meta ads into clustered insights and ready-to-test RSA copy.",
    points: [
      "Two modules shipped: GAds Intelligence and Meta AdSpy",
      "Pipeline: MHTML exports → OCR → LLM clustering → RSA copy generation",
      "Live in public beta on my own Hetzner server",
    ],
    stack: ["Node.js", "OCR", "DeepSeek", "Hetzner"],
    link: { label: "Open AdSpy", href: "https://adspy.167-233-111-164.sslip.io" },
  },
  {
    slug: "all-clean-revival",
    title: "Google Ads build for an Australian cleaning brand",
    kind: "Client work",
    summary:
      "Full account build for All Clean Revival across four service lines, with the tracking to match.",
    points: [
      "Separate campaigns for curtains, vehicle interiors, upholstery and mattresses",
      "GTM + GA4 conversion architecture designed from scratch",
      "Developer brief for reliable AJAX form tracking",
    ],
    stack: ["Google Ads", "GTM", "GA4"],
  },
  {
    slug: "beike",
    title: "Reviving a dormant lead-gen account",
    kind: "Client work",
    summary:
      "Restarted the Beike Onepagers Google Ads account, dormant since 2022, on a leaner budget.",
    points: [
      "Rebuilt structure with a tighter, lower budget",
      "Generic stem cell campaign live and generating leads",
    ],
    stack: ["Google Ads", "Lead gen"],
  },
  {
    slug: "video-pipeline",
    title: "Automated video production pipeline",
    kind: "Automation",
    summary:
      "Research and script agents hand off to text-to-speech and FFmpeg assembly, orchestrated by a job queue.",
    points: [
      "Research and script-writing agents",
      "Kokoro TTS voiceover, FFmpeg assembly",
      "BullMQ orchestration, running as a systemd service",
    ],
    stack: ["Node.js", "BullMQ", "Kokoro TTS", "FFmpeg"],
  },
  {
    slug: "carousels",
    title: "LinkedIn carousel generator",
    kind: "Automation",
    summary:
      "A Claude Code skill that renders branded LinkedIn carousels as PNG and PDF straight from a brief.",
    points: [
      "Playwright-rendered slides in a consistent visual system",
      "Deployed on my server and used to market AdSpy",
    ],
    stack: ["Claude Code", "Playwright"],
  },
  {
    slug: "beam",
    title: "Beam: screen sharing to any browser",
    kind: "Open source",
    summary:
      "A free tool that streams a laptop or Android phone's screen and audio to a projector's built-in browser.",
    points: [
      "Windows sender plus a native Android app",
      "No dependency on a central server",
    ],
    stack: ["Android", "WebRTC"],
    link: { label: "GitHub", href: "https://github.com/tanayfreakingtripathi/beam-android" },
  },
];

export type Tool = {
  slug: string;
  title: string;
  blurb: string;
  href: string;
  external?: boolean;
  tag: string;
};

export const tools: Tool[] = [
  {
    slug: "adspy",
    title: "AdSpy",
    blurb: "See what competitors run on Google and Meta, clustered by AI into insights and ready-to-test ad copy. Public beta.",
    href: "https://adspy.167-233-111-164.sslip.io",
    external: true,
    tag: "App",
  },
  {
    slug: "ad-copy-generator",
    title: "AI ad copy generator",
    blurb: "15 headlines and 4 descriptions for a Google RSA, checked against character limits.",
    href: "/tools/ad-copy-generator",
    tag: "AI",
  },
  {
    slug: "roas-calculator",
    title: "ROAS & break-even calculator",
    blurb: "Break-even ROAS, max CPA and profit from your margin and spend.",
    href: "/tools/roas-calculator",
    tag: "Calculator",
  },
  {
    slug: "budget-pacing",
    title: "Budget pacing",
    blurb: "Are you on track this month? Get the daily budget you need from today.",
    href: "/tools/budget-pacing",
    tag: "Calculator",
  },
  {
    slug: "utm-builder",
    title: "UTM builder",
    blurb: "Clean, consistent tracking links with Google and Meta presets.",
    href: "/tools/utm-builder",
    tag: "Tracking",
  },
  {
    slug: "rsa-checker",
    title: "RSA length checker",
    blurb: "Paste headlines and descriptions, see limits, duplicates and gaps.",
    href: "/tools/rsa-checker",
    tag: "Google Ads",
  },
];

// Brands for the "Worked with" ribbon (CV roles and clients).
export const brands = [
  "Global Sports Group",
  "Gorilla Sports",
  "Maxxus",
  "Grover",
  "Lingoda",
  "Rocket Internet",
  "Jumia",
  "Advocado",
  "Jurafuchs",
  "Beike",
  "All Clean Revival",
  "Accenture",
];
