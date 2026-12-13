# CỘI NGUỒN — A / TỪ ĐƯỜNG ĐƯƠNG ĐẠI — W2 DESIGN LANGUAGE & SYSTEM
13/12/2026 | R08 Design Lead | Founder selected A (ACK #7669170289) | W2-D01–04
Frozen authority: [V1.1](https://github.com/minhquanle3900/gia-pha/blob/e667515d1e61a9c4a1662f3298add8d53670fdc0/docs/w1/MASTER-PRODUCT-SYSTEM-SPECIFICATION-V1.1.md), [Gate 007](https://github.com/minhquanle3900/gia-pha/blob/f12855772af129d067cec6512ccfd58c25856da1/docs/w1/R10-FINAL-SPECIFICATION-GATE-007.md), [Order 008](https://github.com/minhquanle3900/gia-pha/blob/6562f1fd9dd8e618cfc25a2218b97c2095028aca/docs/w2/W2-STITCH-DESIGN-ORDER-008.md), [A selection pack](https://github.com/minhquanle3900/gia-pha/blob/01aff00d38a08fedfe9a793ed156d0c59f3f9946/docs/w2/design/r08/STITCH-DIRECTION-PROMPT-PACK-008.md). No V1.1 amendment. Four technical P0 still RED, seven I04, F01 HOLD, runtime NOT RUN. Static design only; no actual Stitch execution, code, real family records or W3.
## D01 — Identity and visual language
Design idea: “Về với nguồn cội”. Quiet arrival, warmth of material, architectural rhythm, restrained contemporary Vietnamese editorial type. A threshold → a courtyard of six equal-value symbolic rooms → a personally meaningful object or relationship. Abstract lintel/column/grid motifs, fine lines, balanced voids, never a literal altar, 3D tour, game or religious ritual. Từ đường số is the whole space, Tâm dược is a nonmedical metaphor for belonging and comfort. No seventh branch, therapeutic claim, gamification, forced lineage/ritual, admin dashboard first or fabricated genealogy.
Tone: kính trọng without archaic bureaucracy; neutral Vietnamese; use “người thân”, “nguồn tư liệu”, “chưa rõ”, “chưa công bố”, “không thể xác nhận” rather than dismissive errors. Every permission-sensitive message truthful, non-leaking; no shame, pressure or automatic personal greeting. Use abstract original artwork only; no real photos, copyrighted motifs, stock image or font binary in assets. Font candidates Noto Serif for headings and Noto Sans for text; verify font license and Vietnamese glyph set at next gate before embedding, use system serif/sans fallback in static SVG; not a stack selection. Actual font rendering varies.
## D02 — Spatial IA / rooms and routes
Entry “Từ đường số” = overarching room index + two visible entry jobs “Tìm người thân” and “Đọc câu chuyện” + “Xem bản in / cần người hỗ trợ” (only authorized edition, no public export). Navigation always B01 Gia phả (persons, alias, relation and list), B02 Gia sử (sourced history), B03 Gia ký (written memory), B04 Gia bảo (catalog and original/locator), B05 Gia lễ (manual tradition and confirmed actual event), B06 Gia đình (scoped contribution, governance and handover). Cross-links person→history/story/artifact/occasion and source→authorized references retain same IDs, never duplicate facts. Breadcrumb in detail, persistent back/search affordance; no hidden count, title or related thumbnail. Current context and accessible labels, not only icons. B06 includes role-sensitive “Khu vực đóng góp” accessible to verified role only; reviewer sees permitted evidence, steward sees governed action, reader sees neither private content nor existence hints. Public/internal publication and outward derivative are different. No automatic contact sync. One-person custodian private drafts only until distinct reviewer; provisioning control-plane role has no content access.
M: name/alias + relationship, sourced history, online attributed text, preserved original/catalog, manual tradition or confirmed actual civil gathering, governance/approval/publication/share/protected recovery. L: audio/video/OCR/transcription, advanced merges, exact computed lunar reminder and automatic sending, sensitive offline edits/cache/queue, external integrations and optional sync; omit operational controls or clearly disabled, no fake availability. N: payment, social feed, mandatory ritual, AI invented facts. Show no private info in reader even in visual mocks. All current authority determined by canonical policy, never client labels.
## D03 — Design tokens
| Token | Value | Use |
|---|---|---|
| canvas | #F6F0E5 | warm limestone backdrop |
| paper | #FFFCF6 | reading surface |
| ink | #302820 | primary text |
| muted | #65594D | secondary readable text |
| accent | #823F31 | primary action / lacquer |
| brass | #6B502B | small editorial accent |
| border | #857666 | meaningful outline |
| success | #315B43 | committed and authorized |
| successBg | #E5EFE5 | success surface |
| warning | #765018 | unknown/pending/uncertain |
| warningBg | #F6E9D0 | warning surface |
| danger | #8A3529 | denial / unavailable |
| dangerBg | #F8E5DF | danger surface |
| focus | #255D58 | focus outline |
| info | #36596A | information |
| infoBg | #E6EFF1 | information surface |
| white | #FFFFFF | text on accent |
Actual color-pair calculations (relative luminance sRGB; not a full UI contrast audit):
| Foreground | Background | Ratio |
|---|---|---:|
| ink | canvas | 12.77:1 |
| ink | paper | 14.14:1 |
| muted | paper | 6.64:1 |
| white | accent | 7.76:1 |
| brass | canvas | 6.59:1 |
| border | paper | 4.29:1 |
| success | successBg | 6.58:1 |
| warning | warningBg | 5.97:1 |
| danger | dangerBg | 6.58:1 |
| info | infoBg | 6.44:1 |
| focus | paper | 7.36:1 |
Text hierarchy: display 40/52 desktop, 34/44 tablet, 30/40 phone; H1 32/42, H2 24/34, H3 20/28, body 16/26 min preferred 17/28 for reading, label 14/20, metadata 13/20 (never essential instruction in tiny text). No all-caps long text. Respect 200% resize; no fixed heights on wrapped text. Space 4/8/12/16/20/24/32/40/48/64; radius 4/8/12/16 (architectural panels 8–12, not all pill); borders 1–2px, focus 2–3px contrasting + offset; limited subtle elevation; no glass text/texture overlays. Primary touch target >=44px preferred, applicable minimum 24 CSS px with exceptions; never use color alone. No autoplay, parallax or forced motion; reduced motion preference; essential gesture alternatives. Diagram lines meaningful contrast >=3:1, named/list alternative.
### Component inventory (state matrix)
| Component | Ordinary states | Critical states and copy / behavior |
|---|---|---|
| Threshold/header/room navigation | idle/focus/current, entry routes | no unauthorized badge or count; clear current location; 6 rooms only |
| Search + person/alias | idle/loading/results/list/graph | ambiguous ASK “Cần thêm thông tin”; hidden=absent “Không tìm thấy nội dung phù hợp”; no inferred identity |
| Graph + equivalent list | authorized P1/P2/P3, zoom optional | no hidden nodes/paths/counts; contested distinct; no legal/marriage inference; keyboard/list focus |
| Content/edition/source card | readable approved publication and permitted source | private draft/approved private/activated not published/internal published/withdrawn distinct; withdrawn reader absent-equivalent |
| Source locator/catalog | original vs derivative, hash receipt only if resolved | unknown rights/quarantine, unsupported/uncertain parser, no automatic accepted claim; no fake verification from caller digest |
| Form/editor/read-back | online, editable, validation, submitting | unknown date supported, declined capture stops, no audio in M; disconnected sensitive form disabled/locked/cleared, unsaved warning; save unknown not saved |
| Consent/scope | separate capture/distribution/retention, current purpose | pending/refused/withdrawn deny corresponding action; review not change consent; no silence as consent |
| Review panel | distinct reviewer, cited competing claims, exact revision | approved/contested/rejected, no activate/publish button implied; self/stale/revoked denied; separate publish control authorized only |
| Publication | exact approved edition or active conclusion + current internal scope | approved private remains private; separate activation for conclusion, separate internal binding; share-only cannot publish; withdrawal suppresses controlled views |
| Derivative share | actual recipient + purpose + fields, exact version preview, reauth | changed/revoked/malformed/stale preview invalid; no new effect; prior copies cannot be recalled; no full archive authority |
| Confirmation / sensitive command | precise action, version, consequence, cancel, reauth | stale/expired/denied, no implicit retry; focus returns on close; destructive action not automatic |
| Command status receipt | PENDING (durable), UNKNOWN (uncertain), COMMITTED (scoped receipt), REJECTED (durable safe reason), EXPIRED, DENIED | no “đã lưu” before COMMITTED; same authorized opaque intent query after reconnect, no auto new key, revoked actor uniform denial; no leaked receipt |
| Correction/undo | authorized new correction, stored inverse preview | single-use, stale/revoked/consumed deny; no toggle/redo; show current authorized result only |
| Archive/recovery | protected snapshot vs derivative, verified plan and fresh generation | wrong key/schema/old in-place reject; D-R3 incomplete current witness/approval/key → RECOVERY_UNAVAILABLE; no old access/jobs; no false success |
| Bootstrap/invite | request pending → independent approval → intended applicant activation of empty workspace → distinct reviewer invite accepts | invalid/duplicate/wrong/expired deny; provisioning no content; single custodian private drafts only |
| Manual occasion | raw uncertain date, family-confirmed actual gathering | exact computation/notification disabled M, no automatic sends or ritual |
| System feedback | skeleton, empty, generic failure, unavailable, progress, focus | no hidden metadata, announce safe status, long operation feedback, no sensitive offline persistence; distinguish no result vs no connectivity where permitted |
All error/empty states preserve meaningful back/close or permitted recovery. Status badges text+icon/shape; not a permission mechanism. No data reveal in accessible names, alt text, title or notifications.
## D04 — Device-specific design
1440 desktop: 72 header, 1120–1280 content max, 12-col grid 24 gaps, central 2-path threshold, six rooms 3×2; separate stewardship detail split view only when authorized; reading width ~66–75 chars; graph/list beside authorized detail. 768 tablet: 56–64 header, 2×3 rooms, 24 margins, landscape split pane if space; portrait stacked reading with side sheet as nonessential optional; no hover-only. 390 mobile: 16 margins, 48–56 header, thumb-reachable search/back, 2×3 compact room entries or stacked 1-col at 320/zoom, read-first single column, list default for graph, graph optional. Footer navigation “Về nguồn / Tìm / Sáu nhánh” as entry actions not extra product branches; stewardship via authorized Gia đình; no essential gestures. 320 reflow annotations: all text/actions wrap, columns collapse; graph may pan but equal list always accessible. Portrait/landscape preserve permitted context; actual focus and screen reader checks W5. Interrupt: M no sensitive persistent cache/draft/queue; disconnect blocks/clears or locks transient sensitive view per policy; warning “Chưa xác nhận đã lưu”; reconnect reauth and same-intent status; no automatic retry. Paper or assisted: consensual read-back, no helper impersonation, permitted edition only; no obligation to register for a paper conversation.
Quality Q05 target WCAG 2.2 AA (https://www.w3.org/TR/WCAG22/), 4.5:1 normal text, 3:1 large and applicable nontext, 200% resize, 320 CSS reflow, graph alternative, keyboard focus visible/not obscured, status/name-role-value annotations, alt/transcript only where authorized. Full compliance/device/latency/task tests NOT RUN. Q04/09/10 candidate targets stay V1.1, not demonstrated. 
## Evidence boundary
Static SVG boards are editable design drawings, no scripts or interactions. Actual Stitch exports NOT RUN; no actual browser measurements or runtime/security validation. All fixture IDs and text fictional; no actual family records or external asset references. Final selected package awaits Lead/R10 review, W3–W8 LOCKED.
