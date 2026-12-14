# Oncology Opportunity

A Medisolv strategy workspace for turning oncology market signals into product-roadmap priorities.

## What it includes

- **Overview:** the December 11 Pradeep Veeraballe source call, extracted requirements, market readout, and the current priority queue.
- **Evidence library:** 16 signals with search, theme filters, and public-versus-illustrative input filters.
- **Roadmap priorities:** four evidence-linked opportunities with adjustable impact, confidence, speed, and strategic-fit weights.
- **Sources & assumptions:** source links, access dates, and the boundary between public research and illustrative signals.
- **Report export:** a self-contained HTML report. Open it in a browser and use Print → Save as PDF for a PDF copy.

The application presents a real product workflow. It does not claim a live connection to Medisolv production systems, Jira, Gong, or Fireflies.

## Run locally

```bash
npm ci
npm run build
npm run start -- --hostname 0.0.0.0 --port 8787
```

Or use the deployment entrypoint:

```bash
./run.sh
```

The default port is `8787`. Set `PORT` to change it.

## Data provenance

Public research was fetched on December 14, 2026. The bundled public sources are:

- CMS Enhancing Oncology Model model page.
- CMS second EOM evaluation, released November 24, 2026.
- CMS Oncology Care Model page.
- eCQI Resource Center CMS130v13 measure page.
- Medisolv Quality Solutions and ModelIQ product pages.

The three signals marked **Illustrative signal** are placeholders for customer or competitive evidence. They are not Medisolv production data. The source-call excerpt and requirements come from the December 11, 2026 Fireflies transcript.

See [`docs/research-notes.md`](docs/research-notes.md) for the research record and citation notes.

## Build notes

- Next.js 16.5.1, React 19, TypeScript.
- `experimental.cpus: 1` keeps static generation reliable in the session container.
- No runtime secrets are required.
- `npm audit --audit-level=moderate` reports zero vulnerabilities at build time.
