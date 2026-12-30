"""Convert between compressed game music and the local browser script format."""
import argparse
import base64
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("action", choices=["import", "export"])
parser.add_argument("cue", choices=["cell", "plaza", "cavern", "terminal", "lab"])
parser.add_argument("file", type=Path)
args = parser.parse_args()
script = Path(__file__).resolve().parents[1] / "audio/music" / (args.cue + ".js")
prefix = f"loadCue('{args.cue}','"
if args.action == "export":
    text = script.read_text().strip()
    if not text.startswith(prefix) or not text.endswith("')"):
        parser.error("Unexpected cue wrapper")
    data = base64.b64decode(text[len(prefix):-2], validate=True)
    with args.file.open("xb") as output:
        output.write(data)
else:
    data = args.file.read_bytes()
    if not (data.startswith(b"ID3") or data[4:8] == b"ftyp" or
            (len(data) > 1 and data[0] == 255 and data[1] & 224 == 224)):
        parser.error("Expected a compressed MP3 or M4A track")
    script.write_text(prefix + base64.b64encode(data).decode("ascii") + "')\n")
