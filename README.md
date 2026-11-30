# Origin Thinkers Academy
An independent, English-language, first-principles learning laboratory. This standalone release is original educational content, inspired by inquiry-based learning and the general educational philosophy of Ad Astra/Astra Nova. It is not affiliated with either school, SpaceX or Elon Musk.

## Deploy to GitHub Pages
The website source is installed in the public `Origin-Thinkers-Academy` repository on the `main` branch root. Keep `index.html` at the root. In repository Settings → Pages, choose Deploy from a branch, `main`, and `/ (root)`, then Save. No build step or credentials are required. The `.nojekyll` marker disables Jekyll processing. All site asset references are relative, suitable for a repository-subpath deployment. The expected project URL for the account `Tahdaikhhui` is `https://tahdaikhhui.github.io/Origin-Thinkers-Academy/` after Pages is enabled and deployed. Repository source is installed; public Pages activation and deployment must be confirmed in GitHub settings. Do not include credentials or private data in a public repository. This standalone release does not migrate existing Netlify local browser data; export notebooks from the old origin before changing sites.

## Scope
Two learning environments: Junior (26 alphabet activities plus 50 original subject lessons; six subjects; two play-lab activities) and Advanced (60 original lessons across six domains; nine mathematical models; six open dilemmas; innovation notebook; six curated concept paths and three structured Thinking Engine investigations). Original 24 advanced lesson identifiers and local storage key are unchanged. Junior uses a separate local storage key. No accounts, tracking, advertising, public profiles or messaging. The entrance is a navigation choice, not parental access control.

## Validation
Run `node --test tests/content.test.cjs` and `python tests/browser.py` after installing Playwright and Chromium. The workflow packages a static ZIP after successful validation. Inspect actual workflow logs before reporting results. All original curriculum awaits independent subject-matter review. No claim of WCAG compliance, school accreditation or financial valuation is made.

## Expansion roadmap
The 65 advanced domains and thousands of content targets in the product directive are future milestones, not published inventory. Phase I does not yet include all reading, secondary, university and research subjects, selective offline packs, formal readiness testing, parental account controls or full accessibility certification. See ACADEMY-AUDIT.md.

Educational inspiration: https://www.astranova.org/ and https://www.astranova.org/school-profile

## Junior sound and writing atelier
Every alphabet activity has three explicit speech actions: letter name, example word and two example words demonstrating the target letter. Speech is device-generated, local English voices are preferred, and no isolated phoneme recordings are claimed. Every Junior lesson has a freehand drawing board and an adjacent typing workspace. Alphabet boards provide both/uppercase/lowercase/blank guide options, undo, clear and PNG export. Drawings use bounded coordinate data stored with existing local records and included in JSON export; handwriting is not automatically graded. On narrow screens the board and typing area stack. Browser tests mock the speech API to validate requests, not acoustic quality.

## Guided learning
Junior now has four populated stages (Genesis, Discovery, Explorer, Architect), 50 subject lessons and 26 alphabet activities. Advanced has 60 lessons across six disciplines. Both provide local latest-answer progress, review-first recommendations and curriculum status filters. No page visits count as mastery. Existing local storage keys remain unchanged. Independent editorial review and public deployment verification remain outstanding.
