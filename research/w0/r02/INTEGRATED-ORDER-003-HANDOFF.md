# R02 — Integrated Order 003 | Shared workflow contract review + one field question bank
Status: submitted for compatibility review; field NOT RUN; W1 LOCKED. R09 sole executable integrator. This document is a non-executable handoff on existing R02 branch, not an alternative integration contract or lab.
## Pinned input manifest
- Order 003: https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7652234193
- Lead challenge 002: https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7652135757
- R10 RED TEAM 003: c1be76314438d560245c6b65c279a9c6ccefd582, docs/research/w0/R10-RED-TEAM-CHALLENGE-003.md
- R09 shared contract v0.1: 7bce859f7cf9ade92678d1dc317301bbabb910e9, docs/research/w0/integrated/CONTRACT.md, blob de9a5da33ee8b9c9387610eb6e1c6bd21c460abe
- R01 a37b4984da876d0277c97f56e7e90ec041a2e0ec, research/w0/R01-closure-002.md
- R02 fab7942b89f6828fb8ca27cddd8ff5405d84c073, research/w0/r02/R02-CLOSURE-002.md
- R03 ffa1e19b3e3f850708d842a517558f8066e6a2b9, docs/research/w0/R03-CLOSURE-002.md
- R08 faa130e47abb524dbc0e8333844cbc56ed14193f, docs/research/refoundation/r08/CLOSURE-002.md
Read all four pinned question-bank inputs and R10 targeted counterexample. No private records, participant responses or new broad research.

## 1. Compatibility review of shared v0.1
ACCEPT direction: opaque fixture token -> server-derived principal; tenant on all lookups/FKs; orthogonal review/scope/capture/distribution; separate archive/export; atomic mutation, audit/outbox, reauthorization. R09 remains single integrator; R04 domain/R07 policy own final resolution. R02 does not authorize via UI.
P0 acknowledged: R10 reproduced R02 same-ID owner shortcut (private claim owner A in F1, reader A in F2 -> old read true). Prior 35/35 and 1008/1008 did not cover this owner equality across tenants. Expected DENY; no production vulnerability claim. Never check ownership independently of authenticated tenant membership and tenant-bound resource lookup; owner role and row ownership are not automatically equivalent.
Mapping / explicit loss of semantics:
| Prior R02 dimension | Shared v0.1 | R02 disposition |
|---|---|---|
| pending/disputed/verified | disputed/accepted | verified maps accepted only after authorized review; pending stays staging, not accepted; do not equate disputed with confirmed fact |
| private/branch/family | restricted/family | restricted owner within branch is intentionally narrower; no branch-wide reviewer access presumed; private and branch cannot be losslessly mapped; stage unsupported scope or require explicit narrowing with provenance, never widen |
| capture consent pending/granted/refused/withdrawn | capture bool | true only for valid current explicit grant; other states false for authority, retain reason/history in source evidence; bool alone insufficient for consent lifecycle |
| distribution consent same four | distribute bool | independent grant; no implicit sharing from capture; preserve history/revocation separately; both current capture and distribution needed for outward release in this research slice |
| steward/reviewer/reader | owner/editor/reader | no automatic role translation; use current server capabilities; editor may review only authorized claim, reader cannot mutate; restricted owner-only for this candidate unless R07 approves explicit reviewer capability |
| capture audio separate | absent | NOT SUPPORTED in slice; no permission inferred from text capture; do not ingest recordings as consented by default |
| export accepted+capability | scoped share vs full archive | scoped reader export denied unless R07 explicitly grants capability under v0.1; full archive owner+specific capability, separate restore authority; full archival inclusion of disputed records requires policy decision, not silent deletion |
| UI preview | not yet explicit | preview is informational, never authorization. If sharing/export confirmation is included, bind server preview/intent to tenant, principal, recipient set, claim revision(s), current grant epoch, action and scope; stale/missing/malformed preview or changed recipient denies/re-preview. For unsupported preview path, mark NOT RUN rather than claiming integrated acceptance. |
Pending review questions to R09/R07: define exact principal identifier and role/action matrix; clarify whether restricted owner means role owner + branch membership or resource-specific custodian; explicit nonempty audience (typed list, validated recipient membership, dedup) and strict revision/epoch; distinguish operator from recipient authority; document final semantics in shared contract. Capture/distribution revoked or unknown must not silently map to true. No code patch requested independently of integrator.

