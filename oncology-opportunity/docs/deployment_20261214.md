# Deployment record

## Application

- Folder: `oncology-opportunity`
- Runtime: Next.js 16.5.1
- Port: `8787` in the microservice; `3000` for the session preview
- Entrypoint: `run.sh`

## Validation before deployment

- Production build passed.
- TypeScript validation passed.
- Dependency audit passed with zero vulnerabilities.
- Evidence-reference validation passed for 7 sources, 16 signals, and 4 opportunities.
- Browser smoke tests passed for the four workspace views, filters, ranking presets, and report download.

The external microservice URL and service identifiers are added after deployment validation.
