import { corpus, lexicon, lexiconShareCounts, CorpusItem, LexiconEntry } from "./corpus";

export type PageFeatures = {
  headline: string;
  subhead: string;
  valueProps: string[];
  primaryCta: string;
  secondaryCta: string;
  detectedPhrases: string[];
  vector: number[];
  structuralScore: number;
  infractions: Infraction[];
};

export type Infraction = {
  code: string;
  charge: string;
  sharedBy: number;
};

export type Receipt = {
  domain: string;
  url: string;
  quote: string;
};

export type AnalysisResult = {
  domain: string;
  score: number;
  band: string;
  edition: number;
  fingerprintSeed: number[];
  patternSharedBy: number;
  infractions: Infraction[];
  receipts: Receipt[];
};

const shareCounts = lexiconShareCounts();

export function normalizeUrl(input: string): string {
  let url = input.trim();
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }
  // strip trailing slash and hash for caching, but keep path
  try {
    const u = new URL(url);
    u.hash = "";
    u.search = "";
    if (u.pathname.endsWith("/") && u.pathname !== "/") {
      u.pathname = u.pathname.slice(0, -1);
    }
    return u.toString();
  } catch {
    return url;
  }
}

export function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function firstMatch(text: string, regex: RegExp): string | null {
  const m = text.match(regex);
  return m ? m[1]?.trim() || m[0]?.trim() : null;
}

export function extractFeatures(markdown: string): PageFeatures {
  const md = markdown || "";
  const lower = md.toLowerCase();

  // Headline: first H1, or first strong sentence
  const h1 = firstMatch(md, /^#\s+(.+)$/m);
  const headline = h1 || firstMatch(md, /\*\*(.+?)\*\*/) || "";

  // Subhead: first non-empty paragraph after the headline
  const paragraphs = md.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const subhead = paragraphs.find((p) =>
    p.length > 20 &&
    !p.startsWith("#") &&
    !p.startsWith("!") &&
    !p.startsWith("[")
  ) || "";

  // Value props: bullet points after a features/benefits heading, or first bullets
  const bullets = md
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => /^[-*]\s+/.test(l))
    .map((l) => l.replace(/^[-*]\s+/, "").trim())
    .slice(0, 6);

  // CTAs: link/button texts that look like actions
  const actionRegex = /\[([^\]]{2,40})\]\([^)]+\)/g;
  const links: string[] = [];
  let m;
  while ((m = actionRegex.exec(md)) !== null) {
    links.push(m[1]);
  }
  const primaryCta = links[0] || "";
  const secondaryCta = links[1] || "";

  const vector = lexicon.map((entry) => (entry.regex.test(lower) ? 1 : 0));

  const matchedPhrases = lexicon
    .filter((entry) => entry.regex.test(lower))
    .map((entry) => entry.label);

  const structuralScore = detectStructuralBeats(md);
  const infractions = detectInfractions(md);

  return {
    headline,
    subhead,
    valueProps: bullets,
    primaryCta,
    secondaryCta,
    detectedPhrases: matchedPhrases,
    vector,
    structuralScore,
    infractions,
  };
}

export function detectStructuralBeats(md: string): number {
  const lower = md.toLowerCase();
  let beats = 0;

  // hero H1 + opening line
  if (/^#\s+\w+/m.test(md)) beats++;

  // logo / social proof wall
  if (/trusted by|customers|users|logos|companies/i.test(lower)) beats++;

  // three value props (bullet list after heading)
  const bulletCount = (md.match(/^[-*]\s+/gm) || []).length;
  if (bulletCount >= 3) beats++;

  // testimonial
  if (/testimonial|customer story|review|“|".*"/i.test(lower)) beats++;

  // pricing
  if (/pricing|plan|\$\d+|\$\d+/i.test(lower)) beats++;

  // closing CTA
  if (/sign up|get started|start free|try|demo|request access|join waitlist/i.test(lower)) beats++;

  return Math.round((beats / 6) * 100);
}

export function detectInfractions(md: string): Infraction[] {
  const lower = md.toLowerCase();
  const out: Infraction[] = [];
  lexicon.forEach((entry, idx) => {
    if (entry.regex.test(lower)) {
      out.push({
        code: `§${idx + 1}`,
        charge: entry.label,
        sharedBy: shareCounts[entry.id] || 0,
      });
    }
  });
  return out;
}

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function computePhraseOverlap(vector: number[], corpusItems: CorpusItem[]): number {
  let best = 0;
  for (const item of corpusItems) {
    const sim = cosineSimilarity(vector, item.vector);
    if (sim > best) best = sim;
  }
  return Math.round(best * 100);
}

export function countClichéHits(vector: number[]): number {
  const hits = vector.reduce((a, b) => a + b, 0);
  return Math.round((hits / lexicon.length) * 100);
}

export function findReceipts(
  vector: number[],
  corpusItems: CorpusItem[],
  excludeDomain: string,
  count = 5
): Receipt[] {
  const scored = corpusItems
    .filter((item) => item.domain !== excludeDomain)
    .map((item) => ({
      item,
      sim: cosineSimilarity(vector, item.vector),
    }))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, count);

  return scored.map((s) => ({
    domain: s.item.domain,
    url: s.item.url,
    quote: `"${s.item.quote}"`,
  }));
}

function djb2(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash & 0xffffffff;
  }
  return Math.abs(hash);
}

export function generateFingerprintSeed(vector: number[]): number[] {
  const base = vector.join("") + Date.now().toString();
  let hash = djb2(base);
  const seed: number[] = [];
  for (let i = 0; i < 40; i++) {
    hash = ((hash * 31) + i) & 0xffffffff;
    seed.push(1 + (((hash >>> 0) % 9)));
  }
  return seed;
}

export function getBand(score: number): string {
  if (score <= 30) return "DISTINCT";
  if (score <= 55) return "DERIVATIVE";
  if (score <= 80) return "FAMILIAR";
  return "INDISTINGUISHABLE";
}

export function analyzePage(url: string, markdown: string, processedCount: number): AnalysisResult {
  const normalized = normalizeUrl(url);
  const domain = extractDomain(normalized);
  const features = extractFeatures(markdown);

  const phraseOverlap = computePhraseOverlap(features.vector, corpus);
  const clichéHits = countClichéHits(features.vector);
  const structural = features.structuralScore;

  // weighted blend, biased slightly harsh
  let raw = phraseOverlap * 0.5 + clichéHits * 0.3 + structural * 0.2;
  raw = Math.min(100, raw * 1.08 + 4);
  const score = Math.round(raw);

  const band = getBand(score);
  const receipts = findReceipts(features.vector, corpus, domain, 5);

  // How many corpus entries share the dominant pattern?
  const patternSharedBy = corpus.filter(
    (item) => cosineSimilarity(features.vector, item.vector) > 0.25
  ).length;

  return {
    domain,
    score,
    band,
    edition: processedCount,
    fingerprintSeed: generateFingerprintSeed(features.vector),
    patternSharedBy,
    infractions: features.infractions.slice(0, 6),
    receipts,
  };
}
