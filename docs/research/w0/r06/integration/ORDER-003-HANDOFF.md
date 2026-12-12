# R06 contribution to ONE Integrated Research Lab — Order 003
Status: component candidate delivered to R09, NOT integrated or independently accepted. No new integration branch, no standalone lab, no product changes. References: Lead acceptance #7652135757, R10 red team #7652204369 (c1be76314438d560245c6b65c279a9c6ccefd582), Order #7652234193, R06 canonical closure a22bc6e6aba49b3b7cb3cae066c4bbb886e25f58. R09 ACK #7652249331 identifies research/w0-integrated-lab as sole integration branch. Canonical v0.1 contract not yet available at time of preparation; R09 adapt interface and resolve naming with R04/R07, not a competing contract.

## Patch input for R09
[Candidate intake_gate.py](https://github.com/minhquanle3900/gia-pha/blob/d4508d646181d5d08448bab90a2dd16ae358a93c/docs/research/w0/r06/integration/intake_gate.py) (stdlib; blob 55cf3366da63defa25e6e950b0efb9faea5ab0b2). inspect_archive(bytes) -> METADATA_OK or QUARANTINE. METADATA_OK is only central-directory metadata precheck, never authority to extract, accept schema, trust content or mutate graph. stage_source(bytes, trusted_parser_status) -> REVIEW_REQUIRED or QUARANTINE plus digest for recognized parser statuses. Even EXACT_CANDIDATE needs human review. Never accept parser status, role, tenant, consent, epoch or digest from caller as trusted assertions. R09 owns actual persistence and auth, R04 claim graph, R07 principal/revoke/restore. R06 does not redefine their enums.

## Exact local component smoke, synthetic bytes only
Python 3.13.5; actual ZIP files created in memory. Source local SHA256 78932672921eb45b9fee4424a3429fee541c4e6c12b2023a80c1e046b5603b6b. GitHub readback matched submitted source string; remote SHA256 not separately computed. Run with module import path configured:
```python
import io, zipfile, warnings
from intake_gate import inspect_archive, stage_source
warnings.simplefilter('ignore', UserWarning)
def archive(names):
    b=io.BytesIO()
    with zipfile.ZipFile(b,'w') as z:
        for n in names: z.writestr(n,b'x')
    return b.getvalue()
cases=[(['word/document.xml'],'METADATA_OK'),
       (['word/document.xml','word/document.xml'],'QUARANTINE'),
       (['C:/outside'],'QUARANTINE'),(['a/../b'],'QUARANTINE'),
       (['a','a/b'],'QUARANTINE'),(['Word/a','word/A'],'QUARANTINE'),
       (['a\u0301.txt'],'QUARANTINE'),(['CON.txt'],'QUARANTINE'),
       (['a.'],'QUARANTINE'),(['word/vbaProject.bin'],'QUARANTINE')]
for names, expected in cases:
    actual=inspect_archive(archive(names))
    print(repr(names),expected,actual)
    assert actual==expected
for s in ['EXACT_CANDIDATE','UNCERTAIN','FAILED',None]:
    print(repr(s),stage_source(b'synthetic',s))
```
Observed: all 10 assertions match; benign metadata OK, all 9 adverse name cases quarantine, including both R10 counterexamples. Four additional observations (not asserted in run): EXACT_CANDIDATE and UNCERTAIN -> REVIEW_REQUIRED, FAILED and None -> QUARANTINE. For recognized parser values, digest of b'synthetic' b3cc0475bb78a5026098858e9889acf666d31062d513d303314eca31d36e72f2. No actual extraction, no DB/API execution in these component probes; not independent oracle or integrated result. Prior real DOC/PDF parser failures remain HOLD, not replaced by metadata smoke.

## Mandatory integration contribution: scenario 5 and cross-cutting 1–4
R09 use same harness/tenant/principal/DB/outbox as shared scenario, not a second database. The following expected outcomes are proposed, NOT RUN; R10 independent oracle needed.
| Scenario | Inputs and operation | Expected persisted-state oracle |
|---|---|---|
| R06-I1 | authorized actor F1 source synthetic bytes S1, parser uncertain with raw date '15/08?' | source digest preserved, staged review only; no accepted graph mutation or reminder; uncertainty not converted; source intake audit only if authorized |
| R06-I2 | duplicate member archive and drive-qualified archive above; optional benign metadata positive | reject/quarantine with no extraction/restore or graph/domain audit/outbox; permitted security-denial audit separate; benign metadata only cannot commit |
| R06-I3 | source S1, two reviewed contradictory claim literals '15/08?' and '16/08?', one restricted | retain both citations and raw literals; review does not widen scope or distribution consent; unauthorized graph/export/outbox reveals neither restricted claim nor its existence |
| R06-I4 | same authorized intent replay vs changed source/revision/mapping under same key | identical replay no additional effects only after current rights rechecked; changed intent conflict; stale/revoked principal denied regardless of previous success |
| R06-I5 | late invalid FK / consent revoked between check and commit / injected interrupt | rollback all graph, domain audit, outbox writes; authorized source/stage preserved per policy; security denial separate; no notification or export |
| R06-I6 | authentic archive with invalid graph or schema / unauthorized restore | reject before replacement; current DB unchanged; validate actual archive authority and graph constraints, not just digest/authentication |
Contract constraints: original bytes held separately by server, digest recomputed and compared against trusted stored source; locator binds page/region or row/cell + raw transcription; claim ID references immutable reviewed revision, no automatic entity linking. Idempotency key scoped to tenant+actor+operation, intent hash binds source SHA, selected claim revisions, mapping, target version, operation; server canonical serialization of typed validated input, not raw client strings. Recheck grant epoch, capture/distribution consent, current review revision and graph invariant inside mutation transaction; reauthorize export/send at actual side-effect boundary. R09 owns durable concurrency/replay implementation. Do not use stage_source digest as cryptographic authentication or proof of truth.

## Limits and stop
Conservative gate rejects explicit directory entries and non-NFC paths, possibly benign ZIPs; limits are synthetic harness choices, not product compatibility policy. Does not validate local headers, CRC, decompression sizes in practice, symlink extraction, nested payloads disguised by extensions, XML external relationships, parser process isolation, complete Windows filename semantics or all Unicode confusables. No extraction performed or approved. For shared lab keep malformed archives rejected and valid archive transport bounded; full parser security and real document ingestion HOLD. Stage source is a pure proposal with no storage or permission enforcement. R09 must integrate and execute actual API→DB scenario 5; R10 challenge pinned final. No real records, no new independent lab or production change. W1 LOCKED.
