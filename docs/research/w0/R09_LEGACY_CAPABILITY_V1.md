# R09 — Legacy asset inventory & engineering capability gaps
Date: 2026-12-12 | Refoundation 001 | W0 only | **HOLD for W1; R09 research handoff candidate, not independent approval.**

## 1. Scope and evidence register
Exact legacy head: `7b745ebe553e6db6813ae2095d6f3bd11bc0ed97` (PR #17, open draft, unmerged at inspection). Package source as reported in RC2 handoff: `77d81c90e0083f2892431108f0b19898d7b90889`; do not conflate with PR head or package publication revision. Research branch based on main, no legacy branch modifications.

Evidence vocabulary: OBSERVED = directly inspected Git metadata/source; REPORTED = historical QA assertion, not rerun; VERIFIED = this isolated experiment only; INFERRED = interpretation; CANDIDATE = proposed gate; UNKNOWN = insufficient evidence.

| ID | Evidence, pinned unless external | Status | Application / limitation |
|---|---|---|---|
| E01 | [PR #17](https://github.com/minhquanle3900/gia-pha/pull/17), [tree API](https://api.github.com/repos/minhquanle3900/gia-pha/git/trees/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97?recursive=1) | OBSERVED | Complete non-truncated tree metadata; no binary content inspection |
| E02 | [package.json](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/package.json), [Vite config](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/vite.config.ts) | OBSERVED | React 19, TypeScript, Vite, idb, D3, PWA, Express/GenAI; declarations not dependency audit |
| E03 | [RC2 handoff](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/docs/handoff/GIFT_EDITION_RC2.md), [QA log](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/docs/handoff/gift-rc2/QA.txt) | REPORTED | 327/327 tests, 24 files, build/lint/PWA/Chromium, package integrity and origin upgrade reported; Windows launcher execution and physical device validation SKIP |
| E04 | [model](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/models/genealogy.ts), [import validator](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/services/importValidationService.ts) | OBSERVED | typed person/union/parent-child/branch/event/media/story, partial dates, cycles/references; not claim-level historical proof |
| E05 | [database](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/database/db.ts), [snapshot merge](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/services/snapshotMergeService.ts), [JSON backup](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/services/jsonBackupService.ts) | OBSERVED | local transactional persistence, validated replacement and strict ID merge; not distributed consistency or encrypted backup |
| E06 | [privacy hook](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/hooks/usePrivacyShield.ts), [privacy tests](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/src/__tests__/giftPrivacy.test.ts), [launcher](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/scripts/gift-edition/launcher.go), [server](https://github.com/minhquanle3900/gia-pha/blob/7b745ebe553e6db6813ae2095d6f3bd11bc0ed97/server.ts) | OBSERVED | privacy guard, loopback gift launcher and explicit AI flag; not general authorization or security certification |
| E07 | [OWASP ASVS 5.0](https://owasp.org/projects/asvs), [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) | OBSERVED external | security requirements and SDLC evidence baseline; no conformity claimed |
| E08 | [MDN storage quotas/eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria), [GEDCOM 7 specification](https://gedcom.io/specifications/FamilySearchGEDCOMv7.html) | OBSERVED external | browser storage is not archival guarantee; interoperable source citation/kinship semantics require separate validation |
| E09 | Section 4, synthetic JS lab | VERIFIED isolated | 14/14 oracle matches; not full app execution |

## 2. Exact-SHA inventory
521 tracked blobs, 34,489,706 bytes (sum of logical blob sizes, not checkout size); 124 under src/ incl. 24 *.test.ts and 18 services; 360 under docs/; zero paths under .github/workflows/ at this SHA (not a claim about external CI). Remaining 37 blobs elsewhere. Counts overlap where explicitly nested. Existing ZIP and checksum artifacts, Go launcher, PWA icons, font license files, handoff screenshots, prior independent-review records and native/CLI evidence are valuable. 2 root PDF blobs and export/image/seed artifacts exist; contents not inspected or reproduced for privacy. The repo is public; provenance and permission for these historical assets are UNKNOWN. Notify Founder privately for classification, no destructive changes; if real data is found, coordinate containment including Git history separately. No filenames identifying individuals included here.

## 3. Reuse / replace / retest and capability matrix
Decision is about assets, not final architecture. KEEP = knowledge or tests retained; RETEST = reuse conditional; REPLACE = unsuitable as sole mechanism for a new requirement; EXPERIMENT = alternatives unresolved. Priority is proposed research risk, not observed production incident.

| Asset group / decision | Observed strength | Capability gap / acceptance evidence |
|---|---|---|
| Domain model, graph, kinship, duplicate/union validation — KEEP tests / RETEST model | explicit IDs, lineage, unions, aliases, partial dates, cycle checks | P0 claim-level provenance, contested relations, unknown living status, leap calendar; R04/R05 independent fixtures, no forced merge |
| IndexedDB and transactional DB — KEEP patterns / EXPERIMENT storage | multi-store atomic operations; validation before replace; merge inside transaction | P0 migrations v1→future, rollback, interrupted write, device loss, quota, multi-tab; compare local/cloud/hybrid without commitment |
| Snapshot merge — RETEST / REPLACE as collaboration protocol | canonical object equality, same-ID conflict rejection | P0 semantic set vs ordered arrays; concurrent edits, revision history, scoped writes, deletion tombstones; 2-client adversarial oracle |
| JSON/CSV/GEDCOM import-export — KEEP corpus / RETEST | validated restore/preview and import adapters | P0 versioned provenance, loss report, digest and encrypted export candidate; malformed/oversized input, round-trip and restore on separate device |
| Local privacy PIN — KEEP UX concept / REPLACE as security boundary | local screen lock | P0 UI-only guard is not encryption or server-side authorization; require threat model and independent negative tests; no public exploit details |
| AI biography and embedded media — KEEP deny-by-default / RETEST | explicit true flag, remote media rendering blocked, local voices tests | P0 no external transfer without consent, validate actual content not only prefix, egress audit, auth/rate/cost controls if enabled |
| Express API / Go launcher — RETEST launcher / EXPERIMENT backend | loopback Gift Edition launcher and opt-in AI path | P0 backend authz, audit, tenancy, secrets, API contracts, rate limits and recovery not established by RC2; separate cloud lab |
| Tree/fan/print/gallery — KEEP algorithms and visual assets subject to rights / RETEST | rendering, offline and accessibility evidence | P1 1k/10k synthetic graph budgets, mobile memory, keyboard/reader, physical devices, preservation format; no UI freeze |
| PWA, offline, distribution — KEEP packaging discipline / RETEST | prompt worker updates and same-origin data retention reported | P0 real Windows x64/ARM64, iOS/Android, interruption and update rollback; rebuild checksum from exact package source |
| QA/evidence and supply chain — KEEP evidence format / EXPERIMENT CI | 24 test files, 327 historical tests, previous RED/GREEN records | P0 independent oracle + source/build/package identity, reproducible dependency install, SBOM/license review, secrets/dependency scan; no CI workflows at pinned tree |
| Legacy binary/docs/demo data — HOLD reuse | existing archives and screenshots | P0 classify license, consent, PII and provenance before copying, anonymize synthetic fixtures; never publish private family files |

## 4. Isolated executable lab
Runtime: JavaScript tool isolate. Method: manually transcribe four small pure TS helpers into equivalent JS (no imports); compare fixed synthetic cases to explicit oracle. No real data, no network calls from lab, no product edits. To reproduce, copy the JS block to a scratch .mjs and execute with Node. This validates transcription behavior, not the actual TS module build, IndexedDB, browser or server. P05 and M04 are observations of legacy behavior, not desired security/domain acceptance. Proposed follow-up oracle: validate media bytes and explicit ordered-vs-unordered schema policy before use.

| Case | Description | Expected | Actual | Result |
|---|---|---|---|---|
| M01 | Canonical nested object key order | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| M02 | Different values remain different | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| M03 | Undefined optional property matches absent | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| M04 | Array order is significant in legacy comparator | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| P01 | Remote image rejected | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| P02 | Embedded image accepted | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| P03 | Audio rejected as image | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| P04 | Audio accepted as audio | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| P05 | Prefix-only input accepted (boundary observation; not MIME validation) | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| A01 | AI disabled when unset | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| A02 | AI disabled with non-exact flag | \\|f\\|a\\|l\\|s\\|e\\| | \\|f\\|a\\|l\\|s\\|e\\| | PASS |
| A03 | AI enabled with exact opt-in flag | \\|t\\|r\\|u\\|e\\| | \\|t\\|r\\|u\\|e\\| | PASS |
| H01 | HTML text metacharacters escaped | \\|"\\|&\\|l\\|t\\|;\\|&\\|g\\|t\\|;\\|&\\|a\\|m\\|p\\|;\\|&\\|q\\|u\\|o\\|t\\|;\\|&\\|#\\|3\\|9\\|;\\|"\\| | \\|"\\|&\\|l\\|t\\|;\\|&\\|g\\|t\\|;\\|&\\|a\\|m\\|p\\|;\\|&\\|q\\|u\\|o\\|t\\|;\\|&\\|#\\|3\\|9\\|;\\|"\\| | PASS |
| H02 | Null becomes empty text | \\|"\\|"\\| | \\|"\\|"\\| | PASS |

```js
function runLab(){
  // Direct JS transcription of three small pure legacy functions, not full application execution.
  function canonicalRecord(value){return JSON.stringify(value,(_key,nested)=>{if(!nested||typeof nested!=='object'||Array.isArray(nested))return nested;return Object.fromEntries(Object.keys(nested).sort().map(key=>[key,nested[key]]));});}
  function embeddedMediaSource(source,kind){if(source?.slice(0,11).toLowerCase()===`data:${kind}/`)return source;return undefined;}
  function isGeminiEnabled(value){return value==='true';}
  function escapeHtml(text){return String(text??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  const a={id:'S1',meta:{x:1,y:2},links:['S2','S3']}; const b={links:['S2','S3'],meta:{y:2,x:1},id:'S1'};
  const cases=[
    ['M01','Canonical nested object key order',true,canonicalRecord(a)===canonicalRecord(b)],
    ['M02','Different values remain different',false,canonicalRecord(a)===canonicalRecord({...a,meta:{x:3,y:2}})],
    ['M03','Undefined optional property matches absent',true,canonicalRecord(a)===canonicalRecord({...a,unused:undefined})],
    ['M04','Array order is significant in legacy comparator',false,canonicalRecord(a)===canonicalRecord({...a,links:['S3','S2']})],
    ['P01','Remote image rejected',false,Boolean(embeddedMediaSource('https://example.invalid/a.png','image'))],
    ['P02','Embedded image accepted',true,Boolean(embeddedMediaSource('DATA:Image/png;base64,AA==','image'))],
    ['P03','Audio rejected as image',false,Boolean(embeddedMediaSource('data:audio/webm;base64,AA==','image'))],
    ['P04','Audio accepted as audio',true,Boolean(embeddedMediaSource('data:audio/webm;base64,AA==','audio'))],
    ['P05','Prefix-only input accepted (boundary observation; not MIME validation)',true,Boolean(embeddedMediaSource('data:image/','image'))],
    ['A01','AI disabled when unset',false,isGeminiEnabled(undefined)],
    ['A02','AI disabled with non-exact flag',false,isGeminiEnabled('TRUE')],
    ['A03','AI enabled with exact opt-in flag',true,isGeminiEnabled('true')],
    ['H01','HTML text metacharacters escaped','&lt;&gt;&amp;&quot;&#39;',escapeHtml('<>&"\'')],
    ['H02','Null becomes empty text','',escapeHtml(null)],
  ];return cases.map(([id,description,expected,actual])=>({id,description,expected,actual,status:Object.is(expected,actual)?'PASS':'FAIL'}));
}
const results=runLab();
console.table(results);
if(results.some(r=>r.status!=='PASS')) throw new Error('Oracle mismatch');
```

## 5. Transfer to Studio — proposed gates
- CAP-DATA: demonstrate invariant checks, migration and atomic recovery with before/after canonical evidence; zero unreported loss; transfer to Hospital OS, POS, BUNNI where relevant.
- CAP-BE: API permission matrix (actor × action × object × scope), idempotency, stale revision and concurrency failure injection; no unauthorized mutation or data return. No backend chosen.
- CAP-SEC: threat model, deny-by-default, synthetic cross-scope/egress tests, backup protection and dependency provenance; no security certification by task count.
- CAP-QE: pin source/build/runtime, save reproducible commands + oracle + red/green evidence and independent retest. Separate historical reports from fresh tests.
- CAP-OPS: restore on clean device, failure injection, offline/upgrade rollback, record recovery time and lost-record count; thresholds to be set by Founder/Research Lead after needs research.

## 6. Handoff and limits
R04: retain graph/union corpus; challenge living-status, claim-level provenance and array semantics. R06: preserve import validation and original-source mapping; require explicit loss reports. R07: PIN is UI-only; JSON is plaintext; local data eviction and public legacy asset classification need attention. R10: independently reproduce section 4, sample exact-SHA sources and verify counts; challenge all proposed P0 decisions. Research Lead: reconcile overlaps and prioritize actual labs before W0 closure.
Not performed: full checkout/build/test, binary/ZIP checksum recomputation, device/runtime testing, vulnerability scan, repo history privacy audit, or independent certification. No product code, schema, UI, RC2, main, merge or release touched. No private family data used. W0 remains active; W1 locked pending Founder.
