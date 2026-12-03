import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

// Leads are appended to data/leads.jsonl on the server (one JSON object per line).
// Optional: set LEAD_WEBHOOK_URL (e.g. an n8n webhook) to get each lead pushed in real time.

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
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
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) {
    return Response.json({ error: "Too many messages. Please try again later or email me." }, { status: 429 });
  }

  const lead = {
    at: new Date().toISOString(),
    name: str(body.name, 120),
    email: str(body.email, 200),
    company: str(body.company, 160),
    need: str(body.need, 80),
    message: str(body.message, 3000),
  };

  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return Response.json({ error: "Please add your name and a valid email." }, { status: 400 });
  }
  if (body.consent !== true) {
    return Response.json({ error: "Please agree to the privacy note so I can reply." }, { status: 400 });
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(lead) + "\n", "utf8");
  } catch (err) {
    console.error("lead save failed", err);
    return Response.json({ error: "Something went wrong. Please email me instead." }, { status: 500 });
  }

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) }).catch(
      (err) => console.error("lead webhook failed", err),
    );
  }

  return Response.json({ ok: true });
}
