# R06 — Heritage Digitization & Provenance | W0 research brief v0.1
Date: 2026-12-12. Issue #18. ACK: #issuecomment-7651801183. Status: initial evidence delivered; HOLD for validation. W1 locked. Public-safe synthetic material only.

## Evidence register
| ID | Source | Evidence / application | Limit |
|---|---|---|---|
| S01 | https://www.digitizationguidelines.gov/guidelines/digitize-technical.html | OBSERVED: FADGI 2023 still image digitization; faithful capture, masters and derivatives | Not a claim of FADGI compliance |
| S02 | https://www.digitalpreservation.gov/personalarchiving/records.html | OBSERVED: personal records organization, preservation and periodic readability checks | Not a family-specific backup test |
| S03 | https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/ | OBSERVED: fixity metadata and checksum comparison | Hash proves byte consistency against a trusted baseline, not historical truth or authenticity |
| S04 | https://www.w3.org/TR/prov-dm/ | OBSERVED: entity/activity/agent and derivation | Conceptual reference, not mandate RDF or graph database |
| S05 | https://gedcom.io/specifications/FamilySearchGEDCOMv7.html and https://gedcom.io/techfaqs/ | OBSERVED: source record and citation PAGE; transfer evaluation | Not evidence of interoperability in our product |
| S06 | https://www.unicode.org/reports/tr15/ | OBSERVED: canonical equivalence, normalization | Normalization is not identity resolution |
| S07 | https://tesseract-ocr.github.io/tessdoc/Data-Files and https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html | OBSERVED: vie language model, image quality/layout limitations | No claim of handwriting/Han/Nom support |
| S08 | RC2 exact SHA 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97 | OBSERVED static source: IMPORT_EXPORT.md, GEDCOM_SUPPORT.md, src/models/genealogy.ts, src/services/{csvImportService,importValidationService,jsonBackupService,gedcomService}.ts | No runtime executed, no private sample inspected |

## Legacy asset review (static only)
- KEEP candidate: JSON preview/validation and merge conflict handling, full snapshot collections and media data URLs; external URL caveat in IMPORT_EXPORT.md. Retest restoration of exact originals, media resolution and completeness; no evidence of cryptographic fixity in inspected model.
- KEEP candidate: CSV quote/multiline parsing, BOM template, row errors and unique relationship name resolution (csvImportService.ts:416–445). IMPROVE candidate: evidence retention, explicit relationship type (current CSV constructs biological edges), uncertain identities, source coordinates and import transaction audit.
- IMPROVE candidate: GEDCOM 5.5.1 conversion. Documented loss of media, life events, stories and some fields; not lossless archival export. GEDCOM_SUPPORT.md lists _COURT while implementation emits/reads _COURTESY (gedcomService.ts:299,689); reconcile docs and cross-tool mapping; no runtime test here.
- EXPERIMENT: source-linked claims, original/derivative chain, review history, portable manifest. Person/Relationship/Media/FamilyStory interfaces provide fields, media associations, story context and timestamps but inspected snapshot has no explicit source-citation/claim/revision collection. This is a model observation, not an exhaustive security audit.
- REJECT automatic overwrite of originals, guessed ancestry, treating OCR confidence as historical accuracy, export claims that ignore losses.

## Workflow candidate (not W1 specification)
Receive with custodian consent and scope; record physical document identity and custody separately from original digital bytes. Quarantine untrusted inputs; validate signature/MIME/limits, avoid macro execution/external links. Hash exact original bytes, copy to private immutable-by-policy storage; preserve physical item and capture all pages in order. Make separate derivatives (crop/deskew/OCR/transcription), each with parent id, operation, tool/version, checksum. Extract draft claims with source/page/region or row/cell/timecode, exact quote and uncertainty. Verify with authorized human, compare independent sources; retain conflicting claims. Preview mapping, losses, duplicates and unresolved edges. Commit only approved decisions atomically or abort; retain revision/audit and rollback. Export allowed scope with original bytes, manifest, citations, revision history and loss report; verify checksums and restore offline. No public GitHub family data, including private hashes or metadata.
Minimal conceptual record: Artifact(original/derivative, SHA-256, format, acquisition, access scope); Locator(page/region/cell/time); Transcription(raw text, method, revision); Claim(subject/predicate/value/raw literal, source locator, status); Review(actor, decision, rationale, timestamp); ImportBatch(staged/approved/committed/aborted, mapping/losses). Candidate only. Consent/revocation, retention, encrypted backups and access-filtered export delegated to R07; no promise that immutable storage overrides lawful deletion.
Separate confidence of extraction, interpretation, evidence reliability, and review status. A reviewer approval is not historical certainty. No forced conversion of lunar/partial dates; R05 rules. No duplicate merge based on name alone; R04 graph invariants.