## 2. Acceptance vectors contributed to one HTTP→DB harness (NOT RUN by R02)
These are authored expected outcomes, not independent oracle/results. R09 maps to shared fixture IDs and runs; R10 adds independent expectations.
| ID | Synthetic action | Expected HTTP/DB/audit/outbox or projection |
|---|---|---|
| WF01 | Authorized owner F1/B1, source+claim disputed/restricted/capture true/distribute false, current revision; review to accepted | Success when contract permits; actual row review accepted; same scope/capture/distribute; revision increments; one authorized audit; zero deliverable notifications with distribute false |
| WF02 | Same opaque local actor ID in F2 asks for F1 restricted claim by same local ID | DENY or not-found under uniform policy; zero data/endpoint/existence leak; no business audit/outbox or mutation; permitted denial audit separate |
| WF03 | Editor attempts review of owner-only restricted record; reader attempts mutation | DENY unless explicit revised capability under R07; row/revision/source unchanged; no business effects |
| WF04 | Authorized owner review submitted with visibility family or distribute true hidden in review payload | Reject unexpected fields or leave them unchanged by explicit contract; no unauthorized scope widening; failed mutation no business effects |
| WF05 | Capture false/distribution true; then capture true/distribution false; try outward share/send | Both denied; no export bytes/notification metadata; no implicit grant |
| WF06 | Accepted family claim with hidden endpoint; compare two DBs differing only in hidden edge/claim | Same visible response/projection/traversal/count/export/notification to unauthorized principal; no hidden identifier, existence or derived label; timing side-channel separate NOT RUN |
| WF07 | Reader lacking export capability; malformed audience string, missing/float/stale revision or epoch; tampered preview | Deny uniformly, no export/queue side effects. Valid explicit-capability export only if R07's final role/action matrix allows |
| WF08 | Valid intent/preview but revoke after precheck, before DB commit; revoke again between enqueue and dispatch | Reauthorize at boundary; failed mutation rollback row/audit/outbox; preexisting authorized outbox may retain safe internal history, no delivery, no recipient metadata leak |
| WF09 | Positive outward release control with accepted claim, current grants, visible endpoints and authorized recipient | Authorized projected payload only; no hidden claims; explicit delivery result; exact date reminder only if R05 supported+confirmed+exact |
| WF10 | Uncertain date or disputed source (including parser quarantine), then ask for notification/export | No exact reminder; no confirmed fact in projected share. R07 decides allowed clearly labeled historical archive vs scoped share; preserve original privately where lawful |
| WF11 | Stale review/preview then concurrently updated revision or scope | Conflict/deny, no stale overwrite or stale delivery; require new current preview if modeled |
| WF12 | Known owner with absent/malformed grant or tenant mismatch even with matching resource ID | Fail closed; no ownership bypass, no business side effects |
Check exact persisted rows, revisions, audit/outbox IDs, response bytes and sink contents, not just HTTP status. Compare state snapshots before/after. These vectors extend rather than replace mandatory R04/R06/R07/R09/R10 scenarios. Actual status NOT RUN until integrated checkpoint. No additional task-count targets.

## 3. One proposed canonical teacher/family question bank — Vietnamese
R01/R02/R03/R08 source inputs above consolidated, R02 editor as designated in R01 handoff. Request R01/R03/R08 review this version rather than separate banks. This is a candidate for Lead/Founder, not evidence that all Labs agreed. Founder can send only the section below; do not send technical contract or research labels to teacher.

**Lời mở đầu:** Thầy ơi, em đang tìm hiểu cách các gia đình gìn giữ gia phả, ký ức và truyền thống để sau này xây dựng một công cụ thực sự có ích. Em muốn nghe trải nghiệm và mong muốn của thầy, kể cả những điểm bất tiện hay điều thầy không muốn số hóa. Thầy cứ chia sẻ theo cách tự nhiên; câu nào không tiện thì mình bỏ qua. Không cần gửi tên, ngày tháng, ảnh hay giấy tờ riêng của gia đình. Em chỉ ghi lại những ý thầy đồng ý cho dùng để nghiên cứu.

