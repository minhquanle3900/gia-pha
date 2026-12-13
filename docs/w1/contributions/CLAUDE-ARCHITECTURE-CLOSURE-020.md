# CỘI NGUỒN — ORDER 020 / CLAUDE SOLUTION ARCHITECTURE CLOSURE CONTRACT
## Proposed bounded correction to Master V1.2 for R10 Gate019 findings G19-01–07
13/12/2026 | Contributor: Claude (Solution Architect, contributing, NOT independent certifier, NOT Research Lead, NOT R10) | Status: **PROPOSED PATCH — NOT APPROVED, NOT INTEGRATED, NOT VERIFIED**. V1.1 normative / W1-R ACTIVE / W3 PAUSED / W4–W8 LOCKED. Docs-only. No product code, DDL, stack/vendor/provider choice, load run, real data, money, upload, push, merge or self-certification. All runtime and every oracle below: **NOT RUN**.

### Tóm tắt điều hành (cho Founder)
Tài liệu này là một bản vá kiến trúc chính xác cho 7 phát hiện của R10 Gate019 trên Master V1.2 (196444f6). Không đổi sáu trụ cột, không mở Lab, không chọn công nghệ. Nội dung chính:
1. **G19-01 (P0):** một ma trận đóng *vai trò nội dung × thao tác × quyền × giai đoạn* thay cho việc “thao tác chung” có thể tạo bình luận/sự kiện/danh mục. Vai trò nội dung bất biến; thao tác chung không bao giờ thay thế quyền chuyên biệt; sửa/hoàn tác/nhập/khôi phục không thể đi vòng. Quyền rút của chủ thể (A11.consent) luôn mở.
2. **G19-05 (P0):** bảng miền lỗi phân biệt “không mất commit đã xác nhận” (sự cố thường) với “RPO nội dung khi thảm họa”; mở rộng nhân chứng độc lập sang **dòng sổ quỹ** (số thứ tự + chuỗi băm). Khôi phục thảm họa: tài chính hoặc liên tục kiểm chứng được, hoặc **ĐÓNG BĂNG có ghi rõ khoảng trống** — không bịa dòng, không mất im lặng, không ghi trùng. Phản ví dụ seq10 (lưu trữ) / seq12 (hiện hành) được xử lý từng bước.
3. **G19-02/03/04/07/06:** ma trận phụ thuộc phát hành (L0 tắt / L1 nội bộ một phần / L2 phát hành đầy đủ), vòng đời media và hạn mức giải phóng đúng một lần; vòng đời nghi lễ có xác nhận độc lập, mời/RSVP gắn phiên bản lịch; vòng đời quỹ khép kín (không đảo ngược một bút toán đảo, không hoàn tiền sau đảo toàn phần, không chi trùng); oracle NET-A03 có phiên bản (đặt/gỡ, cấm toggle trên dây); mẫu số CAP tái lập được.
Những gì cần Founder quyết: liệt kê ở §13. Mọi thứ chưa được phê duyệt đều **mặc định TẮT (fail-closed)**.

