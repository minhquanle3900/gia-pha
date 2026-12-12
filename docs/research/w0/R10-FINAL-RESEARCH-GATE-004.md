# R10 — FINAL RESEARCH GATE 004 | Independent Blueprint acceptance
2026-12-12 | Track A only | Final checkpoint verdict for Founder
Authority: https://github.com/minhquanle3900/gia-pha/issues/18#issuecomment-7652819384

## 1. Exact subject and evidence boundary
Blueprint commit 7f26e11e5dc21c19ba375479c88df127e7efd561, blob 6fe16753316a7cd60355189c4c8db0f8bf8e8736, docs/research/w0/MASTER-RESEARCH-BLUEPRINT-V1.md. Retrieved exact file; GitHub compare against integrated candidate ff1cf039943e5c014a1ebc3bf743cd20e29cb0cc shows one added Markdown file, 97 lines, no source changes. RC2 PR17 still draft/unmerged at 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97. Issue snapshot 72 comments including Lead handoff. No final product/schema/UI decision.
Manifest: 15 groups, 16 immutable text links plus one ZIP, all retrieved. Legacy PR metadata verified. Source validity and actual execution are distinct; external literature not exhaustively reverified and every historical lab not rerun. No private files inspected.

| Manifest | Retrieved blob(s) | Review |
|---|---|---|
| E01 R01 | 8953367f149bffa3579709603a9af8e4a99bd13b | contextual glossary candidate, no field proof |
| E02 R02 | 5762613c9e57ce2f57a232f6e049a9c9d586435b | orthogonal states, source inconsistency excluded |
| E03 R03 | d494c916128edc42087b36617d7695a82af95906 | market signals/claims distinct from runtime |
| E04 R04 | c83edf9fecbb170ad2ce7ecbe56d7337cb9d3ba5 | 9/9 unsupported SQLite RETRACTED per comment 7652266643; exclude entirely |
| E05 R05 | 43844489cf354394e5303f795bf127ddc77bd9a0 | reference research, range/license HOLD |
| E06 R06 | 60810a6d3a09300f759c36d0d93ffafc16d37ddd | 28/31 reported; three failures retained; separate OCR runs |
| E07 R07 | ef4e3e83514ab30d7df486aa27142e373c385034 | crypto/authorization primitives, not security certification |
| E08 R08 | bd4b77b2c430f19a276b531f014d6d218331602a | concepts, accessibility NOT RUN |
| E09 R09 | 7f28b3a6f0024f7e881308287597b18a778b421a | component execution reported, no production baseline |
| E10 R10 | 5ef7a03be27c8eba301cd2aff01243c848e0a58c; 490a0297115da7c7aa569ae8cc5614f1cf5919e4 | prior scoped reviews, not substitutes for exact replay |
| E11 R02 joint field bank | 3dc003239dfad4c8442c71bad76ea2bfb8f098f4 | section 3 canonical candidate, section 4 method; Track B NOT RUN |
| E12 R06 | 983b8c7e4debb83a4a9fe97d9b6318f42b42305f | metadata adapter, parser not fully integrated |
| E13 R09 | de9a5da33ee8b9c9387610eb6e1c6bd21c460abe; 869da0fa7f7a1f8f871b262805f50520429e2be2; ZIP 2c5634b433583b2d11b731a5011264a62adfd92c | exact candidate verified/replayed below |
| E14 R10 | 421fd6b271dd2639845f89dde3db167d517f36e8 | I04-01–07 retained and now exercised on actual HTTP runtime |
| E15 RC2 | PR17 metadata verified at exact head above | historical 327/327 reported, NOT RUN |

## 2. Independent exact replay — VERIFIED narrowly
Retrieved original candidate ZIP as base64 using GitHub connector; transferred bytes to isolated local scratch. Direct raw network fetch failed DNS; connector retrieval succeeded previously at exact SHA, copied bytes independently checked against pinned SHA256 and Git blob. ZIP CRC test no bad members; exact names lab.py, results.json.
| Object | Measured SHA256 | Result |
|---|---|---|
| candidate.zip (7845 bytes) | 55aa395a9d6dbf668a348603df267dc201e17301b704db64efe61a7a73e716c5 | MATCH |
| lab.py (20548 bytes) | b2c0679077f6a35e25813bf7b95a763e3fd75c138b0b2a7d8bf9a778879e3432 | MATCH |
| results.json (11402 bytes) | 127ca501177d58f52dbfe580189bad830a5fdac1c795449f293da571dbc853fd | MATCH |
| recheck.json (actual R10 stdout) | 127ca501177d58f52dbfe580189bad830a5fdac1c795449f293da571dbc853fd | BYTE IDENTICAL |
Git blob SHA1 recomputed with Git header: 2c5634b433583b2d11b731a5011264a62adfd92c.
Runtime Python 3.13.5 / SQLite 3.46.1 / cryptography 46.0.4. Command python lab.py > recheck.json 2>recheck.stderr. Exit 0, stderr empty, 63/63 author assertions reproduced, result rows identical; source hash unchanged after tests. R09 baseline 39/39 local-only archive NOT RUN. Replaying authored assertions is independent execution but not an independent oracle and not product validation.