## Lab R06-E01 — executed local synthetic OCR & encoding
Tesseract 5.5.0, vie model SHA256 79df64caf7bcfb2a27df5042ecb6121e196eada34da774956995747636d5bfa1; Python 3.13.5, Pillow 12.3.0, DejaVuSans.ttf size 40, grayscale, PSM 6. No external OCR, no actual family record. Ground truth:
```text
Mẫu A: tên húy chưa rõ.
Ngày mất: 15/08 âm lịch?
Đời thứ 3; cha: chưa xác định.
```
Clean 1000x240: exact normalized text; edit distance 0/79, CER 0%; image SHA256 8b9436c39fe400da476aee09955b3782a03652c560fbf060bd8616275ae939e6.
Degraded resize 330x80 + GaussianBlur(1.2): 'rõ' -> 'rô', 'Đời' -> 'Đồi'; 2/79, CER 2.5316%; SHA256 385345ac5ea1bf363c1fbeea708d4f563e5ed5804f4ce6b8fbe55aa645941c0c.
CER = Levenshtein distance / reference characters after NFC and whitespace folding. Clean and degraded one sample each; not a benchmark, not an accuracy guarantee. Degraded result falsifies exact-transcription assumption; review required. Images generated locally, not uploaded.
Executed Python probes: NFC/NFD same canonical value but different raw strings TRUE; accent-fold collision Đỗ/Đô TRUE; UTF8 BOM roundtrip TRUE; direct cp1258 encode(errors=ignore) roundtrip for Việt FALSE (observed lossy counterexample, not unexpected lab failure); decomposed cp1258 NFC roundtrip TRUE; changed-byte SHA256 differs TRUE; quoted multiline CSV TRUE; strict invalid UTF8 rejection TRUE. These are standard-library probes, not tests of production import.

### Reproduction (Python + Pillow + local Tesseract)
```python
import hashlib, unicodedata as u, subprocess, csv, io
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
from tempfile import TemporaryDirectory
truth = 'Mẫu A: tên húy chưa rõ.\nNgày mất: 15/08 âm lịch?\nĐời thứ 3; cha: chưa xác định.'
norm = lambda s: ' '.join(u.normalize('NFC',s).split())
def edit(a,b):
    r=list(range(len(b)+1))
    for i,c in enumerate(a,1):
        t=[i]
        for j,d in enumerate(b,1):
            t.append(min(t[-1]+1,r[j]+1,r[j-1]+(c!=d)))
        r=t
    return r[-1]
with TemporaryDirectory() as d:
    p=Path(d)
    font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',40)
    im=Image.new('L',(1000,240),255)
    ImageDraw.Draw(im).multiline_text((25,20),truth,font=font,fill=0,spacing=12)
    im.save(p/'clean.png')
    im.resize((330,80)).filter(ImageFilter.GaussianBlur(1.2)).save(p/'degraded.png')
    for f in ('clean.png','degraded.png'):
        s=subprocess.check_output(['tesseract',str(p/f),'stdout','-l','vie','--psm','6'],text=True)
        print(f,repr(s),edit(norm(truth),norm(s)),len(norm(truth)),hashlib.sha256((p/f).read_bytes()).hexdigest())
    raw=(p/'clean.png').read_bytes()
    assert hashlib.sha256(raw).digest()!=hashlib.sha256(raw+b'X').digest()
a='Đỗ'; b=u.normalize('NFD',a)
assert a!=b and u.normalize('NFC',a)==u.normalize('NFC',b)
fold=lambda s: ''.join(c for c in u.normalize('NFD',s.lower()) if not u.combining(c)).replace('đ','d')
assert fold('Đỗ')==fold('Đô') and 'Đỗ'!='Đô'
assert 'Mẫu A'.encode('utf-8-sig').decode('utf-8-sig')=='Mẫu A'
assert 'Việt'.encode('cp1258',errors='ignore').decode('cp1258')!='Việt'
assert u.normalize('NFC','Viê\u0323t'.encode('cp1258').decode('cp1258'))=='Việt'
assert list(csv.reader(io.StringIO('A,"dòng 1\ndòng 2"\n')))==[['A','dòng 1\ndòng 2']]
try: b'\xff'.decode('utf-8')
except UnicodeDecodeError: pass
else: raise AssertionError('Invalid UTF8 accepted')
```

