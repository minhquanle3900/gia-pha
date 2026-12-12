# R08 — Experience, storytelling & sustainable adoption
12/12/2026 | REFOUNDATION 001 | W0 | CANDIDATE / HOLD for W1
Scope: issue #18. Public-safe synthetic cases only; no family data, no product/UI/schema change.

## Research question
Can a family preserve, understand, revisit and transfer heritage without turning an elder into a data-entry clerk or a custodian into a permanent system administrator? Adoption is meaningful return at family moments, not daily screen time.

## Evidence register (accessed 2026-12-12)
| ID | Source | Evidence level and finding | Application / limit |
|---|---|---|---|
| E01 | [Jellema, 2007, Everywhere incense burning](https://doi.org/10.1017/S0022463407000227) | REPORTED; abstract, Red River Delta cases connect remembrance with spiritual, social and moral life | Candidate ritual-triggered return; regional historical study, not a universal Vietnamese rule |
| E02 | [Reaching for texts, 2021](https://doi.org/10.1080/02757206.2021.1885399) | REPORTED; abstract, elders combine oral lineage history and textual evidence | Preserve multiple versions and source labels; one village, not a demand survey |
| E03 | [Vietnam older adults digital adaptation, 2022](https://www.mdpi.com/2076-0760/11/8/324) | REPORTED; research describes socio-demographic variation in digital adaptation | Assisted and independent paths; not all elders lack digital literacy |
| E04 | [Can Tho University rural older smartphone use case](https://ctujournal.vn/index.php/ctujsvn/article/view/7945) | REPORTED; abstract highlights family/community support | Test assisted capture; single locality, not Cội Nguồn users |
| E05 | [Fivush & Merrill, family narratives](https://doi.org/10.1177/1750698016645264) | REPORTED; review relates family storytelling to narrative identity | Explore story-first entry; no claim app improves psychological outcomes |
| E06 | [W3C older users](https://www.w3.org/WAI/older-users/) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | VERIFIED document reference; accessibility guidance and criteria | Design test oracle, not product conformance |
| E07 | [StoryCorps Great Questions](https://storycorps.org/participate/great-questions/) | REPORTED product/practice documentation; prompts for interviews | Original Vietnamese prompts, no copied question bank; not evidence Vietnamese users want audio |
| E08 | [FamilySearch Memories](https://www.familysearch.org/en/help/helpcenter/memories) and [visibility](https://articles.familysearch.org/hc/en-us/articles/41091206493595-Who-can-view-the-items-uploaded-in-Memories-for-living-people) | REPORTED feature documentation; memory visibility can differ from person privacy | Explicit recipient preview and restrictive default; no competitor runtime testing |
| E09 | [Library of Congress personal digital archiving](https://www.digitalpreservation.gov/personalarchiving/) | VERIFIED reference guidance, preservation across media types | Originals, export and transfer; no proof of our restore capabilities |
| E10 | [RC2 PR #17](https://github.com/minhquanle3900/gia-pha/pull/17), SHA 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97 | OBSERVED PR metadata/tree: draft, 327 tests reported, Windows real launch SKIP; test filenames for timeline, book, journal, tree, accessibility hook | Reuse candidates only; not rerun, not field validation |
Public sources consulted at search-result/abstract or documentation-summary level; full academic methods/results not systematically appraised. No community interviews or telemetry analyzed in R08; R03/R02 own that evidence.

## Journey map (all INFERRED, coordinate R02)
| Stage | Actor / trigger | Job | Failure | Candidate success |
|---|---|---|---|---|
| Receive | elder/relative, family visit | understand what gift does | mandatory account or empty tree | find a meaningful story with/without assistance |
| Discover | young family member, question about roots | find relationship and context | graph maze, unfamiliar terms | locate person and explain relationship in own words |
| Capture | storyteller + helper, conversation | preserve a voice/photo/text | date mandatory, lost connection, helper speaks for elder | save uncertain draft, consent before recording/sharing |
| Verify | custodian and relatives | review conflicting recollections | last write wins or silent merge | alternative accounts, source and uncertainty retained |
| Share | authorized family member | show selected memory | wrong branch/audience, forward leak | explicit recipient scope and preview, cancel available |
| Revisit | family, optional giỗ/Tết/visit | recall and contribute | notification fatigue or normative religious assumptions | opt-in occasions, no streaks or forced ritual |
| Transfer | successor, device loss/change | keep usable heritage | dependency on one person/vendor | recover and interpret export with authorized access |

## Concept options (not UI, no winner declared)
A — Phả hệ tra cứu: starts from people/relationships; strong for structured research, risk of dry onboarding. Test time to find and explain a relative; reject as sole entry if users cannot orient without help.
B — Kho ký ức sống: starts from story/photo/voice, then links to people; low initial input burden hypothesis, risk of unstructured or disputed memories. Test capture without exact date and later retrieval.
C — Không gian di sản gia đình: combines discovery, capture, occasions and succession; strongest breadth hypothesis, greatest scope and maintenance risk. Test whether two entry jobs coexist without confusion; defer other jobs if unnecessary.
Recommend testing A versus B with same synthetic content before considering C; no final navigation or visual system.
Non-goals: social feed, daily retention tricks, public genealogy by default, AI-invented biography, ritual prescription, forced paternal lineage or exclusion of non-biological relationships, product development in W0.

## Accessibility evaluation / future oracle (not executed on runtime)
| Case | Criterion / target | Method |
|---|---|---|
| A01 | WCAG 1.4.3 contrast 4.5:1 normal, 3:1 large | measure actual text/background |
| A02 | 1.4.4 resize 200%; 1.4.10 reflow at 320 CSS px except genuinely two-dimensional content | text alternatives/list for graph; test no loss |
| A03 | 2.1.1 keyboard; 2.4.7 focus visible; 2.4.11 focus not obscured | manual tab/shift-tab/escape, no trap |
| A04 | 2.5.8 minimum 24x24 CSS px subject to exceptions; candidate 44x44 for primary actions | inspect and touch test |
| A05 | 3.3.1 error identification, 3.3.2 labels, 3.3.8 accessible authentication | clear Vietnamese labels, no unnecessary memory tasks, password manager/paste where applicable |
| A06 | 1.2.1 prerecorded audio-only alternative; 1.1.1 meaningful text alternative | transcript/description, preserve uncertainty |
| A07 | candidate plain Vietnamese, no required exact date, assisted capture with consent | talk aloud, compare independent vs supported completion |
| A08 | candidate read-only/print path; no sharing without clear scope | older/low-literacy user task, recipient comprehension |
Status all NOT RUN; no device or screen-reader testing. Test with NVDA/VoiceOver/TalkBack where applicable and real users before claiming accessible.

## Isolated synthetic journey contract experiment
Executed JavaScript in isolated tool environment on 12 synthetic decision cases. This checks rule consistency only, not storage/offline, authorization enforcement, real consent or UX. Expected cases written separately in table; mutant drops scope and preview guard.
```js
const cases=[
["J01","save memory",{draft:true,unknownDate:true},true],
["J02","save memory",{draft:true,offline:true},true],
["J03","share",{consent:false,scope:"family"},false],
["J04","share",{consent:true,scope:"family",preview:true},true],
["J05","publish fact",{verified:false},false],
["J06","save memory",{draft:true,disputed:true},true],
["J07","read",{authorized:false},false],
["J08","read",{authorized:true},true],
["J09","restore",{backup:true,confirmed:true},true],
["J10","restore",{backup:true,confirmed:false},false],
["J11","share",{consent:true,scope:"family",preview:false},false],
["J12","share",{consent:true,preview:true},false]
];
function oracle(a,s){
 switch(a){
 case "save memory":return s.draft===true;
 case "share":return s.consent===true&&s.preview===true&&["family","private"].includes(s.scope);
 case "publish fact":return s.verified===true;
 case "read":return s.authorized===true;
 case "restore":return s.backup===true&&s.confirmed===true;
 default:return false;
 }
}
const mutant=(a,s)=>a==="share"?s.consent===true:oracle(a,s);
console.log(cases.filter(([id,a,s,e])=>oracle(a,s)===e).length);
console.log(cases.filter(([id,a,s,e])=>mutant(a,s)!==e).map(c=>c[0]));
```
Actual: 12/12 oracle matches; mutant detected J11, J12 (2/12). J03 represents no consent for a child recording; guardian/child-specific consent, scope enforcement and export leak tests are not modeled. Boolean consent is not sufficient for production. J02 permits draft at policy level, does not prove offline persistence. J09 permits restore only, does not verify backup integrity or safe replacement. No independent oracle certification: same author designed rules/cases. R10 to challenge.

## Adoption and validation (proposed, NOT RUN)
Recruit voluntarily 6–9 people across three generations and varied digital confidence, preferably >1 family; no real family data on public GitHub. Use identical synthetic material for A/B, counterbalance order; 3 tasks: locate relative, record an uncertain story, safely share or decline. Measure unassisted/assisted completion separately, time, serious errors, comprehension of consent/scope, and willingness to return at a meaningful occasion. Candidate gate: zero critical disclosure/loss; >=80% of tasks independently or with intended assistance (report separately), at least 80% of participants accurately explain audience; thresholds preliminary, small sample not representative. Follow up around self-chosen family events over 30–90 days after permission; record meaningful returns and reasons not to return, not daily activity. Ask: what would you actually preserve? what should never be stored? who may correct/see it? how would you pass it on if the custodian is unavailable? No pressured sharing; allow stopping.
Falsification: reject story-first primacy if participants prefer structured lookup or cannot retrieve stories; reject ritual return hypothesis if families choose other occasions; reject assisted flow if it undermines storyteller agency.

## Capability transfer
- C08-01 evidence-driven concept selection: compare job-first and story-first; evidence rubric reusable in SchoolSpace/other Studio products.
- C08-02 inclusive interaction oracle: accessibility and assisted completion matrix; adapt to domain, no certification.
- C08-03 safe storytelling: separation of story/assertion/visibility, recipient preview; handoff R04/R06/R07 for enforceable contracts.
- C08-04 meaningful adoption: event-based voluntary return and succession metrics, not engagement pressure.
Actual learning evidence: source register, journey hypotheses, 12-case synthetic check and two mutant detections. Gaps: ethnographic interviewing, accessibility runtime, longitudinal adoption, independent validation; no maturity score claimed.

## Handoff
R01 regional terminology and ritual variation; R02 verify journeys with consented interviews; R03 community demand/competitive claims; R04 uncertain relationships vs story assertions; R05 optional memorial triggers; R06 provenance/originals and transcription; R07 scope, consent, transfer/restore and media confidentiality; R09 check reuse at exact SHA; R10 independently challenge sources, assumptions, test adequacy and privacy. 
R08 initial research artifact delivered, field validation and independent review pending. W0 overall HOLD; Founder solely opens W1. No private records, no polished UI, no merge/deploy.
