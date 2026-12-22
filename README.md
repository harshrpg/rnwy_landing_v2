# rnwy_landing_v2

This is a standalone Next.js static export. The accountant preview is at `/` and the business preview is at `/business/`. Both use fictional examples. The site has no dependency on the accounting application, API, database or credentials.

## Local development

Run these commands from the repository root with Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3100](http://localhost:3100/). The development port keeps the main RNWY app available separately.

## Check the production export

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

The tests read the built HTML, so run the build first. They check both pages, anchors, launch state and essential copy. For a static preview, serve `out/` with a local HTTP server.

## Vercel

Create a project for this repository with **Root Directory** set to `.`. Use the Next.js preset, `npm run build` and the default output setting. Next.js emits static assets in `out/`. No environment variables or server functions are required.

## Before opening access

- Demo bookings, early access, the business waitlist and sign-in are intentionally marked as coming soon. The preview collects no requests. Replace the launch notices and add approved contact, privacy and terms destinations before collecting information.
- The 45-minute target, plan limits and feature comparisons are illustrative. Verify the headline and estimates in practice before using them as performance claims.
- The security interaction illustrates the planned model for business ownership and revocable access. Confirm the provider, data handling and operational controls before presenting them as deployed.
- The hero uses Three.js projection with SVG surfaces, timed by Anime.js. Test pause, reduced motion, narrow screens and both routes after adjusting the samples.
