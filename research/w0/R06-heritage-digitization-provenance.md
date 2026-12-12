# R06 — Heritage Digitization & Provenance | W0 Research 001
12/12/2026 · REFOUNDATION #18 · Research candidate, not product specification
Disposition: READY FOR R10 REVIEW / W1 LOCKED. No production code, schema, UI, deploy or RC2 change. All experimental records are synthetic. No private family documents were read or uploaded in this stream.

## 1. Core finding
A genealogy is not just a tree: it is a set of claims traceable to original evidence. OCR is a transcription suggestion, not an identity oracle. Preserve original bytes, distinguish transcription from normalized/search text, link each claim to precise evidence, keep competing claims, and require human confirmation before any graph mutation. A hash establishes byte integrity, not historical truth, authorship or permission.

## 2. Evidence register (consulted 2026-12-12)
| ID | Source | Evidence / application | Limit / label |
|---|---|---|---|
| E01 | FADGI, https://www.digitizationguidelines.gov/ | Still-image digitization guidance; preservation master distinct from access derivatives | Institutional benchmark, no certified scanner or FADGI compliance here; VERIFIED source |
| E02 | Library of Congress https://www.loc.gov/preservation/care/scan.html | Safe handling of fragile/bound originals | Physical handling needs owner/conservator judgement; VERIFIED source |
| E03 | LOC personal archiving https://www.digitalpreservation.gov/personalarchiving/records.html | Inventory digital files and preserve copies | Adapt to household resources; VERIFIED source |
| E04 | PREMIS 3 https://www.loc.gov/standards/premis/v3/ | Objects, Events, Rights, Agents as a preservation vocabulary | Lightweight adaptation, not PREMIS conformance; VERIFIED source |
| E05 | Unicode UAX15 https://www.unicode.org/reports/tr15/ | NFC for canonical equivalence while keeping raw strings | NFC does not repair mojibake or prove identity; VERIFIED source |
| E06 | Tesseract https://tesseract-ocr.github.io/tessdoc/Data-Files and https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html | Vietnamese vie model; image degradation and skew matter | Model availability does not imply historical/Hán Nôm accuracy; VERIFIED source |
| E07 | FamilySearch GEDCOM 7 https://gedcom.io/specifications/FamilySearchGEDCOMv7.html | Source citation, open interchange and archival intent | Receiver/extension compatibility and media coverage must be tested; VERIFIED source |
| E08 | RC2 exact commit 7b745ebe553e6db6813ae2095d6f3bd11bc0ed97, IMPORT_EXPORT.md blob 79af11c6a5857079191ab363ee9bc8d6bf999031; GEDCOM_SUPPORT.md blob ed24af68de4f9d02b833f9ab03baf05d3cd75f2b | Documented JSON full backup, conflict blocking, GEDCOM 5.5.1 UTF-8 with custom extensions and explicitly lossy exchange | OBSERVED documentation, not runtime verification; do not assume all media or provenance recoverable |
| E09 | Local synthetic lab below | Clean print misread identifier, degraded print misread letters/digits | VERIFIED limited experiment; no population inference |
| E10 | Public repository main root listing | Two PDF filenames suggest genealogical records; content and authenticity not inspected | OBSERVED metadata only, potential privacy incident; R07/R09 to inspect securely, no links/names duplicated |

## 3. Intake and verification workflow (CANDIDATE)
1. Consent/rights check before intake: owner, permitted viewers, purpose, restrictions, copyright, living-person data. Default private; reject unauthorized external OCR/cloud uploads. Separate user-private archive from public research corpus.
2. Inventory and quarantine original: record file ID, actual type vs extension, byte length, SHA-256, ingest time, acquisition method, access class. Preserve original as read-only; enforce sandboxed parsing, size/page limits, reject macros/active content, zip bombs and path traversal. Never follow remote links automatically. Physical originals remain with custodian.
3. Capture: safe overhead camera/flatbed as appropriate, page order, consistent light, retain unretouched master; start evaluation at 300–400 ppi for normal printed material, higher if small detail requires it. This is a trial setting, not FADGI certification. Keep cropped/deskewed/resized derivatives separately with transform log; access copies may redact.
4. Route extraction by type:
   - DOC/DOCX: extract text/tables and reading order with sandboxed offline conversion; preserve original and record parser version. Legacy .doc may need separate converter. Do not run macros.
   - Text PDF: extract embedded text and positions first; compare with rendered page, preserve layout/reading order. OCR only image-only or failed text regions.
   - Scan/photo: local OCR; retain page/region and raw text, language/model/version, confidence if available; manual transcription for ambiguous sections.
   - Old Vietnamese VNI/TCVN3/other encoding: strict decode where applicable, detect candidates, preview in context; never silently guess/overwrite. UTF-8 NFC is for derived fields, not raw. Hán Nôm and handwriting go to qualified human transcription; no claim of automatic support.
   - CSV/Excel: explicit headers and column/relationship mapping; preserve cell source coordinate and raw display/formula distinction, no formula execution. GEDCOM: parse version and unsupported tags; reject dangling references; report loss before import.
