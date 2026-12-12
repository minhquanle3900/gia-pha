# R08 — W0 CLOSURE 002 | Product experience & heritage adoption
2026-12-12 | Internal closure submission / F05 field HOLD / W1 LOCKED
Authority: [Order 002](https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7652015533).
Delta only; inherit [R08 initial](https://github.com/minhquanle3900/gia-pha/blob/9ebb9ace2d334322df5cd6ca2a5267162661254e/docs/research/refoundation/R08-experience-storytelling-adoption.md). Preserve RC2.
Dependencies actually read: [R02](https://github.com/minhquanle3900/gia-pha/blob/600b31c180dff06c248ef5ff4746f7251704b341/research/w0/R02-family-workflows-accessibility.md), [R10 review](https://github.com/minhquanle3900/gia-pha/blob/0bfe92fb66ef2bbb259da484442120a54a30d831/docs/research/w0/R10-INDEPENDENT-REVIEW-002.md), [Lead acceptance](https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7651879669). R01/R03/R04/R06/R07/R09 initial handoff comments read; no claim of final cross-stream contract alignment.

## 1 Evidence correction
- E04 in initial R08 = R02 E02. Reopened [journal abstract](https://ctujournal.vn/index.php/ctujsvn/article/view/7945) 2026-12-12. English and Vietnamese abstracts differ in survey size and locality. Both describe family/community help. Keep only qualitative REPORTED signal; remove sample-size/location assertions from decisions, not resolved. No claim of genealogy demand.
- E06 pin [WCAG 2.2 Recommendation dated 12 Dec 2024](https://www.w3.org/TR/2024/REC-WCAG22-20241212/), retrieved through https://www.w3.org/TR/WCAG22/. Standard exists; no product conformance. W3C explicitly notes criteria do not address all needs.
- E01 source accessibility issue flagged by R10 (not independently resolved by R08); no decision depends solely on it. Other initial source claims inherit their limits. R03 demand vs vendor claim distinction; no firsthand field data.

## 2 Concept comparison — no winner
| Criterion | A Phả hệ tra cứu | B Kho ký ức sống | C Không gian di sản |
|---|---|---|---|
| Primary job | find and explain a relationship | capture/retrieve a story | move between family jobs |
| Entry material | person/relationship/source | story/source/optional link | same people+stories with two clear routes |
| Risk | graph confusion, data-entry burden | ambiguous identity, attribution, unstructured archive | cognitive overhead, broad backend/security scope |
| Falsifier | users fail orientation or prefer story entry | users cannot retrieve stories or prefer structured lookup | switching causes errors or neither extra route adds meaningful value |
| Shared obligations | consent, scope, review, accessibility, portable originals, no invented facts | same | same |
| W0 method | neutral verbal task cards | same content and tasks | only if dual job demand emerges; compare incremental complexity |
| Status | CANDIDATE | CANDIDATE | CANDIDATE |
Do not score user preference from synthetic policy tests. Compare A/B with identical synthetic data, counterbalance AB/BA; C is an alternative, not roadmap commitment. Neither age nor lineage determines entry choice. Non-goals inherited: public-by-default, compulsory religious rituals, forced app use, engagement streaks, AI-generated facts, paternal-only family model, automatic identity merge, polished UI, production schema, deployment. No recurring cost commitment.

## 3 Journey refinement / cross-layer contract (candidate only)
Receive → discover → capture → review → share → revisit → transfer, with optional branches (read-only, paper, defer, decline, revoke, correct). No forced sequence.
| Journey | visible outcome | backend/data dependency | fail-safe |
|---|---|---|---|
| Discover | explain relation or uncertainty | R01 contextual labels, R04 authorized graph paths | no hidden node/edge hints, no guessed relation |
| Capture | narrator and recorder separately, unknown date accepted | R06 source/original/draft, R05 raw date and precision | stop when consent refused; paper only if permitted |
| Review | competing claims retained, review badge for authorized actors only | R04 claim provenance, R07 orthogonal scope/consent | restricted review is not public review |
| Share/export | exact recipient, scope, version preview; qualified story not accepted fact | R07 deny-by-default, server-side recheck, archive manifest | deny stale approval, unknown role, unauthorized recipient |
| Revisit | optional verified occasion, no private content in notification | R05 verified calendar/occurrence; R07 recheck before delivery | defer uncertain date; revoke queued access |
| Transfer | authorized successor and recoverable archive | R07/R09 integrity, authenticated restore, transaction/migration | no replace on failed verification; no password sharing |
A/B/C must share these invariants. Never derive authorization from front-end badge. Printed or downloaded copies outside controlled system may be unrecoverable. Review status, visibility membership, consent by action/media/subject and revision are independent conceptual dimensions; no single enum or boolean "approved". Candidate lab below uses one synthetic claim and simplified consent; actual R04/R07 contracts supersede this toy.
Privacy UX: use uniform hidden outcome for unauthorized actor (no counts/title/thumbnail/path). Do not reveal existence through search, notifications, exports, logs, or graph edges; actual side-channel test not run. Preview version invalidated when content, consent or audience changes; transactional check at side effect boundary is R07/R09 dependency.

## 4 Actual isolated lab / F03 contribution
[Executable JS and embedded observed results](https://github.com/minhquanle3900/gia-pha/blob/c05921b9ff2c900b5bad463f0e00d748ebebd649/docs/research/refoundation/r08/closure-journey-lab.mjs).
Reproduce with Node: node docs/research/refoundation/r08/closure-journey-lab.mjs ; actual execution was isolated JS tool, not Node CLI or product runtime.
Expected/actual 22/22 matched. P01 qualified disputed read, P02 disputed review, P03 unauthorized reviewer hidden, P04 revoked hidden, P05 reader review denied, P06 unknown role hidden, P07 disputed as fact denied, P08 qualified scoped share eligible, P09 outside recipient denied, P10 no preview denied, P11 stale share denied, P12 revoked notification hidden, P13 disputed reminder denied, P14 accepted notice eligible, P15 out-of-scope export denied, P16 removed recipient export denied, P17 pending read qualified, P18 invalid status hidden, P19 unknown consent hidden, P20 accepted export eligible, P21 stale export denied, P22 unknown action denied.
Five deliberately faulty variants detected: ignore scope P03; ignore consent P04/P12/P19; unknown role P06; stale preview P11/P21; promote dispute P07/P13. These are negative controls, not observed production defects. A reviewer can review a disputed claim within authorized scope without widening audience: addresses R02 F15 from journey side. Not enough to close R10 F03: actual authorization, real multi-claim/media, cross-tenant identity, export serialization, notification queue concurrency, consent granularity, graph traversal, restore integrity NOT RUN. "eligible" is conceptual, not proof an action was performed. Role capability assumptions (including export) remain R07 decisions. Same author wrote cases/model, R10 independent challenge required. No maturity score.

## 5 Plain-Vietnamese question bank — send only after Founder coordination
Opening: "Chúng cháu muốn hiểu cách gia đình mình giữ gìn và truyền lại những câu chuyện, thông tin về người thân. Chưa có phương án phần mềm cố định. Thầy/cô, bác hoặc anh/chị có thể bỏ qua bất kỳ câu nào. Không cần nêu tên, ngày sinh hay tài liệu riêng."
1. Lần gần nhất gia đình cần tìm thông tin về người thân là lúc nào? Mọi người đã tìm bằng cách nào?
2. Hiện gia đình lưu gia phả, ảnh cũ và những câu chuyện ở đâu? Ai thường giữ và cập nhật?
3. Có điều gì về ông bà, tổ tiên mà mình muốn con cháu biết, nhưng hiện chưa lưu được không?
4. Khi có thêm thông tin mới hoặc hai người nhớ khác nhau, gia đình thường xử lý thế nào?
5. Nếu chỉ nhớ khoảng thời gian, biệt danh hoặc một phần câu chuyện, mình muốn lưu lại bằng cách nào?
6. Có điều gì chỉ nên để một số người xem, hoặc không nên ghi lại? Ai nên quyết định?
7. Khi cần góp thêm một câu chuyện hay sửa thông tin, mình muốn tự làm hay nhờ người thân? Vì sao?
8. Khi muốn xem lại thông tin, mình thích tìm theo một người, theo câu chuyện/ảnh, hay cách khác? Vì sao?
9. Trong năm, lúc nào mọi người thường muốn xem lại hoặc cùng kể chuyện gia đình? Có thể không có dịp cố định.
10. Nếu người đang giữ gia phả không thể tiếp tục phụ trách, mình muốn bàn giao bằng cách nào?
11. Điều gì khiến mình ngại hoặc không muốn sử dụng một công cụ lưu giữ gia đình?
12. Nếu chỉ giải quyết được một việc, mình mong công cụ giúp việc gì nhất? Việc gì nhất định không nên làm?
Prompts: "Có ví dụ gần đây không?", "Nếu làm theo cách khác thì sao?", "Có ai trong nhà nghĩ khác không?". Do not pitch A/B/C before initial answers. No pressure to reveal private events. For teacher ask as a family member/custodian, not proxy for all generations. Adults only in first round. Separate permission for interview, recording, internal sharing; stop on refusal. Keep identifying material in Founder-approved private environment only; public repo only nonidentifying findings and synthetic scenarios; avoid quotes that could re-identify.

## 6 Shared formative protocol (proposed, NOT RUN)
Align with R02 8–12 adults across 2–3 families; older/middle/younger adult generations, varying device confidence, nonusers, stewards/readers/contributors, including those outside direct paternal branch. 20–30 min interview; optional separate 10–15 min paper task session. Founder coordinates consent, participant recruitment and access. Same neutral synthetic content in both A/B cards, counterbalanced order, no polished UI. Four tasks: find and explain relationship; preserve uncertain story; review conflicting restricted claim and safely decline/share; explain handover after device loss. Record task ID, concept, order, attempted route (independent/assisted/no device), actual completion, assistance, wrong audience, uncertainty interpretation, refusal, reason, time, counterexample. Capture conflicting preferences, do not average them away. No identifying data on GitHub.
Success denominator: number of attempted eligible tasks per concept/route; independently completed vs assisted reported separately; refusals respected and not counted as failures unless system prevents refusal. Proposed thresholds, not estimates: 0 unauthorized sharing/forced consent/data loss; >=80% independent lookup among those attempting independent route; >=80% participants correctly explain recipient and uncertainty; assisted capture separately checked by read-back agreement. Report exact n/N, nonattempts and severe errors; small sample not statistically representative. No forced selection. Follow-up 30–90 days only with consent after product/pilot authorization: meaningful return at self-chosen event, contribution, successful transfer and reason not to return. No daily engagement target. No field interviews or sessions conducted.

## 7 Accessibility protocol (8 clusters, all runtime NOT RUN)
A01 contrast 1.4.3: 4.5:1 normal / 3:1 large; actual colors measure W2/W5.
A02 resize/reflow 1.4.4,1.4.10: 200% text, 320 CSS px where applicable; graph can require two dimensions, provide equivalent list/text; test all content reachable.
A03 keyboard/focus 2.1.1,2.4.7,2.4.11: no trap, focus visible/not entirely obscured; inspect actual controls.
A04 targets 2.5.8: 24×24 CSS px with exceptions, preferred larger 44×44; measure on mobile.
A05 forms 3.3.1,3.3.2,3.3.8: clear Vietnamese error/instructions, accessible authentication if used; no memory task without permitted alternatives.
A06 media 1.1.1,1.2.1: meaningful text alternatives, prerecorded audio-only alternative, uncertain transcription marked.
A07 semantics/status 4.1.2,4.1.3: screen-reader names/roles and status updates; NVDA/VoiceOver/TalkBack; plain-language read-back with people.
A08 inclusive route: no mandatory exact dates, paper/assisted/no-device path, explicit scope, interruption and recovery; W0 task cards with adults if consented, W5 runtime.
Pass requires actual task evidence, not checklist creation. Manual and assistive-technology checks complement automated scanning; WCAG AA conformance not claimed. W1 specification maps criteria; W2 prototype feedback; W5 independent runtime; W6 pilot accessibility. W0 paper testing remains NOT RUN.

## 8 Gate / transferable assets
- R08 internal deliverables: concept refinement, non-goals, journey contract, field questions, validation/accessibility method, executable lab DELIVERED for Lead review.
- F03: candidate journey contribution PASS narrow lab, integrated R02/R04/R07/R09 enforcement HOLD.
- F05: source conflict annotated; protocol ready; actual external formative research HOLD / NOT RUN. Founder coordination required. No field validation claim, no winner.
- Transfer to MQ Studio: separate workflow/visibility/consent, invalidate approvals on revision, negative-control evidence, compare concept jobs with common content, accessible task denominators. BE/Data/Security/Domain/Algorithm/Document Intelligence owners R04/R06/R07/R09 still own implementation-specific labs; no substitution or certification by R08.
- R10 review exact final commit with lab result, challenge field protocol, role export assumptions, notification and preview invalidation; Research Lead integrate into Blueprint V1. No family records read/added, no production edits, no merge/deploy, no UI commitment. Existing privacy inventory concern remains R07/Founder ownership; no disclosure of paths. W1 LOCKED; Founder decision required.
