# R10 — Independent Research Challenge v0.1
Date: 2026-12-12 | W0 | Status: protocol candidate; project gate HOLD
Authority: https://github.com/minhquanle3900/gia-pha/issues/18

## Snapshot and evidence register
- E01 VERIFIED: issue #18 defines R01–R10 and six exit criteria; repository public (GitHub get_repo); all R01–R09 ACK, R10 ACK at comment 7651809031. ACK != delivery. Snapshot includes comments through R10 ACK; no completed packages observed.
- E02 VERIFIED metadata: PR #17 draft/open/unmerged, head 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97. https://github.com/minhquanle3900/gia-pha/pull/17
- E03 REPORTED: pinned handoff https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/docs/handoff/GIFT_EDITION_RC2.md (blob 6bff01584afc199db08ba416eadd19c211f1762e) reports 327 tests, offline/upgrade and browser checks; Windows double-click SKIP. Not independently rerun; no claim of product readiness.
- E04 VERIFIED source exists: BCG ethics/standards https://bcgcertification.org/ethics-standards — supports source analysis, conflict resolution and reasoned conclusion. Not a Vietnamese cultural authority.
- E05 VERIFIED source exists: NGS guidelines https://www.ngsgenealogy.org/free-resources/guidelines/ — supports research ethics and responsible evidence handling. Not proof of an individual relationship.
- E06 VERIFIED source exists: FamilySearch GEDCOM 7 https://gedcom.io/specifications/FamilySearchGEDCOMv7.html — exchange structures and citations; compatibility must be tested, not inferred from schema resemblance. Not a complete Vietnamese ontology.
- E07 VERIFIED source exists: NIST Privacy Framework https://www.nist.gov/privacy-framework — privacy-risk management reference; not Vietnamese legal compliance or implementation proof.
- E08 VERIFIED source exists: W3C WCAG 2.2 https://www.w3.org/TR/WCAG22/ — accessibility criteria; not evidence that elders can operate the workflow.
Accessed 2026-12-12. E04–E08 reviewed for relevant principles, not exhaustive audits of the standards.

## Challenge matrix (candidate, not findings about delivered labs)
| Lab | Claim to falsify | Counterexample / minimum evidence |
|---|---|---|
| R01 | One kinship term maps to one universal relationship | Same relationship with different regional terms; record locality, speaker and variation; avoid treating one household as national norm |
| R02 | Family members can self-enter data | Elder without smartphone, caretaker enters on behalf; observe errors, consent and independent completion; separate interview from simulated task |
| R03 | Many posts/features mean real demand | Duplicate/self-selected reviews and vendor descriptions; deduplicate and separate claims from usage, sample denominator and counterevidence |
| R04 | Tree and names uniquely identify people | Two identical names, multiple unions, uncertain parent, directed ancestry cycle; do not auto-merge; test stable IDs, role edges, disputed evidence |
| R05 | One lunar rule fits all | Leap-month memorial and uncertain original date; distinguish calendar computation, historical timezone and household convention; independent calendar oracle |
| R06 | OCR is reliable enough to replace originals | Ambiguous diacritic, illegible date and duplicate scanned page; retain original reference, verbatim transcription, correction trail; report field-level errors |
| R07 | Private or local-first means safe | Cross-family export, stale invite, shared device, backup loss; negative authorization checks, restore and revocation tests; not just UI hiding |
| R08 | Beautiful tree equals usability or adoption | Keyboard-only, low vision, elder on small screen; measurable task completion and errors plus observed repeat use; no mockup-as-validation |
| R09 | Old PASS counts mean reuse-ready | Pin exact source/package SHA, reproduce test commands and negative cases; distinguish SKIP and artifact mismatch; no automatic certification |

## Evidence contract for all labs
Each claim: ID, statement, status (OBSERVED / REPORTED / VERIFIED / INFERRED / CANDIDATE / UNKNOWN), source URL + exact section/version/date, method, evidence artifact pinned SHA, sample/fixture, expected vs actual, counterevidence, alternative explanation, limitation, applicability, privacy review and reviewer. For experimental claims require environment, reproducible command, logs, failures and independent oracle. For conflicting claims preserve both with provenance, mark unresolved, no forced merge or majority vote. For community samples report inclusion and dedup criteria; no fabricated denominator or generalization. For privacy use only fictional non-identifiable fixtures, no screenshots/docs/names of real families; inspect artifacts and metadata before publication. If exposure suspected, stop sharing and escalate privately; deleting one file does not erase history.