## 3. Independent negative oracle — actual HTTP/SQLite
Seven previously identified findings tested against exact candidate, not transcribed logic. No source modifications. Scratch test driver imports original lab, uses Python trace at existing archive checkpoint to call existing real loopback HTTP helper; each probe starts fresh temp DB, synthetic grants/withdrawal injected as controlled fixture state where needed. Stops after probe; server finally shuts down. No private data or network delivery. Expected outcomes derived from Blueprint/Order 003 contract, not author checks.

| ID | Expected | Actual | Disposition |
|---|---|---|---|
| I04-01 | propose-only principal cannot create accepted claim | HTTP 200, revision 0, accepted row persisted | P0 RED |
| I04-02 | undo requires stored authorized single-use command; no implicit second inverse | first HTTP 200 rev2, second HTTP 200 rev3, accepted again | P0 RED contract mismatch; distinct explicit redo policy could be designed later |
| I04-03 | reject incoherent restore or preserve usable coherent history | edit HTTP 200 rev2, restore HTTP 200, claim rev1, audit rev0/1/2, subsequent valid review HTTP 400 | P0 RED |
| I04-04 | caller digest alone not verified artifact | HTTP 200 VERIFIED_BYTES without artifact resolution | P1 RED |
| I04-05 | combining-mark-only label rejected | HTTP 200 U+0301 | P1 RED |
| I04-06 | withdrawal must suppress subsequent disclosure absent separate approved basis | after synthetic policy capture/distribute both 0, reader HTTP 200 and C visible | P0 RED for conservative research contract |
| I04-07 | boolean send revision invalid; no dispatch | HTTP 200 sent, mock sink C | P1 RED strict input; parser/preview/date-to-dispatch remain unrun |

0/7 independent acceptance oracles satisfied (7 counterexamples confirmed). These results do not negate 63/63 authors' checks; they reveal coverage gaps. No aggregate score combining suites. Recipient preview, real delivery race, actual calendar-to-outbox, full parser, full graph, real identity/key custody and true parallel request tests NOT RUN. No claim of deployed vulnerability. Report 004 previously used targeted scratch/static methods; this final review supersedes that limitation for these seven paths only.

Reproduction driver below (scratch only, not a new lab or remediation). Driver SHA256 from execution: 75dd400ce6018811852114f5444696fcdecdb9685644ca1eb2f767032ad3f421; output SHA256 114abaf13a2532dea5f803edf740f0be5601786f396d80f8630c6083957f9f60. Execute alongside extracted lab.py as python r10_probe.py > r10-probes.json. Exact script:
```python
import lab,sys,tempfile,pathlib,sqlite3,json,hashlib
# Read-only tracing to invoke existing HTTP helper at an existing fixture checkpoint.
# No modifications to candidate source; each probe uses a fresh temporary database.
line=next(i for i,s in enumerate(pathlib.Path(lab.__file__).read_text().splitlines(),1) if "blob=call('archive')[1]" in s)
class StopProbe(Exception): pass
results=[]
def probe(name,fn):
    with tempfile.TemporaryDirectory() as tmp:
        p=pathlib.Path(tmp)/'lab.sqlite'
        def trace(frame,event,arg):
            if frame.f_code is lab.run.__code__ and event=='line' and frame.f_lineno==line:
                results.append(dict(id=name,**fn(frame.f_locals,p)))
                raise StopProbe()
            return trace
        try:
            sys.settrace(trace);lab.run(p)
        except StopProbe: pass
        finally:sys.settrace(None)
def setup_propose(f,p):
    with sqlite3.connect(p) as c:
        c.execute('INSERT INTO grantx VALUES (?,?)',('propose-only',json.dumps(dict(tenant='A',role='editor',branches=['X'],epoch=0,caps=['propose']))))
    status,body=f['call']('claim',{**f['claim']('BYPASS','1','2'),'review':'accepted'},'propose-only')
    rows=[x for x in f['state']()['claim'] if x[1]=='BYPASS']
    return dict(expected='deny or stage disputed; no accepted row',actual={'http':status,'body':body,'review':rows[0][7] if rows else None},pass_=not rows or rows[0][7]!='accepted')
def undo(f,p):
    first=f['call']('undo',{'id':'C','rev':1});second=f['call']('undo',{'id':'C','rev':2}); row=next(x for x in f['state']()['claim'] if x[1]=='C')
    return dict(expected='second reversal of same command denied unless separate explicit authorized inverse',actual={'first':first,'second':second,'review':row[7],'rev':row[11]},pass_=second[0]!=200)
def restore(f,p):
    blob=f['call']('archive')[1]; first=f['call']('review',{'id':'C','rev':1,'review':'disputed'}); rest=f['call']('restore',{'blob':blob}); st=f['state'](); nxt=f['call']('review',{'id':'C','rev':1,'review':'disputed'}); return dict(expected='coherent history and subsequent valid update or restore rejected',actual={'edit':first,'restore':rest,'claim_revision':next(x[11] for x in st['claim'] if x[1]=='C'),'audit_revisions':[x[3] for x in st['audit'] if x[1]=='C'],'next_review':nxt},pass_=rest[0]!=200 or nxt[0]==200)
def verify(f,p):
    out=f['call']('verify',{'digest':hashlib.sha256(b'synthetic trusted artifact').hexdigest()});return dict(expected='declaration only unless actual artifact resolved',actual=out,pass_=out[1]!='VERIFIED_BYTES')
def label(f,p):
    out=f['call']('title',{'id':'1','label':'\u0301'});return dict(expected='reject combining mark only',actual=out,pass_=out[0]!=200)
def consent(f,p):
    with sqlite3.connect(p) as c:c.execute("UPDATE policy SET capture=0, distribute=0 WHERE t='A' AND s='S'")
    out=f['call']('read',token='reader');ids=[x[0] for x in out[1]];return dict(expected='no distribution after withdrawal absent separate lawful basis',actual={'http':out[0],'visible_claim_ids':ids},pass_='C' not in ids)
def revision(f,p):
    out=f['call']('send',{'id':'C','rev':True});return dict(expected='reject boolean revision and no sink call',actual={'http':out[0],'body':out[1],'sink':f['sink'][:]},pass_=out[0]!=200 and not f['sink'])
for name,fn in [('I04-01-propose-only-accepted',setup_propose),('I04-02-undo-repeat',undo),('I04-03-restore-history',restore),('I04-04-digest-only',verify),('I04-05-combining-only',label),('I04-06-withdrawal-read',consent),('I04-07-send-bool-rev',revision)]:probe(name,fn)
print(json.dumps(results,ensure_ascii=False,indent=2))
```

