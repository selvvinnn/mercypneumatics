"""Dump readable text content (with source line numbers) from reference HTML."""
import re
import sys
from pathlib import Path

SKIP_RE = re.compile(r"<(script|style|head|title)\b.*?</\1>", re.S | re.I)
TAG_RE = re.compile(r"<[^>]+>")
BR_RE = re.compile(r"<br\s*/?>", re.I)


def dump(path: str) -> None:
    raw = Path(path).read_text(encoding="utf-8")
    body = SKIP_RE.sub(lambda m: "\n" * m.group(0).count("\n"), raw)
    lines = body.split("\n")
    print(f"===== {path} =====")
    for idx, line in enumerate(lines, start=1):
        text = BR_RE.sub(" | ", line)
        text = TAG_RE.sub(" ", text)
        text = " ".join(text.split())
        if text:
            print(f"{idx}: {text}")
    print()


if __name__ == "__main__":
    for arg in sys.argv[1:]:
        dump(arg)
