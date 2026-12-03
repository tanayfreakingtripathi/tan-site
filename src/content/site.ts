// All site copy lives here. Edit this file to change text, links and projects.

export const site = {
  name: "Tanay",
  fullName: "Tanay Tripathi",
  role: "Growth & Performance Marketing",
  location: "Berlin",
  url: "https://tanay.click",
  email: "tanay.tripathi@hotmail.com",
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO
  github: "https://github.com/tanayfreakingtripathi",
  year: 2026, // update yearly
  tagline:
    "Performance marketer who builds his own tools. 10+ years across Google Ads, Meta Ads and full-funnel growth, now with agentic AI in the loop.",
};

export const stats = [
  { value: "10+ yrs", label: "performance marketing in Berlin" },
  { value: "€1M+", label: "yearly media efficiency unlocked for one client" },
  { value: "−40%", label: "Meta CAC for a legal-tech app" },
]

export const expertise = [
  {
    title: "Paid search",
    body: "Google Ads account builds from zero, Smart Bidding, search-term hygiene, RSA testing and geo strategy.",
  },
  {
    title: "Paid social",
    body: "Meta Ads structure, creative testing frameworks and full-funnel prospecting-to-retention setups.",
  },
  {
    title: "Measurement",
    body: "GTM and GA4 conversion architecture, server-side and AJAX form tracking, attribution that a CFO trusts.",
  },
  {
    title: "Lifecycle",
    body: "Automated email, WhatsApp and SMS flows built in-house instead of renting an expensive platform.",
  },
  {
    title: "Agentic AI",
    body: "Multi-agent pipelines for research, ad copy, content and video, running on my own infrastructure.",
  },
  {
    title: "Growth strategy",
    body: "Channel mix, budget allocation and experimentation roadmaps for scale-ups and subscription businesses.",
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
    role: "Growth Marketing Consultant",
    period: "2023 – now",
    highlights: [
      "Meta for Global Sports Group: +10% ROAS, €1M+ yearly media efficiency",
      "Jurafuchs: −40% Meta CAC, +12% CTR, +20% organic ASO",
      "Built AdSpy, an LLM-powered competitor ad intelligence tool",
    ],
  },
  {
    org: "Advocado, Berlin",
    role: "Director of Growth",
    period: "2021 – 2023",
    highlights: ["Led a 5-person growth team to +25% YoY", "Owned paid, CRM (HubSpot), SEO and GDPR-compliant tracking"],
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
    highlights: ["€250k/month omnichannel budget plus €1M/year TV", "Segment → Snowflake tracking for attribution"],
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
  kind: "Client work" | "Product" | "Automation" | "Open source";
  summary: string;
  points: string[];
  stack: string[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "global-sports-group",
    title: "Scaling Meta efficiency for Global Sports Group",
    kind: "Client work",
    summary: "Hands-on Meta paid social for a global sports group, from creative testing to measurement.",
    points: [
      "+10% ROAS",
      "Over €1M in yearly media efficiency gains",
      "Structured hook and communication testing, adapted for YouTube",
    ],
    stack: ["Meta Ads", "Creative testing", "YouTube"],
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
  {
    slug: "adspy",
    title: "AdSpy",
    blurb: "Competitor ad intelligence for Google and Meta. Public beta.",
    href: "https://adspy.167-233-111-164.sslip.io",
    external: true,
    tag: "App",
  },
];