## Isolated experiment: gate-policy negative controls
Executed JavaScript in isolated tool runtime on synthetic booleans only. No production source touched. Result: 12/12 expected verdicts matched. Reproduction: run the following JavaScript in Node or another JS engine.
```js
const gate = (x)=>{if(x.realPII||x.outOfScope||x.criticalContradiction)return "RED";if(!x.source||!x.trace||!x.scope||!x.falsifier||!x.independent||!x.allStreams||!x.privacyChecked||!x.conflictsHandled)return "HOLD";return "GREEN"};
const base = {"source":true,"trace":true,"scope":true,"falsifier":true,"independent":true,"allStreams":true,"privacyChecked":true,"conflictsHandled":true};
const cases = [
  [
    "positive control",
    {},
    "GREEN"
  ],
  [
    "ACK only",
    {
      "allStreams": false,
      "trace": false
    },
    "HOLD"
  ],
  [
    "source absent",
    {
      "source": false
    },
    "HOLD"
  ],
  [
    "vendor claim only",
    {
      "trace": false
    },
    "HOLD"
  ],
  [
    "no alternative hypothesis",
    {
      "falsifier": false
    },
    "HOLD"
  ],
  [
    "self-certified",
    {
      "independent": false
    },
    "HOLD"
  ],
  [
    "privacy unchecked",
    {
      "privacyChecked": false
    },
    "HOLD"
  ],
  [
    "synthetic private-data marker",
    {
      "realPII": true
    },
    "RED"
  ],
  [
    "production change",
    {
      "outOfScope": true
    },
    "RED"
  ],
  [
    "critical contradiction",
    {
      "criticalContradiction": true
    },
    "RED"
  ],
  [
    "conflict unaddressed",
    {
      "conflictsHandled": false
    },
    "HOLD"
  ],
  [
    "scope unrecorded",
    {
      "scope": false
    },
    "HOLD"
  ]
];
for (const [name, patch, expected] of cases) {
  const actual = gate({...base,...patch});
  if (actual !== expected) throw Error(name + ': ' + actual);
  console.log(name, actual);
}
```
| Fixture | Expected | Actual |
|---|---|---|
| positive control | GREEN | GREEN |
| ACK only | HOLD | HOLD |
| source absent | HOLD | HOLD |
| vendor claim only | HOLD | HOLD |
| no alternative hypothesis | HOLD | HOLD |
| self-certified | HOLD | HOLD |
| privacy unchecked | HOLD | HOLD |
| synthetic private-data marker | RED | RED |
| production change | RED | RED |
| critical contradiction | RED | RED |
| conflict unaddressed | HOLD | HOLD |
| scope unrecorded | HOLD | HOLD |
Limitations: deliberately small policy unit experiment; flags manually supplied, no automated PII detection or source credibility scoring, not independent validation of the policy itself, no product/runtime test. Positive control is fictional, not a claim of real W0 GREEN.

## Six exit checks
1. Research briefs/evidence register — HOLD, completed packages not observed.
2. Glossary/actors/JTBD/lifecycle — HOLD, pending R01/R02.
3. Anonymized scenario pack — HOLD, pending R04/R05/R06/R07 and cross-check.
4. Capability gap and actual lab evidence — HOLD, pending R09 and each lab.
5. Product alternatives/non-goals/validation/privacy — HOLD, pending R03/R07/R08.
6. Independent review of exact integrated version and Founder decision — HOLD. This protocol is not that review.

RED = confirmed critical integrity/privacy/scope violation or critical contradiction invalidating a decision. HOLD = missing evidence, unresolved material conflicts or pending verification. GREEN = all exit criteria substantiated at a pinned integrated version and independent review complete; never authorizes W1 without Founder. Do not average away blockers. Findings require severity, claim, reproduction, impact, remediation owner, closure evidence.
Capability transfer candidate: reusable Evidence Contract, Claim/Counterexample Matrix, Negative-Control Gate Oracle; apply later to MQ SchoolSpace and other Studio projects. No level certification claimed.
Decision: W0 HOLD / W1 LOCKED. No production changes, no release, no real family records accessed for this experiment. R10 requires R01–R09 actual artifact links and pinned SHAs for final review.
