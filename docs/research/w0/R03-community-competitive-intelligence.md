# R03 — Community & Competitive Intelligence / W0 v0.1
12/12/2026 | Issue #18 | RESEARCH HANDOFF / HOLD W1
Scope: public evidence only; no user accounts created, no private records, no product code, no UI commitment. Sampling: purposive search in Vietnamese and English; search snippets and public documentation reviewed, not representative. Evidence labels: OBSERVED = public text exists; REPORTED = assertion or user experience, not reproduced; VERIFIED = narrowly checked artifact/experiment; INFERRED = analyst interpretation; CANDIDATE = decision for validation; UNKNOWN = no evidence. All URLs accessed 12/12/2026. No source code copied.

## 1. Evidence register: user-side signals
| ID | Source | Signal (paraphrase) | Status / limitation |
|---|---|---|---|
| U01 | [VOZ 30/03/2026](https://voz.vn/t/co-bac-nao-nghi-den-chuyen-lam-gia-pha-chua.1222989/) | Wants own branch independent of family disputes; preserve voice, videos, life stories | REPORTED; one self-selected thread, not demand magnitude |
| U02 | [VOZ Nov 2022 p3](https://voz.vn/t/phan-mem-ve-gia-pha-di-kem-thong-tin-anh-va-dia-chi-sdt.651746/page-3) | Mobile updates on visits, online storage concerns, kinship clarity, permission and announcements | REPORTED; developer pitch in same thread excluded from user-side signals; older sample |
| U03 | [GenK Feb 2026](https://genk.vn/cu-dan-mang-ru-nhau-soi-lai-to-tien-bang-code-mot-du-an-gia-pha-dang-khien-cong-dong-vua-tai-ve-vua-hoi-ho-tro-da-the-165260224001943334.chn) | Questions on historical multiple unions, privacy and source access | REPORTED secondary reporting; original group not inspected |
| U04 | [WhiteHat Feb 2026](https://wargame.whitehat.vn/threads/gia-pha-truc-tuyen-canh-bao-rui-ro-du-lieu-ca-nhan-va-goc-nhin-tu-du-an-ma-nguon-mo.19261/) | Family data can become exposed; distinguishes hosting approaches | OBSERVED security commentary, not audit of any implementation; vendor reply not verification |
| U05 | [App Store Phả Tuệ](https://apps.apple.com/vn/app/ph%E1%BA%A3-tu%E1%BB%87-gia-ph%E1%BA%A3-4-0/id1481584566) | Review asks for affordable 2–4 family trees; other reviews discuss relationship clarity and support | REPORTED; visible reviews only, selected storefront, no willingness-to-pay measurement |
| U06 | [Reddit collaborative genealogy Jan 2026](https://www.reddit.com/r/Genealogy/comments/1q6arp2/looking_for_genealogy_software_collaborative_work/) | Collaboration, easy tree editing, control and GEDCOM support | REPORTED; international self-selected post |
| U07 | [Reddit backup](https://www.reddit.com/r/Genealogy/comments/1bmepxm) | Concern about ongoing fees and dependence on hosted data | REPORTED; one thread, 2024 |
| U08 | [Reddit large family collaboration](https://www.reddit.com/r/Genealogy/comments/1jmj5ut) | Distributed data collection, interoperability errors, duplicate reconciliation | REPORTED; several anecdotes in one thread; not reproduced |
| U09 | [Reddit offline supplementation](https://www.reddit.com/r/Genealogy/comments/1uw754i/software_vs_online_family_tree/) | Reported lossy export and offline backup preference | REPORTED; not an independently measured product defect |
| U10 | [Reddit security concern](https://www.reddit.com/r/Genealogy/comments/1tzo3yq/family_members_concern_about_data_securityfam/) | Long-established family record under one custodian; security disagreement | REPORTED; single family, not generalizable |
No sampling denominator, representative survey, actual retention, conversion or market-size evidence. Do not count thread replies as independent customers. No Facebook/private group scraping; founder screenshots not available in this turn and not reproduced.

## 2. Competitive scan (supplier claims / documentation, not runtime)
| ID | Product / source | Publicly described capability | Limit / research use |
|---|---|---|---|
| V01 | [Phả Tuệ](https://phatue.vn/) | collaborative records, ritual and memory services | pricing/privacy and restore not tested; compare U05 |
| V02 | [Gia Phả Số](https://giaphaso.id.vn/dieu-kien-cung-cap-dich-vu) | free core, kinship, lunar dates, books, GEDCOM, collaboration | policy claim; limits can change |
| V03 | [Gia Phả Đại Việt](https://giaphadaiviet.vn/) | free and paid tiers, family site, phả ký, kinship | listed commercial model only; no adoption data |
| V04 | [Thiên Phả Số](https://thienphaso.vn/) | kinship, collaboration, family fund and media | founder narrative is supplier evidence |
| V05 | [Việt Phả Đồ](https://vietphado.com/) | trees, relatives' contributions, stories | free claim not TCO |
| V06 | [Dòng Họ Việt](https://eyeq-tps.eyeq.tech/support/) | lunar reminders, oral memory, PDF | no runtime validation |
| V07 | [Gia Phả Việt](https://lapgiapha.com/tinh-nang) | ritual reminders, historical documents, book printing | no runtime validation |
| V08 | [Gramps Web](https://www.grampsweb.org/features/) | collaboration, multiple export formats, media and account backup | check restoration separately; license and hosting costs not audited |
| V09 | [webtrees](https://webtrees.net/) / [privacy](https://webtrees.net/user/privacy/) | self-hostable collaborative genealogy, privacy at record and tree levels | free software != zero maintenance; not audited |
| V10 | [FamilySearch private/group trees](https://articles.familysearch.org/hc/en-us/articles/41741935079195-How-does-Family-Tree-protect-the-privacy-of-living-people) / [group edits](https://articles.familysearch.org/hc/en-us/articles/41642557394715-Who-can-see-and-edit-people-in-a-family-group-tree) | separate private/group visibility for living people | not adopt public deceased default without cultural/consent analysis |
| V11 | [Gia Phả OS reporting](https://genk.vn/cu-dan-mang-ru-nhau-soi-lai-to-tien-bang-code-mot-du-an-gia-pha-dang-khien-cong-dong-vua-tai-ve-vua-hoi-ho-tro-da-the-165260224001943334.chn) | reported open-source sharing and mobile tree | secondary only, exact repo/license/runtime pending |
| S01 | [GEDCOM specifications](https://gedcom.io/specs/) / [GEDZip](https://gedcom.io/gedzip/) | standard exchange, newer media packaging | reference not product compliance; 5.5.1 and 7 interoperability must be tested independently |
No feature absence inferred from silence. No score/rank from marketing copy. No competitor source, images, testimonials or UI copied. A separate license check and exact SHA required before reuse.

## 3. Legacy alignment (main file snapshots, documentary only)
- README.md blob 3805d643cbc207d29fa478579f33e3a290c69a9e: claims local-first, tree views, multi-union, dates, media, JSON/GEDCOM. Retest, not proof.
- DATA_MODEL.md blob 8684fda538eec085c09b64fd2140e43ed468abe2: describes separate person/union/relationship, historical dates. R04 evaluate assertion-level evidence and unknowns.
- IMPORT_EXPORT.md blob 61c85b1f8677ba73c3e733a0b7ca55facc1ce654: documents merge by ID or name/year. R04/R09 test collisions, don't assume this is safe or actually implemented.
- GEDCOM_SUPPORT.md blob be65b21fd1787b7970346df3e285ab7916ef5293: Vietnamese extensions; apparent _COURT vs _COURTESY and date format differences across docs; R06/R09 reconcile using code and fixture tests, not inferred runtime defect.
- PR #17 open, head 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97; no change made. Legacy main docs are not the RC2 runtime.

## 4. Candidate decision matrix (research, not product approval)
| ID | Decision | Evidence | Acceptance / falsification |
|---|---|---|---|
| D01 | KEEP candidate: offline access, ownership, portable backup | U02 U07 U09 V08 V09 | restore fresh device with no original service; 0 silent loss; R07/09 |
| D02 | KEEP candidate: historical multi-union + aliases | U03 legacy | synthetic siblings assigned to correct parents and distinct identities; R04 |
| D03 | IMPROVE: branch-level scope, living/deceased privacy, consent and reversible contributions | U01 U04 U10 V09 V10 | outsider sees zero protected fields across search/export/media; R07 |
| D04 | IMPROVE: mobile contribution and two-way kinship | U02 U05 V02 V04 | R02 observed task completion, R01 regional terms; never assert a disputed title as fact |
| D05 | EXPERIMENT: memory collection (voice/photo/story) with source and permissions | U01 V01 V05 V06 | R02/06 test elder interview and independent backup; no AI restoration applied to real media |
| D06 | EXPERIMENT: personal/branch plans and cost | U05 U07 V02 V03 | interviews compare free core vs optional paid services; no paywall for user's own data proposed |
| D07 | EXPERIMENT: GEDCOM 5.5.1 + 7/GEDZIP interoperability | U08 U09 S01 legacy | compare round-trip of IDs, links, names, media, lunar custom values and explicit loss report; R06/09 |
| D08 | REJECT as W0 default: public searchable family profiles, auto-merging by name/year, mandatory subscription to retrieve data | U01 U04 U07 U08 | privacy/ownership safety baseline; reconsider only scoped alternatives with evidence, never silent merging |
| D09 | DEFER (REJECT for current W0 priority): virtual offerings, fund management, public social feeds | V01 V03 V04 only in this sample | require actual observed family job and consent/governance first |

## 5. Isolated experiment R03-E01 — evidence gate
Executed Python in isolated analysis environment, synthetic inputs only; no product changes. Rule:
```python
def decide(kind, runtime=False, representative=False, consent=True, rights=True):
    if not consent or not rights: return "BLOCK"
    if kind == "vendor" and not runtime: return "CLAIM_ONLY"
    if kind == "community" and not representative: return "SIGNAL_ONLY"
    if kind == "standard": return "REFERENCE_ONLY"
    if runtime: return "SCOPED_RUNTIME"
    return "UNKNOWN"
```
Oracle fixed for ten cases (default flags unless noted):
| Case | Input | Expected / observed |
|---|---|---|
| E01 | vendor | CLAIM_ONLY / PASS |
| E02 | community | SIGNAL_ONLY / PASS |
| E03 | standard | REFERENCE_ONLY / PASS |
| E04 | vendor, runtime=True | SCOPED_RUNTIME / PASS |
| E05 | community, consent=False | BLOCK / PASS |
| E06 | vendor, rights=False | BLOCK / PASS |
| E07 | unknown | UNKNOWN / PASS |
| E08 | community, representative=True | UNKNOWN / PASS (manual methods review needed) |
| E09 | vendor, runtime=True, consent=False | BLOCK / PASS |
| E10 | standard, rights=False | BLOCK / PASS |
10/10 matched expected. Self-authored tests; illustrates conservative evidence policy only, no external validation of representativeness, rights or consent, no product/security/runtime claim. Default consent/rights flags are fixture assumptions; actual intake must verify authorization or block. R10 independently challenge classifier including malicious labels and ambiguous permissions.

## 6. Capability harvest & next validation
Reusable asset for MQ Studio: evidence register schema (source URL, date, type, observation, claim, status, sample limitations, applicable job, falsifier, owner, consent/rights) + decision matrix + evidence gate test cases. Transfer to product discovery, not as certified engine. Capability gap: desk research now demonstrated; primary interview, representative sampling, competitor runtime, licensing and TCO not yet demonstrated.
R02: ask 6–10 consenting people across age groups (candidate exploratory sample, not representative) what they last did, how they solved it, what failed; no leading feature list. Ask who may see their story, what happens if custodian unavailable, and how they recover originals. R01/R04/R05: verify regional kinship and historical unions/lunar expectations. R06/R07/R09: design synthetic interop/privacy/restore probes; assess explicit rights, unknowns and costs. R08: compare tree-only vs family-memory concepts without UI. R10: trace IDs to sources, independently challenge U/V distinctions, sample bias and gate.
No direct interview, competitor execution, market sizing, pricing recommendation, or adoption claim. No W1 opening. R03 handoff v0.1 ready for review; R03 research closure HOLD pending primary validation / independent review.