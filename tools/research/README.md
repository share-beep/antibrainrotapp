# Content research with Mindcase

Scripts used to find Explore content (December 2026). They call the Mindcase API
(api.mindcase.co); the API key is never stored here — it is added by the environment.

1. `research.py <out_dir>` – web search (articles, news) + YouTube search per topic.
2. `research2.py <out_dir>` – extra YouTube searches for topics with few videos.
3. `shortlist.py <raw_dir> [article|news|video]` – prints a filtered shortlist to choose from.
4. `curated.py <raw_dir> <raw2_dir> <out.js>` – the hand-picked items with our own summaries,
   written as JavaScript to paste into `js/content.js`.

Cost of the December 2026 run: about $0.61 (746 results).
