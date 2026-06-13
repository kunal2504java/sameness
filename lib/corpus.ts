export type CorpusItem = {
  domain: string;
  url: string;
  headline: string;
  quote: string;
  text: string;
  vector: number[];
};

export type LexiconEntry = {
  id: string;
  label: string;
  regex: RegExp;
};

export const lexicon: LexiconEntry[] = [
  { id: "mission", label: 'Opens with "We\'re on a mission to…"', regex: /on a mission to/i },
  { id: "future", label: 'Claims to be "the future of" something', regex: /the future of/i },
  { id: "trusted", label: '"Trusted by" logo wall', regex: /trusted by/i },
  { id: "effortless", label: 'Promises "effortless" results', regex: /effortless/i },
  { id: "supercharge", label: 'Generic "supercharge" language', regex: /supercharge/i },
  { id: "10x", label: '"10x" productivity claim', regex: /\b10x\b/i },
  { id: "allinone", label: '"All-in-one" one-platform pitch', regex: /all.in.one|one platform/i },
  { id: "streamline", label: '"Streamline" your workflow', regex: /streamline/i },
  { id: "seamless", label: '"Seamless" integration promise', regex: /seamless/i },
  { id: "empower", label: '"Empower" your team', regex: /\bempower/i },
  { id: "reimagine", label: '"Reimagine" a common activity', regex: /reimagine/i },
  { id: "unlock", label: '"Unlock" potential / growth', regex: /unlock\b/i },
  { id: "revolutionize", label: '"Revolutionize" the industry', regex: /revolutionize/i },
  { id: "nextgen", label: '"Next generation" positioning', regex: /next generation/i },
  { id: "aipowered", label: 'AI-slop phrasing ("AI-powered")', regex: /ai[- ]?powered/i },
  { id: "instantly", label: 'Instant / immediate gratification', regex: /instantly|in minutes|in seconds/i },
  { id: "scale", label: '"Scale" without specifics', regex: /\bscale\b/i },
  { id: "centralize", label: '"Centralize" everything', regex: /centralize/i },
  { id: "fastest", label: '"Fastest" or "easiest" superlative', regex: /fastest|easiest|made simple/i },
  { id: "yourteam", label: 'Vague "for your team" audience', regex: /for your team/i },
  { id: "getstarted", label: 'Cookie-cutter CTA ("Get started")', regex: /get started|sign up|request access/i },
  { id: "waitlist", label: 'Fake urgency / waitlist gate', regex: /join.*waitlist|waitlist/i },
  { id: "onlyneed", label: '"The only .* you need"', regex: /the only .* you need/i },
];

