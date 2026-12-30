"""Refresh the browser's offline research catalog from the local sources."""
import json
from pathlib import Path

import server

path = Path(__file__).parent / "static" / "app.js"
source = path.read_text(encoding="utf-8")
start = source.index("const librarySnapshot=")
end = source.index("\n", start)
catalog = json.dumps(server.library_search(""), ensure_ascii=True).replace("<", "\\u003c")
path.write_text(source[:start] + "const librarySnapshot=" + catalog + ";" + source[end:], encoding="utf-8")
