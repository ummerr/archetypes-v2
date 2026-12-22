"""Apply claim/note/status overrides to a figure's 04-selection.json, then rebuild.
usage: python3 -I patch_ledger.py <slug> <patches.json>
patches: { "e24": {"claim": "...", "note": "...", "status": "..."} , ... }"""
import json, sys, os, subprocess
slug, pf = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
p = f"{here}/{slug}/04-selection.json"
d = json.load(open(p)); patches = json.load(open(pf))
for i, item in enumerate(d["include"]):
    k = item if isinstance(item, str) else item["id"]
    if k in patches:
        d["include"][i] = {**({"id": k} if isinstance(item, str) else item), **patches.pop(k)}
for c in d.get("custom", []):
    if c["id"] in patches: c.update(patches.pop(c["id"]))
assert not patches, f"unknown ids: {list(patches)}"
json.dump(d, open(p, "w"), indent=1, ensure_ascii=False)
subprocess.check_call([sys.executable, "-I", f"{here}/build_evidence.py", slug])