## 4. Blueprint quality and six W0 exit checks
1. Research briefs/evidence register: ACCEPT consolidated document, exact links resolved, retraction and reported/verified labels retained. Independent replay upgrades E13 narrowly in this supplemental report; original Blueprint remains immutable.
2. Glossary/actors/JTBD/lifecycle: ACCEPT candidate synthesis, not observed workflows; explicit review/visibility/capture/distribution, claim vs conclusion, date vs policy, heritage and stewardship distinctions. Mapping to v0.1 still reduced (owner/editor/reader, ancestry/social, owner-only restricted, bool consent). No lossless product schema or cultural truth claimed.
3. Anonymized scenarios: ACCEPT research scenario register S01–S07; HOLD technical completeness. S01 review RED; S02 consent/recipient RED/HOLD; S03 undo RED; S04 deterministic reauth reproduced, true concurrency HOLD; S05 restore RED, parser HOLD; S06 sparse date/label/digest/send typing RED/HOLD; S07 exact replay VERIFIED but negatives RED.
4. Capability gaps/reuse: ACCEPT research inventory, no level score; legacy 327 historical not rerun; no actual production readiness. R04 false/unsupported run excluded; R09 component and integrated results not summed.
5. Concepts/non-goals/privacy/validation: ACCEPT candidate alternatives A/B/C/none and canonical 12-question bank; no concept winner or field observation. F01 private legacy classification P0 HOLD, F05 external fieldwork HOLD. Q9 privacy/withdrawal covers sharing preferences; explicit capture vs publication consent remains in protocol and must be distinguished in conversation. No teacher contact authorized.
6. Independent final exact review: DELIVERED with mixed verdict below; Founder decision pending. No automatic gate transition.

Research documentation: GREEN / ACCEPT AS RESEARCH BASELINE (not GREEN W0 exit; no missing documentation blocker to archiving this exact version). Internal Track A research campaign: recommend Founder accept bounded research deliverables and close expansion administratively with residual risk ledger; not declare every research hypothesis or W0 exit met. Formal W0 exit: HOLD under original six criteria. W1 specification authorization: LOCKED pending Founder decision, real-needs validation decision and explicit residual gate treatment. Product development readiness: RED on candidate P0 counterexamples, HOLD untested controls; no implementation/pilot/release authorization. F01 HOLD confidential; F02 legacy approximation REJECT for exact date, replacement research only provider/range/license HOLD; F03 RED; F04 partial; F05 HOLD; F06 partial (63 reproduced but negative coverage fails). Do not require perfect product within W0; carry as mandatory gates before corresponding implementation/real-data/release if Founder later opens specification.

## 5. Founder decision recommendation
Accept and freeze Blueprint 7f26e11 as research baseline plus R10 final gate record. Stop additional lab/research expansion in Track A as instructed. Keep candidate as learning asset, never production foundation by default. Next decision for Founder only: confidentially classify legacy asset exposure and authorize separately scoped Track B teacher/family dialogue if desired; decide when to open W1. If later authorized, W1 must explicitly encode unresolved P0 and acceptance oracles, not quietly waive them or require unauthorized fixes now. Prioritize separate propose/review, stored undo, coherent restore, consent/recipient read/send, typed revisions; field needs and concept selection remain open. No code changes, no new lab, no correction to Blueprint, no merge, deployment, release, self-certification or W1 authorization by R10. 
