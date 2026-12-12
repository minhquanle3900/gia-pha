"""R06 candidate component for R09 shared research harness, not a standalone lab."""
import hashlib, io, re, stat, unicodedata, zipfile


def inspect_archive(raw):
    """Metadata-only gate. Never extracts or follows external links."""
    if type(raw) is not bytes or len(raw) > 1024 * 1024:
        return 'QUARANTINE'
    try:
        with zipfile.ZipFile(io.BytesIO(raw)) as z:
            entries = z.infolist()
            if not entries or len(entries) > 128 or sum(i.file_size for i in entries) > 4 * 1024 * 1024:
                return 'QUARANTINE'
            seen = set()
            for i in entries:
                n = i.orig_filename
                parts = n.split('/')
                if i.is_dir() or not n or any(p in ('', '.', '..') for p in parts):
                    return 'QUARANTINE'
                if any(c in n for c in '\\:') or any(unicodedata.category(c).startswith('C') for c in n):
                    return 'QUARANTINE'
                # Deliberately conservative: no path segments with trailing dots/spaces or Windows devices.
                if any(p != p.strip() or p.endswith('.') or re.fullmatch(r'(?i:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])', p.split('.')[0]) for p in parts):
                    return 'QUARANTINE'
                if n != unicodedata.normalize('NFC', n):
                    return 'QUARANTINE'
                key = n.casefold()
                if key in seen or any(key.startswith(k + '/') or k.startswith(key + '/') for k in seen):
                    return 'QUARANTINE'
                seen.add(key)
                mode = stat.S_IFMT(i.external_attr >> 16)
                if mode not in (0, stat.S_IFREG) or i.flag_bits & 1 or i.compress_type not in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED):
                    return 'QUARANTINE'
                if key.endswith(('vbaproject.bin', '.zip', '.docm', '.xlsm', '.exe')):
                    return 'QUARANTINE'
            return 'METADATA_OK'
    except (zipfile.BadZipFile, ValueError, OSError, NotImplementedError):
        return 'QUARANTINE'


def stage_source(raw, parser_status):
    """Status must come from trusted parser/verification service, never client input."""
    if type(raw) is not bytes or not raw or type(parser_status) is not str:
        return {'status': 'QUARANTINE'}
    if parser_status not in ('EXACT_CANDIDATE', 'UNCERTAIN', 'FAILED'):
        return {'status': 'QUARANTINE'}
    return {'status': 'REVIEW_REQUIRED' if parser_status != 'FAILED' else 'QUARANTINE',
            'sha256': hashlib.sha256(raw).hexdigest(), 'parser_status': parser_status}
