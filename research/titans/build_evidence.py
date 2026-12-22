"""Turn a stage-1 documentary JSON + a selection spec into the committed
evidence/sources module for a dossier. Working tool (gitignored); the
generated .evidence.ts is the source of truth once committed.

usage: python3 -I build_evidence.py <slug>
spec:  research/titans/<slug>/04-selection.json
  { "include": [ "e1", {"id":"e4","claim":"override","note":"override"} ],
    "custom":  [ {"id":"e101","date":"","claim":"","status":"","sources":["s1"],"note":""} ],
    "sourceOverrides": { "s1": {"citation":"...", "href": null} } }
"""
import json, sys, os
slug = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
doc = json.load(open(f"{here}/{slug}/01-documentary.json"))
spec = json.load(open(f"{here}/{slug}/04-selection.json"))
events = {e["id"]: e for e in doc["events"]}
sources = {s["id"]: s for s in doc["sources"]}
KIND = {"primary": "primary", "biography": "biography", "reporting": "reporting",
        "court-record": "court-record", "reference": "reference"}
out, used = [], []
for item in spec["include"]:
    if isinstance(item, str): item = {"id": item}
    e = events[item["id"]]
    note = item.get("note", e.get("legalOutcome") or None)
    out.append({"id": e["id"], "date": item.get("date", e["date"]),
                "claim": item.get("claim", e["claim"]), "status": item.get("status", e["status"]),
                "sources": item.get("sources", e["sourceIds"]), **({"note": note} if note else {})})
for c in spec.get("custom", []):
    out.append({k: v for k, v in c.items() if v})
for e in out:
    for s in e["sources"]:
        if s not in used: used.append(s)
def cite(s):
    o = spec.get("sourceOverrides", {}).get(s["id"], {})
    if "citation" in o: c = o["citation"]
    else:
        bits = [b for b in [s.get("author"), s.get("title")] if b]
        tail = ", ".join(str(b) for b in [s.get("publisher"), s.get("year")] if b)
        c = ", ".join(bits) + (f" ({tail})" if tail else "")
    kind = KIND.get((s.get("type") or "reporting").split("|")[0].strip(), "reporting")
    href = o.get("href", s.get("url") or None)
    if kind == "biography" and "href" not in o: href = None  # never link a book to a third-party page
    d = {"id": s["id"], "citation": c, "kind": kind}
    if href: d["href"] = href
    return d
src = [cite(sources[i]) for i in sorted(used, key=lambda x: int(x[1:]))]
const = slug.upper().replace("-", "_")
ts = ('// Generated from research/titans/%s by build_evidence.py, then committed.\n'
      '// Layer A only: documented events and their sources. No interpretation.\n'
      'import type { DossierSource, EvidenceRecord } from "../../types";\n\n'
      'export const %s_EVIDENCE: EvidenceRecord[] = %s;\n\n'
      'export const %s_SOURCES: DossierSource[] = %s;\n') % (
      slug, const, json.dumps(out, indent=2, ensure_ascii=False),
      const, json.dumps(src, indent=2, ensure_ascii=False))
dest = f"{here}/../../src/data/collections/titans/dossiers/{slug}.evidence.ts"
open(dest, "w").write(ts)
print(slug, len(out), "events", len(src), "sources")
