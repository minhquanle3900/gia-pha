# R02 — Family workflows & intergenerational accessibility | W0 checkpoint 001
12 Dec 2026 | Issue #18 | Research candidate, HOLD field validation | no W1
Baseline main: 1cec38dc77ea46260fa0608c931b22e0b508d531. Read README and USER_GUIDE headings at baseline: documented PWA, tree, member editing, print, memorial, QR, duplicate detection, archives, import/export. REPORTED capabilities only, no runtime test; no legacy UI commitment. Gift Edition untouched. No real family records read or included.

## Evidence register (public sources, inspected 12 Dec 2026)
| ID | Source / finding | Evidence / limit | Application |
|---|---|---|---|
| E01 | https://www.mdpi.com/2076-0760/11/8/324 (2022), 1043 respondents 55+, recruited via HUST students/staff and family networks; habits, interface complexity, guidance and trust matter | REPORTED empirical, recruitment bias and general online services, not genealogy | assisted route, plain language, avoid mandatory account assumption |
| E02 | https://ctujournal.vn/index.php/ctujsvn/article/view/7945 rural older smartphone users: family/community assistance and willingness to learn | REPORTED; Vietnamese and English abstracts disagree on sample (135/138) and locality wording; do not pool or quote precise estimate until resolved | test intergenerational help without age stereotyping |
| E03 | https://www.archives.org.vn/gioi-thieu-tai-lieu-nghiep-vu/nguon-su-lieu-gia-pha.htm historical practice of preserving and reading family records, losses and unreliable reconstructed memory | REPORTED historical, not representative present-day survey | oral sources, provenance, unknowns, preserve paper routes |
| E04 | https://nhandan.vn/cau-noi-sum-hop-cac-dong-ho-viet-nam-post597572.html historical report on online family genealogy, a family coordinator, updates, invitations | REPORTED historical journalism, usage/scale claims not independently verified | compare stewardship and distributed contribution, not market size |
| E05 | https://link.springer.com/article/10.1007/s10502-022-09404-4 Danish questionnaire/focus groups: gather, enrich, manage, share, seek help | REPORTED empirical; Danish context not Vietnamese prevalence | recurring family-history workflow hypothesis |
| E06 | https://ohs.org.uk/for-family-historians/ oral interview restrictions, sensitive stories, joint intent | VERIFIED guidance exists, not Vietnamese legal advice | recording consent, separate publication consent, preservation |
| E07 | https://www.w3.org/TR/wcag/ and https://www.w3.org/WAI/older-users/ WCAG 2.2 and older users | VERIFIED standard/guidance, conformance not yet assessed | testable accessibility oracle, real user testing complementary |

No firsthand interviews/observations in this run; all local jobs and journeys below INFERRED/CANDIDATE, not actual observed family behaviors. Do not label supplied private materials as public evidence. Evidence conflict E02 forwarded for independent check.

## Actors / jobs
| Actor (role, not fixed age/gender) | Job / trigger | Success / likely friction |
|---|---|---|
| Memory holder | recount a relative/story when asked | meaning preserved, may decline; typing burden |
| Steward | prepare/update record for family gathering, correct disputed entry | can trace evidence, distribute duties; single-person dependency |
| Assisted recorder | help elder transcribe or scan | distinguish narrator from recorder, read back; accidental misattribution |
| Branch contributor | send additions or corrections remotely | proposal acknowledged; no global overwrite |
| Reader/descendant | recognize relatives, learn stories, find memorial information | understand without editing or specialist skills |
| Subject of record | decide what can be shared and correct mistakes | scope respected, consent withdrawn within controlled copies |
| Successor | inherit stewardship and archive | restore/export and responsibilities understood, no exclusive personal account trap |
| Event coordinator | prepare relevant family occasions | confirm dates and scope, no compulsory ritual assumptions |

Workflow map: trigger (gathering, discovery, birth/death, family inquiry) → ask/collect with consent → record claims with source + recorder → compare/verify or mark unknown/disputed → review with authorized people → share appropriate edition → correct/withdraw → export/restore and hand over → repeat. Not a mandatory sequence; reading and private preservation can stand alone.

