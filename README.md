# Flagship Works — Engineering Portfolio

Source repository for **[portfolio.fsworks.dev](https://portfolio.fsworks.dev)**, my self-hosted engineering portfolio and digital workbench.

I'm **Jeff Johnson**, a Mechanical Engineer in Richmond, VA focused on practical design, clean release workflows, CAD automation, and hands-on fabrication. Rather than hosting a static template on a third-party platform, I built and self-host this site on bare-metal Linux hardware alongside a small telemetry API that pulls live health and security stats directly from my server.

---

## What's Inside the Portfolio

* **SolidWorks & CAD Automation** — Custom VBA macros written to eliminate repetitive drawing creation, catch missing drawings, audit unnamed parts, and fix flat-pattern scaling ([Create Drawing Sets](frontend/docs/macros/create-drawing-set.md), [Flat Pattern Resize](frontend/docs/macros/flat-pattern-resize.md), [Unnamed Parts Finder](frontend/docs/macros/named-parts-finder.md), [No Drawings Found](frontend/docs/macros/no-drawings-found.md)).
* **Engineering Process Improvements** — How piloting a structured four-stage peer review workflow dropped missing BOM items and release errors to near zero ([Design/Review Cycle Optimization](frontend/docs/process-improvements/review-release-flow.md)).
* **Machining & 3D Printing** — Lathe-turned steel hardware and modular, tolerance-matched 3D-printed rack assemblies with interactive `<model-viewer>` 3D CAD embeds ([Weight Rack Pin](frontend/docs/machining/weight-rack-pin.md), [Rack Shelf Assembly](frontend/docs/3d-printing/rack-shelf.md)).
* **Bare-Metal Self-Hosting & Security** — Live telemetry and write-ups covering the Cloudflare, Caddy, CrowdSec WAF, AdGuard Home, and Home Assistant setup running behind this site ([Network Security](frontend/docs/self-hosting/network-security.md), [System Stats](frontend/docs/self-hosting/stats.md), [Home Automation](frontend/docs/self-hosting/home-assistant.md)).
* **Career Timeline** — Chronological overview of my roles across R&D, NPI, ruggedized defense hardware, and CNC machining ([Career Timeline](frontend/docs/timeline.md)).

---

## Architecture

The stack is split into two single-purpose, non-root containers orchestrated via Docker Compose behind Caddy and CrowdSec:

```mermaid
flowchart LR
    Internet["Public Internet"] --> CF["Cloudflare DNS / Proxy"]
    CF --> Caddy["Caddy Reverse Proxy + CrowdSec WAF"]
    Caddy -- "Static HTML / Assets (ro)" --> Site[("frontend/site")]
    Watcher["zensical-portfolio (network_mode: none)"] -- "Auto-builds on file save" --> Site
    Caddy -- "/api/stats & /api/security" --> BFF["portfolio-bff (Node.js / Express)"]
    BFF -- "Internal Docker Network" --> Telemetry["Beszel / CrowdSec / AdGuard"]
```

1. **Static Site & Auto-Builder ([`frontend/`](frontend/))**
   * Built on [Zensical](https://zensical.org/) ([`frontend/zensical.toml`](frontend/zensical.toml)) with custom theme overrides ([`frontend/overrides/main.html`](frontend/overrides/main.html)), interactive 3D `.glb` model embeds, and custom navigation/timeline styling.
   * [`frontend/watch_and_build.py`](frontend/watch_and_build.py) watches `zensical.toml`, `docs/`, and `overrides/` for file mtime changes with a short debounce, triggering incremental or `--clean` builds automatically.
   * Runs with `network_mode: none` and unprivileged `PUID:PGID`—it holds zero credentials and has no network access. Caddy serves the compiled `frontend/site/` directory from a read-only bind mount.

2. **Live Telemetry BFF ([`bff/`](bff/))**
   * Lightweight Node.js + Express API ([`bff/server.js`](bff/server.js)) running on `node:22-alpine`.
   * Queries internal Beszel, CrowdSec Prometheus metrics, and AdGuard Home APIs over an isolated Docker bridge network so monitoring credentials never reach the browser.
   * Enforces an explicit allowlist (`SAFE_STATS_POOL`) that strips hostnames, IP addresses, and hardware serials before returning sanitized JSON to `/api/stats` and `/api/security`.

---

## Repository Structure

```text
.
├── frontend/
│   ├── Dockerfile              # Zensical image + watch_and_build.py entrypoint
│   ├── watch_and_build.py      # Debounced file-watcher that auto-rebuilds static HTML
│   ├── zensical.toml           # Site navigation, theme palette, and Markdown extensions
│   ├── overrides/main.html     # Custom OpenGraph / Twitter meta tag overrides
│   └── docs/                   # Markdown case studies, CAD .glb models, SVGs, CSS/JS
├── bff/
│   ├── Dockerfile              # Non-root node:22-alpine production image
│   ├── package.json            # Express + Axios dependencies
│   └── server.js               # Sanitized /api/stats and /api/security endpoints
├── docker-compose.example.yml  # Standalone Compose file to run the stack locally
├── .env.example                # Placeholder environment variables
└── LICENSE                     # MIT (code/containers) + All Rights Reserved (content/media)
```

---

## Running Locally

To spin up a local copy of the static builder, BFF API, and a local Caddy reverse proxy on port `8080`:

```bash
cp .env.example .env
docker compose -f docker-compose.example.yml config
docker compose -f docker-compose.example.yml up -d --build
```

Once `zensical-portfolio` finishes its initial build (~1 second), open `http://localhost:8080`. *(Without a local Beszel or AdGuard instance configured in `.env`, the static portfolio renders normally while the telemetry cards gracefully display their offline fallback state.)*

---

## License

* **Code, scripts & container configs:** [MIT License](LICENSE)
* **Written case studies, 3D CAD models & photography:** Copyright © Jeffrey Johnson, All Rights Reserved ([LICENSE](LICENSE))
