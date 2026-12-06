"""Prints a compact, filtered shortlist from the raw Mindcase results so a human (me) can choose and summarise."""
import json, sys, os, re, glob
RAW = sys.argv[1]
TOPICS = ["sociology", "philosophy", "psychology", "nature", "art", "language", "creativity", "mindfulness", "astronomy", "astrology", "history", "science"]
GOOD_CHANNELS = {"TED", "TED-Ed", "Kurzgesagt – In a Nutshell", "Vox", "The School of Life", "PBS Space Time", "Veritasium",
    "Nerdwriter1", "Great Art Explained", "BBC Ideas", "Aeon Video", "CrashCourse", "Big Think", "Smithsonian Channel",
    "National Geographic", "BBC Earth", "NASA", "minutephysics", "Vsauce", "The Art Assignment", "Khan Academy", "Up and Atom",
    "History Matters", "Fall of Civilizations", "OverSimplified", "Tom Scott", "RobWords", "NativLang", "Langfocus", "Lingthusiasm",
    "Map Men", "Royal Institution", "Sabine Hossenfelder", "SciShow", "Be Smart", "PBS Eons", "Philosophy Tube", "Einzelgänger",
    "Pursuit of Wonder", "Academy of Ideas", "Simple History", "Kings and Generals", "The Infographics Show", "Domain of Science",
    "World Science Festival", "Nature Video", "New Scientist", "Wisecrack", "Unsolicited advice", "Andrew Huberman",
    "Then & Now", "Jacob Geller", "Khan Academy", "3Blue1Brown", "Primer", "Steve Mould", "Numberphile", "Physics Girl",
    "Astrum", "Cool Worlds", "Dr. Becky", "Anton Petrov", "Eon", "Ancient Americas", "Toldinstone", "Weird History",
    "History Hit", "Ted-Ed", "The British Museum", "Tate", "The National Gallery", "MoMA", "The Metropolitan Museum of Art",
    "The Getty", "Behind the Curtain", "Storied", "Scientific American", "The Royal Institution", "PBS NewsHour", "BBC News",
    "Wendover Productions", "Half as Interesting", "Real Engineering", "Kraut", "Johnny Harris", "Polyphonic", "Andrew Huang"}
BAD_URL = re.compile(r"/(tag|tags|topic|topics|category|categories|series|author|authors|profile|search|newsletters?|podcasts?|video|videos|events?|subscribe)(/|$)|/page/\d+|\?|#|/$(?<=\.com/)")

def load(kind, t):
    p = os.path.join(RAW, f"{kind}_{t}.json")
    if not os.path.exists(p): return []
    d = json.load(open(p)); return d.get("data") or []

mode = sys.argv[2] if len(sys.argv) > 2 else "all"
for t in TOPICS:
    print(f"\n######## {t.upper()}")
    if mode in ("all", "article"):
        seen = set(); print("-- ARTICLES")
        for r in load("article", t):
            u = r["url"]
            if u in seen or BAD_URL.search(u.split("://", 1)[1].split("/", 1)[-1] if "/" in u.split("://", 1)[1] else "") : continue
            path = u.split("://", 1)[1].split("/", 1)
            if len(path) < 2 or len(path[1].strip("/")) < 12: continue   # home pages / sections
            seen.add(u)
            ex = re.sub(r"\s+", " ", r.get("excerpt") or "")[:160]
            print(f"* {r['title'][:95]} | {u} | {r.get('publishedDate') or ''}\n    {ex}")
    if mode in ("all", "news"):
        print("-- NEWS")
        for r in load("news", t):
            ex = re.sub(r"\s+", " ", r.get("excerpt") or "")[:140]
            print(f"* {r['title'][:95]} | {r['url']} | {r.get('publishedDate') or ''}\n    {ex}")
    if mode in ("all", "video"):
        print("-- VIDEOS (trusted channels, 3–30 min)")
        for r in load("video", t):
            try: dur = int(float(r.get("durationS") or 0))
            except Exception: dur = 0
            if r.get("channel") not in GOOD_CHANNELS or not (180 <= dur <= 1800): continue
            print(f"* {r['title'][:90]} | {r['channel']} | {dur//60} min | {r['videoUrl']} | views {r.get('views')}")
