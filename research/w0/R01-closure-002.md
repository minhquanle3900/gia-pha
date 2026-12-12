# R01 Closure 002 — contextual kinship, region and family roles
2026-12-12 | W0 only | Submitted for Research Lead/R10, not approved W1.
Superseding refinements to prior brief at ae3caa3e108746751f54874d2d95a12577d705b8 (preserve original). Authority #18 comment 7652015533, R10 review 0bfe92fb66ef2bbb259da484442120a54a30d831. F05 remains HOLD field validation.

## Evidence delta / source challenge
- E01: bibliographic metadata independently accessible via [INIST catalogue](https://pascal-francis.inist.fr/vibad/index.php?action=getRecordDetail&idt=12255722), and [publisher listing](https://anthrosource.onlinelibrary.wiley.com/doi/10.1525/aa.1984.86.2.02a00050), 1984 vol 86(2) pp 290–315. [Public Anthropology summary](https://www.publicanthropology.org/american-anthropologist-1984/) discusses addressor/addressee/third-party distinctions; secondary summary only. Full paper not verified; downgrade earlier specific E01 content to REPORTED; E01 existence verified, direct full-text access remains HOLD.
- E02: [Sidnell & Shohet 2013 publisher abstract](https://rai.onlinelibrary.wiley.com/doi/abs/10.1111/1467-9655.12053) explicitly discusses relative age/generation and speech practices. VERIFIED abstract, not complete coverage.
- E04: [Trần Thị Hồng Hạnh 2023](https://zenodo.org/records/8437092) abstract confirms variation mẹ/mệ/mạ/má. VERIFIED abstract, not a deterministic distribution.
- E12 NEW targeted counterexample: [Trịnh Cẩm Lan, 2023, Sơn Tây dialect](https://zenodo.org/records/8374677) abstract lists multiple maternal terms within one locality (bác/cậu for mother's brother; già/bá/bác/cô for mother's sister). VERIFIED repository abstract, no full text analyzed; cannot infer frequency, correct choice for a specific household, or apply to Thanh Hóa. This falsifies treating North as one vocabulary.
Source recheck 2026-12-12 via public search index; no complete source certification. Other E03/E05–E11 remain prior register, not reverified. No primary research.

## Contextual glossary delta (candidate, semantic concepts not schema)
| Layer / terms | Interpretation | Falsifier / constraints |
|---|---|---|
| Người, danh tính, tên húy/tự/hiệu/khác | Stable person concept vs source-attributed names | identical spelling != same person; never infer parentage from surname |
| Huyết thống, nuôi, kế, thông gia, người từng có hôn phối | Distinct claims and temporal relationships | social speech or former spouse title does not establish current marriage or biological link |
| Xưng hô, tự xưng, gọi người thứ ba | Speaker/viewer, addressee, purpose, occasion | reverse direction or audience can change word; no global label |
| Bác/cậu, cô/o/dì, mẹ/má/mạ/mệ | Local and personal lexicon | E12 within-locality diversity; family explicitly chooses; no automatic region/ethnicity inference |
| Anh/chị/em họ | Age, branch seniority and family usage may diverge | ask for observed family choice; no birth-date-only rule |
| Nội/ngoại, chi/ngành/phái, đời | Reference lineage and relative grouping | same person can have multiple paths or ordinal frames; no forced paternal root |
| Trưởng tộc, trưởng chi, giữ phả, người tổ chức giỗ | Cultural responsibility, possibly time-bound | no automatic admin, export or consent authority; explicit grants independently enforced |
| Hộ, gia đình, dòng họ | Residence, relational community, lineage affiliation | co-residence not proof of genealogy |
| Giỗ, giỗ tổ, chạp, tảo mộ | Observance practice separate from death claim and calendar | local choices or no practice; R05 owns calendar |
| Ký ức, lời kể, bản gốc, ghi chú | Attributed narratives and sources | no forced normalization or silent conflict resolution; R06 owns import |
Source support E01–E12 as above, remaining distinctions INFERRED/CANDIDATE. No exhaustive dictionary.

## R01-L02 reproducible corrective lab
Files r01-context-lab.mjs and r01-context-lab-results.json (same directory). Run node >=18: node research/w0/r01-context-lab.mjs. Actual execution 2026-12-12 in isolated JS runtime using same function bodies and fixtures; Node CLI itself NOT RUN; no product runtime, server, DB or cryptography tested. Expected/actual per case and mutation kill IDs in JSON.
Input: precomputed relation kinds/path statuses, visibility and permission flags, explicit confirmed family/viewer terms. Output SUGGEST(label), ASK, UNAVAILABLE, SOCIAL_ONLY. No graph writes, no raw hidden labels returned. Family/viewer scope precedes suggestion; no region fallback; unconfirmed or conflicting terms abstain; multiple distinct visible relations abstain; hidden-only indistinguishable in output from absent; consent/authorization deny by default. Rules here assume rule list is already privacy filtered by trusted upstream; not sufficient for real auth.
24/24 authored cases matched; six of six deliberately faulty variants detected: ignore authorization/consent C15/16/20; include hidden paths C17/19; first path wins C08; ignore family scope C04; family default overrides personal C02; region fallback C04/05/06. C08/C09 input reversal both ASK; C10 equivalent paths same term; C17/C18/C15 identical external payload; C19 visible-only result stable despite hidden contested edge. C22 adoption and C23 former affinal address allowed only as explicit speech preference, not relationship inference. C20 undefined allowed serializes as missing (same deny behavior).
Limitations: authored oracle, six selected mutants not comprehensive; raw paths and rules are supplied by caller; no unknown enum, malformed object, timing, caching, counts, logs, path expansion, rule visibility, concurrency or identity attack coverage. UNAVAILABLE equality only for payload, not timing or side channels. C23 does not validate former spouse semantics; R04 owns graph. No claim of security PASS. R07 must ensure trusted auth, rule-level permissions and consent lifecycle. No fixed region defaults validated. R10 asked to rerun and independently extend oracle.

## Falsification and W1 entry questions (not approved specification)
H1: given same relation two family profiles can differ; test counterexample within Sơn Tây E12.
H2: personal preference and family convention can conflict; do not force either without agreed precedence; candidate precedence in lab only.
H3: same people can have multiple relationship paths; order cannot silently select label; R04 validate graph completeness.
H4: hidden path must not alter visible result or expose existence; R07 to validate server/cache/export/log/notification and permission revoke.
H5: cultural role does not grant privilege; R07 explicit authorization separate.
H6: generation reference root can differ, no universally correct integer; R04 check pedigree collapse/branch.
H7: an address title must not create graph claim; R06 document ingestion retains literal and asks human.
H8: conflicting testimonies can coexist with restricted visibility; R02/R04/R07 F15. No forced resolution.
Each fails if counterexample violates expected distinction; lab verifies limited H1–H5 only (precomputed path and boolean flags); H6–H8 actual integrated tests NOT RUN.

## Shared fieldwork questions (R02/R08 handoff, Founder coordinates)
Use plain language, consent first, allow skipping; interview adults from different generations, separately then optionally together; no identifiable recording/public transcript. Ask for invented/anonymous examples where possible.
1. Nhà mình hay gọi anh/chị của bố mẹ thế nào? Nhà khác có gọi khác không?
2. Hai người cùng vai nhưng khác tuổi hoặc khác chi thì gọi thế nào?
3. Nếu gọi khác nhau trong nhà, ai quyết định hay mỗi người được gọi theo thói quen?
4. Những người nào nên có mặt trong gia phả, ai được xem phần riêng?
5. Khi hai người kể khác nhau, nên giữ hai lời kể hay chọn một? Ai xác nhận?
6. Ai giữ sổ, ai được bổ sung, ai có quyền chia sẻ? Có việc nào không muốn người giữ sổ biết?
7. Nhà mình hiểu đời/chi/ngành ra sao? Nếu khác cách tính, nên trình bày thế nào?
8. Có tập quán hoặc ký ức nào muốn giữ lại, có điều nào muốn bỏ qua?
9. Nếu có người giúp nhập, mình muốn đọc lại, nghe lại hay xem bản giấy để xác nhận?
10. Điều gì làm mình không tin phần mềm? Khi nào muốn dùng lại?
Record only deidentified aggregate observations, contradictory preferences, source type (firsthand/reported), consent scope, unknowns. Do not publish individual quotes without explicit consent; no interviews performed. R02 owns integrated protocol, R08 short bank/accessible concept check; do not duplicate. F05 cannot close empirical validation until coordinated fieldwork or explicit Founder deferral with gate conditions.

## Transfer & acceptance
Backend: scope-first authorization contract (not implementation); Data: separate assertions, local labels, scope, roles and provenance; Domain: viewer/direction/multi-path/uncertainty; Algorithm: deterministic ambiguity, abstention, order-invariant set; Security: deny-default and output equivalence negative tests, not security certification; Document Intelligence: original words not graph claims, request review. R04/R06/R07/R09 receive dependencies, R10 independent review.
Privacy: synthetic IDs, no real data; no inspection or listing of legacy suspected documents. F01 delegated to Founder/R07/R09, not closed. Research only, no product/schema/UI changes, no merge, no deployment.
Disposition: R01 corrective artifact ready for integration review; field validation HOLD, E01 full text HOLD, integrated tests NOT RUN. W0 decision belongs Research Lead/Founder, W1 LOCKED.