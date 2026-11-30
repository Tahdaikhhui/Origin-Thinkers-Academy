# Origin Thinkers Academy — AetherForge platform
The Next.js static platform lives in platform/. The validated original academy remains at repository root; copied legacy interfaces in the build preserve their existing activity routes, local storage keys, handwriting, audio, model labs, dilemmas and investigations. The new player links to these complete tools. It does not replace the original academy until public deployment and parity checks are accepted.

## Build and validate
Node 22. From repository root: cd platform; npm install; npm test; npm run typecheck; npm run build; npm run preview. CI also executes Playwright at the root URL and the GitHub repository subpath. Resolved dependencies are exported as a CI artifact; a committed lockfile is still required for fully reproducible dependency resolution. No credentials for the static build.

## Cloudflare Pages
Connect the GitHub repo in Workers & Pages using a separate preview project and the aetherforge-phase-1 branch. Root directory platform; framework Next.js Static HTML Export (or None); build command npm run build; output out; Node 22. Leave NEXT_PUBLIC_BASE_PATH empty for a root domain. The included wrangler.toml supports Pages static export. No deprecated next-on-pages, server runtime, D1 binding or billing enrollment is needed. Confirm project before running Wrangler deploy. Use a distinct preview project rather than overwrite existing production.

For a GitHub Pages preview at /Origin-Thinkers-Academy/, set NEXT_PUBLIC_BASE_PATH=/Origin-Thinkers-Academy at build time and publish platform/out via an approved Pages configuration. Existing root Pages source remains unchanged. CI artifacts are deployment packages, not proof of live deployment.

## Current functionality
- Distinct Junior and Advanced design tokens and responsive navigation; keyboard command palette (Ctrl/Cmd+K), discipline filters, stage and progress filters, a local learning journal.
- Worker-side inverted token index with prefix matching and faceted search. Metadata is loaded independently from complete content, in batches of four chunks. Bounded 100-result pages; TanStack Virtual renders the visible rows; full content fetched from the selected chunk with a bounded cache. No per-learner search server.
- Reusable lesson player, objective check and notes. Existing complete practical workspaces remain linked. Same-origin earlier answers can be imported and rechecked against published curriculum. JSON backup/restore of new checks and notes recomputes correctness. Drawings and lab/portfolio data remain in the original academy exports. Browser storage is origin-specific.
- Optional Three.js constellation: dynamically imported only on activation, clickable nodes with accessible discipline buttons, reduced-motion handling and fallback. Abstract domains, not a scientific prerequisite graph.
- Original 134 subject lessons and 26 alphabet activities are imported from the validated production curriculum. Test fixtures are never included as curriculum. Independent content review pending.
- Static asset guard 18,000 files / 20 MiB; 200 entries and 1 MiB per chunk; SHA-256 manifest checks. Synthetic 50,000-record tests exercise partitioning and search, not real content or a low-end device benchmark.
- D1 schema remains optional/unprovisioned. No account, public child profiles, ads or analytics; local records. Free-tier quota and valuation are not guarantees.
- Custom CSS tokens and lightweight CSS effects instead of Tailwind and multiple motion frameworks; custom worker index instead of FlexSearch. This keeps dependency scope lean. No external video embeds or live AI. No full offline pack manager yet. Visual approval, independent accessibility/educational review, real-device performance tests, and actual hosting activation remain distinct release gates.

## References
https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
https://developers.cloudflare.com/pages/platform/limits/
https://developers.cloudflare.com/d1/platform/pricing/
https://nextjs.org/docs/app/guides/static-exports

## Curriculum depth and review
24 new original lessons with objectives and misconception guidance. Five OpenStax further-reading links are recorded in the source register. The generated catalog/review-audit.json contains structural checks and content fingerprints, not independent approval. See ../CURRICULUM-REVIEW.md. Independent reviewer count remains zero.

