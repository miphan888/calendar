# Household calendar. Localhost only. Do not bind 0.0.0.0.
# Phone use is the public GitHub Pages site, not this machine.
import json
import os
import re
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
STATIC = os.path.join(ROOT, "static")
BG = os.path.join(ROOT, "bg")
DATA = os.path.join(ROOT, "data")
WALL = os.path.join(DATA, "wallpapers")
UPLOADS = os.path.join(DATA, "uploads")
PORT = 8488
LOCK = threading.Lock()

for d in (DATA, WALL, UPLOADS):
    os.makedirs(d, exist_ok=True)

TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".webmanifest": "application/manifest+json",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}


def read_json(name, fallback):
    path = os.path.join(DATA, name)
    if not os.path.isfile(path):
        return fallback
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def write_json(name, obj):
    path = os.path.join(DATA, name)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


def safe_name(name):
    base = os.path.basename(unquote(name))
    if not base or base in (".", "..") or not re.match(r"^[\w.\- ]+$", base):
        return None
    return base


class App(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        return

    def send(self, code, body, content_type, extra=None):
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        if extra:
            for k, v in extra.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def send_file(self, path):
        if not os.path.isfile(path):
            self.send(404, "Not found", "text/plain; charset=utf-8")
            return
        ext = os.path.splitext(path)[1].lower()
        ctype = TYPES.get(ext, "application/octet-stream")
        with open(path, "rb") as f:
            data = f.read()
        self.send(200, data, ctype, {"Cache-Control": "no-cache"})

    def read_body(self, limit=6_000_000):
        n = int(self.headers.get("Content-Length") or 0)
        if n > limit:
            return None
        return self.rfile.read(n) if n else b""

    def json_body(self):
        raw = self.read_body()
        if raw is None:
            return None
        if not raw:
            return {}
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        path = unquote(urlparse(self.path).path)
        if path in ("/", "/index.html"):
            self.send_file(os.path.join(ROOT, "index.html"))
            return
        if path == "/manifest.webmanifest":
            self.send_file(os.path.join(ROOT, "manifest.webmanifest"))
            return
        if path in ("/icon-180.png", "/icon-192.png", "/icon-512.png", "/favicon.png", "/apple-touch-icon.png", "/apple-touch-icon-precomposed.png"):
            self.send_file(os.path.join(ROOT, path.lstrip("/")))
            return
        if path == "/api/health":
            self.send(200, json.dumps({"ok": True, "app": "lich-viet"}), "application/json")
            return
        if path == "/api/info":
            self.send(200, json.dumps({
                "port": PORT,
                "local": "http://127.0.0.1:%s" % PORT,
                "pages": "https://miphan888.github.io/calendar/",
            }), "application/json")
            return
        if path == "/api/events":
            self.send(200, json.dumps(read_json("events.json", [])), "application/json")
            return
        if path == "/api/profile":
            self.send(200, json.dumps(read_json("profile.json", {})), "application/json")
            return
        if path == "/api/prefs":
            prefs = read_json("prefs.json", {
                "bgOn": [], "interval": 45, "veil": 32, "student": False
            })
            self.send(200, json.dumps(prefs), "application/json")
            return
        if path == "/api/backgrounds":
            self.send(200, json.dumps(list_backgrounds()), "application/json")
            return
        if path.startswith("/bg/"):
            name = safe_name(path[4:])
            if not name:
                self.send(404, "Not found", "text/plain")
                return
            for folder in (BG, WALL):
                fp = os.path.join(folder, name)
                if os.path.isfile(fp):
                    self.send_file(fp)
                    return
            self.send(404, "Not found", "text/plain")
            return
        if path.startswith("/uploads/"):
            name = safe_name(path[9:])
            if not name:
                self.send(404, "Not found", "text/plain")
                return
            self.send_file(os.path.join(UPLOADS, name))
            return
        if path.startswith("/static/"):
            name = path[len("/static/"):]
            if ".." in name or name.startswith(("/", "\\")):
                self.send(404, "Not found", "text/plain")
                return
            self.send_file(os.path.join(STATIC, name.replace("/", os.sep)))
            return
        if path.startswith("/images/"):
            name = safe_name(path[len("/images/"):])
            if not name:
                self.send(404, "Not found", "text/plain")
                return
            self.send_file(os.path.join(ROOT, "images", name))
            return
        self.send(404, "Not found", "text/plain; charset=utf-8")

    def do_POST(self):
        path = unquote(urlparse(self.path).path)
        try:
            if path == "/api/events":
                self.create_event()
                return
            if path == "/api/events/bulk":
                self.create_events_bulk()
                return
            if path == "/api/profile":
                body = self.json_body()
                if body is None:
                    self.send(413, "Too large", "text/plain")
                    return
                keep = {}
                for k in ("husband", "wife", "address", "hometown", "hoNoi", "hoNgoai"):
                    keep[k] = str(body.get(k) or "")[:200]
                kids = body.get("children") or []
                if not isinstance(kids, list):
                    kids = []
                keep["children"] = [str(x)[:80] for x in kids if str(x).strip()][:12]
                with LOCK:
                    write_json("profile.json", keep)
                self.send(200, json.dumps(keep), "application/json")
                return
            if path == "/api/prefs":
                body = self.json_body() or {}
                prefs = {
                    "bgOn": [safe_name(x) for x in (body.get("bgOn") or []) if safe_name(x)],
                    "interval": max(15, min(900, int(body.get("interval") or 45))),
                    "veil": max(0, min(70, int(body.get("veil") or 32))),
                    "student": bool(body.get("student")),
                }
                with LOCK:
                    write_json("prefs.json", prefs)
                self.send(200, json.dumps(prefs), "application/json")
                return
            if path == "/api/backgrounds":
                self.upload_wallpaper()
                return
            if path == "/api/export/docx":
                self.export_docx()
                return
            m = re.match(r"^/api/events/([A-Za-z0-9]+)/image$", path)
            if m:
                self.attach_image(m.group(1))
                return
        except (ValueError, json.JSONDecodeError, OSError) as exc:
            self.send(400, str(exc), "text/plain; charset=utf-8")
            return
        self.send(404, "Not found", "text/plain")

    def do_PUT(self):
        path = unquote(urlparse(self.path).path)
        m = re.match(r"^/api/events/([A-Za-z0-9]+)$", path)
        if not m:
            self.send(404, "Not found", "text/plain")
            return
        body = self.json_body()
        if body is None:
            self.send(413, "Too large", "text/plain")
            return
        eid = m.group(1)
        updated = clean_event(body)
        with LOCK:
            events = read_json("events.json", [])
            found = None
            for ev in events:
                if ev.get("id") == eid:
                    updated["id"] = eid
                    updated["created"] = ev.get("created")
                    updated["image"] = ev.get("image") or ""
                    if body.get("imageData"):
                        updated["image"] = save_image(body["imageData"], eid)
                    ev.clear()
                    ev.update(updated)
                    found = ev
            write_json("events.json", events)
        if not found:
            self.send(404, "Not found", "text/plain")
            return
        self.send(200, json.dumps(found), "application/json")

    def do_DELETE(self):
        path = unquote(urlparse(self.path).path)
        m = re.match(r"^/api/events/([A-Za-z0-9]+)$", path)
        if m:
            eid = m.group(1)
            with LOCK:
                events = read_json("events.json", [])
                kept = []
                for ev in events:
                    if ev.get("id") == eid:
                        img = ev.get("image")
                        if img:
                            fp = os.path.join(UPLOADS, os.path.basename(img))
                            if os.path.isfile(fp):
                                os.remove(fp)
                    else:
                        kept.append(ev)
                write_json("events.json", kept)
            self.send(200, json.dumps(kept), "application/json")
            return
        m = re.match(r"^/api/backgrounds/(.+)$", path)
        if m:
            name = safe_name(m.group(1))
            fp = os.path.join(WALL, name) if name else ""
            if fp and os.path.isfile(fp):
                os.remove(fp)
            self.send(200, json.dumps(list_backgrounds()), "application/json")
            return
        self.send(404, "Not found", "text/plain")

    def create_event(self):
        body = self.json_body()
        if body is None:
            self.send(413, "Too large", "text/plain")
            return
        ev = clean_event(body)
        ev["id"] = uuid.uuid4().hex[:12]
        ev["created"] = time.strftime("%Y-%m-%dT%H:%M:%S")
        image = body.get("imageData")
        if image:
            ev["image"] = save_image(image, ev["id"])
        with LOCK:
            events = read_json("events.json", [])
            events.append(ev)
            write_json("events.json", events)
        self.send(200, json.dumps(ev), "application/json")

    def create_events_bulk(self):
        """Append a batch of events (import from a phone calendar / another
        phone). Returns the full list so the page can repaint at once."""
        body = self.json_body()
        if body is None:
            self.send(413, "Too large", "text/plain")
            return
        items = body.get("events") if isinstance(body, dict) else None
        if not isinstance(items, list):
            self.send(400, "Bad request", "text/plain")
            return
        with LOCK:
            events = read_json("events.json", [])
            for raw in items[:500]:
                if not isinstance(raw, dict):
                    continue
                ev = clean_event(raw)
                ev["id"] = uuid.uuid4().hex[:12]
                ev["created"] = time.strftime("%Y-%m-%dT%H:%M:%S")
                image = raw.get("imageData")
                if image:
                    try:
                        ev["image"] = save_image(image, ev["id"])
                    except (ValueError, OSError):
                        pass
                events.append(ev)
            write_json("events.json", events)
        self.send(200, json.dumps(events), "application/json")

    def attach_image(self, eid):
        body = self.json_body()
        if not body or not body.get("imageData"):
            self.send(400, "No image", "text/plain")
            return
        name = save_image(body["imageData"], eid)
        with LOCK:
            events = read_json("events.json", [])
            found = None
            for ev in events:
                if ev.get("id") == eid:
                    ev["image"] = name
                    found = ev
            write_json("events.json", events)
        if not found:
            self.send(404, "Not found", "text/plain")
            return
        self.send(200, json.dumps(found), "application/json")

    def upload_wallpaper(self):
        body = self.json_body()
        if not body or not body.get("imageData"):
            self.send(400, "No image", "text/plain")
            return
        name = "w" + uuid.uuid4().hex[:10] + ".jpg"
        raw = decode_image(body["imageData"])
        with open(os.path.join(WALL, name), "wb") as f:
            f.write(raw)
        self.send(200, json.dumps(list_backgrounds()), "application/json")

    def export_docx(self):
        body = self.json_body() or {}
        title = str(body.get("title") or "Van khan")[:120]
        lines = body.get("lines") or []
        if not isinstance(lines, list):
            lines = []
        lines = [str(x)[:2000] for x in lines][:80]
        font = max(8, min(16, float(body.get("fontPt") or 12)))
        data = build_docx(title, lines, font)
        filename = "van-khan.docx"
        self.send(200, data, TYPES[".docx"], {
            "Content-Disposition": "attachment; filename=\"%s\"" % filename
        })


def clean_event(body):
    anchor = body.get("anchor") if body.get("anchor") in ("solar", "lunar") else "solar"
    repeat = body.get("repeat") if body.get("repeat") in ("yearly", "once") else "yearly"
    etype = body.get("type")
    if etype not in ("birthday", "gio", "travel", "anniversary", "party", "other"):
        etype = ""
    month = int(body.get("month") or 1)
    day = int(body.get("day") or 1)
    year = body.get("year")
    year = int(year) if year else None
    if anchor == "lunar":
        month = max(1, min(12, month))
        day = max(1, min(30, day))
    else:
        month = max(1, min(12, month))
        day = max(1, min(31, day))
    out = {
        "title": str(body.get("title") or "Sự kiện")[:80],
        "note": str(body.get("note") or "")[:500],
        "type": etype,
        "anchor": anchor,
        "month": month,
        "day": day,
        "year": year,
        "leap": bool(body.get("leap")),
        "repeat": repeat,
    }
    uid = str(body.get("uid") or "")[:120]
    if uid:
        out["uid"] = uid
    return out


def decode_image(data_url):
    raw = data_url.split(",", 1)[-1]
    import base64
    blob = base64.b64decode(raw)
    if len(blob) > 2_500_000:
        raise ValueError("Image too large")
    if not (blob[:3] == b"\xff\xd8\xff" or blob[:8] == b"\x89PNG\r\n\x1a\n"):
        raise ValueError("Only JPEG or PNG")
    return blob


def save_image(data_url, stem):
    blob = decode_image(data_url)
    ext = ".png" if blob[:8] == b"\x89PNG\r\n\x1a\n" else ".jpg"
    name = stem + ext
    with open(os.path.join(UPLOADS, name), "wb") as f:
        f.write(blob)
    return name


def list_backgrounds():
    out = []
    for folder, kind in ((BG, "shipped"), (WALL, "upload")):
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            if name.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
                out.append({"id": name, "kind": kind})
    return out


def xml_escape(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def build_docx(title, lines, font_pt):
    import zipfile
    from io import BytesIO
    half = int(round(font_pt * 2))
    paras = []
    paras.append(paragraph(title, half + 4, bold=True, center=True, after=120))
    for line in lines:
        if line == "":
            paras.append(paragraph("", half, after=80))
        else:
            paras.append(paragraph(line, half, after=80))
    document = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        "<w:body>%s"
        '<w:sectPr>'
        '<w:pgSz w:w="11906" w:h="16838"/>'
        '<w:pgMar w:top="794" w:right="850" w:bottom="794" w:left="850" w:header="0" w:footer="0"/>'
        "</w:sectPr></w:body></w:document>"
    ) % "".join(paras)
    content_types = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
        "</Types>"
    )
    rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        "</Relationships>"
    )
    buf = BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", content_types)
        z.writestr("_rels/.rels", rels)
        z.writestr("word/document.xml", document)
    return buf.getvalue()


def paragraph(text, half, bold=False, center=False, after=80):
    b = "<w:b/>" if bold else ""
    jc = '<w:jc w:val="center"/>' if center else '<w:jc w:val="both"/>'
    return (
        "<w:p><w:pPr>%s<w:spacing w:after=\"%d\" w:line=\"276\" w:lineRule=\"auto\"/></w:pPr>"
        "<w:r><w:rPr>%s<w:sz w:val=\"%d\"/><w:szCs w:val=\"%d\"/>"
        "<w:rFonts w:ascii=\"Times New Roman\" w:hAnsi=\"Times New Roman\" w:cs=\"Times New Roman\"/>"
        "</w:rPr><w:t xml:space=\"preserve\">%s</w:t></w:r></w:p>"
    ) % (jc, after, b, half, half, xml_escape(text))


def main():
    server = ThreadingHTTPServer(("127.0.0.1", PORT), App)
    print("Lich Viet  http://127.0.0.1:%s" % PORT)
    server.serve_forever()


if __name__ == "__main__":
    main()
