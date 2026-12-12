# Gợi ý YCĐC hàng hóa theo Size Shop

Cloudflare Pages static HTML app.

## Build settings
- Production branch: `main`
- Build command: leave blank
- Build output directory: leave blank (repository root)
- Root directory: leave blank

## Shared team data
Create a Cloudflare KV namespace and bind it to this Pages project:
- Binding type: KV namespace
- Variable name: `YCDC_KV`
- Namespace: choose the namespace created for this website

The Pages Function at `functions/api/data.js` stores shared IMEI, Size Shop, SO, shared model list and team tickets.

Security note: this initial API allows anyone with the website URL to write shared data. Restrict access with Cloudflare Access or add write authentication before sharing the URL publicly.
