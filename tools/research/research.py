"""Runs Mindcase searches for the app's content library and saves the raw results.
Usage: python3 -I research.py <out_dir>"""
import json, subprocess, sys, os, time
from concurrent.futures import ThreadPoolExecutor

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
API = "https://api.mindcase.co/v1/data/{}/run?wait=true"

ARTICLE_DOMAINS = ["aeon.co", "psyche.co", "themarginalian.org", "nautil.us", "bigthink.com", "smithsonianmag.com",
                   "publicdomainreview.org", "daily.jstor.org", "theconversation.com", "knowablemagazine.org",
                   "quantamagazine.org", "noemamag.com", "theguardian.com", "bbc.com", "lithub.com",
                   "scientificamerican.com", "newyorker.com", "theatlantic.com", "plato.stanford.edu", "britannica.com"]
NEWS_DOMAINS = ["theguardian.com", "bbc.com", "apnews.com", "reuters.com", "npr.org", "nature.com", "science.org",
                "scientificamerican.com", "newscientist.com", "smithsonianmag.com", "theconversation.com",
                "quantamagazine.org", "space.com", "nasa.gov", "theartnewspaper.com", "artnews.com",
                "nytimes.com", "theatlantic.com", "bigthink.com", "livescience.com"]

ARTICLE_Q = {
    "sociology": ["essay on loneliness friendship and community in modern life", "how trust between strangers holds society together essay"],
    "philosophy": ["essay on what makes a good life philosophy", "stoicism and modern life essay"],
    "psychology": ["essay on attention memory and the wandering mind", "the psychology of curiosity essay"],
    "nature": ["essay on forests trees and the living world", "animal minds and intelligence essay"],
    "art": ["essay on how to look at a painting slowly", "the story behind a famous artwork essay"],
    "language": ["essay on how language shapes the way we think", "surprising history of English words essay"],
    "creativity": ["essay on the creative process and inspiration", "famous writers and artists on their daily creative routine"],
    "mindfulness": ["essay on slowing down and paying attention to the present moment", "essay on silence solitude and stillness"],
    "astronomy": ["essay on the night sky stars and our place in the universe", "what astronomers discovered about the universe explained for everyone"],
    "astrology": ["history of astrology essay ancient zodiac", "why people believe in horoscopes psychology essay"],
    "history": ["forgotten stories from the ancient world essay", "history of everyday life in the past essay"],
    "science": ["the story behind a great scientific discovery essay", "how science really works essay"],
}
NEWS_Q = {
    "sociology": "new study on society friendship and community", "philosophy": "philosophy ethics debate",
    "psychology": "new psychology research study mind", "nature": "wildlife nature discovery",
    "art": "art exhibition museum artist", "language": "language linguistics words study",
    "creativity": "writers artists creativity new book", "mindfulness": "wellbeing rest attention research",
    "astronomy": "astronomy discovery telescope space", "astrology": "astrology horoscopes history culture",
    "history": "archaeology history discovery ancient", "science": "scientists discovery breakthrough study",
}
VIDEO_Q = {
    "sociology": "sociology explained", "philosophy": "philosophy explained", "psychology": "psychology explained",
    "nature": "nature documentary short ecology", "art": "art history explained painting", "language": "linguistics language explained",
    "creativity": "creativity creative process talk", "mindfulness": "mindfulness attention science",
    "astronomy": "astronomy universe explained", "astrology": "history of astrology zodiac",
    "history": "history explained ancient", "science": "science explained discovery",
}

def run(slug, params):
    body = json.dumps({"params": params})
    r = subprocess.run(["curl", "-s", "--max-time", "120", "-X", "POST", API.format(slug),
                        "-H", "Content-Type: application/json", "-d", body], capture_output=True, text=True)
    try:
        return json.loads(r.stdout)
    except Exception:
        return {"status": "error", "raw": r.stdout[:300]}

jobs = []
for t, qs in ARTICLE_Q.items():
    jobs.append(("article", t, "web/search", {"query": qs, "maxResults": 10, "includeDomains": ARTICLE_DOMAINS}))
for t, q in NEWS_Q.items():
    jobs.append(("news", t, "web/search", {"query": [q], "maxResults": 8, "freshness": "month", "includeDomains": NEWS_DOMAINS}))
for t, q in VIDEO_Q.items():
    jobs.append(("video", t, "youtube/videos", {"query": q, "maxResults": 25}))

def do(job):
    kind, topic, slug, params = job
    res = run(slug, params)
    path = os.path.join(OUT, f"{kind}_{topic}.json")
    json.dump(res, open(path, "w"), ensure_ascii=False)
    return kind, topic, res.get("status"), res.get("row_count")

with ThreadPoolExecutor(max_workers=6) as ex:
    for kind, topic, status, n in ex.map(do, jobs):
        print(f"{kind:8} {topic:12} {status} {n}")