## Failure journeys / synthetic tabletop cases
F01 elder without smartphone: assisted oral note with read-back; distinguish author/recorder.
F02 unknown date: preserve approximate/unknown, do not fabricate.
F03 conflicting testimony: parallel claims, review not overwrite.
F04 recording declined: ask separately about text; if text also declined stop.
F05 branch-only permission: restrict to approved audience, never wider by default.
F06 disconnect: draft recovery or paper fallback; disclose local persistence limits.
F07 steward unavailable/transition: authorized successor and export/restore check, no password sharing.
F08 reader only: read without edit; test low-vision and low-literacy variants.
F09 withdrawal: stop future controlled sharing, revoke links, explain printed/downloaded copies cannot be recalled.
F10 no device and no helper: defer safely or paper route, not force enrollment.
F11 same nickname: review identity, no automatic merge.
F12 refuses all recording: stop.
F13 routine uncomplicated contribution: capture.
F14 refusal plus conflict: stop, do not preserve unconsented testimony.
F15 conflict plus restricted scope: review AND retain restricted scope.
F16 no helper plus refusal: stop (refusal takes precedence).
Cross-stream: R04 handles identity invariants, R05 dates/rituals, R06 provenance, R07 privacy/authorization, R08 experience, R10 independent challenge.

## Isolated lab experiment (executed JS, no product code)
A = deliberately minimal direct-entry straw model with none of the special capabilities. B = hypothetical assisted/exception-aware model with all flags. This is a specification thought experiment with deterministic executable rules, not comparison with actual legacy app or empirical UX. Expected results were defined from scenarios before running. A is intentionally weak; do not interpret delta as market/product superiority. F13 ordinary case is sanity control. F15 tests compositional failure.
```js
const cases=[
["F01",["assisted"],"capture"],["F02",["unknown"],"capture"],
["F03",["conflict"],"review"],["F04",["noAudio"],"capture"],
["F05",["scope"],"restricted"],["F06",["offline"],"capture"],
["F07",["handover"],"handover"],["F08",["readOnly"],"view"],
["F09",["withdraw"],"restricted"],["F10",["assisted","noHelper"],"defer"],
["F11",["ambiguous"],"review"],["F12",["refusal"],"stop"],
["F13",[],"capture"],["F14",["refusal","conflict"],"stop"],
["F15",["scope","conflict"],"review+restricted"],["F16",["noHelper","refusal"],"stop"]];
const A=new Set(), B=new Set(cases.flatMap(c=>c[1]));
function run(flags,s){
 if(flags.includes("refusal"))return s.has("refusal")?"stop":"capture";
 if(flags.includes("noHelper"))return s.has("noHelper")?"defer":"blocked";
 if(flags.some(f=>!s.has(f)))return "blocked";
 if(flags.some(f=>["conflict","ambiguous"].includes(f)))return "review";
 if(flags.some(f=>["scope","withdraw"].includes(f)))return "restricted";
 if(flags.includes("handover"))return "handover";
 if(flags.includes("readOnly"))return "view";
 return "capture";
}
console.table(cases.map(([id,f,expected])=>({id,expected,A:run(f,A),B:run(f,B)})));
```
Executed in two batches F01–12 and F13–16. Results: A 1/16, B 15/16. F01–11 A blocked, B expected; F12 A capture/B stop; F13 both capture; F14 A capture/B stop; F15 A blocked/B review (FAIL expected review+restricted); F16 A capture/B stop. No human subjects, browser, storage, permission or usability runtime tested. F15 reveals single outcome field conflates review state with visibility; candidate design should carry orthogonal workflow/visibility/consent fields and independently test all combinations. R07/R04 to challenge. Do not certify capability or close W0 on this result.

