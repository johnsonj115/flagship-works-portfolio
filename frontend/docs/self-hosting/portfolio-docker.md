---
tags:
  - Docker
  - Self-Hosting
---
# Custom Portfolio Image

!!! info "Full Source Code on GitHub"
    The complete source for this live site—including my auto-rebuilding Python file-watcher container, theme overrides, interactive 3D CAD embeds, and the Node.js BFF API powering the live telemetry pages—is available at **[github.com/johnsonj115/flagship-works-portfolio](https://github.com/johnsonj115/flagship-works-portfolio)**.

If you want to spin up a standalone Zensical portfolio of your own, grab the starter Compose file below.

**Features & Extensions Used:**

- Modern Theme (Dark/Light Palette)
- GLightbox
- Search
- Tags

## docker-compose.yml

```yaml
services:
  zensical-portfolio:
    image: zensical/zensical
    container_name: zensical-portfolio
    volumes:
      # Replace ./your-docs-folder with the path to your markdown files
      - ./your-docs-folder:/docs
    ports:
      - "8000:8000"
    restart: unless-stopped
```