const rawCorpus = [
  {
    domain: "notion.so",
    url: "https://notion.so",
    headline: "The all-in-one workspace for your team.",
    quote: "The all-in-one workspace for your team.",
    text: "The all-in-one workspace for your team. Write, plan, and get organized in one place. Trusted by millions.",
  },
  {
    domain: "linear.app",
    url: "https://linear.app",
    headline: "The issue tracking tool you'll enjoy using.",
    quote: "Streamline issues, sprints, and product roadmaps.",
    text: "Streamline issues, sprints, and product roadmaps. The fastest way to build software with your team.",
  },
  {
    domain: "figma.com",
    url: "https://figma.com",
    headline: "The future of design is collaborative.",
    quote: "The future of design is collaborative.",
    text: "The future of design is collaborative. Design, prototype, and share in one platform. Empower every creator.",
  },
  {
    domain: "vercel.com",
    url: "https://vercel.com",
    headline: "Develop. Preview. Ship.",
    quote: "The fastest way to build and deploy.",
    text: "The fastest way to build and deploy. Scale your frontend with zero configuration. Trusted by the best teams.",
  },
  {
    domain: "stripe.com",
    url: "https://stripe.com",
    headline: "Payments infrastructure for the internet.",
    quote: "The future of payments infrastructure.",
    text: "The future of payments infrastructure. Seamless checkout, billing, and payouts for businesses of every size.",
  },
  {
    domain: "shopify.com",
    url: "https://shopify.com",
    headline: "The global commerce platform.",
    quote: "The all-in-one commerce platform to start, run, and grow.",
    text: "The all-in-one commerce platform to start, run, and grow. Sell everywhere and scale your business effortlessly.",
  },
  {
    domain: "slack.com",
    url: "https://slack.com",
    headline: "Where work happens.",
    quote: "The future of team communication.",
    text: "The future of team communication. Connect your team, tools, and partners in one seamless workspace.",
  },
  {
    domain: "github.com",
    url: "https://github.com",
    headline: "The world’s leading AI-powered developer platform.",
    quote: "The world’s leading AI-powered developer platform.",
    text: "The world’s leading AI-powered developer platform. Ship code faster and collaborate with developers everywhere.",
  },
  {
    domain: "gitlab.com",
    url: "https://gitlab.com",
    headline: "The most comprehensive AI-powered DevSecOps platform.",
    quote: "The most comprehensive AI-powered DevSecOps platform.",
    text: "The most comprehensive AI-powered DevSecOps platform. Plan, build, secure, and deploy software in one place.",
  },
  {
    domain: "webflow.com",
    url: "https://webflow.com",
    headline: "The site you want — without the dev time.",
    quote: "Build production-ready websites visually.",
    text: "Build production-ready websites visually. The all-in-one design platform that empowers teams to ship faster.",
  },
  {
    domain: "framer.com",
    url: "https://framer.com",
    headline: "The internet is your canvas.",
    quote: "Design and ship sites at the speed of thought.",
    text: "Design and ship sites at the speed of thought. The future of no-code website building for creative teams.",
  },
  {
    domain: "retool.com",
    url: "https://retool.com",
    headline: "Build internal tools, remarkably fast.",
    quote: "The fastest way to build internal software.",
    text: "The fastest way to build internal software. Connect to any data source and ship dashboards in minutes.",
  },
  {
    domain: "zapier.com",
    url: "https://zapier.com",
    headline: "Automate your work.",
    quote: "Connect your apps and automate workflows.",
    text: "Connect your apps and automate workflows. Effortlessly move data between 5,000+ tools without writing code.",
  },
  {
    domain: "hubspot.com",
    url: "https://hubspot.com",
    headline: "Software that’s powerful, not overpowering.",
    quote: "The all-in-one CRM platform.",
    text: "The all-in-one CRM platform. Marketing, sales, and customer service software that scales with your business.",
  },
  {
    domain: "intercom.com",
    url: "https://intercom.com",
    headline: "The only complete customer service solution.",
    quote: "The only complete customer service solution.",
    text: "The only complete customer service solution. AI-powered support that resolves issues faster and scales effortlessly.",
  },
  {
    domain: "zendesk.com",
    url: "https://zendesk.com",
    headline: "Champions of customer service.",
    quote: "The complete customer service solution.",
    text: "The complete customer service solution. Empower your support team to deliver seamless customer experiences.",
  },
  {
    domain: "typeform.com",
    url: "https://typeform.com",
    headline: "People-friendly forms and surveys.",
    quote: "Forms that feel friendly and human.",
    text: "Forms that feel friendly and human. Create beautiful surveys that get higher response rates in minutes.",
  },
  {
    domain: "calendly.com",
    url: "https://calendly.com",
    headline: "Easy scheduling ahead.",
    quote: "The easiest way to schedule meetings.",
    text: "The easiest way to schedule meetings. Save hours every week with effortless booking for your team.",
  },
  {
    domain: "loom.com",
    url: "https://loom.com",
    headline: "Record and share video messages.",
    quote: "Async video messaging for work.",
    text: "Async video messaging for work. Communicate faster and scale your team’s productivity with effortless video.",
  },
  {
    domain: "miro.com",
    url: "https://miro.com",
    headline: "The online collaborative whiteboard platform.",
    quote: "Collaborate anytime, anywhere.",
    text: "Collaborate anytime, anywhere. The all-in-one visual workspace that empowers distributed teams to innovate.",
  },
  {
    domain: "canva.com",
    url: "https://canva.com",
    headline: "Design for everyone.",
    quote: "Empowering the world to design.",
    text: "Empowering the world to design. Create stunning visuals effortlessly with the all-in-one design platform.",
  },
  {
    domain: "asana.com",
    url: "https://asana.com",
    headline: "The best platform for cross-functional work.",
    quote: "The best way to manage team work.",
    text: "The best way to manage team work. Plan projects, track tasks, and scale your team’s productivity seamlessly.",
  },
  {
    domain: "monday.com",
    url: "https://monday.com",
    headline: "A platform built for a new way of working.",
    quote: "The Work OS that powers teams.",
    text: "The Work OS that powers teams. Streamline workflows and scale your operations in one centralized platform.",
  },
  {
    domain: "clickup.com",
    url: "https://clickup.com",
    headline: "One app to replace them all.",
    quote: "The all-in-one productivity platform.",
    text: "The all-in-one productivity platform. Tasks, docs, goals, and chat in one place to supercharge your team.",
  },
  {
    domain: "airtable.com",
    url: "https://airtable.com",
    headline: "The platform to build next-gen apps.",
    quote: "The all-in-one database for teams.",
    text: "The all-in-one database for teams. Build flexible apps, centralize data, and empower everyone to create.",
  },
  {
    domain: "bubble.io",
    url: "https://bubble.io",
    headline: "The full-stack no-code app builder.",
    quote: "The future of no-code development.",
    text: "The future of no-code development. Build production-ready apps effortlessly and scale without limits.",
  },
  {
    domain: "mailchimp.com",
    url: "https://mailchimp.com",
    headline: "The #1 email marketing and automations brand.",
    quote: "Marketing automation built for your business.",
    text: "Marketing automation built for your business. Engage customers, grow revenue, and scale with AI-powered tools.",
  },
  {
    domain: "freshdesk.com",
    url: "https://freshdesk.com",
    headline: "Delight your customers.",
    quote: "Effortless customer support software.",
    text: "Effortless customer support software. Streamline tickets, automate workflows, and scale your support team.",
  },
  {
    domain: "squarespace.com",
    url: "https://squarespace.com",
    headline: "Build a website.",
    quote: "The all-in-one website builder.",
    text: "The all-in-one website builder. Create a beautiful online presence and scale your brand effortlessly.",
  },
  {
    domain: "godaddy.com",
    url: "https://godaddy.com",
    headline: "Your all-in-one solution to grow online.",
    quote: "Your all-in-one solution to grow online.",
    text: "Your all-in-one solution to grow online. Domains, websites, and marketing tools to empower your business.",
  },
  {
    domain: "semrush.com",
    url: "https://semrush.com",
    headline: "The all-in-one marketing toolkit.",
    quote: "The all-in-one marketing toolkit.",
    text: "The all-in-one marketing toolkit. SEO, content, and advertising tools to supercharge your online growth.",
  },
  {
    domain: "gong.io",
    url: "https://gong.io",
    headline: "The reality platform.",
    quote: "AI-powered revenue intelligence for your team.",
    text: "AI-powered revenue intelligence for your team. Unlock insights from customer conversations and scale sales.",
  },
];

function vectorize(text: string): number[] {
  const lower = text.toLowerCase();
  return lexicon.map((entry) => (entry.regex.test(lower) ? 1 : 0));
}

export const corpus: CorpusItem[] = rawCorpus.map((item) => ({
  ...item,
  vector: vectorize(item.text),
}));

export function lexiconShareCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (let i = 0; i < lexicon.length; i++) {
    counts[lexicon[i].id] = corpus.filter((c) => c.vector[i] === 1).length;
  }
  return counts;
}
