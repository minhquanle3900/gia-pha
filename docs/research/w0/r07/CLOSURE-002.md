# R07 — CLOSURE 002 | Corrective Research
12/12/2026 | W0 candidate | W1 LOCKED | product HOLD

## Immutable input and review
- R07 v1: 155e90add40560bcb53de28b82f3689b7fb8b695, docs/research/w0/r07/RESEARCH-001.md and policy_oracle.py.
- Research Lead: https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7651879669
- R10: https://github.com/minhquanle3900/gia-pha/blob/0bfe92fb66ef2bbb259da484442120a54a30d831/docs/research/w0/R10-INDEPENDENT-REVIEW-002.md
- Order: https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7652015533
- R04 baseline: a11dc8126f7b217dc8665bb8a6413c1764d4af5c; R06 baseline: 91ed9db6c627039e03f9f69632e47aa6e3e1dbce; R02 F15: 600b31c180dff06c248ef5ff4746f7251704b341. Align concept candidates, not approved schema.
- Verified technical references: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (deny by default and check each request); https://cryptography.io/en/45.0.0/hazmat/primitives/aead/ (AES-GCM authenticated encryption, nonce uniqueness, AAD, InvalidTag); SQLite https://www.sqlite.org/atomiccommit.html and https://www.sqlite.org/foreignkeys.html (transaction and foreign key behavior). These are principles, not product assurance. Legal review from v1 remains pending.

## Corrective experiment
Lab source pinned 3cbe8da5c1766e8729f0aec1f65df632ea4f12dd, docs/research/w0/r07/closure_lab.py. Executed local isolated Python 3.13.5, cryptography 46.0.4, SQLite 3.46.1; command: python closure_lab.py. Requires installed cryptography==46.0.4; stdlib SQLite. Local executed source SHA256 b420377411402cb621c048e62027b11617afc8c1e3dedd35b3a6f94a693dec12. No real data, no network or external service. Re-run on pinned file and compare checksum. Raw stdout below. Two baseline probes reproduce known vulnerabilities in transcribed v1 predicates; their PASS means defect reproduced, not security PASS. 27 corrective assertions matched. No independent QE.

Expected/actual: unknown role read/export denied; cross branch/tenant, minor, withdrawn consent, revoked/stale grant denied; editor cannot publish; reviewer cannot bypass consent. Filter before graph expansion and projection; only authorized endpoints and confirmed visible edges exported. Egress policy denies AI, logs, telemetry, public repo, unknown channel; explicit scoped local download allowed. This is a policy function only, no outbound transport or canary interception. Actual AES-256-GCM with random ephemeral key/96-bit nonce, AAD binds tenant and version; wrong key, modified ciphertext, wrong tenant/version rejected. Authenticated but invalid graph/duplicate IDs rejected. Actual SQLite in-memory transaction rolled back after injected exception mid-write; prior state unchanged. Valid restore succeeds. Not crash/power-loss durability or real device recovery.

Raw stdout:
```
PASS RED01 baseline unknown role permits read/export
PASS RED02 baseline hash accepts invalid graph
PASS P01 unknown role read
PASS P02 unknown role export
PASS P03 viewer cannot export
PASS P04 branch separation
PASS P05 tenant separation
PASS P06 minor default deny
PASS P07 withdrawn consent
PASS P08 revoked
PASS P09 stale epoch
PASS P10 reviewer cannot bypass consent
PASS P11 editor cannot publish
PASS P12 projected graph excludes hidden endpoints and contested edge
PASS P13 scoped export
PASS P14 no implicit export
PASS P15 egress ai
PASS P15 egress telemetry
PASS P15 egress log
PASS P15 egress public_repo
PASS P15 egress unknown
PASS R reject and preserve wrong key
PASS R reject and preserve tamper
PASS R reject and preserve wrong tenant
PASS R reject and preserve future version
PASS R reject and preserve authenticated invalid graph
PASS R reject and preserve duplicate ids
PASS R reject and preserve transaction interruption
PASS R valid restore
ENV 3.13.5 46.0.4 3.46.1
TOTAL 29 / 29 (includes 2 baseline counterexample probes)
```

## Conceptual contract for Master Blueprint (CANDIDATE)
Orthogonal dimensions: assertion status (unreviewed/contested/confirmed/superseded), audience/visibility (private/branch/scoped), lawful basis/consent (purpose+recipient+field+version+withdrawal), membership/role/epoch and custody/provenance (source original plus normalized assertion). Review is not publication and agreement with a claim is not consent to disclose. A reviewer can receive a separate explicit review grant only if authority and purpose allow; otherwise deny and route to a designated lawful custodian, without exposing hidden content. F15 requires restricted conflicting claims coexist; toy graph denies contested traversal, does not implement a restricted review queue or competing claim lifecycle. R02/R04/R06 to independently validate review workflows. Filter authorized people, assertions, edges, media and fields before graph queries or export; avoid leaking existence via count, path, search, pagination or error. Do not infer hidden kinship through bridges. Scope must come from trusted identity and current server-side policy, not client payload. Revocation invalidates future requests, offline pending writes require reauthorization; previously downloaded copies not recallable. Backup: distinguish lawful full archive and audience derivative, authenticated package plus schema/semantic validation, staged restore, verify and rollback. No user-provided key custody design chosen; AEAD does not grant restore authorization.

## F01 confidential escalation / F03 closure boundary
Potential legacy public document exposure reported by several labs based on metadata only. No content opened, copied, or identified here. Public repository confirmed in earlier inspection. Privately escalate to Founder in direct conversation, not public identifiers; ask Founder to classify authorization using secure access; if confirmed unauthorized, restrict access promptly and coordinate incident handling, history/cache/fork assessment, notifications with lawful authority. No unilateral deletion, visibility change or history rewrite. F01 HOLD pending classification; no confirmed breach.
F03: two specific v1 counterexamples corrected in isolated candidate only; 27 matching corrective assertions, R10 independent rerun pending. F15 full restricted review workflow HOLD. Malformed grant types, authentication/session/tenant spoofing, per-field claims, aggregate side channels, concurrent revocation, race conditions, actual HTTP/egress, logs, filesystem crash, migrations, resource limits beyond toy checks, duplicate JSON keys, key derivation/storage/recovery/rotation and real device restore NOT RUN. In-memory DB is single tenant, AAD test is not database tenancy proof. Egress function only; network/log coverage NOT RUN. No product audit or security certification.
R09: transfer negative tests and transaction oracle, require server-side auth, actual multi-tenant DB/concurrency/egress harness. R04: explicit edge/claim visibility before traversal. R06: retain provenance, validate staged import, no private originals in public artifacts. R10: independently rerun exact source, challenge malformed grants, hidden counts, restricted review, authenticated invalid archive and restore rollback. Research Lead: integrate exact SHAs; distinguish experimental closures and unresolved gates. No product code/schema/UI changes, merge, release or W1 opening.