## Field interview guide (not executed)
Proposed purposive sample 8–12 consenting adults across 2–3 families, different device confidence and living arrangements; include non-users, readers, contributors, stewards, women and people not in a direct paternal branch, without treating identity as fixed role. No minors in first round. Founder/family permission first, right to decline/stop; use synthetic tasks; ask separately for recording and internal sharing; no identifying notes in public repo. 20–30 minutes each, no leading product pitches.
1. Lần gần nhất gia đình cần tìm lại thông tin về một người thân là khi nào? Ai tìm, tìm ở đâu?
2. Khi có thêm người hoặc thông tin thay đổi, ai biết trước, ai ghi và ai kiểm tra?
3. Bác/anh/chị có thể kể một lần thông tin bị thiếu, nhầm, hoặc hai người nhớ khác nhau không? Không cần nêu tên.
4. Gia đình đang giữ tài liệu ở đâu? Nếu người giữ không còn phụ trách, chuyện gì xảy ra?
5. Khi cần chia sẻ cho người ở xa, thường dùng cách nào? Điều gì khó?
6. Có những điều nào chỉ muốn lưu riêng hoặc không muốn ghi lại? Ai nên quyết định?
7. Khi xem gia phả, điều gì có ích nhất? Điều gì ít quan tâm?
8. Nếu dùng điện thoại để xem hoặc góp thông tin, thao tác nào quen, thao tác nào cần người giúp?
9. Nếu có sai sót, muốn sửa và xác nhận bằng cách nào?
10. Nếu không dùng một ứng dụng, cách lưu giữ nào vẫn phù hợp?
Observe actual sequence with consent using synthetic example: finding relationship, narrating, correction, restricted share, recovering draft, exporting/handing off. Record actor code, task, steps, help, errors, outcome, non-identifying evidence, counterexample, confidence. Ask for negative cases and stop reasons. No fabricated responses. 
Proposed thresholds for subsequent approved testing: >=80% unassisted success for read/lookup tasks among participants attempting independent route; report n/N by segment; assisted capture evaluated separately with read-back agreement; zero unauthorized sharing, forced consent or silent data loss in scripted tests; record median time and help counts without asserting baseline. Small sample is formative, not statistical generalization. Include participants with no device, not merely app users.

## Accessibility acceptance candidates (for W1/QE, not conformance)
WCAG 2.2 AA: 1.4.3 contrast 4.5:1 normal text/3:1 large; 1.4.4 text resize 200%; 1.4.10 reflow at 320 CSS px where applicable (tree may require two-dimensional layout; provide equivalent text/list); 2.1.1 keyboard; 2.4.7 visible focus; 2.4.11 focus not obscured; 2.5.8 target size 24x24 CSS px subject to exceptions, aspirational 44x44; 3.3.1 error identification; 3.3.2 labels/instructions; 3.3.8 accessible authentication; 4.1.2 name/role/value; 4.1.3 status messages. Test screen reader, keyboard, zoom, plain Vietnamese, interruption/recovery; do not equate automated scans with actual older-user acceptance. Test printed/offline alternative.

## Decisions / capability transfer
KEEP learning from legacy print, PWA and search as documented only; IMPROVE assisted role and evidence workflows as hypotheses; EXPERIMENT direct vs assisted and print/share alternatives; REJECT forced universal account/automatic approval as defaults without evidence. No feature selection by R02. Capability gaps: field interview, mixed-method triangulation, accessible journey oracle, consent-by-stage, combined state modeling. Reusable assets: this evidence register, interview protocol, actor/JTBD table, 16 synthetic scenarios + executable tabletop oracle, accessibility acceptance checklist. LEARN/DISTILL complete initial pass; VALIDATE tabletop only; TRANSFER via issue; APPLY to future spec not authorized yet.
Privacy alert: public repository root listing includes two PDF names resembling family records. Content and real/synthetic status not inspected; R07/R09 should verify privately and assess exposure/history if necessary. No deletion or history rewriting in R02.
Gate: HOLD empirical validation, F15 RED, E02 source inconsistency, legacy runtime unverified. R10 challenge required; Founder decides W0 exit. No merge/deploy/schema/UI changes.
