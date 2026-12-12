# R05 — Lunar calendar, memorial & ritual research · W0 / 001
2026-12-12 | Issue #18 | Status: research handoff; legacy calendar RED; replacement readiness HOLD; W1 LOCKED.
Public-safe: only generic calendar dates and synthetic identifiers; no family records or personal identifiers. No product code/schema/UI changes.

## Evidence register
| ID | Source (accessed 2026-12-12) | Evidence / limitation |
|---|---|---|
| S1 | Hồ Ngọc Đức, [Thuật toán tính âm lịch](https://xemamlich.uhm.vn/calrules.html) | Technical article (mirror; original Leipzig URL inaccessible). New moon, principal solar terms, UTC+7; algorithm candidate, license and numerical accuracy not audited. |
| S2 | Hồ Ngọc Đức, [Âm lịch Việt Nam qua các thời kỳ lịch sử](https://www.xemamlich.uhm.vn/histcal.html) | Historical calendar regimes differ; do not apply modern UTC+7 retroactively as historical truth. Historical corpus not validated. |
| S3 | [Cục Du lịch Quốc gia Việt Nam — Cúng giỗ](https://vietnamtourism.vn/index.php/about/items/2444) | Describes remembrance and family gathering; not a representative ethnographic sample or binding ritual rule. |
| S4 | [Giác Ngộ — Mất vào tháng nhuận cúng giỗ tháng nào? (2023)](https://giacngo.vn/mat-vao-thang-nhuan-cung-gio-thang-nao-post67771.html) | Religious advice: regular month for annual observance, preceding-day and weekend variants; specific consultation, not universal. Mentions both 12 months and 365 days, which are not equivalent generally. |
| S5 | [Giác Ngộ — Cúng tiểu tường và húy nhật vào năm nhuận (2025)](https://giacngo.vn/cung-tieu-tuong-va-huy-nhat-vao-nam-nhuan-post76652.html) | Counts 12/24 lunar months for early memorials; ordinary annual memorial in regular month. Distinct formulation from S4; leave choice unresolved, never infer family's policy. |
| S6 | [HĐGM Việt Nam — Hướng dẫn việc tôn kính tổ tiên (2025)](https://hdgmvietnam.com/chi-tiet/huong-dan-viec-ton-kinh-to-tien) | Official Catholic guidance includes anniversary and interfaith rites; supports plurality, not a universal calendar policy. |
| S7 | [Âm Lịch VN 2025](https://amlichvn.net/en/calendar/2025/) and [2026](https://amlichvn.net/en/calendar/2026/) | Public computed tables; observed benchmark anchors, not independent astronomical ground truth. |
| S8 | [Lịch tháng 2/2007](https://amlichvietnam.vn/lich-am/2007/2) | Observed Vietnamese new year 17 Feb 2007; independent implementation lineage not established. |
| S9 | [Âm Lịch VN reminder rules](https://amlichvn.net/nhac-ngay/) | Product policy example: ordinary month default, both months option, day 30 fallback; not cultural prevalence evidence. |
| S10 | [HKO conversion tables](https://www.hko.gov.hk/en/gts/time/conversion.htm) | Reference for Hong Kong calendar only; not a Vietnamese oracle. |
| S11 | [Lịch ngày 25/07/2025](https://lichvannienapp.com/en/calendar/2025-07-25) | Cross-site corroboration of leap 6 day 1; independence unknown. |

Evidence labels: VERIFIED = directly inspected code or locally executed arithmetic; OBSERVED = public source says X; INFERRED = implications; CANDIDATE = design proposals; UNKNOWN = unvalidated. No market-wide cultural inference.

## Legacy exact-SHA audit
Read RC2 checkpoint 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97:
- src/services/lunarCalendarService.ts blob 65b86a08be589fd89fa14bfd7c75e9a59018ddc0: approximate constant Tết day 34 and 29.53-day months, clamps invalid inputs, mutates referenceDate, uses device-local Date; no leap selector. Countdown rollover only after 15 days past. Can Chi derived from Gregorian year, not necessarily lunar year.
- src/models/genealogy.ts blob d06a18cc816ac84af14dbc365fbd7e6c2619dd6d: FlexibleDate preserves precision/calendar but not leap indicator or calendar regime; LunarAnniversary day/month/note alone.
- src/services/familyYearTimelineService.ts blob c4b9c25b46fb56bc7a81038b192d668f2a4b54a7: imports approximate converter; birthday path also defaults missing day to 1 and constructs Gregorian date regardless of lunar input. Further runtime testing required.
- src/__tests__/statsAndAnniversary.test.ts blob 8b92610494c5e7d25fe8d6aff954f7f3dea02eb0: 30-day window assertion without external date oracle. Not a correctness certificate.
KEEP: date precision vocabulary, remembrance intent, timeline/reminder concept. REPLACE candidate: approximate calendar conversion (do not use for exact reminders); RETEST: timeline, countdown, timezone, import/export. REVIEW: regional ritual guides and prayer templates; avoid compulsory regional rules and verify rights/provenance before reuse. No code changed.

## Isolated experiment (VERIFIED execution of arithmetic, not full runtime)
Reproduced RC2 arithmetic in isolated JavaScript using UTC date-only representation; actual service uses local Date. Public expected anchors S7/S8/S11; later days derived by adding offsets to month starts. Selected adversarial cases, not a random accuracy estimate.
| ID | Lunar y-m-d | Leap | Expected ISO | Approx ISO | Delta days |
|---|---|---|---|---|---:|
| T01 | 2007-01-01 | no | 2007-02-17 | 2007-02-04 | -13 |
| T02 | 2025-01-01 | no | 2025-01-29 | 2025-02-04 | +6 |
| T03 | 2026-01-01 | no | 2026-02-17 | 2026-02-04 | -13 |
| T04 | 2025-06-01 | no | 2025-06-25 | 2025-07-02 | +7 |
| T05 | 2025-06-01 | yes | 2025-07-25 | 2025-07-02 | -23 |
| T06 | 2025-07-01 | no | 2025-08-23 | 2025-07-31 | -23 |
| T07 | 2025-12-01 | no | 2026-01-19 | 2025-12-26 | -24 |
| T08 | 2025-06-30 | no | 2025-07-24 | 2025-07-31 | +7 |
| T09 | 2025-06-29 | yes | 2025-08-22 | 2025-07-30 | -23 |
| T10 | 2025-11-01 | no | 2025-12-20 | 2025-11-26 | -24 |
0/10 exact matches; max absolute deviation 24 days in this sample. Leap cases intentionally drop leap flag to reflect legacy signature. Extra probes: day 0 equals day 1; month 13 equals month 12 (both silently clamped).
Reproduction (research only; no third-party code copied):
```js
const estimate=(d,m,y)=>{
 const n=Math.round(34+(Math.min(Math.max(m,1),12)-1)*29.53+Math.min(Math.max(d,1),30));
 return new Date(Date.UTC(y,0,n)).toISOString().slice(0,10);
};
// compare each row with expected, passing y,m,d in reverse order: estimate(d,m,y).
```
Actual test suite, production runtime, replacement engine, browser/device matrix: NOT RUN. This falsifies the claim that the arithmetic yields exact dates, not every aspect of legacy reminders.

## Domain distinctions and candidate contract (not W1 schema)
Date evidence (raw original, source reference, precision, calendar kind, calendar regime, leap state yes/no/unknown, candidate interpretations) != annual memorial rule (recurrence basis, month/day, leap policy, short-month policy, scope, owner, version, consent) != derived occurrence (date-only, calendar version, policy version, status/reason) != planned observance (confirmed actual date/time/venue) != reminder delivery (recipient permissions and offset).
A person may have zero or many memorial rules; one shared memorial can refer to multiple people. Same date is not identity. A private observance may coexist with shared one, never silently merged. Rule selection is explicit and auditable, not a religious or regional inference.

| Rule | Candidate behavior and limits |
|---|---|
| R05-01 | Modern VN astronomical calendar uses UTC+7, day of new moon, winter-solstice month and leap rules (S1); version and supported year range explicit. |
| R05-02 | Regular annual memorial: regular month candidate if explicitly confirmed; alternatives both months or leap-only (skip nonleap years); original leap date retained. S4/S5/S9. |
| R05-03 | Day 30 in short month: ask for policy (last day, next month day 1, skip, manual). No silent adjustment. S9 exemplifies only one product choice. |
| R05-04 | Giỗ đầu/giỗ hết: distinguish 12/24 lunations, lunar anniversary, solar anniversary and chosen date; human confirmation. S4/S5 not interchangeable. |
| R05-05 | Tiên thường, chánh kỵ, weekend gathering or joint ceremony may have different dates; preserve memorial anchor unchanged (S4). |
| R05-06 | Unknown leap status, historical calendar or competing dates: retain raw record; unresolved means no exact reminder without confirmation. |
| R05-07 | Shared/private memorial permissions checked before list, notification, export or sync; deny by default; lock-screen generic text opt-in; revoke removes access. |
| R05-08 | Ritual suggestions are optional and sourced, support secular/interfaith practices, no mandatory rites inferred from region, gender or religion (S3/S6). |
| R05-09 | Solar-year view includes lunar dates crossing year boundary; date-only conversion independent of device timezone. Separate overdue from upcoming. |
| R05-10 | No fabricated day for month-only/year-only dates; no destructive normalization; reject invalid dates. |

## Synthetic oracle pack (CANDIDATE; not executed)
O01 regular 1/6/2025 -> 2025-06-25; O02 leap 1/6 -> 2025-07-25; O03 both -> exactly those two distinct occurrences; O04 leap-only year 2026 -> no occurrence; O05 leap 30/6/2025 -> INVALID (month length 29); O06 annual day 30 with short month and missing policy -> NEEDS_CONFIRMATION; O07 explicitly confirmed last-day policy -> 2025-08-22 in leap 6; O08 unknown leap flag in duplicate month -> two candidate dates, no reminder; O09 lunar 1/12/2025 -> 2026-01-19, visible in solar 2026; O10 2025-02-29 -> INVALID Gregorian; O11 month-only historical evidence -> no precise date; O12 shared M1 subjects P1,P2 + private M2 subject P1 -> two distinct memorial IDs, only authorized recipients see M2; O13 planned event moved to weekend -> original anchor preserved; O14 12-month and same lunar-month policy can differ when leap intervenes; O15 user abroad -> same VN memorial date, localized delivery time; O16 revoked user -> private event and notification excluded; O17 two disputed death dates -> retain both claims, do not send exact reminder; O18 recurrence before death or unconfirmed living status -> no automatically generated memorial; O19 duplicate retry -> idempotent occurrence by rule/version/date, no duplicate send; O20 same date separate unrelated memorials -> no automatic merge. 
These are candidate acceptance oracles, not measured passes. O01/O02/O05/O07/O09 use S7 calendar anchors; policy outcomes depend on confirmation.

## Capability harvest and next lab
LEARN: astronomy vs calendar vs policy vs delivery. DISTILL: evidence-bearing date and recurrence boundaries. VALIDATE: ten counterexamples executed and two invalid-input probes. TRANSFER: candidate DateEvidence, CalendarProvider, RecurrencePolicy and ScopedOccurrence contracts for Studio (SchoolSpace schedules, Bunni recurring expenses; domain policies remain separate). APPLY: only after W1 approval.
Compare candidates: HND astronomy algorithm (license/precision verification required); versioned precomputed VN table (provenance, distribution rights, range, refresh); hybrid verified table plus algorithm (complexity and discrepancy handling). No stack selected. Require independent astronomical oracle for near-midnight cases, round-trip across supported range, leap/invalid dates, history boundaries, device timezone matrix, Gregorian-year crossover, privacy tests and migration without information loss. Candidate gate: zero wrong dates in verified supported benchmark; disagreements explicit HOLD, unknown policy no exact alert; independent R10 review.
Questions for consented family interview (no real answers in public issue): ordinary vs leap month? Missing 30th? Giỗ đầu/giỗ hết based on what? Joint/private remembrance and visibility? Who confirms rule changes? Distinguish ritual date from gathering date? Historical source ambiguity?
Handoffs: R01 cultural variation; R02 interview/accessibility; R04 evidence/identity and date semantics; R06 preserve originals; R07 scoped permissions and export; R08 explain uncertainty without clutter; R09 reuse/retest; R10 independently re-run and challenge sources.
Blockers: no family policy validation; original HND page unavailable; no independent astronomical oracle or licensed engine evaluation; no full runtime verification. Public repo privacy boundary: R07/Founder should privately audit existing document inventory/access/history without reposting identifying paths. No deletion or visibility changes by R05. No automatic W1.