## Guided practice
All 160 existing learning activities receive a consistent read/example/apply/reflect/check workflow. Fifty activities have individually authored practice guides: all 26 alphabet concepts, 12 Junior subject lessons and 12 Advanced lessons. Each guide contains a goal, three practical steps, an independent transfer task, evidence criteria and an optional review cue. The remaining 110 subject lessons use their existing individual examples/tasks with a shared general practice sequence, not bespoke guides. Notes and the existing local assessment data are preserved; evidence criteria require learner or human judgment and are not automatically graded. Independent educator review remains pending. No new content counts or hosting changes are implied.

## Inspirational Board
19 editorial profiles, six fields, original learning prompts for Junior and Advanced, related Advanced lesson links, search and field filtering, and historical references. Shared data feeds both interfaces. Symbols are original typographic decorations, not purported portraits. The board is not a ranking or endorsement, and is separate from the 160 learning activities. No external assets, tracking or paid services. The original academy describes its independent educational philosophy without reference to another school.

## Unified entrance and GitHub Pages releases
One academy, two learning divisions. The shared searchable 19-profile Inspirational Board lives on the entrance, before the Junior and Advanced choices; individual division home pages do not duplicate it. The previous inspiration hashes lead to the shared entrance. The legacy Junior URL is forwarded to its preserved workspace on the Next.js export. Root legacy routes remain supported or forward to equivalent workspaces. Existing local storage keys are unchanged. GitHub Pages production publishes the tested repository-subpath export via `.github/workflows/deploy-pages.yml` on pushes to main, once Settings > Pages > Source is set to GitHub Actions. The existing root static website is maintained for branch-based hosting compatibility until that setting is confirmed. Cloudflare deployment remains separate and must not be changed until requested.

## Portrait gallery
The shared entrance now contains 24 selected globally influential historical and contemporary figures, including Elon Musk. Portraits reference Wikimedia Commons files with visible expandable attribution and licensing details; images are lazy-loaded and have a source-link fallback if the remote host is unavailable. Historical or modern artistic representations are labeled. There are no lesson links, exercises or curriculum instructions on the board. Portraits are not included in curriculum counts. External image availability is not guaranteed, and local optimized image hosting is a future reliability improvement.

## Selective offline learning
The Next.js export includes an opt-in offline library. Choose Junior (88 current activities) or Advanced (72 current lessons); shared shell and indexes are included with the selected lesson content. The generated offline-plan.json records exact bytes and SHA-256 for every asset, with a 20 MiB / 2,000 asset limit per pack. The service worker is scoped to the website path and serves only explicitly completed, current-build caches when network fetch fails. Storage availability is checked before downloading, and incomplete downloads are removed. Earlier releases can be removed explicitly; updates require saving the new build again. Local quiz records and notes are never deleted by pack removal. Browser tests use a real Chromium offline context on root and GitHub subpath builds. External portraits, references, legacy drawing/lab studios and 3D are not guaranteed offline. Browser eviction, origin changes and storage quotas may affect availability. The offline feature needs HTTPS or localhost and the Next.js static export, not the repository-root legacy interface. No backend or paid service is required.

## Junior Visual Mathematics Studio
Four interactive manipulatives: number garden, equal groups, fractions and place value. Includes 12 independent practice questions with feedback. Studio questions are separate from the official curriculum checks. All controls support keyboard interaction. No additional lesson-count claim.

## Distinct learning divisions
The single academy entrance owns the portrait gallery. Inside each division, only its own study sequence, curriculum, studio links, offline download controls and learner backup/import scope are displayed. To change divisions, return to the academy entrance. Mismatched lesson IDs and Junior-only studio routes in Advanced are rejected by the route parser. Existing shared storage format is preserved with division-prefixed keys; separation is educational navigation, not authentication or a parental lock. Junior follows Genesis, Discovery, Explorer, Architect; Advanced follows Foundation, Applied. Pathway cards filter the actual catalog; the last checked lesson can be revisited. The Junior science studio offers idealized shadow geometry, turning-effect balance and the water cycle, with prediction and feedback. No additional curriculum lesson count is claimed.