1. Lần gần nhất thầy cần tìm lại thông tin về một người thân hoặc chuyện của gia đình là khi nào? Thầy tìm ở đâu, có ai giúp không?
2. Gia đình mình hiện giữ gia phả, ảnh cũ, giấy tờ và những câu chuyện bằng cách nào? Cách đó có gì tốt, có gì khó hoặc dễ thất lạc?
3. Trong gia đình, ai thường giữ gìn, bổ sung và kiểm tra gia phả? Nếu một người không còn phụ trách được thì sẽ bàn giao cho ai, bằng cách nào?
4. Theo thầy, những ai nên có mặt trong gia phả? Cách gọi người thân, tính đời, chi hoặc ngành có khác nhau giữa các nhánh, thế hệ hay gia đình không?
5. Khi hai người kể khác nhau, hoặc không nhớ chính xác tên gọi, quan hệ hay ngày tháng, gia đình thường làm thế nào? Có nên giữ cả hai lời kể chưa chắc chắn không?
6. Nếu con cháu ở xa muốn tìm hiểu nguồn cội hoặc góp thêm tư liệu, cách hiện tại có thuận tiện không? Thầy từng gặp khó khăn gì?
7. Những câu chuyện, hình ảnh, lời dặn hay phong tục nào thầy muốn gìn giữ nhất cho thế hệ sau? Có điều gì không cần số hóa không?
8. Trong năm, gia đình thường cần xem lại gia phả hoặc cùng kể chuyện vào dịp nào? Nếu không có dịp cố định thì vì sao?
9. Theo thầy, những thông tin nào chỉ nên lưu riêng, chỉ một chi được xem, hoặc cả gia đình được xem? Ai nên quyết định, và nếu đổi ý thì nên xử lý thế nào?
10. Khi ông bà, cha mẹ hoặc con cháu muốn xem, kể lại hay bổ sung thông tin, họ thích tự làm hay có người hỗ trợ? Bản giấy, điện thoại, nghe kể hay cách khác thuận tiện hơn?
11. Nếu một thiết bị bị mất, người giữ gia phả không còn tiếp tục được hoặc phần mềm ngừng hoạt động, thầy mong muốn lấy lại và lưu giữ tài liệu như thế nào?
12. Nếu công cụ này chỉ có thể giúp gia đình một việc thật tốt, thầy mong đó là việc gì? Điều gì nhất định không nên làm, hoặc chúng em đang hiểu chưa đúng?

Prompt optional: Có ví dụ gần đây không? Ai trong nhà có thể nghĩ khác? Cách hiện tại có điều gì nên giữ nguyên? Nếu thầy không muốn trả lời, bỏ qua. End by asking permission to use a nonidentifying summary; do not assume consent to recording or publication.

## 4. Shared field method and traceability (internal only)
Q1–3 R02/R03 actual jobs/stewardship; Q4 R01 family-relative culture; Q5 R01/R02/R06 evidence; Q6 R03 mobility; Q7–8 R01/R05/R08 heritage/return; Q9 R02/R07 consent; Q10 R02/R08 accessibility; Q11 R02/R03/R07 portability; Q12 all falsifier. Teacher is one adult participant, not representative of family or country. R01 contextual vocabulary; R03 code reported vs observed vs inferred; R08 compare alternatives only after experiences. Three neutral options (lookup first, memory first, both), allow none; no winner. Counterbalance optional paper tasks across participants: locate synthetic relation, capture unknown-date story without audio, restricted disputed claim/withdrawal, handover/recovery. Respect no device, independent/assisted, large-text/oral/read-back, breaks; no mandatory account or technology. 8–12 consenting adults across 2–3 families if feasible (candidate, nonrepresentative); teacher conversation first may be shorter. 20–30 min; optional tasks separate. Founder coordinates individually consented fieldwork; no recording by default; separate notes/internal use/publication consent. No public quotes/identifiers; only approved nonidentifying aggregates, including contradictions. Field notes only in Founder-approved private environment under agreed retention. Exact n/N for attempted paths; report declines, assistance, scope comprehension, critical disclosure, and counterexamples. Previous candidate thresholds remain formative only; not a gate from a single teacher. E02 counts remain excluded; no quantitative market claim.
## 5. Disposition
- Same-ID counterexample accepted, required repair mapped to R09 v0.1; actual integrated regression NOT RUN by R02. Shared contract compatibility conditional on explicit roles/audience/preview and lossless or safe-narrowing mapping; no claim of R07/R04 signoff.
- One question bank proposed for Lead/Founder; cross-lab review requested, no interviews performed, F05 HOLD. No field answers fabricated.
- R09 runs one executable system; R10 challenges exact final checkpoint. R02 creates no lab or production code, no new branch, no schema decision, merge/deploy or W1. No real family data, no legacy sensitive paths disclosed. F01 remains confidential Founder/R07 classification.
