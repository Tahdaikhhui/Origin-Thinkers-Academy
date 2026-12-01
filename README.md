<div align="center">
  <img src="mark.svg" width="116" alt="Origin Thinkers Academy blue ribbon emblem">

# Origin Thinkers Academy

### THE ART OF WISDOM

*Wonder is the beginning of discovery.*  
*Reason is its instrument.*  
*Wisdom is its purpose.*

**An independent educational initiative for the lifelong cultivation of understanding.**

[Enter the academy](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/) · [Educational philosophy](#the-purpose-of-origin) · [Rights and permissions](#rights-and-permissions)

</div>

---

## The purpose of Origin

Human knowledge is not a finished inheritance. It is a continuing conversation between generations of people who have observed the world, challenged explanations, tested ideas and created possibilities that did not exist before.

Origin exists to make that conversation accessible. Its ambition is to connect the earliest foundations of learning with increasingly independent inquiry: from recognizing a letter or counting an object to explaining a scientific mechanism, building a model, examining evidence and developing an original argument.

Education should enlarge the capacity to understand, not merely the quantity of information remembered. Origin brings together structured learning, historical discovery, practical investigation and reflective judgment in one coherent environment.

## Explore the academy

| Environment | Purpose |
| --- | --- |
| **[Origin Junior](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/#junior/home)** | A progressive journey from first steps to literacy, numeracy, discovery, practical reasoning and creative expression. |
| **[Origin Advanced](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/#advanced/home)** | Structured academic pathways, conceptual explanations, worked examples, applied laboratories and research apprenticeship. |
| **[Knowledge & Inspiration](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/#knowledge)** | A connected atlas of thinkers, discoveries and intellectual relationships, with an accompanying discovery library. |
| **[Origin Frontier](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/#frontier)** | Independent intellectual challenges, exploratory models, research notebooks and project foundations. |
| **[Origin Network](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/#network)** | Foundations for educators, institutions and assessment. These are developing frameworks, not accredited institutional services. |

## Learning through understanding

**Encounter → Understand → Investigate → Explain → Revise → Create**

The curriculum connects principles to examples, practice and evidence. Learners are encouraged to question assumptions, distinguish observations from interpretations, examine the limits of models and improve their own explanations. Knowledge checks are feedback, not professional qualifications or proof of mastery.

## Current main-branch inventory

The following reflects the academic-depth release; proposed and pending pull requests are not counted as published features.

| Origin Junior | Origin Advanced and shared discovery |
| --- | --- |
| 125 structured trail tasks | 144 academic lessons |
| 2,700 supplemental practice instances | 12 academic disciplines · 42 pathways |
| 100 miniature readers · 824 page texts | 10 scoped applied model labs · 10 research notebooks |
| 50 model investigations · 30 mathematics experiences | 189 thinker profiles · 214 knowledge nodes |
| 31 construction challenges · 62 print-symbol stroke guides | 269 recorded knowledge relationships |
| 8 additional domains · 32 introductory lessons | Independent Frontier workspaces |

Supplemental practice instances include generated variations; models and activities reuse interaction engines. Reading illustrations reuse thematic vector scenes. The Atlas assigns visual records to every thinker, including contribution illustrations where a likeness is not available. Independent educational and subject-specialist review, complete image-rights verification and real-device audio/accessibility review remain outstanding.

## An academy in development

Origin is an independent educational project, not a degree-granting university, accredited school or professional certification body. The site offers educational material and simplified models, not professional advice or laboratory safety certification. Speech uses supported device voices rather than a professionally recorded narration corpus. Progress is stored on the learner's device; clearing browser storage or moving to a different hosting origin may affect availability of those records. Keep backups of important learning work.

The goal is intellectual independence, supported by rigor, creativity and responsible inquiry.

## Technical architecture and official hosting

The production application is the Next.js static export in `platform/out`, not the legacy root workspace. Historical activity routes and local storage are retained. The same source is built for both hosting targets.

- **Primary:** [GitHub Pages](https://tahdaikhhui.github.io/Origin-Thinkers-Academy/).
- **Cloudflare:** a root-compatible artifact is retained by the production workflow. A retained artifact does not establish a live Cloudflare deployment.
- **Validation:** [GitHub Actions](https://github.com/Tahdaikhhui/Origin-Thinkers-Academy/actions). Check both required workflows and the actual hosted release marker before declaring a deployment complete.

For authorized maintainers, set repository Settings → Pages → Build and deployment → Source to **GitHub Actions**. The custom workflow validates the Cloudflare root export and GitHub repository-subpath export, retains a Cloudflare artifact, publishes Pages and checks the hosted release. Avoid competing branch-based Pages deployments. Build details are in [platform/README.md](platform/README.md); see [AGENTS.md](AGENTS.md) for current repository rules. Historical development notes may describe superseded stages.

Authorized maintenance checks: Node 22+, `node --test tests/content.test.cjs` at repository root, and `npm install`, `npm test`, `npm run typecheck`, `npm run build` inside `platform/`. Browser validation requires Playwright and Chromium. No credentials belong in the source tree.

## Rights and permissions

**Project-owned copyrightable material: all rights reserved.** Public visibility is not an open-source license. Learners are welcome to use the official academy and retain their own learning notes. Republication, cloning for separate deployment, commercial redistribution and unauthorized use of protected project branding require separate permission, subject to applicable law, GitHub's Terms of Service and third-party licenses.

Read [LICENSE](LICENSE), [NOTICE.md](NOTICE.md) and [BRAND-AND-PERMISSIONS.md](BRAND-AND-PERMISSIONS.md) before reusing material. Rights in third-party material, public-domain works, facts and ideas are not claimed. GitHub's permitted viewing and forking remain unaffected. For permission, contact the project maintainer through the [repository owner's GitHub profile](https://github.com/Tahdaikhhui). Do not post personal learner information in a public issue.

---

<div align="center">

**ORIGIN THINKERS ACADEMY**  
*The art of becoming a thinker.*

</div>
