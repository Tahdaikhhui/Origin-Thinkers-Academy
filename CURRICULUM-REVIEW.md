# Curriculum depth and review register

## Scope of this increment
24 new original lessons: 12 Junior, 12 Advanced, two per existing subject area in each academy. Both the original and Next.js learning interfaces expose learning objectives and misconceptions when present. The curriculum compiler publishes a per-entry structural audit at catalog/review-audit.json with revision, content fingerprints, counts, optional further reading and review status. Existing IDs and storage keys are preserved.

## Review workflow
1. Automated checks: unique IDs, nonempty explanations, short-explanation flags for older lessons, assessment option/index integrity, exact duplicate explanations, structured learning guidance, valid reference hosts, stable content fingerprints. New structured lessons must meet the 35-word explanation threshold; older brief explanations remain accessible and are flagged for later improvement. These checks cannot establish pedagogical suitability or factual accuracy.
2. Subject-matter reviewer: inspect each claim, calculation, example, assessment and explanation; note limitations and sources; flag any safety or age-suitability concerns.
3. Education reviewer: evaluate readiness, language, accessibility, misconceptions and task design. For children, assess supervision and privacy needs.
4. Record reviewer identity/qualification with consent, date, entry ID, exact content fingerprint, decision, and corrections in a version-controlled register. Re-review after substantive changes. No entry may be marked reviewed without evidence.
5. Independent review is not yet commissioned. All materials remain original/review-pending.

## Further reading register
The following public OpenStax pages were consulted for the new original explanations. No textbook passage is reproduced; links are additional reading, not endorsements or independent review.
- advanced:linear-inequality — Elementary Algebra 2e, Chapter 2 key concepts: https://openstax.org/books/elementary-algebra-2e/pages/2-key-concepts
- advanced:confidence-interval — Introductory Statistics 2e, Chapter 8 formula review: https://openstax.org/books/introductory-statistics-2e/pages/8-formula-review
- advanced:electric-energy — College Physics 2e, 20.4 Electric Power and Energy: https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy
- advanced:work-potential — College Physics 2e, Chapter 7 section summary: https://openstax.org/books/college-physics-2e/pages/7-section-summary
- advanced:price-elasticity — Principles of Economics 3e, 5.1 Price Elasticity of Demand and Price Elasticity of Supply: https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply

## Next milestone
Selective offline packs, explicit caching consent and quota checks; offline browser acceptance; independent curriculum review; accessibility and actual-device benchmarks. Live hosting configuration is separate.
