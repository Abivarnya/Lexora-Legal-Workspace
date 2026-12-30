"""Embed the curated case collection for compatibility with older running launchers."""
import json
from pathlib import Path

root = Path(__file__).parent
path = root / "static" / "app.js"
source = path.read_text(encoding="utf-8")
start = "/* CASE_CATALOG_START */"
end = "/* CASE_CATALOG_END */"
records = json.loads((root / "case_records.json").read_text(encoding="utf-8"))
left, rest = source.split(start, 1)
_, right = rest.split(end, 1)
path.write_text(left + start + " const caseCatalog=" + json.dumps(records, ensure_ascii=True) + "; " + end + right, encoding="utf-8")
from server import NEXT_STEPS
source = path.read_text(encoding="utf-8")
start, end = "/* NEXT_STEPS_START */", "/* NEXT_STEPS_END */"
left, rest = source.split(start, 1)
_, right = rest.split(end, 1)
path.write_text(left + start + " const storySteps=" + json.dumps(NEXT_STEPS, ensure_ascii=True) + "; " + end + right, encoding="utf-8")