5. Stage transcription -> individual claims: one claim per asserted field or relation, not one confidence number for a person. Preserve raw line and source location. Unclear/missing/conflicting values remain explicit.
6. Review: show original region alongside text and candidate, ask reviewer to accept/correct/defer/dispute. Critical fields (IDs, names, parentage, dates, living status) always reviewed regardless of OCR confidence. More than one plausible identity -> block auto-link. A reviewer can approve faithful transcription without accepting historical truth.
7. Commit only approved claims after graph invariant validation, preview of adds/updates/conflicts/loss, snapshot, atomic apply and audit entry. Re-import same evidence idempotently; never replace database merely because extraction succeeds. Rollback must preserve evidence and history.
8. Archive/export: original + manifest + derivatives + claims + review/audit + checksums + access policy in portable backup. Verify restore separately, loss report for GEDCOM. Share redacted access copies only and enforce same scope on thumbnails, search index, logs, exports.

## 4. Minimal conceptual evidence contract (not DB schema)
- SourceObject: sourceId, sha256, bytes, mediaType, originalFilename(private), acquiredAt, acquisitionMethod, rightsRef, accessScope.
- Derivative: derivativeId, sourceId, sha256, transform/tool/model/version, createdAt, sourcePage mapping.
- Citation: sourceId, page/sheet/cell/paragraph, region coordinate and coordinate basis, raw excerpt or secure reference; optional derivativeId.
- Claim: claimId, subjectCandidateId, predicate, rawValue, normalizedValue?, calendar/precision?, citationIds, status (proposed/confirmed/disputed/unknown/rejected), historical assessment, reviewerId?, supersedes?.
- PreservationEvent: eventId, objectId, actor, action, timestamp, outcome, previous/next hash, policyVersion.
- Rights/scope: permitted operation and audience; private by default. No raw text/filename in public telemetry.
- Separate transcription confidence, evidence credibility and reviewer decision. No forced numeric score for historical truth. Same file hash can indicate a duplicated copy, not independent corroboration; same normalized name never implies same person.

## 5. Synthetic scenario/oracle pack (CANDIDATE; not product execution)
| Case | Input | Required output |
|---|---|---|
| A01 | P01 becomes PO1 from OCR | flag mismatch; no auto-link or new person |
| A02 | NFC/NFD forms of Đặng Mẫu | normalized search matches; raw strings remain |
| A03 | Mẫu vs Mâu | distinct names; possible search suggestions only |
| A04 | invalid UTF-8 byte FF | quarantine / encoding decision; no replacement-character save |
| A05 | exact byte duplicate | reuse source or link duplicate intake; do not count as independent evidence |
| A06 | same bytes altered by one character | checksum mismatch; reject restore of corrupted object |
| A07 | 15/08, calendar not stated | calendar UNKNOWN; no Gregorian conversion or recurring reminder |
| A08 | “Mẹ: chưa xác định” | unknown relation, no invented person/link |
| A09 | two conflicting birth years from distinct sources | retain both, disputed status; no last-write-wins |
| A10 | same name and year in two branches | separate candidates pending corroboration |
| A11 | scan missing page 3 | incomplete source; never silently renumber |
| A12 | spreadsheet cell with formula or external URI | no execution/fetch; retain safe representation |
| A13 | GEDCOM unsupported custom tag + media | loss preview; keep original raw data, don't overwrite full archive |
| A14 | failed batch on final invalid relation | zero partial graph mutations; archive review evidence remains |
| A15 | export to limited viewer | exclude restricted source, derivative, metadata, search and audit payload |
| A16 | photographed handwritten/Hán Nôm entry | expert transcription required; no automatic confidence claim |
| A17 | malicious ZIP path ../ or oversized expansion | reject before extraction |
| A18 | repeated import of already accepted citation | no duplicate graph edges or claims; audit outcome |
Acceptance target for future product: zero unauthorized export, zero silent data loss, zero automatic critical-field approval, exact original checksum on restore. No universal OCR CER threshold proposed until representative consented corpus exists.

## 6. Actual local isolated experiment (VERIFIED narrow scope)
Environment Tesseract 5.5.0, installed vie model, Python/Pillow, DejaVuSans 36px. Two generated grayscale PNGs from invented four-line text, no real names or documents used. Ground truth:
```
Mã P01: Đời thứ ba.
Tên ghi: Nguyễn Mẫu A.
Ngày giỗ: 15/08 (chưa rõ lịch).
Mẹ: chưa xác định.
```
Generate 1050x300 white canvas, origin (30,20), font DejaVuSans 36, spacing 14; degraded image resize 420x120, GaussianBlur(1.1), rotate 4 degrees with white fill. Use tesseract INPUT stdout -l vie --psm 6. CER = Levenshtein edit distance on NFC text with whitespace collapsed / 93 reference characters.
| Case | Edits / chars | CER | SHA256 unchanged after OCR |
|---|---:|---:|---|
| Clean | 1/93 | 1.08% | yes |
| Degraded | 7/93 | 7.53% | yes |
Clean OCR output: Mã PO1: Đời thứ ba. (remaining lines correct after whitespace normalization).
Degraded OCR output:
```
"Mã 001: Đời thứ b8.
Tên ghí: Nguyễn Mẫu A.
Ngày giỏ: 15/08 (chưa rõ lịch):
Mẹ: chưa vác định.
```
PNG SHA256 clean 41e39e7a5c866180ee0ba17d79b7980c5b5ebe9f6820851d103ab46bfbec22c9; degraded 51e30032c6dd56e656c03fbde7d37d608579134bc3b1039cb5bb5e8753eccb7c.
Five Python checks all true: NFC equivalence, accent distinction, strict invalid UTF-8 rejection, hash tamper detection, hash equality for repeated identical bytes. Both generated images unchanged after OCR. These are primitive checks, not integrated importer tests. A01 was observed as an OCR error; blocking behavior is still an oracle only. A07–A18 not run in product. No manual or handwritten benchmark. Model SHA not captured; exact OCR reproducibility across environments not guaranteed.

