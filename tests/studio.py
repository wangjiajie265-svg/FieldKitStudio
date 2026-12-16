"""Run a local loopback check or pass --url for the deployed smoke test."""
import argparse
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument("--url")
parser.add_argument("--channel")
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
if not args.url:
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root/"docs")))
    Thread(target=server.serve_forever,daemon=True).start()
    args.url="http://127.0.0.1:%d/" % server.server_port

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel=args.channel)
    page=browser.new_page()
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("request",lambda req: errors.append(req.url) if req.url.startswith("http") and
            urlparse(req.url).netloc!=urlparse(args.url).netloc else None)
    page.set_default_timeout(60000 if args.url.startswith("https:") else 12000)
    page.goto(args.url)
    for w in [320,390,768,1024,1400]:
        page.set_viewport_size({"width":w,"height":920})
        for lang in range(2):
            page.locator("#lang").click()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.locator("#older").click()
        assert page.locator("#editions").evaluate("el=>el.scrollLeft>0")
        page.locator("#moreRecent").click()
        page.locator("#editions").evaluate("el=>el.scrollLeft=0")
    count=page.locator("#editions a").count()
    for i in range(count):
        edition=count+2-i
        page.locator("#editions a").nth(i).click()
        expected=f"https://github.com/wangjiajie265-svg/FieldKitStudio/releases/download/v0.{edition-2}.0/FieldKit-{edition:02d}.zip"
        page.wait_for_function("url=>document.querySelector('#bundle').href===url",arg=expected)
    search=page.locator("#search")
    search.fill("没有这样的项目 867")
    page.locator("#matches p").wait_for()
    search.press("Escape")
    assert page.locator("#matches").is_hidden()
    for keyword,project in [("双轨补音室","DuetPatch"),("微距选片台","PetalProof"),("追词灯台","LineLantern"),("OLED 动画编译台","ByteMarquee"),("横纹校正","HaloDrift"),("两访名录","MossCensus"),("求和分岔","FoldUlp"),("九格动卡","DappleDial"),("旋转判卷","QuarterKey"),("LoRA 合并","RankHarrier"),("风中花邮","MallowMoor"),("杯中刻度","PourGlyph"),("音效定位","CuePollen"),("双色套印","TrapToucan"),("分卷行囊","ShardSatchel"),("水波时间","TideMirror"),("后台换麦","WingRelay"),("共享内存","BankFugue"),("长曝光","LumaSweep"),("响应式遮挡","PinchScope"),("显存规划","ReplayContour"),("钟琴","PearlCanon"),("字渡","GlyphToll"),("纸背","VersoVeil"),("印章","RillRoll"),("歌单","OrderCoda"),("动作连拍","KickTrace"),("硬链接","LinkLedger"),("缓存排程","PrefixFerry"),("蓝晒","IndigoHours"),("盲评","CupLattice"),("双模式 FIR","BandDuet"),("手摇","ShoalCrank"),("竖版","ReelWeft"),("比色","LampSieve"),("扫描补拍","OrbitPatch"),("透明还原","MattePrism"),("报表","CountQuill"),("漂流邮局","SlipPost"),("跑分","BenchTandem"),("晨鸣","DawnRoster"),("投影","MuralDock"),("clock order","SkewAtlas"),("拼豆","BeadReserve"),("预缓存","SeekShelter"),("留位","FolioRoom"),("music box","TineOrbit"),("观星","SillSky"),("补版","InkRejoin"),("texture layer","MipHarbor"),("微批次","StepQuilt"),("双曲线","TraceFork"),("陶片","ArcWitness"),("notebook swap","CellTuck"),("GPX","RiseLedger")]:
        search.fill(keyword)
        page.locator("#matches a[href='#"+project+"']").wait_for()
        if keyword=="投影":
            assert page.locator("#matches a").first.get_attribute("href")=="#MuralDock"
            assert page.locator("#matches a[href='#VersoVeil']").count()==1
        search.press("Enter")
        page.locator('#download[download="'+project+'.html"]').wait_for()
    for name,ready in [("DuetPatch","#event"),("PetalProof","#floor"),("LineLantern","#hit-0"),("ByteMarquee","#total"),
                       ("HaloDrift","#orbit circle:last-of-type"),("MossCensus","#matrix circle:last-of-type"),("FoldUlp","#stage [data-id='0']"),("DappleDial","#pad [data-i='4']"),
                       ("QuarterKey","#card [data-question='0']"),("RankHarrier","#rows [data-i='0']"),("MallowMoor","#progress .current"),("PourGlyph","#glass svg"),
                       ("CuePollen","#hits [data-frame='60']"),("TrapToucan","#saved"),("ShardSatchel","#plot [data-loss='2']"),("TideMirror","#gain[data-ready]"),
                       ("WingRelay","#board [data-role='0']"),("BankFugue","#wires .cell.selected"),("LumaSweep","#view"),("PinchScope","#picks [data-pick='374']"),
                       ("ReplayContour","#bands [data-block='0']"),("PearlCanon","#instrument [data-row='0'][data-slot='1']"),("GlyphToll","#cards [data-part='1']"),("VersoVeil","#download:enabled"),
                       ("RillRoll","#result strong"),("OrderCoda","#tracks .list1 button:first-child"),("KickTrace","#levels button:first-child"),("LinkLedger","#blocks button[data-tile='0']"),
                       ("PrefixFerry","#flow g[data-row='0']"),("IndigoHours","#hr8"),("CupLattice","#cards [data-card='A2']"),("BandDuet","#matrix .lane:first-child"),
                       ("ShoalCrank","#bar01"),("ReelWeft","#marks [data-del='1']"),("LampSieve","#table [data-id='B1']"),("OrbitPatch","#shots button:first-child"),
                       ("MattePrism","#stats .row:first-child"),("CountQuill","#ticket"),("SlipPost","#sea"),("BenchTandem","#metric"),
                       ("DawnRoster","#plot .lane:first-of-type"),("MuralDock","#dims"),("SkewAtlas","#answer"),("BeadReserve","#suggest"),
                       ("SeekShelter","#band"),("FolioRoom","#arrivals"),("TineOrbit","#board"),("SillSky","#sky"),
                       ("MipHarbor","#lod"),("TraceFork","#budget"),("InkRejoin","#matrix"),("StepQuilt","#range"),
                       ("CellTuck","#solution"),("TwinTreat","#moved"),("PhaseParcel","#regions .row.on"),("RiseLedger","#lower"),
                       ("MoireRail","#aInfo"),("WrapTreaty","#matrix button.active"),
                       ("PlaidSpare","#length"),("ArcWitness","#diameter"),("TapLoom","#sure"),("HemAgain","#headline"),
                       ("HoldoutCut","#list .choice.selected"),("BarHinge","#pages .card.on"),("UmbraTile","#stl:enabled"),("SortStitch","#table table"),
                       ("RoomSlate","#waves:has(path)"),("AislePact","#trips .trip.active"),("FoldGap","#export:enabled"),("DriftSplice","#export:enabled"),
                       ("CourtPatch","#choices .on"),("OhmPair","#chart svg")]:
        page.locator("#browse").select_option(name)
        page.locator(".picks a[href='#"+name+"']").click()
        page.locator('#download[download="'+name+'.html"]').wait_for()
        page.locator("#shot").evaluate("(el) => el.decode()")
        with page.expect_download() as event:
            page.locator("#download").click()
        assert event.value.path().read_bytes()==(root/"docs/apps"/(name+".html")).read_bytes()
        page.locator("#go").click()
        page.locator(ready).wait_for()
        assert name in page.title()
        print(page.title(),flush=True)
        page.go_back()
        assert page.url.endswith("#"+name)
    page.locator("#editions a").last.click()
    page.locator("#download[download='FoldGap.html']").wait_for()
    assert not errors,errors
    browser.close()
if args.url.startswith("http://127.0.0.1"):
    server.shutdown()