---
## 0. Authority, exact evidence and boundaries
Assignment: [Order 020](https://github.com/minhquanle3900/gia-pha/blob/5a9cb225a5baefc93f809d5c41e43f0f3388af8e/docs/w1/CLAUDE-SOLUTION-ARCHITECT-RECONCILIATION-020.md) (commit 5a9cb225, blob 025fc7c4), issue #18 comment 7676022212 (read; latest comment at time of writing, 164 comments). Branch `docs/w1-claude-architecture-020` created from exact master **196444f6efc5d75ac68da37fb33fe363738aa944** (branch did not previously exist on origin; nothing overwritten). Only this file is added.

Every input below was exported from its exact commit and the **raw git blob hash recomputed from bytes** (`git hash-object`), not merely read from tree metadata. All pinned blobs match the Master §0 / Gate019 / Order020 manifests.
| Input | Commit | Recomputed blob | Match |
|---|---|---|---|
| Master V1.2 candidate | 196444f6 | ed314b48351c216e077044d6dbcbf1960c47eabb | ✓ |
| R10 Gate019 | ea90572f | a44c7a3dd84935be399dc1cdc0adaaf8e0b465a8 | ✓ |
| Frozen V1.1 | e667515d | 721387706b400b1dd2f6a924e241f03fb84888f7 | ✓ |
| R04 018-A | 620ca1b6 | 661da49484065d702177bde70a6e62bb8120555b | ✓ |
| R04 017 (D-F01–06) | 14632059 | 2104770d205c496b7801b3cf4848c0934cecdaf3 | read |
| R05 018-A | 5abab245 | ca77add56c7b981f802575d2216d14042cbb169d | ✓ |
| R06 017+§14 | 11441eb8 | f07eded31638b95474d207aa51cb0a24590b7a53 | ✓ |
| R07 018-A | cf0587c0 | 40172739a8f481a9217551b5ebe3b334431259a2 | ✓ |
| R09 017+§13 | 6cf07ddd | cd40155270aed87176a277972240003b793c85b0 | ✓ |
| R03 Atlas | 0d6bd1a2 | 7ba77187075a064e26c0368476638099a3b79e61 | ✓ |
| Lead018 / CAP | 82b0fd71 | cbf54e5c892937663be695aeaa2b5cb44223cdc3 | ✓ |
| 016-A (NET-A03 original) | in 196444f6 tree | 534dd881bb587749b068197592e594e74145ccaa | read |
| 018-A / 017-B | in 196444f6 tree | d498a9fb… / 45066dd2… | ✓ |

Line references `M<n>` = line *n* of Master V1.2 blob ed314b48 (159 lines). `V11:<n>` = V1.1 blob 72138770. Clause references to annexes use their own section numbers (R07 §1 = SEC-018-01; R09 §13.x; R06 §14.2; R04 018-A §3/§4; R05 018-A §1; R09 §6 FIN-T1–6).

**Boundaries kept:** six pillars unchanged; no CR20; no new Lab or research campaign; no new oracle *campaign* (vectors below are sub-cases of existing IDs: AT/NET/MED/CER/FND/FIN/CAP/KN); 74 additional oracles, RC2/A design inheritance, KN/CER/VIS/CAP, inherited gates preserved; four inherited technical P0 (I04-01/02/03/06) RED; F01/F02/F05 HOLD; community corpus/R2 ZIP+hash/IG01–10 UNKNOWN. No real family data was opened, copied or used as model input.

**Precedence of this patch:** when integrated by Research Lead, a clause here marked `PATCH-xx` replaces/augments the exact master line cited; everything else is explanatory. Where this patch and an owner annex differ, this patch proposes, the Lead decides, R10 rechecks. Any operation, cell or variant here that is not explicitly approved is **DISABLED**. Names marked ⟨NEW-NAME⟩ are proposals requiring R07 naming confirmation; until confirmed they are DISABLED and the fallback stated in the same section applies.

Status vocabulary used in matrices: **ENABLED@Sx** = enabled at phase Sx *only after* master approval + Founder phase approval; **DISABLED** = named, defined, OFF; **EXCLUDED** = structurally forbidden combination, always denied, never enable-able by configuration; **INTERNAL** = service-principal transition, not a public operation; **ALWAYS** = rights operation outside phase gating.

---
## 1. Architecture invariants shared by all corrections (no new architecture)
Retains D06 (M110–111) unchanged: server-authoritative modular monolith, one authoritative transactional store (engine per ADR02, not chosen), protected object custody, bounded workers, transactional outbox, independent recovery control plane (REC-02). The corrections below are expressed as invariants over that existing spine.
| ID | Invariant |
|---|---|
| AX-01 | **One dispatcher.** Every mutation enters through one Operation Registry lookup (§2.2). No route, worker, import, undo or restore path writes a business aggregate without a registry cell. |
| AX-02 | **Closed world.** A (operation, target kind, content role) triple not listed in the registry is denied. Absence of a row is a denial, never a default allow. |
| AX-03 | **Registry is versioned data.** `registryVersion` (monotonic integer) is stamped on every receipt, audit record and ContentRevision. Changing a cell's status is a governed release act, not a code path. |
| AX-04 | **Authority before data.** Check order is fixed (§2.3); a disabled/excluded/unknown operation produces no target lookup result, no revision, no receipt, no outbox, no sink; only sanitized denial audit. |
| AX-05 | **ACK means durable.** A COMMITTED receipt is returned only after the authoritative commit is durable on the authoritative store; for continuity-critical classes also after the independent witness append (§3.4). |
| AX-06 | **Restrictions are monotone across recovery.** No fault domain, restore or import can weaken an acknowledged restriction. |
| AX-07 | **No financial fiction.** In every fault domain, finance is either verifiably continuous or explicitly FROZEN with a recorded gap. No invented, replayed-as-new, duplicated or silently dropped postings. |
| AX-08 | **Release level is derived, not declared.** A context's release level is computed from its dependency closure (§4); marketing or UI copy cannot claim more. |
| AX-09 | **Desired-state commands on the wire.** Interaction state (reaction, RSVP) is mutated by set/remove with expected revision; no toggle semantics on the wire. |
| AX-10 | **Workers hold no authority.** A worker completes a job only by compare-and-set against the exact job/target/generation/lease it was issued; background completion never grants rights. |

---
## 2. G19-01 (P0-SPEC) — Closed operation authority matrix
### 2.1 Defect restated (clause references)
M82 `A03.draft.create/edit | edition.author | exact subtype` combined with M68 (“canonical content identity/revision includes … typed catalog/event/post/comment/chapter/KnowledgeItem roles”) lets a holder of `edition.author` choose a Comment/Event/Catalog subtype through the generic draft path, bypassing `interaction.comment` (M85), `observance.author` (M100) or `catalog.author` (V11:139). M105 keeps independent comment withdrawal OFF while V11:145 `A05.unpublish | publication.withdraw` is generic, so a withdraw holder could target a comment publication through the generic path. M76 states deny-by-default intent but the registry has no target-discriminator → required-operation map and no exclusions for correct/undo/import/restore. R07 §1 requires “no implicit grant via adjacent capability” but does not enumerate cells. Gate019 G19-01.

### 2.2 Normative correction — registry entry and closed content roles
`PATCH-01` (insert after M76): 
> **OPA-01 Operation Registry Entry (ORE).** Each enabled-able mutation is exactly one ORE: `{opId, targetKind, contentRole|—, requiredCapabilities (conjunction), extraConjuncts, allowedFromStates, effectWhitelist (aggregates the op may write), receipt, undoable:boolean, importable:boolean, phase, status, oracleIds}`. Status ∈ {ENABLED@Sx, DISABLED, EXCLUDED, INTERNAL, ALWAYS}. The registry is versioned (`registryVersion`) and is the only source of authority for dispatch.
> **OPA-02 Closed ContentRole.** `ContentIdentity.role` ∈ {HISTORY, MEMORY, KNOWLEDGE_ITEM, POST, CHAPTER, COMMENT, RESHARE_REF, CATALOG_DESCRIPTION, EVENT_DESCRIPTION}. The role is fixed at creation by the creating ORE and is immutable for the identity's lifetime; every ContentRevision repeats it; a payload that states a different role on edit/correct/import/restore is DENIED_ROLE_MUTATION with no effect. Genre/category/tag remain extensible metadata *inside* a role and never select authority.
> **OPA-03 Generic op scope.** `A03.draft.create` may create only roles {HISTORY, MEMORY, KNOWLEDGE_ITEM, POST}. All other roles are created only by their specialized ORE. `A03.draft.edit` on a role is permitted only through the cell for that role, which names its own capability (edition.author is never sufficient for CHAPTER, COMMENT, RESHARE_REF, CATALOG_DESCRIPTION or EVENT_DESCRIPTION).
> **OPA-04 Non-substitution.** Possession of a capability required by one cell never satisfies another cell. No alias, synonym, retired name or adjacent namespace is an alternate admission or intent key.

### 2.3 Dispatch algorithm (normative check order)
`PATCH-02` (append to M76):
> **OPA-05 Check order.** (1) authenticate trusted principal and session generation; (2) resolve `opId` in current `registryVersion`; unknown/retired/DISABLED → `DENIED_UNAVAILABLE` (uniform, before any target lookup); (3) resolve workspace and target under the actor's *read* authority; hidden or nonexistent → absent-equivalent; (4) read target `targetKind` and immutable `role` and select the cell (op, kind, role); no cell or EXCLUDED → `DENIED_OPERATION` (sanitized); (5) evaluate the cell's capability conjunction; (6) evaluate scope composition SC-01 (§2.5); (7) evaluate states, expected revisions and canonical intent digest (TX-02/TX-04); (8) open the transaction, re-check (5)–(7) on current committed state, write only aggregates in `effectWhitelist` + audit + receipt + internal outbox; (9) receipt carries `registryVersion` and cell id. Steps (2)–(7) failing write nothing except sanitized denial audit.

### 2.4 The matrix (content roles)
Lifecycle ops V1.1 A03.submit (proposal.submit), A04.review (proposal.review), A05.publish (publication.publish) are *role-bound*: each row below adds the role's author capability for submit and the role's phase status for every step (GX-06).
| Role | Operation | Capability conjunction (+ extra conjuncts) | Phase / status |
|---|---|---|---|
| HISTORY, MEMORY | A03.draft.create | edition.author + capture basis for narrator/subject/helper | ENABLED@S1 (= V1.1 A03.history/memory) |
| HISTORY, MEMORY | A03.draft.edit | edition.author + authorship or explicit co-author grant + expected rev | ENABLED@S1 |
| HISTORY, MEMORY | A03.submit | proposal.submit + edition.author + authorship | ENABLED@S1 |
| HISTORY, MEMORY | A04.review | proposal.review + reviewer ∉ revision authors | ENABLED@S1 |
| HISTORY, MEMORY | A05.publish | publication.publish + approved exact rev + all subject permissions | ENABLED@S1 |
| HISTORY, MEMORY | A05.unpublish | publication.withdraw (scoped) | ENABLED@S1 |
| HISTORY, MEMORY | A05.authorWithdraw | publication.withdraw.own + authorship of exact publication | DISABLED → ENABLED@S1 on approval |
| HISTORY, MEMORY | A05.correct | record.correct (creates proposal; no auto publish) | ENABLED@S1 |
| HISTORY, MEMORY | A03.media.link/replace/reorder/unlink | media.link + edition.author + draft state | ENABLED@S1b |
| KNOWLEDGE_ITEM | A03.draft.create/edit, submit | edition.author + rights status recorded; rights UNKNOWN blocks A05.publish for ordinary audience (DEC06) | DISABLED until DEC06 rights/corpus approval; then S1/S1b |
| KNOWLEDGE_ITEM | review/publish/unpublish/correct/media | as HISTORY + rights conjunct | as above |
| POST | A03.draft.create/edit, submit | edition.author + workspace network context enabled (CR16) — see NA-01 | DISABLED → ENABLED@S2 |
| POST | review/publish/unpublish/authorWithdraw/media | as HISTORY | DISABLED → S2 |
| CHAPTER | A03.continuation.create | narrative.continue + parent edition readable + parent publication current | DISABLED → S2 |
| CHAPTER | A03.draft.edit (typed cell) | **narrative.continue** + authorship + expected rev (edition.author insufficient) | DISABLED → S2 |
| CHAPTER | A03.submit / A04.review / A05.publish | proposal.submit + narrative.continue + authorship / proposal.review / publication.publish + parent still current | DISABLED → S2 |
| CHAPTER | A05.authorWithdraw / A05.unpublish | publication.withdraw.own / publication.withdraw | DISABLED → S2 |
| COMMENT | A03.comment.create | interaction.comment + parent Publication current, readable, not moderated-hidden + ancestor in same thread + depth ≤ policy bound | DISABLED → S2 |
| COMMENT | A03.comment.edit | interaction.comment + own authorship + expected rev | DISABLED → S2 |
| COMMENT | A03.submit / A04.review / A05.publish | proposal.submit + interaction.comment + own / proposal.review / publication.publish + parent current | DISABLED → S2 |
| COMMENT | A05.comment.withdraw ⟨name per R09 §13.2⟩ | interaction.comment.withdraw + own authorship | DISABLED (release dependency of CR16, §4) |
| COMMENT | A05.moderation.decide | interaction.moderate + independent of author + exact case | DISABLED → S2 |
| COMMENT | A03.media.* | media.link + interaction.comment + own draft | DISABLED → S2 (media S1b dependency) |
| COMMENT | A03.draft.create/edit, A05.unpublish, A05.authorWithdraw, A05.correct, A06.undo, import | — | **EXCLUDED** |
| RESHARE_REF | A03.reshare.create | interaction.reshare + source Publication current & readable by target audience | DISABLED → S2 |
| RESHARE_REF | submit/review/publish/authorWithdraw/unpublish | role-bound as POST, author cap = interaction.reshare | DISABLED → S2 |
| RESHARE_REF | A03.draft.*, A03.media.*, A05.correct, import | — | **EXCLUDED** (no copied media; reference only) |
| CATALOG_DESCRIPTION | A03.catalog / A03.link | catalog.author / catalog.link (V11:139) | ENABLED@S1 |
| CATALOG_DESCRIPTION | A03.submit/A04.review/A05.publish/unpublish/correct | proposal.submit + catalog.author / … as HISTORY | ENABLED@S1 |
| CATALOG_DESCRIPTION | A03.draft.create/edit | — | **EXCLUDED** |
| EVENT_DESCRIPTION | A09.record (V1.1 manual) / A09.event.propose | observance.author | A09.record ENABLED@S1; A09.event.propose per §5 |
| EVENT_DESCRIPTION | A03.draft.create/edit, A05.correct | — | **EXCLUDED** (revise via A09 ops only) |
| any role | A11.consent (subject withdrawal), verified rights request | consent.decide by subject/verified delegate | **ALWAYS** (from S0; can only reduce visibility) |

Non-content targets (closed list; each one ORE family):
| Target kind | Only permitted mutating ops | Status |
|---|---|---|
| REACTION | A05.reaction.set / A05.reaction.remove (§7) | DISABLED → S2 |
| COLLECTION | A03.collection.create/edit, A03.collection.item.link/unlink | DISABLED → S1 on DEC06 |
| FAMILY_EVENT, INVITATION, RSVP | §5 matrix only | §5 |
| UPLOAD_INTENT, SOURCE_OBJECT, MEDIA_LINK | §4.3 only; workers INTERNAL | S1b |
| FUND, ACCOUNT, VOUCHER, RESERVATION, LEDGER_TX, PERIOD, REPORT | §6 only | DISABLED (S2) |
| CONTACT, PERSON_LINK | A11.contact.*, A11.personLink.* (M98–99) | DISABLED → S2 |
| CASE (moderation) | A03.interaction.report/appeal, A05.moderation.decide | DISABLED → S2 |
| JOB | A10.enqueue/dispatch/cancel; claim/lease/admit/complete INTERNAL | DISABLED → S2 |
| PERSON, CLAIM, CONCLUSION, PUBLICATION, GRANT, CONSENT, ARCHIVE | V1.1 registry unchanged | per V1.1 |

### 2.5 Path exclusions and scope composition
`PATCH-03` (replace the sentence “No wildcard or silently routed synonym.” in M105 with):
> **GX-01** Closed world (AX-02). **GX-02** Non-substitution (OPA-04). **GX-03** Role immutability (OPA-02). **GX-04** Denials precede revision/intent processing (OPA-05). **GX-05** Retired names `A03.setReaction`, `A09.event.create/edit/rsvp`, `A03.reshare.request`, `A03.moderation.report/appeal`, `A02.worker.*` and `A10.worker.*` as public ops → `DENIED_UNAVAILABLE` before target resolution. **GX-06** Lifecycle ops re-evaluate the role's author capability (submit) and the role cell's phase status at every step: an ENABLED lifecycle op cannot advance content of a DISABLED role. **GX-07 Undo:** `A06.undo` executes the stored inverse *as its own ORE* under current capability, phase and versions; undoable set is closed: {A03.draft.edit, A03.comment.edit, A03.media.link/replace/reorder/unlink on a draft, A03.collection.item.link/unlink on a draft}; never publish/unpublish, consent, grant, moderation, reaction, RSVP, event state, any finance op, restore, contact/link activation. **GX-08 Import:** importable roles = {HISTORY, MEMORY, CATALOG_DESCRIPTION, KNOWLEDGE_ITEM when enabled} plus V1.1 person/claim proposals, all as private drafts; any other role, reaction, publication, RSVP, event state, ledger row, grant or consent in an import → quarantine + loss report, no effect. **GX-09 Restore:** every restored ContentIdentity/receipt must carry `registryVersion` + cell id; a record whose cell was EXCLUDED under its own `registryVersion`, or that lacks provenance, fails preflight (restore rejected or that record lawfully restricted per REC-02, never silently dropped or activated). Records created by a then-ENABLED cell that is DISABLED now are restored as data but projected per current phase status (read-disabled → absent except subject/rights requests). Restore never re-enables a cell or revives a publication/grant. **GX-10** Subject withdrawal and verified rights requests are ALWAYS available and outside role exclusions; they can only reduce exposure. **GX-11 Export:** A07 projections include only roles whose read is enabled in the current phase and current scope.

`PATCH-04` (append to M73, D04 authority policy):
> **SC-01 Scope composition.** effective(op,target) = cell capability conjunction ∧ workspace ∧ target scope ∧ ∀ parent p in the bounded parent chain (comment ancestor, chapter parent edition, reshare source, reaction publication): read(p) ∧ p's Publication binding current, not withdrawn, not moderated-hidden ∧ ∀ media link l in the resulting manifest: media.link ∧ source rights for this purpose ∧ source state ∈ {VERIFIED_STAGED→linking, LIVE} ∧ ∀ subject s referenced: capture/consent basis for purpose ∧ cell phase ENABLED ∧ current policy epoch. Evaluated at admission and re-evaluated inside the transaction.

### 2.6 Oracles (sub-vectors of existing IDs; NOT RUN)
| Vector | Expected observable | Existing IDs |
|---|---|---|
| G19-01.P1 | narrative author creates HISTORY draft via A03.draft.create; receipt has registryVersion/cell; no fact/publication | AT01/AT18 |
| G19-01.P2 | scoped commenter (S2 enabled) creates COMMENT via A03.comment.create only; review/publish separately | NET-A01/02, AT19 |
| G19-01.N1 | actor with edition.author, no interaction.comment, sends A03.draft.create role=COMMENT → DENIED_OPERATION; zero revision/receipt/outbox/visible effect; sanitized denial audit only | NET-A01, AT08 |
| G19-01.N2 | A03.draft.edit on existing COMMENT/EVENT_DESCRIPTION/CATALOG_DESCRIPTION → DENIED; edit payload with role change → DENIED_ROLE_MUTATION | NET-A02, AT18 |
| G19-01.N3 | publication.withdraw holder sends A05.unpublish on a COMMENT publication → DENIED; moderator path requires case | NET-A04/06 |
| G19-01.N4 | A05.publish of a COMMENT while COMMENT cells DISABLED → DENIED_UNAVAILABLE even with publication.publish | NET-A07 |
| G19-01.N5 | import file declares role COMMENT/REACTION/RSVP → quarantine + loss report; undo of A05.publish → no cell → DENIED; restore of record with forged cell id → preflight reject | AT02/AT03/AT11, MED-A08 |
| G19-01.N6 | retired alias A03.setReaction → DENIED_UNAVAILABLE with identical response for existing vs nonexistent target | AT05/AT22 |
| G19-01.P3 | subject withdrawal via A11.consent on COMMENT referencing subject while CR16 cells DISABLED → succeeds, projections invalidated | AT06/AT19, MED-A06 |
| G19-01.R1 | concurrent A03.comment.create and parent A05.unpublish: either comment committed before withdrawal (then hidden with parent) or denied; never visible on withdrawn parent | NET-A06, CAP-A05 |
| G19-01.R2 | registryVersion bump (cell disabled) concurrent with an in-flight admission: transaction re-check uses current registryVersion; stale admission denied | AT20, CER-A02/A04, MED-A01/A03/A06 |
Owner: R07 (capability names/eligibility), R04 (role enum, typed refs), R09 (dispatcher/transaction), Lead (single registry). Fail-closed: any cell not approved is DISABLED; any role not in OPA-02 is rejected. Release dependency: blocks S0 exit (dispatcher is S0 spine).

---
## 3. G19-05 (P0-SPEC) — Failure domains, ACK durability, disaster RPO and ledger continuity
### 3.1 Defect restated
M122 promises “at all tiers zero … lost acknowledged authorized commits”, while V11:172 Q03 allows content RPO (≤24h) to an older snapshot, and M74/M108 guarantee only an independent *restriction* witness. R09 §6 FIN-T6 requires coherent journal snapshot and “reject or explicit coherent reconciliation” but defines no watermark, proof or replay requirement. Result: archive journal seq10 can be internally balanced while acknowledged seq11 (expense) and seq12 (period close) are gone; nothing specifies whether finance may go live, and the two promises contradict. Gate019 G19-05.

### 3.2 Definitions
`PATCH-05` (insert before M108):
> **DUR-01 Acknowledged commit (ACK).** A mutation for which the authority issued COMMITTED (whether or not the response reached the client).
> **DUR-02 Fault envelope E1** = {FD-A API/process crash, FD-B worker crash or lease loss, FD-C client↔server network loss/lost response, FD-D authoritative store or host restart with durable storage intact}. **E2** = {FD-E authoritative data-plane loss/corruption with independent control plane intact (REC-02 D-R2), FD-F total primary loss including live grant ledger (D-R3), FD-G object-byte loss}. **FD-H** = independent witness unavailable while primary is live. **FD-I** = external provider failure (push).
> **DUR-03 Continuity classes.** C-SEC (restrictions: revoke, withdrawal, erasure, hold, link/contact revoke, moderation hide, notification-cancel epochs); C-FIN (every LedgerTransaction append, reservation settle/release, period close, reversal/refund consumption, voucher posting identity); C-CONTENT (content/revisions/collections/events/RSVP/reactions/comments/drafts/media links); C-BYTES (source and derived bytes); C-OPS (jobs, intents for non-finance ops, caches, indexes — rebuildable or invalidated).

### 3.3 Failure-domain promise matrix
`PATCH-06` (replace in M122 the sentence beginning “At all tiers zero unauthorized disclosure…” up to “…any correctness failure blocks.” with the text after this table):
| Fault domain | C-SEC | C-FIN | C-CONTENT | C-BYTES | C-OPS |
|---|---|---|---|---|---|
| FD-A/B/C/D (E1) | zero loss of ACK | zero loss of ACK | zero loss of ACK | zero loss of verified committed bytes | jobs re-leased under fence; intents per TX-04 |
| FD-E (D-R2) | never rolled back (witness) | continuous if CW proof+log, else **FROZEN_KNOWN_GAP** | rollback ≤ approved per-class content RPO; gap reported | restore from protected backup; missing → BYTES_UNAVAILABLE | invalidated; new generation |
| FD-F (D-R3) | never rolled back; missing witness → RECOVERY_UNAVAILABLE | as FD-E; witness missing → finance UNAVAILABLE | as FD-E, only if D-R3 proof present | as FD-E | invalidated |
| FD-G (bytes) | — | evidence bytes missing → affected voucher evidence UNAVAILABLE, ledger unchanged | link stays, rendered unavailable; no relink from client automatically | counted, reported | derivative rebuild only from surviving original |
| FD-H (witness down) | restriction-tightening commits **apply**, workspace enters recovery_locked for sensitive reads until witness catches up; widening commits refused | posting/reversal/close refused (`RETRYABLE_UNAVAILABLE`) | unaffected | unaffected | unaffected |
| FD-I (provider) | — | — | — | — | UNKNOWN reconcile; no blind resend |
> **DUR-04 Promise.** At all tiers: zero unauthorized disclosure; zero lost ACK within fault envelope E1; zero rollback of acknowledged restrictions in every fault domain; in every fault domain finance is either verifiably continuous to the last ACKed C-FIN commit or FROZEN with a recorded known gap — never invented, replayed as new, duplicated or silently dropped; zero corrupt references; zero revived revoked grants. E2 content loss is bounded by an approved per-class content RPO, is reported as KNOWN_CONTENT_GAP with its window, and is never counted as PASS. Zero-loss of C-CONTENT across E2 is **not** promised; it would require an independent durable commit log before ACK (ADR08 decision, FD-020-04), not inferred from backups.

### 3.4 Continuity witness (extension of D-R3 witness; no technology chosen)
`PATCH-07` (append to M74):
> **CW-01** The independent recovery control plane (REC-02) holds, per workspace, an append-only **SEC stream** (existing restriction witness) and a **FIN stream**. Each FIN stream record: `{workspaceId, finSeq (gapless monotonic per workspace ledger), ledgerTxId, class, originalRef?, periodCloseMarker?, postingIdentity (voucherId+rev), intentDigest, entryHash = H(canonical tx bytes), chainHash = H(prevChainHash ‖ entryHash)}`.
> **CW-02 Profiles.** **W-1 (minimum, mandatory before any finance release):** witness stores the record *without* tx payload (seq, ids, hashes, close markers). Detects any gap and proves archive prefix identity at close checkpoints; cannot replay. **W-2 (optional, Founder/ADR08):** witness additionally stores the encrypted canonical tx payload, allowing verified replay. Neither profile is a backup of content.
> **CW-03 Commit protocol for C-FIN and C-SEC.** (1) authoritative transaction commits durably; (2) witness append `(stream, seq, chainHash)` — idempotent on exact key; (3) only then COMMITTED is returned. Crash between (1) and (2): client sees UNKNOWN (TX-04); a reconciler appends the missing record from primary before any further C-FIN commit of that workspace (**next finance commit requires witnessHead == primaryHead**), bounding lag to one transaction. Witness-first ordering is forbidden (it would manufacture false gaps).
> **CW-04** Restriction-tightening C-SEC commits follow FD-H rule (apply + recovery_locked), never refused.

### 3.5 Recovery sequence (normative order)
`PATCH-08` (append to M108):
> **RS-01** classify disaster D-R1/2/3 (V11:169). **RS-02** obtain current SEC and FIN witness heads from the independent plane; missing/ambiguous SEC proof → RECOVERY_UNAVAILABLE (unchanged). **RS-03** stage archive in isolation; verify bytes/digests, schema, tenant, generation, graph, ledger internal balance. **RS-04** apply SEC restrictions monotonically to the staged state (suppress/restrict). **RS-05** for each workspace ledger compute archive head S and chain hash Hₛ; compare with witness head N (table below). **RS-06** for C-CONTENT compute snapshot time Tₛ vs incident Tᵢ; record KNOWN_CONTENT_GAP {Tₛ, Tᵢ, classes}. **RS-07** verify C-BYTES for every live link; missing → BYTES_UNAVAILABLE count. **RS-08** invalidate old generation sessions, admissions, upload intents, jobs, previews, cursors (V11:171). **RS-09** atomic activation of fresh generation with per-scope status {LIVE, FROZEN_KNOWN_GAP, UNAVAILABLE}. **RS-10** post-activation checks: next valid content edit, next valid finance post (only if FIN LIVE), current revocation, media hash read, statement totals at watermark. **RS-11** TX-04 status for an old-generation intent returns COMMITTED only if its effect and receipt are present in the activated generation (no new execution); otherwise EXPIRED with `generationChanged=true` — never COMMITTED for an effect lost in a known gap, even if the client saw COMMITTED before the disaster; affected stewards receive a generic in-app gap notice. **RS-12** report: elapsed RTO, content RPO per class, unavailable counts, frozen scopes — never aggregated as PASS.

| FIN comparison (RS-05) | W-2 segment S+1..N available and chain verifies, each tx re-validates invariants | Outcome |
|---|---|---|
| S = N and Hₛ = witness chainHash | — | FIN LIVE |
| S = N and hash differs | — | FIN UNAVAILABLE (integrity); no report, no posting |
| S < N | yes | **restoration replay** of seq S+1..N with original ledgerTxIds, posting identities, consumed reversal/refund markers and period close markers (not new intents, no new receipts beyond restoration audit) → re-verify chain = N → FIN LIVE |
| S < N | no (W-1, or segment invalid) | **FROZEN_KNOWN_GAP**: posting, approval-with-reservation, reversal, refund, reconcile, close, statement.issue DENIED; archive journal ≤S readable only as historical labelled “as of seq S, known gap of N−S transactions, last witnessed close = P”; no current balance/report projection; any period marked closed in witness stays closed |
| S > N | — | witness stale or forged → FIN UNAVAILABLE + security review |
| no FIN witness for a workspace that had finance enabled | — | FIN UNAVAILABLE |
> **RS-13 Gap resolution.** Leaving FROZEN_KNOWN_GAP requires a Founder-approved governance procedure (FD-020-05) in which distinct eligible actors re-enter missing real-world transactions as *new* vouchers with fresh evidence, each annotated `gapOf=(S,N)`; the original missing ledgerTxIds remain permanently recorded as missing. Until that procedure is approved, the scope stays frozen. No automatic reconciliation, no balancing entry, no fabricated row.

### 3.6 Counterexample walkthrough (Gate019 seq10 archive vs seq12 current)
State before loss: seq10 balanced; seq11 EXPENSE 300,000 ACKed (reservation settled, voucher V consumed); seq12 PERIOD_CLOSE(P) ACKed; witness head N=12, close marker P@12. Primary lost (FD-E). Archive S=10.
- **W-1:** RS-05 → S<N, no payload → FROZEN_KNOWN_GAP. The system knows P is closed (marker) so no posting into P is ever permitted; voucher V appears approved-not-posted in archive but its posting identity is recorded in the witness as consumed at seq11 → any attempt to post V again is denied (`POSTING_IDENTITY_CONSUMED_IN_GAP`) — prevents double post. No statement from seq10 is labelled current. Next valid finance edit = none until RS-13.
- **W-2:** segment 11..12 verifies → replay restores seq11 (expense, reservation SETTLED, V consumed) and seq12 (close P) → chain = 12 → FIN LIVE → RS-10 next valid post into the following open period succeeds; re-post of V denied (unique posting identity).
- **Negative controls:** old balanced snapshot presented with a forged close marker hash → S=N hash mismatch → UNAVAILABLE; worker or admission from old generation attempting post → denied by generation fence; missing witness → UNAVAILABLE; replay segment with altered amount → chain mismatch → FROZEN (not partial replay).

### 3.7 Restore sequence diagram
```mermaid
sequenceDiagram
  participant Op as Recovery operator (recovery.plan)
  participant Ap as Independent approver (recovery.approve)
  participant CP as Independent control plane (SEC+FIN witness)
  participant ST as Isolated staging
  participant AU as Authority (new generation)
  Op->>CP: RS-02 fetch SEC head, FIN heads (per workspace)
  CP-->>Op: heads + chain hashes (+W-2 segments if profile)
  Op->>ST: RS-03 load archive, verify bytes/graph/ledger balance
  ST->>ST: RS-04 apply SEC restrictions monotonically
  ST->>ST: RS-05 compare ledger S/Hs with FIN head N → LIVE | REPLAY | FROZEN | UNAVAILABLE
  ST->>ST: RS-06/07 content gap window, byte availability
  Op->>Ap: plan (fingerprint, scope statuses, gaps, expiry)
  Ap->>AU: A08.approveRecovery (no content read)
  Op->>AU: A08.activateRestore(plan) — re-verify heads at boundary
  AU->>AU: RS-08 invalidate old gen, RS-09 atomic activation
  AU-->>Op: receipt {generation, LIVE/FROZEN/UNAVAILABLE per scope, gap report}
  Op->>AU: RS-10 next valid mutation probes
```
### 3.8 Oracles, owner, decisions
| Vector | Expected | IDs |
|---|---|---|
| G19-05.P1 | crash after durable commit before response (FD-C/D): same-intent status COMMITTED, one effect | AT22, CAP-A06 |
| G19-05.P2 | W-2 replay to head, next valid post succeeds, statement at new watermark equals journal | FND12, FIN-A05, CAP-A07 |
| G19-05.N1 | seq10 archive vs head 12 under W-1 → FROZEN; no current report; re-post of V denied | FND12, AT21, CAP-A07 |
| G19-05.N2 | acknowledged revoke after snapshot; restore → revoke still effective | AT21, I04-03, ID-A07 |
| G19-05.N3 | witness unavailable (FD-H): revoke applies + recovery_locked; grant widening refused; finance post RETRYABLE_UNAVAILABLE, no receipt | AT20/AT21, CAP-A06 |
| G19-05.N4 | old-generation intent status after restore → EXPIRED+generationChanged, never COMMITTED | AT22, I04-06 |
| G19-05.N5 | archive head > witness head → UNAVAILABLE | AT13/AT21 |
| G19-05.R1 | crash between primary commit and witness append; reconciler appends; next post blocked until heads equal | CAP-A06, MED-A08 |
Owners: R09 (commit protocol, recovery sequence), R07 (witness trust/keys, recovery approvals), R04 (ledger seq/chain semantics), R06 (bytes inventory). Founder: FD-020-04 (W-1 vs W-2; zero-loss content log), FD-020-05 (gap procedure), per-class content RPO. Release dependency: W-1 is a precondition of any finance L1/L2 (§4); I04-03 remains RED. Fail-closed: unknown → UNAVAILABLE/FROZEN, never LIVE.

---
## 4. G19-02 (P1-SPEC) — Release dependency closure and media lifecycle
### 4.1 Release levels
`PATCH-09` (replace M146 first two sentences with):
> **REL-01 Release level** of a context ∈ {L0 OFF, L1 INTERNAL-PARTIAL (synthetic/internal only, never marketed, labelled partial in UI), L2 RELEASED-COMPLETE}. L2 iff every op, worker capability, policy and dependency in the context's closure (table REL-02) is approved and ENABLED, and every mandatory oracle has an independent W5 result. Otherwise the context is at most L1. A context at L1 may expose only the ops listed as its L1 subset. S0 mandatory trust/authority/transaction/recovery spine; S1 genealogy/heritage/manual events; S1b media lifecycle per released context; S2 network/chapters/assets/finance/contacts/advanced calendar/push. Release claims are computed from REL-02, not declared.

### 4.2 REL-02 Context → phase → mandatory closure
MEDIA-CORE = {A02.upload.admit/part/complete/cancel; INTERNAL media.validate; INTERNAL media.gc; INTERNAL expiry sweep (Q-MAINT); A03.media.link/replace/reorder/unlink; A01.media.view/download; quota reservation §4.3; A11.consent}. MEDIA-PREVIEW = MEDIA-CORE + INTERNAL media.derive (required wherever the UI shows thumbnail/preview/transcode).
| Context (CR) | Phase | Mandatory for L2 | L1 subset allowed now | Current disabled reason |
|---|---|---|---|---|
| Gia sử / Gia ký narrative (CR11/12/18) | S1 text, S1b media | V1.1 A03/A04/A05 lifecycle + MEDIA-PREVIEW for image/video, MEDIA-CORE for doc/audio + A05.unpublish + A11.consent | text-only drafts/review/publish | media workers not approved (M105) |
| Gia bảo catalog/exhibit (CR01/11/14/18) | S1/S1b | A02.stage, A03.catalog/link, lifecycle, MEDIA-PREVIEW, six-room collection views (COLLECTION ops) | catalog text + staged locator (V1.1) | workers; collection ops pending DEC06 |
| Knowledge + collections (KN, CR13) | S1/S1b | KNOWLEDGE_ITEM cells, COLLECTION ops, rights review, A01.collection.read | none until rights approved | DEC06 corpus/rights |
| Ceremony content (CR05/18) | S1 manual / S2 lifecycle | S1: A09.record+A04.review+A05.publish; S2: §5 full matrix + A10 gated | A09.record manual | §5 names pending |
| Family post (CR16/18) | S2 | POST cells, MEDIA-PREVIEW, A05.authorWithdraw, A05.unpublish, moderation family, A11.consent | none | S2 |
| Comment/reply (CR16/18) | S2 | COMMENT cells **incl. A05.comment.withdraw**, moderation family (report/appeal/decide), comment media within 25MB envelope, A11.consent, export rule (comments excluded from A07 unless C-EXPORT rule approved) | none (no author retraction ⇒ cannot even be L1-visible to others) | comment withdrawal OFF (M105) |
| Reaction (CR16) | S2 | §7 NET-A03@V1.2, publication binding, count projection policy | none | S2 |
| Continuation chapter (CR17/18) | S2 | CHAPTER cells, MEDIA-CORE, series ordering (NET-A08) | none | S2 |
| Reshare (CR16) | S2 | RESHARE_REF cells (reference only) | none | S2 |
| Funds/ledger (CR15) | S2 | §6 lifecycle + CW W-1 (§3.4) + chart/governance approval | synthetic fixture only (F-A) | DEC03, FD-020-03 |
| Contacts/person link (CR19) | S2 | A11.contact.*, A11.personLink.* | none | DEC05 |
| Books/reports export (CR08) | S2 | A07.report.export/book.export ⟨R09 §13.2⟩ with projection checkpoint + media.download conjunct | V1.1 A07.preview/share single item | export variants OFF (M105) |
| Push/reminders (CR06) | S2 | A10 with fence, provider ADR05, opt-in | in-app only after approval | F02, I04-06 RED |
| Import/export/restore (CR09) | S0/S1 | A02.stage, GX-08, REC-02, CW (if finance) | CSV/JSON/GEDCOM staging (V1.1) | — |
If MEDIA-CORE is incomplete, A02.upload.complete terminates at BYTES_COMPLETE, no link is possible, affected media contexts are L1 text-only, and quarantine/deny applies to any media payload.

### 4.3 Upload intent, staging and quota (single lifecycle)
`PATCH-10` (replace M107 first sentence “Media race: reserve bounded quota … unknown outcome reconcile.” with this clause and table):
> **MED-L1** UploadIntent states: ADMITTED → RECEIVING → BYTES_COMPLETE → VALIDATING → VERIFIED_STAGED | QUARANTINED; VERIFIED_STAGED → LINKED (consumed); any non-terminal non-LINKED → CANCELLED | EXPIRED. `BYTES_COMPLETE` (all parts durable, server-computed digest/length) is **not** verification; only a media.validate result moves to VERIFIED_STAGED. Only VERIFIED_STAGED can be linked. All transitions are CAS on `(intentId, intentVersion, generation)`.
| From → To | Trigger / actor | Guard | Effect | Quota reservation |
|---|---|---|---|---|
| ∅ → ADMITTED | A02.upload.admit (source.stage ∧ media.stage ∧ target capture) | per-actor/workspace concurrency and bytes within policy | intent + ticket (expiry, byte limit, target draft rev) | create **HELD** (declared upper bound) |
| ADMITTED/RECEIVING → RECEIVING | A02.upload.part | same intent, part index unique, cumulative ≤ limit | durable part | — |
| RECEIVING → BYTES_COMPLETE | A02.upload.complete | all parts, actual length ≤ limit, digest computed server-side, declared vs actual consistent | job enqueued (Q-MEDIA) | adjust HELD to actual (never above) |
| BYTES_COMPLETE → VALIDATING | INTERNAL media.validate claim | lease token, generation | lease | — |
| VALIDATING → VERIFIED_STAGED / QUARANTINED | INTERNAL media.validate complete | CAS intentVersion + lease current | validation receipt | QUARANTINED → **RELEASED** (bytes to platform quarantine pool) |
| VERIFIED_STAGED → LINKED | A03.media.link (in content commit) | SC-01, intent unconsumed, source LIVE, target draft rev | SourceObject LIVE + ContentMediaLink in same txn | HELD → **CONSUMED** (committed-bytes accounting) |
| non-terminal → CANCELLED | A02.upload.cancel (same actor or authorized) | state ∉ {LINKED, terminal} | ticket void; late parts/finalize/validate results discarded; bytes → GC candidate | → **RELEASED** |
| non-terminal → EXPIRED | trusted clock > expiry (evaluated lazily on any access; sweeper materializes) | — | as CANCELLED | → **RELEASED** |
| LINKED → (cancel) | A02.upload.cancel | — | `CONFLICT_ALREADY_CONSUMED`, no effect; removal only via A03.media.unlink on a draft or publication withdrawal | unchanged |
> **MED-L2 Release-once.** QuotaReservation `{id, intentId, bytes, state HELD|CONSUMED|RELEASED, version}`; only HELD may transition, by CAS; a second release/consume returns the existing terminal receipt with zero quota delta. Expiry does not depend on the GC worker being enabled.
> **MED-L3 Race outcomes.** cancel vs complete/validate: whichever CAS commits first wins; cancel-first ⇒ complete/validate results discarded; validate-first ⇒ VERIFIED_STAGED, later cancel → CANCELLED (bytes never linked, GC candidate). cancel vs link: link-first ⇒ cancel CONFLICT_ALREADY_CONSUMED; cancel-first ⇒ link DENIED_STAGE_UNAVAILABLE. Never a phantom “saved” attachment.
> **MED-L4 GC fence.** SourceObject: LIVE → GC_CANDIDATE (mark only) → PURGE_PENDING (txn verifies zero live links in any revision with valid binding/retention, zero non-terminal intents, zero holds, zero restore pins; issues monotonic fence token; tombstone forbids new links) → PURGED (verified delete of exact object version) | PURGE_UNKNOWN (reconcile; stays inaccessible). Link txn on GC_CANDIDATE atomically returns it to LIVE; on PURGE_PENDING/PURGED → DENIED_SOURCE_UNAVAILABLE. Object version keys never reused. Restore pins override GC.
> **MED-L5 Worker capability.** media.validate, media.derive, media.gc are service-principal capabilities scoped per job `{workspace, intentId|sourceVersion, generation, leaseToken, leaseExpiry, purpose}`; no general read; result accepted only by CAS (AX-10); derivative publish requires current policy epoch and source rights at commit.

### 4.4 Media attach / GC sequence
```mermaid
sequenceDiagram
  participant U as Author
  participant A as Authority (dispatcher+txn)
  participant O as Protected object store
  participant W as media.validate worker
  participant G as media.gc worker
  U->>A: A02.upload.admit (intent key)
  A-->>U: ticket, reservation HELD
  U->>O: parts (ticket-bound)
  U->>A: A02.upload.complete
  A->>O: verify durable length/digest
  A-->>U: BYTES_COMPLETE (not verified)
  W->>A: claim job (lease, generation)
  W->>O: bounded parse/scan of exact object version
  W->>A: complete CAS(intentVersion, lease) → VERIFIED_STAGED
  U->>A: A03.draft.edit + A03.media.link (expected draft rev)
  A->>A: txn: SC-01, intent unconsumed, source LIVE/GC_CANDIDATE→LIVE, new revision+manifest, reservation CONSUMED, audit, receipt
  A-->>U: COMMITTED (rev n+1)
  G->>A: claim candidate S, txn verifies zero refs/holds/pins → PURGE_PENDING + fence
  G->>O: delete exact version (fence token)
  G->>A: CAS fence → PURGED | PURGE_UNKNOWN
```
### 4.5 Oracles, owner, fallback
| Vector | Expected | IDs |
|---|---|---|
| G19-02.P1 | image+video staged, validated, linked, authorized range read; separate lawful unlink keeps shared original | MED-A01/A05, CAP-A04 |
| G19-02.N1 | validate worker disabled: complete → BYTES_COMPLETE, link denied, context reports L1 text-only | MED-A01/A02, KN-A03 |
| G19-02.N2 | cancel after VERIFIED_STAGED → released once; second cancel same/different key → no quota delta | MED-A10, CAP-A04 |
| G19-02.N3 | cancel after LINKED → CONFLICT_ALREADY_CONSUMED; original intact | MED-A05 |
| G19-02.N4 | GC vs concurrent link (both orders); stale GC worker from old generation cannot delete new object | MED-A05/A08, CAP-A04/A06 |
| G19-02.N5 | comments offered without A05.comment.withdraw → CR16 computed L0/L1, not advertised | NET-A02/A06, CAP-A07 |
| G19-02.R1 | expiry vs complete at boundary: trusted clock decides; one terminal state | MED-A10 |
Owners: R06 (media states), R09 (workers/queues), R07 (worker capability, comment withdrawal name), R04 (manifest), R03 (CR trace). Fallback: no worker/rights/cleanup ⇒ quarantine/deny media; S1 internal partial only; no CR18/CR16/CR08 release claim.

---
## 5. G19-03 (P1-SPEC) — Typed ceremony lifecycle, invitation and RSVP
### 5.1 Defect restated
M100–101 define A09.event.propose, A03.rsvp.set, A05.event.cancel only. M69 lists draft→proposed→confirmed/rescheduled/cancelled/completed, but no ORE confirms, reschedules, completes, issues or withdraws event invitations; A04.review/activate (V11:141–142) target claims/editions/conclusions, A11.invite (V11:152) is governance. Gate019 G19-03; R04 018-A §3; R05 018-A §1.

### 5.2 Normative state machine
`PATCH-11` (replace M100–101 rows with the following and append EVT clauses after M69):
> **EVT-01** FamilyEvent states: DRAFT, PROPOSED, CONFIRMED, RESCHEDULE_PROPOSED, COMPLETED, CANCELLED. `eventRev` increments on every change; `scheduleRev` increments only when a schedule is confirmed. “Rescheduled” in M69 = CONFIRMED with scheduleRev > 1. Publication of event description is the separate PUB axis (A05.publish/unpublish).
| Transition | Operation | Capability / actor rule | Guard | Effect whitelist | Receipt |
|---|---|---|---|---|---|
| ∅ → DRAFT; DRAFT → DRAFT | A09.event.propose | observance.author | absent-create or expected eventRev | FamilyEvent+EventRevision (+EVENT_DESCRIPTION revision) | event rev |
| DRAFT → PROPOSED | A03.submit (targetKind FAMILY_EVENT) | proposal.submit + observance.author + author of revision | expected eventRev | event state | event rev |
| PROPOSED → PROPOSED (revise) | A09.event.propose | observance.author | expected eventRev; pending confirm on old rev fails CAS | event | event rev |
| PROPOSED → CONFIRMED / → DRAFT (reject) | A04.event.confirm ⟨NEW-NAME⟩ outcome CONFIRM/REJECT | event.confirm ⟨NEW-NAME⟩; actor ∉ authors of the proposed revision | expected eventRev; proposed schedule complete enough (date known; time optional) | state, confirmedSchedule, scheduleRev=1 | event rev, scheduleRev |
| CONFIRMED → RESCHEDULE_PROPOSED | A09.event.propose (new schedule) | observance.author | expected eventRev | proposedSchedule; confirmed schedule remains effective | event rev |
| RESCHEDULE_PROPOSED → CONFIRMED | A04.event.confirm CONFIRM / REJECT | event.confirm; actor ∉ authors of reschedule revision | expected eventRev | CONFIRM: scheduleRev+1, invitations of prior scheduleRev → STALE, jobs fenced; REJECT: proposal discarded, scheduleRev unchanged | event rev, scheduleRev |
| CONFIRMED → COMPLETED | A05.event.complete ⟨NEW-NAME⟩ | event.complete ⟨NEW-NAME⟩; actor ≠ sole author when another eligible actor exists (FD-020-02) | trusted server date ≥ confirmed start date | state; RSVPs frozen; optional attendance note (private) | event rev |
| any non-terminal → CANCELLED | A05.event.cancel | event.cancel (organizer or eligible) | expected eventRev | state; invitations VOID; jobs fenced | event rev |
| COMPLETED/CANCELLED | A09.event.propose (description-only fields) | observance.author | expected eventRev; schedule fields immutable | description revision | event rev |
> **EVT-02 Structural non-effects.** No event op's effect whitelist contains Claim, Conclusion, Union, RitualRule/recurrence, LedgerTransaction/Voucher/Reservation, Grant/Membership or Publication. Wedding/funeral never activates marriage/death facts; one-time events never create recurrence; memorial needs a separate RitualRule (R05); cancellation never posts or reverses money.

### 5.3 Invitation and RSVP
`PATCH-12` (append after EVT-02):
> **INV-01** `A05.event.invite.issue` / `A05.event.invite.withdraw` ⟨NEW-NAME⟩, capability `event.invite` ⟨NEW-NAME⟩ (organizer or delegate with explicit grant). Guard: event CONFIRMED; recipient is an existing active member principal of the workspace within the event audience scope (no external invitation, no membership/grant creation, distinct from A11.invite). Invitation `{invitationId, eventId, scheduleRev, principalId, state ACTIVE|STALE|VOID|WITHDRAWN, rev}`, unique active per (eventId, scheduleRev, principalId). Invitation grants only an event-scoped projection read (venue/guest details private unless the event audience policy allows).
> **RSVP-01** `A03.rsvp.set` (event.rsvp.own): actor = invitation.principalId; invitation ACTIVE ∧ invitation.scheduleRev = event.scheduleRev ∧ event CONFIRMED. Desired-state command `{desired ∈ ACCEPTED|DECLINED|TENTATIVE|WITHDRAWN, expectedRsvpRev|absent}` with the same NO_CHANGE/CONFLICT/apply semantics as §7 RXN-02. Delegated RSVP DISABLED. RSVP is never attendance, membership, grant, donation or consent.
> **JOB-EVT-01** Notification jobs for events bind `{eventId, eventRev, scheduleRev, invitationId, invitationRev, recipient, policyEpoch, generation}`; at dispatch admission any mismatch with current → SUPPRESSED_STALE, zero transport calls. Reschedule/cancel/withdraw does not auto-create replacement jobs.
> **FB-03 Fallback.** If event.confirm/event.complete/event.invite are not approved, all FamilyEvent advanced ops are DISABLED and S1 keeps V1.1 A09.record manual observance with A04.review + A05.publish only; no invitations, RSVP or sending.

### 5.4 Oracles, owner
| Vector | Expected | IDs |
|---|---|---|
| G19-03.P1 | organizer proposes one-time funeral; distinct actor confirms; invited member RSVPs ACCEPTED | CER-A01/A03, AT10 |
| G19-03.N1 | proposer attempts A04.event.confirm on own proposal → DENIED; no state change | CER-A02, AT18 |
| G19-03.N2 | non-invited member A03.rsvp.set → absent-equivalent; RSVP on STALE invitation → DENIED | CER-A03, AT19 |
| G19-03.N3 | reschedule confirmed; job bound to old scheduleRev → SUPPRESSED_STALE, no sink | CER-A07, CAP-A05/A06 |
| G19-03.N4 | confirm/complete of wedding/funeral: zero Claim/Conclusion/recurrence/journal writes (before/after diff) | CER-A02/A05, AT01 |
| G19-03.R1 | cancel vs confirm concurrently: one wins by eventRev CAS; if cancel wins confirm CONFLICT | CER-A07 |
Owners: R05 (temporal/lifecycle), R07 (names, eligibility), R04 (aggregate), R09 (fence), R02 (journey). Founder: FD-020-02 (independent confirmation/completion; single-steward behaviour).

---
## 6. G19-04 (P1-SPEC) — Closed financial lifecycle
### 6.1 Defect restated
M70 and R04 018-A §4 define templates, refunds bounded by original, full reversal once, no reopen; R09 §6 FIN-T3 and §13.4 define serialization. Missing: allowed original classes for reversal, reversal/refund lineage terminality, explicit ban on reversing a reversal, bootstrap of fund/purpose/account/chart/opening/reservation, and duplicate-voucher across new intent keys. Gate019 G19-04.

### 6.2 Bootstrap
`PATCH-13` (insert after M70):
> **FIN-B0 Default (F-A).** Product finance scope is DISABLED. Fund, FundPurpose, LedgerAccount and ChartVersion exist only as a **preprovisioned synthetic fixture** installed by test-environment configuration for W3/W5 synthetic runs; no product command creates them; FND/FIN oracles run against the fixture.
> **FIN-B1 Governed bootstrap (F-B, Founder FD-020-03).** ChartVersion is an approved, versioned policy object (account classes + allowed templates), installed by governed release, not user CRUD; any posting requires an active ChartVersion. `A03.fund.propose`/`A04.fund.approve` ⟨NEW-NAME⟩ (finance.fund.propose / finance.fund.approve, distinct actors) create Fund+Purpose revision DRAFT→ACTIVE; `A03.account.propose`/`A04.account.approve` ⟨NEW-NAME⟩ likewise for a recorded cash/bank account. Purpose change = new fund revision requiring approval, never retroactive to posted lines. Fund close, merge, cross-fund transfer: OFF. Opening balance = one OPENING posting per (fund, account), unique, evidenced and approved.

### 6.3 Transaction classes and lineage
`PATCH-14` (replace in M70 the sentence beginning “Vendor refund Dr cash Cr expense…” through “…Refund operation stays disabled until registry approved.” with):
| Class | Template (Dr / Cr) | Needs voucher + approval | Reservation | Reversal-eligible original? | Refund-eligible original? | Status |
|---|---|---|---|---|---|---|
| OPENING | cash/bank / opening-equity(fund) | yes | no | **no** (correction requires adjustment policy, OFF) | no | DISABLED (S2) |
| RECEIPT | cash/bank / contribution | yes | no | yes | donor refund (OFF) | DISABLED (S2) |
| EXPENSE | expense / cash/bank | yes | HELD at approval, SETTLED at post | yes | vendor refund (OFF) | DISABLED (S2) |
| TRANSFER_SAME_FUND | dest cash/bank / origin cash/bank | yes | HELD on origin account | yes | no | DISABLED (S2) |
| REVERSAL | exact inverse of original | yes (finance.reverse; approver ∉ original's proposer) | — | **never** (terminal) | **never** | DISABLED (S2) |
| REFUND_VENDOR / REFUND_DONOR | per M70 | yes | — | never | never | **OFF** |
| CROSS_FUND, ADJUSTMENT(closed period), REOPEN | — | — | — | — | — | **OFF** |
> **FIN-L1 Lineage.** Each reversal/refund-eligible original O has `lineage ∈ {OPEN, PARTIALLY_REFUNDED, FULLY_REFUNDED, REVERSED}` and `refundedTotal`. Reverse(O) requires lineage = OPEN ∧ refundedTotal = 0 ∧ O.class reversal-eligible; sets REVERSED (terminal) through a unique ReversalLink(originalTxId). Refund(O, a) (when enabled) requires lineage ∈ {OPEN, PARTIALLY_REFUNDED} ∧ refundedTotal + a ≤ O.eligibleAmount; sets PARTIALLY/FULLY_REFUNDED. REVERSED blocks refund; any refund blocks reversal (no netting rule approved). REVERSAL and REFUND transactions are never targets. Symmetric and deterministic; checked inside the serialized boundary.
> **FIN-L2 Redo.** “Undoing” a reversal is impossible; a corrected real-world transaction is a **new original** (new voucher, approval, posting identity) referencing `supersedes=O` for audit.
> **FIN-L3 Evidence and posting uniqueness.** Posting identity = voucherId; at most one posting per voucher ever (independent of intent key). An evidence item `(workspace, evidenceSourceId, evidenceLocator)` may back at most one *effective* (lineage ≠ REVERSED) original of the same class; re-use is allowed only after the prior original is REVERSED. Prevents duplicate vouchers across new keys while allowing correction.
> **FIN-L4 Reservation.** A04.voucher.approve for EXPENSE/TRANSFER creates Reservation `{voucherId, voucherRev, fundId, accountId, amount, HELD|SETTLED|RELEASED}` only if `fundAvailable = fundBalance − ΣHELD(fund) ≥ amount` **and** `accountAvailable = accountCash − ΣHELD(account) ≥ amount`. A05.journal.post settles HELD→SETTLED in the same transaction as the journal append (net available unchanged ⇒ no double subtraction). Voucher cancellation/expiry releases HELD→RELEASED once (CAS). Posting EXPENSE/TRANSFER without a HELD reservation of the exact voucherRev is denied.
> **FIN-L5 Exact integer VND.** Amount is a JSON integer token, 1 ≤ amount ≤ AMOUNT_MAX (policy value pending Founder; proposal 10¹² per line); floats (incl. 1.0), exponents, strings, booleans, zero, negatives rejected; all sums computed with overflow checks before commit.
> **FIN-L6 Serialized boundary and lock order.** policy epoch (shared) → period (shared for post; exclusive for close) → fund(s) ascending id → account(s) ascending id → voucher → original lineage (reverse/refund) → intent. Isolation must exclude write skew for these predicates (serializable or proven explicit lock protocol, ADR02). Close takes exclusive period lock and requires zero unresolved reconciliation differences (materiality policy pending ⇒ any difference blocks).

### 6.4 Counterexamples (expected outcomes; NOT RUN)
| Case | Expected |
|---|---|
| O RECEIPT 1,000,000; R = REVERSAL(O); then REVERSAL(R) with new intent key | DENIED_NOT_ELIGIBLE (REVERSAL never target); no journal |
| O reversed; later refund 300,000 against O | DENIED (lineage REVERSED) — refund also OFF |
| O partially refunded 300,000 (if enabled); then full reversal | DENIED (refundedTotal > 0) |
| Fund 100 available; two EXPENSE approvals 80 and 80 concurrently | exactly one HELD; other INSUFFICIENT_AVAILABLE; post of the denied voucher impossible |
| Fund restriction 500 but recorded cash account 50; expense 80 | DENIED (accountAvailable) |
| Same evidence receipt used for second effective RECEIPT voucher with new key | DENIED_DUPLICATE_EVIDENCE |
| Voucher V posted; retry with new intent key | DENIED_POSTING_IDENTITY_CONSUMED (same key → original receipt) |
| HELD 80 then post: available | unchanged at post (subtracted once at approval) |
| Post into closed period | DENIED; reversal of closed-period original posts in current open period with reference |
| Amount 100000.0 or "100000" | DENIED_INVALID_AMOUNT |
### 6.5 Oracles, owner, decisions
Map: FND03–08/10–12, FIN-A01–08, CAP-A03/A07; vectors G19-04.P1 (legitimate expense reversal once), P2 (open-period correction of closed-period original by reversal + new original), N1–N8 = table above, R1 (approve vs approve), R2 (post vs close), R3 (cancel vs post on same voucherRev). Owners: R04 (templates, lineage), R07 (capabilities, segregation), R09 (boundary, locks), Founder + accounting/legal (chart, thresholds, quorum, AMOUNT_MAX, F-A/F-B). OFF until approved: refunds, cross-fund, reopen, overdraft, adjustment policy, single-steward posting. No real money at any stage.

---
## 7. G19-07 (P1-SPEC) — Versioned NET-A03 oracle
### 7.1 Defect restated
016-A line 16 and R03 Atlas row NET-A03 say “one reaction per actor-target, toggle/dedupe”; M84, R04 018-A §4, R07 §1 require set/remove, no toggle; M124 says “exact original definitions … no redefinition”. Gate019 G19-07.

### 7.2 Normative versioning
`PATCH-15` (append to M124):
> **ORV-01 Oracle versioning.** An oracle ID may carry versioned definitions `ID@version`; the historical definition is preserved verbatim with provenance and is not executed as normative when superseded; no historical PASS is claimed or transferred (NET-A03 was never run). **NET-A03@016A** (provenance: 016-A blob 534dd881, Atlas 7ba77187): “one reaction per actor-target, toggle/dedupe” — retained as history. **NET-A03@V1.2** (normative after approval): (a) wire ops only `A05.reaction.set{type, expectedRev|absent}` and `A05.reaction.remove{expectedRev}`; (b) target = exact Publication ID + publication binding revision; unique active (actor, publicationId, bindingRev); (c) RXN-02 semantics; (d) any toggle op on the wire is DENIED_UNAVAILABLE with zero effect; (e) a UI toggle is a client affordance that reads current state and issues set or remove with expected revision; (f) new publication binding inherits no reactions; (g) parent withdrawn/hidden/moderated → reactions not projected, set/remove absent-equivalent.
> **RXN-02** If current state already equals desired → `NO_CHANGE` receipt with current rev (no new revision); else if expectedRev ≠ current rev → `CONFLICT`; else apply → new rev. Same intent key + same digest → original receipt; same key + different digest → CONFLICT.
| Vector | Expected |
|---|---|
| NET-A03@V1.2.P1 | set LIKE (absent) → rev1, count projection +1 for authorized readers |
| .P2 | response lost; retry same key → same receipt rev1, one row |
| .P3 | second device, new key, set LIKE expected absent → NO_CHANGE rev1 (converges; toggle would have removed) |
| .P4 | UI toggle off → remove(expectedRev=1) → rev2 removed |
| .N1 | wire `toggle`/`A03.setReaction` → DENIED_UNAVAILABLE, no row change |
| .N2 | set HEART with stale expectedRev while current LIKE rev3 → CONFLICT |
| .N3 | same key, changed type → CONFLICT (digest) |
| .N4 | reaction on withdrawn/hidden publication → absent-equivalent; old reaction not revealed via new edition |
| .N5 | revoked interaction.react → DENIED |
| .R1 | two concurrent set LIKE (different keys) → one row; other NO_CHANGE |
| .R2 | set vs publication withdraw → never visible after withdraw |
### 7.3 Reaction / revoke sequence
```mermaid
sequenceDiagram
  participant C as Client UI (toggle affordance)
  participant A as Authority
  participant P as Policy (grants/epoch)
  C->>A: read state(publicationId, bindingRev)
  A-->>C: absent
  C->>A: A05.reaction.set{LIKE, expected=absent, key k1}
  A->>P: interaction.react ∧ parent current ∧ epoch
  A->>A: txn: unique(actor,pub,bindingRev) insert rev1, audit, receipt
  A-->>C: COMMITTED rev1 (response may be lost)
  C->>A: retry k1 → same receipt rev1
  P->>P: steward revokes interaction.react (epoch+1)
  C->>A: A05.reaction.remove{expected=1, key k2}
  A->>P: check at txn → revoked
  A-->>C: DENIED (no change)
```
### 7.4 CR → operation → AT → oracle → phase trace (authoritative map proposal)
| CR | Operations (§2/§4–7) | AT / gates | Oracles | Phase / level now |
|---|---|---|---|---|
| CR01 | A03.catalog/link, COLLECTION, A01 | AT08/11/12 | KN-A01, VIS-A04 | S1 / L0 (DEC06) |
| CR02 | UI only, TX-04 status | AT14/23/24, U01–16 | MED-A09, VIS-A03 | S1 / design |
| CR03 | A01.graph, A04.activate | AT01/05/08 | CAP-A01 | S1 |
| CR04 | — | P/U/G10/IG | VIS-A01–04 | design HOLD (R2) |
| CR05 | A09.record; §5 | AT07/10/18/19 | CER-A01–07 | S1 manual; S2 lifecycle DISABLED |
| CR06 | A10 + JOB-EVT-01 | AT07/10, I04-06 RED | CAP-A05/A06, CER-A03/A07 | S2 DISABLED |
| CR07 | A01 report projections | AT05/06 | FND09, FIN-A07 | S2 DISABLED |
| CR08 | A07.preview/share; export OFF | AT06/19 | MED-A08 | S1 L1 single item |
| CR09 | A02.stage, GX-08, A08 | AT03/04/11/13/21 | MED-A08, CAP-A07/A08 | S0/S1 |
| CR10 | R03 register | — | — | evidence (UNKNOWN retained) |
| CR11/CR18 | MEDIA-CORE/PREVIEW | AT04/07/11 | MED-A01–10, CAP-A04 | S1b DISABLED (workers) |
| CR12/CR13 | draft/edit roles | AT12/24 | KN-A02/A05 | S1 text |
| CR14 | asset/project ops (M91–93) | AT11/18 | FND09/10 | S2 DISABLED |
| CR15 | §6 | AT03/06/13/21/22 | FND01–12, FIN-A01–08, CAP-A03 | S2 DISABLED (F-A fixture) |
| CR16 | POST/COMMENT/RESHARE/REACTION, moderation | AT09/19/22 | NET-A01–04/06/07/09, NET-A03@V1.2 | S2 DISABLED |
| CR17 | CHAPTER | AT01/12/18/19 | NET-A05/A08, MED-A07 | S2 DISABLED |
| CR19 | A11.contact/personLink | AT17/20 | ID-A01–08 | S2 DISABLED |
IG01–10 detailed definitions remain UNKNOWN and are carried as unmapped gates, not covered.

---
## 8. G19-06 (P2-SPEC) — Reproducible CAP denominators
`PATCH-16` (append to M120):
> **CAP-D1 Seeded identities.** Tier article count = **total** seeded distinct article ContentIdentities with roles {HISTORY, MEMORY, POST, CHAPTER, KNOWLEDGE_ITEM} that have ever had a Publication: 10,000 / 100,000 / 1,000,000. Fixture start cohort: **97% ACTIVE-published** (9,700 / 97,000 / 970,000) and **3% WITHDRAWN** (300 / 3,000 / 30,000). Justification: preserves R04 “distinct published identities” and Order018 tier totals, and keeps media arithmetic (2MB × total identities) unchanged at 60/600/6,000 GB base and 137.5/1,375/13,750 GB sensitivity. Alternative “100k active + 3k withdrawn” is a separately labelled sensitivity only.
> **CAP-D2** Comments 50k/500k/5m and reactions 200k/2m/20m are total seeded rows; distributed over parents proportionally (≈3% attached to withdrawn parents, not projected); reactions satisfy unique (actor, publicationId, bindingRev).
> **CAP-D3 Request accounting.** Each generated request is **offered**; it is **admitted** if it passes admission/rate-limit/load-shed; it is **completed** if a terminal response arrives within timeout. Classes: SUCCESS, EXPECTED_DENIAL (policy, pre-registered negative vectors), EXPECTED_CONFLICT (pre-registered), RATE_LIMITED/SHED, TECHNICAL_ERROR, TIMEOUT. Technical failure rate = (TECHNICAL_ERROR + TIMEOUT) / admitted. A steady phase can pass only if additionally (proposed, R09/Founder to confirm): RATE_LIMITED+SHED ≤ 1% of offered, completed throughput ≥ 95% of nominal offered rate, and EXPECTED_DENIAL/CONFLICT counts match the pre-registered vector counts ±0. Denying load is never a pass; raw counts for every class are reported.
> **CAP-D4 Phase-specific weights** (R09 baseline, renormalized within read and write groups; disabled categories NOT RUN with reason):
| Category | S2 90/10 | S1 90/10 (knowledge OFF) | S1 90/10 (knowledge ON) | S1b 90/10 | S2 70/30 |
|---|---:|---:|---:|---:|---:|
| feed/list | 30 | 33.75 | 30 | 33.75 | 23.3333 |
| search | 20 | 22.5 | 20 | 22.5 | 15.5556 |
| graph/person | 15 | 16.875 | 15 | 16.875 | 11.6667 |
| detail/thread | 10 | 11.25 | 10 | 11.25 | 7.7778 |
| collection/knowledge | 10 | NOT RUN | 10 | NOT RUN | 7.7778 |
| report/status | 5 | 5.625 (status only) | 5 | 5.625 | 3.8889 |
| reaction | 4 | NOT RUN | NOT RUN | NOT RUN | 12 |
| edit (+comment in S2) | 3 | 7.5 | 7.5 | 6 | 9 |
| finance | 1 | NOT RUN | NOT RUN | NOT RUN | 3 |
| media metadata | 1 | NOT RUN | NOT RUN | 2 | 3 |
| event/governance/consent | 1 | 2.5 | 2.5 | 2 | 3 |
> Requests per steady 30 min at nominal rate: T1 36,000; T2 180,000; T3 360,000; 15-min ramp ≤ 18,000/90,000/180,000; 5-min 2× burst 12,000/60,000/120,000 (arithmetic only).
> **CAP-D5 Media profile per context.** Comment aggregate envelope 25MB ⇒ comment video tested only ≤25MB; 100MB/2min video applies to long edition (100MB aggregate); “100MB video in comment” recorded UNSUPPORTED in benchmark profile, not silently excluded.
> **CAP-D6 Retained arithmetic (recomputed):** T2 sensitivity Ocurrent 250GB, Oretained 300GB, derivatives 150GB, two backups 900GB, stage 25GB ⇒ modeled total 1,375GB (= Oretained + D + backups + stage; Ocurrent is not added separately); T1 137.5GB, T3 13,750GB; base 60/600/6,000GB; 450GB @100Mbps = 10.0h; 4h for 450GB needs ≥250Mbps payload; 100×2Mbps = 200Mbps = 90GB/h. No production capacity derived from fixtures; hardware/index/arrival seed/queue/codec/retention/SLO remain W4.
Vectors: CAP-A01/A02/A10 positive = admitted workload with measured offered/completed; negative = all-rate-limited run, hidden-leak run, disabled-category run → not PASS. Owners R09/R06/R04/R07. Nonblocking for architecture direction; required before benchmark certification.

---
## 9. Architecture depth — logical ERD delta, access paths, transactions, locks, queues
### 9.1 Logical ERD delta (logical keys/cardinality only; no DDL)
All keys workspace-qualified `(workspaceId, id)`; all references typed; revisions strict integers.
| Entity | Key / typed refs | Cardinality / invariant |
|---|---|---|
| OperationRegistry | (registryVersion, opId, targetKind, role) | one cell per triple; status; effectWhitelist |
| ContentIdentity | id; role (immutable, OPA-02) | 1:N ContentRevision; role repeated per revision |
| ContentRevision | (contentId, rev); registryVersion, cellId | 1:N ContentBlock; 0:N ContentMediaLink |
| Publication | id; (contentId, rev) typed; bindingRev | 0:N Reaction, 0:N Comment parent refs |
| Reaction | (actor, publicationId, bindingRev) unique active; rev; type enum | N:1 Publication |
| UploadIntent | id; actor; target (contentId, expectedRev); generation; state; version | 1:1 QuotaReservation; 0:1 SourceObject on LINKED |
| QuotaReservation | id; intentId unique | HELD→CONSUMED/RELEASED once |
| SourceObject | (id, version); digest; state LIVE..PURGED; fenceToken | 0:N ContentMediaLink; 0:N DerivedMedia |
| FamilyEvent | id; state; eventRev; scheduleRev | 1:N EventRevision; 0:N Invitation |
| Invitation | id; (eventId, scheduleRev, principalId) unique active | 0:1 active RSVP |
| RSVP | (invitationId) unique; rev; desired | — |
| ChartVersion | version (policy object) | 1:N account classes/templates |
| Fund / FundRevision | id; purpose; state | N:M LedgerAccount via attribution |
| Voucher | id; rev; class; evidence (sourceId, locator) | 0:1 posting (posting identity = voucherId) |
| Reservation | (voucherId, voucherRev) unique | HELD→SETTLED/RELEASED once |
| LedgerTransaction | id; finSeq gapless per workspace; class; chainHash | ≥2 LedgerEntry; lineage record if eligible |
| ReversalLink | originalTxId unique | 1:1 REVERSAL tx |
| PeriodClose | (periodId) unique; checkpoint finSeq | — |
| WitnessRecord (control plane) | (workspaceId, stream, seq) | append-only; chainHash |
### 9.2 Candidate access paths (logical index keys)
(workspace, role, publicationState, publishedAt desc, id) feed; (publicationId, threadPath/sequence, id) thread; (actor, publicationId, bindingRev) reaction unique; (publicationId, bindingRev, type) authorized count projection; (workspace, collectionId, collectionRev, slot); (workspace, intent state, expiresAt) expiry sweep; (sourceId, version) ← reverse link index (sourceId → live link refs) for GC; (workspace, fundId, finSeq), (workspace, accountId, finSeq), (workspace, periodId, finSeq); (voucherId) unique posting; (workspace, evidenceSourceId, evidenceLocator, class, effective) duplicate guard; (originalTxId) unique reversal; (eventId, scheduleRev, principalId) invitation; (job state, dueAt, leaseExpiry) dispatch; (workspace, opId, intentKey) intent unique + generation. All list paths keyset (25/50, max 100), authorization predicate applied before order/count/limit.
### 9.3 Transaction boundaries (TB) and lock scope
| TB | Atomic set | Lock scope (in order) | Witness |
|---|---|---|---|
| TB-01 draft/comment edit | revision + manifest + audit + receipt | epoch(S) → contentIdentity(X) → intent | — |
| TB-02 publish/unpublish | publication binding + projection version + outbox | epoch(S) → content(X) → publication(X) | — |
| TB-03 upload state change | intent CAS + reservation CAS | intent(X) → reservation(X) | — |
| TB-04 media link | revision + links + reservation CONSUMED + source LIVE | epoch(S) → content(X) → source(S/X) → intent(X) | — |
| TB-05 GC fence | source → PURGE_PENDING + fence | source(X) + reverse-ref predicate | — |
| TB-06 reaction set/remove | reaction row + audit + receipt | epoch(S) → publication(S) → (actor,pub,bindingRev)(X) | — |
| TB-07 approve with reservation | voucher rev + reservation | epoch → fund(s)↑ → account(s)↑ → voucher | — |
| TB-08 post / reverse | journal + entries + reservation SETTLED / lineage + audit + receipt + finSeq | FIN-L6 order | **W FIN append before ACK** |
| TB-09 period close | close + checkpoint | period(X) → funds↑ | **W FIN append** |
| TB-10 event confirm/reschedule/cancel | event + invitations STALE/VOID + job fence epoch | event(X) → invitations | — |
| TB-11 RSVP set | rsvp row | invitation(S) → rsvp(X) | — |
| TB-12 dispatch admission | job admitted (fence) | job(X); reads current policy/event/invitation revs | — |
| TB-13 grant/revoke/consent | policy epoch + grants/consent | epoch(X) | **W SEC append (CW-04 for tightening)** |
| TB-14 restore activation | generation switch | global per workspace | heads re-verified |
Workspace-wide exclusive lock is taken only for policy-epoch change and restore activation; hot article (reaction) contention is row-level on the unique tuple; hot fund contention serializes on that fund only.
### 9.4 Queues and backpressure
Queue classes: Q-AUTH (revocation propagation, witness reconcile) highest; Q-INT interactive; Q-MEDIA validate/derive; Q-EXPORT; Q-NOTIFY; Q-MAINT expiry/GC. Per-workspace fair share and bounded depth per class; when a class is saturated the admitting op returns RETRYABLE with no state change (no fake saved); media saturation cannot consume Q-AUTH/TB-08 budget; retry budgets bounded; dead-letter requires operator with current permission. Generic post/commit sequence:
```mermaid
sequenceDiagram
  participant C as Client
  participant D as Dispatcher (OPA-05)
  participant T as Txn authority
  participant W as Independent witness
  C->>D: op + target + expectedRev + intentKey
  D->>D: auth → registry cell → read-scope target → role cell → caps → SC-01 → revs/digest
  D->>T: begin, re-check on committed state
  T->>T: write effectWhitelist + audit + receipt + outbox, durable commit
  alt C-FIN or C-SEC class
    T->>W: append(stream, seq, chainHash)
    W-->>T: ok
  end
  T-->>C: COMMITTED {rev, registryVersion, cellId}
```

---
## 10. Measurement plan (W5, NOT RUN; no execution in W1-R)
| Finding | Measure / evidence |
|---|---|
| G19-01 | full cell enumeration test from registry export: every (op, kind, role) not ENABLED yields denial with zero persisted diff; denial response indistinguishability for hidden vs absent |
| G19-05 | fault injection FD-A–H incl. crash between commit and witness append; restore drills W-1/W-2 with seq gaps; content RPO per class; RTO elapsed; unavailable counts |
| G19-02 | race harness both orders (cancel/complete, cancel/link, link/GC, expiry); quota ledger reconciliation = Σ terminal releases exactly once |
| G19-03 | state-machine model check of EVT-01 transitions; stale job sink count = 0 |
| G19-04 | concurrent spend/approve/post/close property tests; journal conservation; lineage invariants; evidence uniqueness |
| G19-07 | lost-response and multi-device convergence; wire toggle denial |
| G19-06 | generator manifest (seed, weights per phase, arrival model), offered/admitted/completed counts per class |

---
## 11. Consolidated patch list (for Research Lead integration)
| Patch | Master V1.2 location | Action |
|---|---|---|
| PATCH-01 | after M76 | insert OPA-01–04 |
| PATCH-02 | end of M76 | insert OPA-05 check order |
| PATCH-03 | M105 “No wildcard or silently routed synonym.” | replace with GX-01–11 |
| PATCH-04 | end of M73 | insert SC-01 |
| PATCH-05 | before M108 | insert DUR-01–03 |
| PATCH-06 | M122 sentence “At all tiers zero … blocks.” | replace with failure-domain matrix + DUR-04 |
| PATCH-07 | end of M74 | insert CW-01–04 |
| PATCH-08 | end of M108 | insert RS-01–13 + FIN comparison table |
| PATCH-09 | M146 first two sentences | replace with REL-01; add REL-02 table |
| PATCH-10 | M107 first sentence | replace with MED-L1–L5 |
| PATCH-11 | M100–101 rows; after M69 | replace rows; insert EVT-01–02 |
| PATCH-12 | after EVT-02 | insert INV-01, RSVP-01, JOB-EVT-01, FB-03 |
| PATCH-13 | after M70 | insert FIN-B0/B1 |
| PATCH-14 | M70 refund/reversal sentences | replace with class table + FIN-L1–L6 |
| PATCH-15 | end of M124 | insert ORV-01, RXN-02 |
| PATCH-16 | end of M120 | insert CAP-D1–D6 |
Also update M82 row text to “exact role ∈ {HISTORY, MEMORY, KNOWLEDGE_ITEM, POST} per OPA-03”, M84 to reference NET-A03@V1.2, M151 DEC03 to reference FIN-B0 default, and add to M105 OFF list: event.confirm/complete/invite until named, fund/account bootstrap until FD-020-03.

## 12. Newly identified ambiguities (precise; not scope expansion)
| ID | Ambiguity | Fail-closed default |
|---|---|---|
| NA-01 | POST has no specialized capability in V1.2; R09 §12 maps posts under edition.author. Whether posting into the family-network context needs a distinct capability (e.g. interaction.post) | POST cells DISABLED; if enabled, edition.author + network context conjunct |
| NA-02 | CHAPTER draft edit had no op; resolved here by typed cell (A03.draft.edit × CHAPTER requires narrative.continue) — R07 to confirm | DISABLED |
| NA-03 | A06 undoable set never enumerated in V1.2; GX-07 proposes closed list | anything not listed not undoable |
| NA-04 | Event confirmation/completion/invitation names absent | FB-03 |
| NA-05 | Fund/account/chart bootstrap absent | F-A fixture only |
| NA-06 | FROZEN_KNOWN_GAP exit procedure | frozen indefinitely |
| NA-07 | Whether invitations may be issued before confirmation (“save the date”) | not allowed (CONFIRMED only) |
| NA-08 | Comment review/publication step for every comment (M85) may be heavy for families; not changed here | as specified |
| NA-09 | Grants widening after snapshot are not reconstructed by restriction witness; REC-02 “complete authority” wording vs restriction-only witness | widening lost ⇒ re-grant by governance; never inferred |

## 13. Founder decisions required (none taken here)
| ID | Decision | Conservative default if undecided |
|---|---|---|
| FD-020-01 | Approve OPA/GX registry model and phase status per cell (DEC01/DEC02) | all non-V1.1 cells DISABLED |
| FD-020-02 | Event confirmation/completion independence; single-steward behaviour | distinct actor required; else A09.record only |
| FD-020-03 | Finance bootstrap F-A vs F-B; chart; AMOUNT_MAX; thresholds/quorum (with accounting/legal) | F-A synthetic only |
| FD-020-04 | Witness profile W-1 vs W-2; whether to require zero-loss content log before ACK (ADR08) | W-1 mandatory before finance; no content zero-loss claim |
| FD-020-05 | Known-gap resolution procedure | finance stays frozen |
| FD-020-06 | Per-class content RPO and RTO by tier | inherited Q03 eligible-class only; T2/T3 unpromised |
| FD-020-07 | CAP-D3 pass thresholds (shed ≤1%, completed ≥95%) | report only, no pass |

## 14. Finding status (proposed; R10 alone decides)
| Finding | Severity (R10) | This patch | Owners | Release dependency | Fail-closed |
|---|---|---|---|---|---|
| G19-01 | P0-SPEC | PROPOSED CLOSURE: OPA-01–05, GX-01–11, SC-01, matrix §2.4 | R07/R04/R09/Lead | S0 spine | unlisted = denied |
| G19-05 | P0-SPEC | PROPOSED CLOSURE: DUR-01–04, CW-01–04, RS-01–13 | R09/R07/R04/R06 | finance requires W-1; I04-03 RED | UNAVAILABLE/FROZEN |
| G19-02 | P1-SPEC | PROPOSED CLOSURE: REL-01/02, MED-L1–L5 | R06/R09/R07/R04/R03 | S1b/S2 | L1 text-only |
| G19-03 | P1-SPEC | PROPOSED CLOSURE with ⟨NEW-NAME⟩s: EVT/INV/RSVP/JOB-EVT, FB-03 | R05/R07/R04/R09/R02 | S2 | A09.record only |
| G19-04 | P1-SPEC | PROPOSED CLOSURE: FIN-B0/B1, FIN-L1–L6 | R04/R07/R09 + Founder/legal | S2 + W-1 | F-A fixture only |
| G19-07 | P1-SPEC | PROPOSED CLOSURE: ORV-01, NET-A03@V1.2, RXN-02, trace §7.4 | R03/R04/R07/R09/Lead | S2 | toggle denied |
| G19-06 | P2-SPEC | PROPOSED REFINEMENT: CAP-D1–D6 | R09/R06/R04/R07 | before benchmark | no pass by denial |

## 15. Non-certification and handoff
This is one contributing architecture proposal. It does not certify any specification, does not close any finding, and does not unlock any stage. Research Lead integrates exactly one revised master (adopting, amending or rejecting each PATCH); R10 independently rechecks that exact SHA; Founder alone approves. Four inherited technical P0 (I04-01/02/03/06) remain RED; F01 confidential HOLD, F02 provider/range/license HOLD, F05 field/accessibility HOLD; community corpus, R2 ZIP/hash and IG01–10 UNKNOWN; all 74 additional oracles and every vector here NOT RUN. V1.1 normative / W1-R ACTIVE / W3 PAUSED / W4–W8 LOCKED.