## Oracle pack (candidate; NOT RUN unless noted E01)
| Case | Synthetic input | Required outcome |
|---|---|---|
| P01 | Original bytes + cropped derivative | both stored separately, original hash unchanged; derivation linked |
| P02 | one-byte mutation | reject against trusted manifest (E01 hash probe only) |
| P03 | UTF8 BOM, NFD, CP1258, invalid UTF8 | explicit decode; preserve raw; warn/block lossy decode (E01 primitives only) |
| P04 | VNI/TCVN3 unknown encoding | hold, manual confirm; never silently guess |
| P05 | two candidate persons with identical name | no auto link, reviewer resolves or leaves unknown |
| P06 | source A says 15/08 lunar; source B 16/08 lunar | both claims, unresolved contradiction; no fabricated consensus |
| P07 | partial date/unclear parent | preserve literal and unknown, no automatic certainty |
| P08 | OCR substitution | retain source and OCR text; require critical-field confirmation (E01 counterexample) |
| P09 | failed import midway | no partial writes; original/staging remains safely recoverable |
| P10 | duplicate reimport | idempotent by batch/source/decision; distinct claims preserved |
| P11 | export with unsupported GEDCOM fields | exact field-loss manifest, user warning, separate archive export |
| P12 | scoped export of living person | no restricted metadata, filenames, thumbnails or source leakage |
| P13 | renamed/spoofed file, macro-bearing document, huge archive | quarantine, no execution, bounded parsing |
| P14 | restore missing derivative, original intact | report missing content; no silent full-success claim |
| P15 | correction to published claim | append revision with reason; permission checked; no silent overwrite |

## Capability gaps and transfer
Document ingestion: baseline observed RC2 CSV/JSON/GEDCOM, Word/PDF/image ingestion not verified. Train format sniffing, safe parsing and encoding review. Evidence modeling: W3C PROV concepts and claim-level citation; design capability CANDIDATE. OCR: one synthetic paired experiment verified; no handwriting benchmark. Data integrity: basic hash and decode probes verified; transactional recovery and scoped export NOT RUN. Security: untrusted file intake and scoped artifacts must be independently tested; no security certification. Reusable across hospital archives, SchoolSpace and other Studio imports: raw/staging/verified separation, source locators, non-destructive normalization, explicit loss accounting, review/restore gates. Do not reuse personal data across projects.

## Coordination and gate
R04 claim/graph interfaces and unresolved identities; R05 literal lunar dates; R07 access/consent/retention/export threat model; R09 retest legacy RC2 exact SHA; R10 independently reproduce lab and challenge source, claims and privacy. R02 interview: who holds originals, who may correct, who can approve; no actual interviews executed here. Need synthetic Word .doc/.docx, PDF scans, layout, handwriting/Han/Nom and independently reviewed representative fixture pack; need actual parser/security/restore experiments before W0 exit. No real family data inspected or published in this execution. No production edits, no schema/UI commitment, no W1. Research branch already existed from main initial import; do not merge into RC2 or main automatically. Report-only handoff.
