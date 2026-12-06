import json, subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
Q = {
 "psychology": ["The School of Life psychology emotions", "TED-Ed psychology mind"],
 "nature": ["BBC Earth nature short film", "TED-Ed animals nature"],
 "mindfulness": ["The School of Life calm stillness", "TED mindfulness attention talk"],
 "astrology": ["history of the zodiac explained", "TED-Ed astrology history"],
 "history": ["TED-Ed history of ancient", "History Matters short history"],
 "science": ["Veritasium discovery", "TED-Ed science history discovery"],
 "philosophy": ["The School of Life philosophy", "TED-Ed philosophy"],
 "sociology": ["TED talk loneliness connection", "Vox society explained"],
}
jobs = [(t, i, q) for t, qs in Q.items() for i, q in enumerate(qs)]
def do(j):
    t, i, q = j
    body = json.dumps({"params": {"query": q, "maxResults": 15}})
    r = subprocess.run(["curl","-s","--max-time","120","-X","POST","https://api.mindcase.co/v1/data/youtube/videos/run?wait=true","-H","Content-Type: application/json","-d",body],capture_output=True,text=True)
    try: d = json.loads(r.stdout)
    except Exception: d = {"status":"error"}
    json.dump(d, open(os.path.join(OUT, f"video2_{t}_{i}.json"), "w"))
    return t, q, d.get("status"), d.get("row_count")
with ThreadPoolExecutor(6) as ex:
    for x in ex.map(do, jobs): print(x)
