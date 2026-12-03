import { LIMITS, adLength, normalize } from "@/lib/rsa";

// Simple in-memory rate limit: fine for one server instance (Hetzner / single Vercel region).
// For heavier traffic, swap for Upstash Redis or similar.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = Number(process.env.AD_COPY_RATE_LIMIT ?? 8);
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return Response.json({ error: "The generator isn't configured yet. Try again later." }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) {
    return Response.json({ error: "You've hit the hourly limit. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const product = str(body.product, 600);
  const audience = str(body.audience, 300);
  const usps = str(body.usps, 500);
  const keyword = str(body.keyword, 80);
  const tone = str(body.tone, 40) || "clear and confident";
  const language = body.language === "de" ? "German" : "English";

  if (product.length < 10) {
    return Response.json({ error: "Describe the product or service in at least a sentence." }, { status: 400 });
  }

  const prompt = `Write Google Ads Responsive Search Ad copy.

Product/service: ${product}
Target audience: ${audience || "not specified"}
USPs / proof points: ${usps || "not specified"}
Main keyword: ${keyword || "not specified"}
Tone: ${tone}
Language: ${language}

Rules:
- Exactly 15 headlines, each at most ${LIMITS.headline} characters including spaces.
- Exactly 4 descriptions, each at most ${LIMITS.description} characters including spaces.
- Mix angles: keyword-led, benefit, proof, offer, urgency-free CTA, objection handling.
- Include the main keyword naturally in 2–3 headlines.
- No two headlines may say the same thing. No exclamation marks in headlines.
- Do not invent statistics, prices, ratings or awards that are not in the USPs.
- Two path fields of at most ${LIMITS.path} characters each.

Return only JSON: {"headlines": string[], "descriptions": string[], "paths": [string, string]}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.AD_COPY_MODEL ?? "claude-haiku-5-5",
      max_tokens: 1200,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    console.error("ad-copy upstream error", res.status, await res.text());
    return Response.json({ error: "The AI service had a problem. Please try again." }, { status: 502 });
  }

  const data = await res.json();
  const text: string = data?.content?.[0]?.text ?? "";
  const json = text.match(/\{[\s\S]*\}/)?.[0];
  let parsed: { headlines?: string[]; descriptions?: string[]; paths?: string[] };
  try {
    parsed = JSON.parse(json ?? "");
  } catch {
    return Response.json({ error: "Couldn't read the AI response. Please try again." }, { status: 502 });
  }

  const tidy = (arr: unknown, limit: number, max: number) => {
    const lines = (Array.isArray(arr) ? arr : []).filter((x): x is string => typeof x === "string").map((x) => x.trim());
    const seen = new Set<string>();
    return lines
      .filter((l) => {
        const k = normalize(l);
        if (!k || adLength(l) > limit || seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, max);
  };

  return Response.json({
    headlines: tidy(parsed.headlines, LIMITS.headline, 15),
    descriptions: tidy(parsed.descriptions, LIMITS.description, 4),
    paths: (parsed.paths ?? []).slice(0, 2).map((p) => String(p).slice(0, LIMITS.path)),
  });
}
