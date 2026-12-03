# Tan — personal site

Next.js 16 + Tailwind 4. Portfolio, work, about, and free marketing tools.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

Almost everything lives in `src/content/site.ts`: name, links, stats, expertise,
experience, projects and the tools list. Fill in the `TODO`s (domain, email, LinkedIn)
and the Impressum in `src/app/impressum/page.tsx` before going live.

## Free tools

| Tool | Path | Runs |
|---|---|---|
| AI ad copy generator | `/tools/ad-copy-generator` | Server (`/api/ad-copy`) |
| ROAS & break-even | `/tools/roas-calculator` | Browser |
| Budget pacing | `/tools/budget-pacing` | Browser |
| UTM builder | `/tools/utm-builder` | Browser |
| RSA length checker | `/tools/rsa-checker` | Browser |
| AdSpy | external link | Your Hetzner app |

To add a tool: create `src/components/tools/MyTool.tsx` (client component),
a page in `src/app/tools/my-tool/page.tsx` wrapped in `<ToolShell>`, and an entry in `tools` in `site.ts`.

### AI generator env vars

Copy `.env.example` to `.env.local`:

- `ANTHROPIC_API_KEY` — required; without it the tool shows a friendly "not configured" message
- `AD_COPY_MODEL` — optional, defaults to `claude-haiku-5-5`
- `AD_COPY_RATE_LIMIT` — requests per IP per hour, default 8 (in-memory, per server instance)

## Deploy

**Vercel:** push to GitHub → import the repo → add the env vars → add your domain.

**Hetzner (alongside AdSpy):**
```bash
npm ci && npm run build
PORT=3010 npm start      # run under systemd or pm2, put Caddy/Nginx in front
```
