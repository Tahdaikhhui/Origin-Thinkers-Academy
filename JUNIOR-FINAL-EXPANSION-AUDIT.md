# Origin Junior — final numerical expansion audit

## Inventory
- 100 distinct miniature readers, 25 per level, 824 page texts (206 per level). The additional 68 readers have ten individually authored page texts apiece and comprehension checks. Existing 8 three-page and 24 five-page readers preserved. Themed coded illustrations are reused: no claim of 824 unique illustrations. Added title search, progress bar and explicit local page bookmarks.
- All 62 uppercase/lowercase English print letters and digits have explicit vector stroke guides, suggested stroke numbering and optional direction replay. Genesis offers uppercase/digits; subsequent levels cover the entire set. Reduced-motion preference respected. These are proposed handwriting shapes, not a professionally validated stroke order or assessment.
- Existing 2,700 supplemental practice instances, 125 structured trail tasks, 50 combined model investigations, 30 mathematics experiences, 31 construction challenges, 8 new domains and 32 domain lessons preserved from the parent. Existing models are not 50 full physical simulations; engineering includes shared mechanics. Existing data and storage keys unchanged; bookmarks use a separate key.

## Validation and limitations
Catalog counts, unique titles and page totals checked during authoring; tests for counts, stroke inventory and browser book search/bookmark/guide interactions included. Parent PR #49 both required validations passed at head 0ebc25e31d3357db828223872e0129188f8c3c78. This release must pass its own CI before merge. Device/browser speech remains the existing natural-voice approach; no human recordings, phoneme recordings or real-device acoustic evaluation were produced. No personal notes are sent to speech services. Illustrations are thematic rather than literal depictions of every sentence; early literacy texts need decodability and vocabulary review.

## Release gates still required
- Independent educator review of age suitability, reading sequence, phonics, spelling, comprehension, handwriting stroke order, emotional literacy and accessibility.
- Independent subject-specialist verification of models, experiment assumptions, safety, and challenge explanations.
- Human or appropriately licensed recorded narration, if required: actual recorded assets, speaker rights and quality review. Do not claim device speech is human narration.
- Complete CI root/subpath browser checks, responsive checks and real-device audio verification.
- Merge the validated dependency chain, then verify the actual hosted release and preservation of progress. No deployment is claimed by this commit.
