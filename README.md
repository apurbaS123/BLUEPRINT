# BLUEPRINT studio

Interior design portfolio for residential and hospitality spaces. The gallery includes Mirza Residence, Bhangagarh Homestay, Living & Dining and Primary Bedroom.

## Development

Install dependencies with `bun install --frozen-lockfile`. Run `bun run dev` and open http://localhost:5319.

Run `bun run typecheck` for the TypeScript checks and `bun run build` for a production build. Vite outputs the site to `dist/client` and the Cloudflare Worker to `dist/blueprint_studio`. The Worker serves the site with a fallback to the home document for deep links. A static host needs an equivalent fallback for client-side routes.

## Portfolio

- `src/portfolio.ts` contains the project order, room filters, image descriptions, palette colours and view sequences.
- `public/images` contains a full WebP image and an 800-pixel version ending in `-sm.webp` for each view. Keep the exported dimensions in `IMAGE_SIZES` in `src/portfolio.ts` in sync with these files.
- The first view of a room appears on its card. Each collection has a separate cover for the homepage carousel.
- Keep original documents outside the public directory. Only the interior renders belong in the public image set.

## Consultations

`src/content.ts` holds the studio contact details, services and consultation options. Fees are available on request. The ideas board and consultation brief use browser storage. Visitors can download their brief as a text file with references to saved rooms. The site does not send contact details to the studio or reserve times. The Worker exposes a health check at `/api/health`.
