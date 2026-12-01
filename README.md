# Origin Thinkers Academy
An independent, English-language, first-principles learning laboratory. The academy develops its own curriculum around observation, first-principles reasoning, creative practice and responsible collaboration.

## Deploy to GitHub Pages
The production application is the validated Next.js static export in `platform/out`, not the root legacy workspace. In repository Settings → Pages → Build and deployment → Source, select **GitHub Actions** (not Deploy from a branch). The custom workflow `.github/workflows/deploy-pages.yml` validates both hosting targets, retains the Cloudflare root artifact, uploads the GitHub subpath export, deploys it and checks the publicly served release marker, navigation and full Atlas. If both the automatic "pages build and deployment" workflow and the custom workflow are publishing, the legacy branch deployment may race or replace the intended export; verify the Pages source setting. Do not disable validation or publish untested output. The canonical URL is https://tahdaikhhui.github.io/Origin-Thinkers-Academy/. Existing browser storage is preserved on the same origin. Do not include credentials or private information in the repository.

## Scope
Two learning environments: Junior (26 alphabet activities plus 50 original subject lessons; six subjects; two play-lab activities) and Advanced (60 original lessons across six domains; nine mathematical models; six open dilemmas; innovation notebook; six curated concept paths and three structured Thinking Engine investigations). Original 24 advanced lesson identifiers and local storage key are unchanged. Junior uses a separate local storage key. No accounts, tracking, advertising, public profiles or messaging. The entrance is a navigation choice, not parental access control.

## Validation
Run `node --test tests/content.test.cjs` and `python tests/browser.py` after installing Playwright and Chromium. The workflow packages a static ZIP after successful validation. Inspect actual workflow logs before reporting results. All original curriculum awaits independent subject-matter review. No claim of WCAG compliance, school accreditation or financial valuation is made.

## Expansion roadmap
The 65 advanced domains and thousands of content targets in the product directive are future milestones, not published inventory. Phase I does not yet include all reading, secondary, university and research subjects, selective offline packs, formal readiness testing, parental account controls or full accessibility certification. See ACADEMY-AUDIT.md.

Educational philosophy: independent inquiry, evidence, practical application and reflective revision.

## Junior sound and writing atelier
Every alphabet activity has three explicit speech actions: letter name, example word and two example words demonstrating the target letter. Speech is device-generated, local English voices are preferred, and no isolated phoneme recordings are claimed. Every Junior lesson has a freehand drawing board and an adjacent typing workspace. Alphabet boards provide both/uppercase/lowercase/blank guide options, undo, clear and PNG export. Drawings use bounded coordinate data stored with existing local records and included in JSON export; handwriting is not automatically graded. On narrow screens the board and typing area stack. Browser tests mock the speech API to validate requests, not acoustic quality.

## Guided learning
Junior now has four populated stages (Genesis, Discovery, Explorer, Architect), 50 subject lessons and 26 alphabet activities. Advanced has 60 lessons across six disciplines. Both provide local latest-answer progress, review-first recommendations and curriculum status filters. No page visits count as mastery. Existing local storage keys remain unchanged. Independent editorial review and public deployment verification remain outstanding.
