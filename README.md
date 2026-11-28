# ZeroCloudify

100% private, client-side universal file converter for documents, images, audio, video, and structured data. All conversions execute locally inside browser memory with zero external file uploads.

## Local Development

```bash
npm install
npm run dev
```

Build and type-check locally:

```bash
npm run lint
npm run build
npm run preview
```

## Publish to GitHub

```bash
git init
git add .
git commit -m "Initial commit: ZeroCloudify production ready"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Cloudflare Pages

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
2. Select your GitHub repository.
3. Configure the build settings:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Under **Environment variables** (optional), add:
   - `NODE_VERSION`: `20`
5. Click **Save and Deploy**.

### Included Cloudflare Configuration

- `public/_redirects`: Routes SPA paths (`/convert/*`, `/about`, `/contact`, `/privacy`, `/terms`) to `/index.html`.
- `public/_headers`: Configures security headers and immutable caching for `/assets/*`.
- `public/robots.txt` & `public/sitemap.xml`: Search engine crawling and tool route indexing (update `https://zerocloudify.app` if deploying under a different custom domain).
- `functions/api/*`: Cloudflare Pages Functions handling `/api/health` and `/api/convert-document`.
