"""Check pinned files. --upstream additionally checks anonymous GitHub downloads."""
import argparse
import hashlib
import json
from pathlib import Path
import urllib.request
import time

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--upstream",action="store_true")
options = parser.parse_args()
manifest = json.loads((root/"releases.json").read_text())
assert {item["name"] for item in manifest} == {"DuetPatch","PetalProof","LineLantern","ByteMarquee","HaloDrift","MossCensus","FoldUlp","DappleDial","QuarterKey","RankHarrier","MallowMoor","PourGlyph","CuePollen","TrapToucan","ShardSatchel","TideMirror","WingRelay","BankFugue","LumaSweep","PinchScope","ReplayContour","PearlCanon","GlyphToll","VersoVeil","RillRoll","OrderCoda","KickTrace","LinkLedger","PrefixFerry","IndigoHours","CupLattice","BandDuet","ShoalCrank","ReelWeft","LampSieve","OrbitPatch","MattePrism","CountQuill","SlipPost","BenchTandem","DawnRoster","MuralDock","SkewAtlas","BeadReserve","SeekShelter","FolioRoom","TineOrbit","SillSky","MipHarbor","TraceFork","InkRejoin","StepQuilt","CellTuck","TwinTreat","PhaseParcel","RiseLedger","MoireRail","WrapTreaty","PlaidSpare","ArcWitness","TapLoom","HemAgain","HoldoutCut","BarHinge","UmbraTile","RoomSlate","AislePact","SortStitch","FoldGap","CourtPatch","OhmPair","DriftSplice"}
for item in manifest:
    name = item["name"]
    app = (root/"docs/apps"/(name+".html")).read_bytes()
    shot = (root/"docs/images"/(name+".png")).read_bytes()
    assert hashlib.sha256(app).hexdigest() == item["sha256"]
    assert hashlib.sha256(shot).hexdigest() == item["preview"]
    if options.upstream:
        link = f"https://github.com/wangjiajie265-svg/{name}/releases/download/v{item['version']}/{name}.html"
        for attempt in range(4):
            try:
                with urllib.request.urlopen(link,timeout=50) as stream:
                    assert stream.read() == app
                break
            except OSError:
                if attempt == 3:
                    raise
                time.sleep(2**attempt)
    print("OK",name)