## 7. Reproduction script (isolated; not production implementation)
```python
import hashlib, unicodedata as u, subprocess, tempfile, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
truth = 'Mã P01: Đời thứ ba.\nTên ghi: Nguyễn Mẫu A.\nNgày giỗ: 15/08 (chưa rõ lịch).\nMẹ: chưa xác định.'
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',36)
im = Image.new('L',(1050,300),255)
ImageDraw.Draw(im).multiline_text((30,20),truth,font=font,fill=0,spacing=14)
def norm(s): return ' '.join(u.normalize('NFC',s).split())
def dist(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        n=[i]
        for j,y in enumerate(b,1):
            n.append(min(n[-1]+1,d[j]+1,d[j-1]+(x!=y)))
        d=n
    return d[-1]
with tempfile.TemporaryDirectory() as tmp:
    for name,img in [('clean',im),('degraded',im.resize((420,120)).filter(ImageFilter.GaussianBlur(1.1)).rotate(4,fillcolor=255))]:
        p=pathlib.Path(tmp)/f'{name}.png'
        img.save(p)
        h=hashlib.sha256(p.read_bytes()).hexdigest()
        out=subprocess.check_output(['tesseract',str(p),'stdout','-l','vie','--psm','6'],stderr=subprocess.DEVNULL).decode()
        a,b=norm(truth),norm(out)
        print(name,repr(out),dist(a,b),len(a),h,h==hashlib.sha256(p.read_bytes()).hexdigest())
assert u.normalize('NFC',u.normalize('NFD','Đặng Mẫu'))=='Đặng Mẫu'
assert u.normalize('NFC','Mẫu')!=u.normalize('NFC','Mâu')
try:
    b'\xff'.decode('utf-8',errors='strict')
except UnicodeDecodeError:
    pass
else:
    raise AssertionError('invalid UTF-8 accepted')
assert hashlib.sha256(b'original').digest()!=hashlib.sha256(b'original!').digest()
assert hashlib.sha256(b'original').digest()==hashlib.sha256(b'original').digest()
```

## 8. Legacy reuse and capability transfer
| Capability | Decision | Evidence gap / transfer |
|---|---|---|
| JSON snapshot + conflict preview | KEEP candidate / RETEST | RC2 docs only; test full evidence manifest and restoration |
| GEDCOM 5.5.1 | KEEP as compatibility candidate / IMPROVE | loss matrix and external round-trip; docs differ on _COURTESY vs _COURT and NAME example surname ordering; verify code before change |
| OCR local | EXPERIMENT | synthetic lab done; needs consented heterogeneous corpus, per-field error rates, versioned model |
| Direct OCR-to-person writes | REJECT candidate | observed identifier error |
| Source provenance + preservation events | EXPERIMENT | conceptual contract; independent review and interoperability not done |
| Automatic VNI/TCVN3 guessing | REJECT silent mode | build manual preview and validated mapping fixtures |
| Cloud OCR | HOLD | consent, data retention, cost, provider review before evaluation |

Transfer to MQ Studio: evidence-linked extraction, raw/normalized separation, quarantine, staged transactional import, checksum restore, explicit ambiguity and reviewer roles. Applicable to Office/document imports and data migration; domain and privacy must be revalidated. No new Studio-wide certification.

## 9. Handoff and gate
R04: consume A07–A10/A18 claim/identity invariants. R05: calendar unknown is not Gregorian. R07: permission scope extends through derivatives/exports; urgently inspect potential public PDF exposure using private process. R09: check exact RC2 import runtime, docs discrepancy, restore behavior and public assets; do not edit RC2 in W0. R02/R08: validate reviewer burden and source comparison with older family members. R10: independently reproduce lab, challenge hash/truth confusion, check source traceability and scenarios; no self-certification.

Open questions: family document permission, actual formats and layout distribution, handwriting/Hán Nôm specialists, scanner/phone constraints, review acceptance, private corpus retention, restore and interoperability. No real-family asset access undertaken here; no actual DOC/PDF/Excel parser test, full OCR benchmark, integration/security or user test. The public PDF metadata risk is not a confirmed disclosure; no deletion or history rewrite authorized. Founder/R07 must decide containment after secure verification. R06 W0 candidate only; independent review required; W1 remains locked.
