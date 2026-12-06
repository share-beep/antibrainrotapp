"""Hand-picked items from the Mindcase research (Dec 2026), with our own summaries.
Writes a JS snippet with new articles, news and videos for js/content.js.
Usage: python3 -I curated.py <raw_dir> <raw2_dir> <out.js>"""
import json, sys, glob, os

RAW = sys.argv[1:3]
OUT = sys.argv[3]

# url prefix -> full record, from every raw result file (to fill in full URLs and dates)
index = {}
for d in RAW:
    for f in glob.glob(os.path.join(d, "*.json")):
        for r in (json.load(open(f)).get("data") or []):
            u = r.get("url") or r.get("videoUrl")
            if u: index[u] = r

def find(prefix):
    for u, r in index.items():
        if u.startswith(prefix): return u, r
    raise SystemExit("not found: " + prefix)

A = []  # (topic, source, minutes, title, url, summary)
def art(topic, source, minutes, title, url, summary): A.append(dict(topic=topic, source=source, minutes=minutes, title=title, link=url.replace("http://", "https://"), summary=summary))

# ---------------- ARTICLES ----------------
art("sociology", "Aeon", 20, "How can you be loved and still feel lonely?", "https://aeon.co/essays/how-is-it-possible-to-be-loved-and-yet-to-feel-deeply-lonely", "Loneliness is not about how many people are around us, but about whether we feel truly known by them.")
art("sociology", "Aeon", 20, "Institutions are how we cooperate by the million", "https://aeon.co/essays/institutions-are-how-we-scale-up-cooperation-among-millions", "Shared rules let millions of strangers work together. What happens to a society when it stops trusting them?")
art("sociology", "Psyche", 8, "What is social trust, really?", "https://psyche.co/ideas/defining-social-trust-is-a-first-step-toward-nurturing-it", "Researchers agree that trust holds societies together, yet disagree on what it is. A clear look at a quiet social glue.")
art("sociology", "BBC Future", 8, "The surprising benefits of talking to strangers", "https://www.bbc.com/future/article/20200914-the-surprising-benefits-of-talking-to-strangers", "Why a short chat with someone you don't know can lift your mood far more than you expect.")
art("sociology", "The Conversation", 7, "What studying friendship taught me about my own loneliness", "https://theconversation.com/how-studying-friendship-has-changed-the-way-i-understand-my-own-loneliness-281767", "A friendship researcher turns her tools on her own midlife loneliness, honestly and gently.")

art("philosophy", "Aeon", 15, "A happy life or a meaningful one?", "https://aeon.co/essays/what-is-better-a-happy-life-or-a-meaningful-one", "Happiness and meaning often travel together, but not always. A psychologist asks which one we should choose.")
art("philosophy", "Aeon", 20, "What Aristotle can teach us about happiness", "https://aeon.co/essays/what-can-aristotle-teach-us-about-the-routes-to-happiness", "Long before self-help books, Aristotle argued that a good life is something we practise, not something we feel.")
art("philosophy", "The Conversation", 7, "Why leisure matters for a good life, according to Aristotle", "https://theconversation.com/why-leisure-matters-for-a-good-life-according-to-aristotle-260392", "For Aristotle, free time was not for resting from work: it was the time when we become most fully ourselves.")
art("philosophy", "The Conversation", 7, "What TikTok gets wrong about Stoicism", "https://theconversation.com/stoicism-on-tiktok-promises-happiness-but-the-ancient-philosophers-who-came-up-with-it-had-something-very-different-in-mind-216693", "Stoicism online promises calm and success. The ancient Stoics had something deeper and stranger in mind.")
art("philosophy", "The Guardian", 10, "10 tools of ancient philosophy that improved my life", "https://www.theguardian.com/books/2022/sep/19/inject-that-stoicism-into-my-veins-10-tools-of-ancient-philosophy-that-improved-my-life", "A writer tests ancient Greek and Roman ideas in a chaotic modern life, and keeps the ones that work.")

art("psychology", "Aeon", 20, "Are you sleepwalking now? What we know about mind-wandering", "https://aeon.co/essays/are-you-sleepwalking-now-what-we-know-about-mind-wandering", "Our thoughts drift for almost half of our waking hours. Where do they go, and is that really a bad thing?")
art("psychology", "Aeon", 18, "We've always been distracted", "https://aeon.co/essays/weve-always-been-distracted-or-at-least-worried-that-we-are", "Medieval monks worried about their wandering minds too. What their struggle teaches us about our phones.")
art("psychology", "Knowable Magazine", 10, "The science of a wandering mind", "https://knowablemagazine.org/content/article/mind/2022/science-wandering-mind", "Daydreaming may help us plan, create and solve problems. Scientists explain when it helps and when it hurts.")
art("psychology", "Psyche", 10, "Why are we curious about some things and not others?", "https://psyche.co/ideas/why-are-we-curious-about-some-things-and-indifferent-to-others", "A philosopher looks at what sparks curiosity, and why the same topic can thrill one person and bore another.")
art("psychology", "Nautilus", 8, "Curiosity depends on what you already know", "https://nautil.us/curiosity-depends-on-what-you-already-know-235803", "We are most curious when we know a little, but not too much. The sweet spot of learning.")

art("nature", "Aeon", 20, "What an embodied history of trees teaches us about life", "https://aeon.co/essays/what-can-an-embodied-history-of-trees-teach-us-about-life", "Trees carry their whole life story in their bodies. Reading it changes how we see time and growth.")
art("nature", "Aeon", 20, "Trees of deep time", "https://aeon.co/essays/trees-of-deep-time-are-a-portal-to-the-past-and-the-future", "Some living trees are thousands of years old. Standing next to one is a way of touching the deep past.")
art("nature", "Knowable Magazine", 10, "How rotting logs become tiny ecosystems", "https://knowablemagazine.org/content/article/living-world/2025/rotting-logs-mini-ecosystems-habitat-and-food", "A fallen tree is not the end of a story: it becomes home and food for fungi, insects and countless others.")
art("nature", "Aeon", 20, "Intelligence is in the eye of the beholder", "https://aeon.co/essays/why-intelligence-exists-only-in-the-eye-of-the-beholder", "Crows, octopuses, slime moulds: who counts as intelligent depends on the questions we ask.")
art("nature", "The Guardian", 9, "Why intelligence isn't just for humans", "https://www.theguardian.com/books/2022/jun/11/animal-magic-why-intelligence-isnt-just-for-humans", "New experiments keep showing rich inner lives in animals, from pigs to bees. What that asks of us.")

art("art", "Psyche", 8, "To look closely, learn to hold time still", "https://psyche.co/ideas/to-master-the-art-of-close-looking-learn-to-hold-time-still", "A simple practice for slow looking: how to spend real time with one painting, and what it gives back.")
art("art", "JSTOR Daily", 7, "How to look at art and understand what you see", "https://daily.jstor.org/how-to-look-at-art-and-understand-what-you-see", "A gentle method for reading any artwork: the parts, the whole, and the world around it.")
art("art", "BBC Culture", 7, "How to look at a work of art", "https://www.bbc.com/culture/article/20170324-how-to-look-at-a-work-of-art", "Museum visitors spend seconds per painting. What changes when you give one artwork ten minutes.")
art("art", "BBC Culture", 9, "Why Turner's greatest painting is so misunderstood", "https://www.bbc.com/culture/article/20250415-jmw-turner-at-250-why-his-greatest-painting-the-fighting-temeraire-is-so-misunderstood", "The Fighting Temeraire is loved as a picture of glory and loss. The true story behind it is more surprising.")
art("art", "The Conversation", 8, "How Hokusai's Great Wave came into the world", "https://theconversation.com/how-hokusais-great-wave-came-into-the-world-77750", "The life of an old artist, and the long road to one of the most famous images ever made.")
art("art", "The Conversation", 12, "How one blue pigment changed the world", "https://theconversation.com/friday-essay-from-the-great-wave-to-starry-night-how-a-blue-pigment-changed-the-world-81031", "From the Great Wave to Starry Night: the story of Prussian blue, an accidental colour that travelled the world.")

art("language", "Aeon", 18, "Change your metaphors, change your mind", "https://aeon.co/essays/how-changing-the-metaphors-we-use-can-change-the-way-we-think", "Is time money? Is life a journey? The metaphors woven into language quietly shape how we think and act.")
art("language", "BBC Future", 9, "How language warps our sense of time and space", "https://www.bbc.com/future/article/20221103-how-language-warps-the-way-you-perceive-time-and-space", "Speakers of different languages may literally feel time differently. The evidence, explained clearly.")
art("language", "The Conversation", 6, "A history of English in five words", "https://theconversation.com/a-history-of-english-in-five-words-54864", "Five ordinary words that carry 1,500 years of invasions, trade and change inside them.")
art("language", "The Conversation", 5, "Five common English words with unknown origins", "https://theconversation.com/five-common-english-words-we-dont-know-the-origins-of-including-boy-and-dog-232299", "Bird, boy, dog: some of our most basic words have mysterious beginnings that experts still argue about.")
art("language", "BBC Culture", 8, "Eight words that changed the way we think", "https://www.bbc.com/culture/article/20170303-eight-words-that-changed-the-way-we-think", "Words invented by poets and thinkers that gave us new ways to see the world.")
art("language", "JSTOR Daily", 6, "Who made that word, and why?", "https://daily.jstor.org/who-made-that-word-and-why/", "Where new words come from, who invents them, and why we still can't find the one we need.")

art("creativity", "Aeon", 15, "When writer's block dissolves into inspiration", "https://aeon.co/essays/how-it-feels-when-writer-s-block-dissolves-into-inspiration", "A novelist describes, from the inside, the strange moment when stuck words suddenly start to flow.")
art("creativity", "The Marginalian", 8, "The daily routines of great writers", "https://www.themarginalian.org/2012/11/20/daily-routines-writers", "Hemingway, Murakami, Angelou and others: how famous writers really organised their working days.")
art("creativity", "The Marginalian", 8, "Daily rituals of writers and artists", "https://www.themarginalian.org/2013/04/23/daily-rituals-mason-currey", "A tour of the odd, strict and touching habits behind great creative work.")
art("creativity", "The Guardian", 8, "The daily routines of history's most creative minds", "https://www.theguardian.com/science/2013/oct/05/daily-rituals-creative-minds-mason-currey", "There is no one right way to create, but there are many fascinating ways. Lessons from 161 creative lives.")
art("creativity", "The Conversation", 6, "Inside Maurice Sendak's creative process", "https://theconversation.com/from-wild-horses-to-wild-things-a-window-into-maurice-sendaks-creative-process-111901", "How Where the Wild Things Are began as something quite different, through play, failure and persistence.")
art("creativity", "Literary Hub", 10, "The daily rituals of Joan Didion, Patti Smith and more", "https://lithub.com/on-the-daily-rituals-of-joan-didion-patti-smith-and-more", "How women artists made room for their work, often against the odds.")

art("mindfulness", "Aeon", 15, "Paying close attention is an art", "https://aeon.co/essays/paying-close-attention-is-an-art-and-an-act-of-the-spirit", "Attention as a quiet act of love: what changes when we really look at the world around us.")
art("mindfulness", "Aeon", 18, "Why we need silence to hear anything important", "https://aeon.co/essays/why-we-need-an-absence-of-noise-to-hear-anything-important", "Our cities are full of noise. An essay on why silence is not empty, and why we need it.")
art("mindfulness", "Aeon", 15, "How the sound of silence restores us", "https://aeon.co/essays/how-the-sound-of-silence-rejuvenates-the-soul", "A journey into the desert in search of real quiet, and what it does to the mind.")
art("mindfulness", "The Conversation", 6, "Mindfulness is about remembering", "https://theconversation.com/mindfulness-is-about-remembering-a-practice-of-coming-back-to-the-now-242181", "The original meaning of mindfulness is not emptying the mind but remembering to come back to the present.")
art("mindfulness", "The Conversation", 5, "Feel like time is flying? How to slow it down", "https://theconversation.com/feel-like-time-is-flying-heres-how-to-slow-it-down-115257", "Why routine makes the years rush past, and simple ways to make time feel longer again.")
art("mindfulness", "Aeon", 18, "The allure and danger of the solitary life", "https://aeon.co/essays/the-allure-and-danger-of-the-solitary-life", "Solitude can bring clarity and peace, but too much of it changes us. Where is the balance?")

art("astronomy", "Aeon", 18, "What have we lost now we can no longer read the sky?", "https://aeon.co/essays/what-have-we-lost-now-we-can-no-longer-read-the-sky", "For most of history people knew the night sky by heart. What disappeared when we stopped looking up.")
art("astronomy", "Aeon", 15, "Do you know where you are in the Milky Way?", "https://aeon.co/essays/do-you-know-where-you-are-in-the-milky-way", "A simple mental map of our place in the galaxy, and why knowing it can feel grounding.")
art("astronomy", "The Conversation", 8, "Why is the sky dark at night?", "https://theconversation.com/why-is-the-sky-dark-at-night-the-200-year-history-of-a-question-that-transformed-our-understanding-of-the-universe-206575", "A child's question that puzzled astronomers for 200 years, and changed how we understand the universe.")
art("astronomy", "The Conversation", 6, "Why do some stars come and go with the seasons?", "https://theconversation.com/why-are-some-stars-always-visible-while-others-come-and-go-with-the-seasons-274096", "Why Orion visits in winter and leaves in summer, and which stars stay with us all year.")
art("astronomy", "Smithsonian", 7, "The man who discovered the universe", "https://www.smithsonianmag.com/blogs/air-space-museum/2025/09/30/who-is-the-man-who-discovered-the-universe", "How Edwin Hubble showed that the Milky Way is just one galaxy among countless others.")
art("astronomy", "Aeon", 20, "How heaven became a place among the stars", "https://aeon.co/essays/how-heaven-became-a-place-among-the-stars", "How old ideas of heaven met the new science of the stars, and what each changed in the other.")

art("astrology", "Britannica", 15, "Astrology: a history", "https://www.britannica.com/topic/astrology", "From Babylonian sky omens to modern horoscopes: how astrology began, travelled and changed over 3,000 years.")
art("astrology", "The Conversation", 6, "What ancient astrologers would have told us", "https://theconversation.com/what-would-the-ancient-astrologers-have-told-us-about-2017-58257", "How the zodiac was built by ancient astronomers, and how it drifted away from the real sky.")
art("astrology", "The Conversation", 6, "Astrology's appeal in uncertain times", "https://theconversation.com/astrologys-appeal-in-uncertain-times-264174", "Why so many people turn to their star signs when life feels unsure, even in a world shaped by science.")
art("astrology", "Smithsonian", 8, "How are horoscopes still a thing?", "https://www.smithsonianmag.com/history/how-are-horoscopes-still-thing-180957701/", "The history of the newspaper horoscope, and the psychology of why we keep reading them.")
art("astrology", "The Conversation", 6, "Why is astronomy a science but astrology is not?", "https://theconversation.com/why-is-astronomy-a-science-but-astrology-is-not-192376", "A clear, fair explanation of what makes something scientific, using the stars as an example.")
art("astrology", "The Conversation", 6, "Why astrology and tarot still appeal to us", "https://theconversation.com/why-centuries-old-astrology-and-tarot-cards-still-appeal-to-us-258993", "Centuries-old practices are popular again. A look at what they give people that other things don't.")

art("history", "Aeon", 20, "The stories of oral societies are records, not myths", "https://aeon.co/essays/the-stories-of-oral-societies-arent-myths-theyre-records", "Some ancient stories passed down by word of mouth describe real events from thousands of years ago.")
art("history", "Aeon", 18, "How we came to depend on the week", "https://aeon.co/essays/how-we-came-to-depend-on-the-week-despite-its-artificiality", "Days, months and years follow the sky. The week follows nothing at all. So why does it rule our lives?")
art("history", "BBC Culture", 8, "The Panchatantra: ancient 'viral memes'", "https://www.bbc.com/culture/article/20180517-the-panchatantra-the-ancient-viral-memes-still-with-us", "Indian animal fables written 2,000 years ago travelled the world and still shape stories we tell today.")
art("history", "JSTOR Daily", 6, "The bizarre social history of beds", "https://daily.jstor.org/bizarre-social-history-beds/", "For most of history beds were shared, public and precious. The surprising story of where we sleep.")
art("history", "The Conversation", 6, "Medieval peasants enjoyed their holidays more than you do", "https://theconversation.com/medieval-peasants-probably-enjoyed-their-holiday-festivities-more-than-you-do-241328", "Medieval life was hard, but its year was full of feasts, games and rest. What we might learn from it.")
art("history", "The Public Domain Review", 12, "The forgotten tales of the Brothers Grimm", "https://publicdomainreview.org/essay/the-forgotten-tales-of-the-brothers-grimm", "Beyond Cinderella and Snow White: the strange, funny and dark stories the Grimms collected but we forgot.")

art("science", "Aeon", 20, "A spy, a ghost particle and a new physics", "https://aeon.co/essays/the-explosive-tale-of-a-spy-a-ghost-particle-and-a-new-physics", "The thrilling story of the neutrino, a particle that passes through your body by the billion every second.")
art("science", "The Conversation", 7, "The most beautiful discovery in quantum physics", "https://theconversation.com/zero-zero-still-zero-the-most-beautiful-discovery-in-quantum-physics-117540", "How a Dutch lab stumbled on superconductivity, when electricity suddenly flowed with no resistance at all.")
art("science", "Smithsonian", 8, "When a 'Eureka!' moment really did change the world", "https://www.smithsonianmag.com/science-nature/sometimes-scientific-eureka-moment-really-does-change-world-180968331/", "Newton's apple and other sudden insights: which stories are true, and what they tell us about discovery.")
art("science", "The Conversation", 7, "How an accident became the key to the universe", "https://theconversation.com/the-cmb-how-an-accidental-discovery-became-the-key-to-understanding-the-universe-45126", "Two engineers tried to remove a strange noise from their antenna. They had found the echo of the Big Bang.")
art("science", "JSTOR Daily", 8, "How Edwin Hubble expanded the cosmos", "https://daily.jstor.org/100-years-after-the-great-debate-how-edwin-hubble-expanded-the-cosmos/", "A hundred years ago, astronomers argued about the size of the universe. Then one measurement settled it.")
art("science", "Aeon", 18, "The life-saving knowledge hiding in plain sight", "https://aeon.co/essays/the-life-saving-scientific-knowledge-hiding-in-plain-sight", "Single studies make headlines, but real knowledge comes from patiently gathering all the evidence.")

# ---------------- NEWS (dated; the app skips items older than 45 days) ----------------
N = []
def news(topic, source, prefix, title, summary):
    url, r = find(prefix)
    N.append(dict(topic=topic, source=source, title=title, link=url, summary=summary, date=r.get("publishedDate") or ""))

news("sociology", "The Atlantic", "https://www.theatlantic.com/family/2026/11/out-of-town-weekend", "Why everyone always seems to be out of town", "Weekends away are crowding out time with friends at home. What that does to our social lives.")
news("sociology", "The Conversation", "https://theconversation.com/diplomacy-humour-and-avoidance", "How friendships survive across class differences", "Researchers asked friends from different social classes how they talk about money, work and life.")
news("philosophy", "The Conversation", "https://theconversation.com/voting-rights-for-ai", "Voting rights for AI? An unsettling idea", "Some researchers ask whether AI systems could ever deserve a say. The arguments, and why they matter.")
news("philosophy", "Big Think", "https://bigthink.com/science-tech/will-ai-make-life-less-meaningful", "Will AI make life less meaningful?", "A survey finds people's hopes depend on one thing: whether humans stay in control.")
news("psychology", "BBC Future", "https://www.bbc.com/future/article/20261126-the-tech-that-reads-the-state-of-our-mind", "The tech that reads our mind from how we play games", "How the way we play a simple game might reveal stress, mood and attention.")
news("nature", "BBC News", "https://www.bbc.com/news/articles/crx204wg4zj8o", "The New Forest is the UK's most biodiverse place", "A new report finds an extraordinary variety of life in an ancient English woodland.")
news("nature", "Smithsonian", "https://www.smithsonianmag.com/smart-news/eavesdropping-seabirds", "Eavesdropping seabirds help scientists find hidden ships", "Birds that follow fishing boats are helping researchers track ships that hide their location.")
news("art", "The Art Newspaper", "https://www.theartnewspaper.com/2026/12/04/chinese-american-artist-hung-lius-secret-paintings", "Hung Liu's secret paintings of her homeland", "Paintings the Chinese-American artist made in private are shown for the first time.")
news("art", "The Art Newspaper", "https://www.theartnewspaper.com/2026/12/04/vancouver-exhibition-explores-how-irans-artists", "How Iran's artists made their own Modernism", "A Vancouver exhibition shows how Iranian artists blended tradition and the avant-garde.")
news("language", "Science", "https://www.science.org/content/article/nonsense-words-make-people-around-world-think-same-shapes", "Nonsense words make everyone think of the same shapes", "Across many languages, people link 'bouba' with round shapes and 'kiki' with sharp ones.")
news("language", "Science", "https://www.science.org/content/article/english-may-have-retained-words-ice-age-language", "English may keep words from an Ice Age language", "A few very old words may have survived from languages spoken 15,000 years ago.")
news("mindfulness", "Science", "https://www.science.org/content/article/can-extra-snoozing-reverse-health-hazards", "Can extra sleep undo a bad night?", "What sleep scientists know about catching up on rest, and what it can and cannot repair.")
news("astronomy", "NASA", "https://science.nasa.gov/missions/webb/nasas-webb-shows-how-supernova-dust", "Webb shows how supernova dust tells a star's story", "Dust left by exploding stars records how they lived. The James Webb telescope reads it.")
news("astronomy", "Live Science", "https://www.livescience.com/space/astronomy/far-more-than-beautiful-pictures-euclid", "Euclid maps 900 million galaxies", "The Euclid space telescope releases a giant new map of the dark universe.")
news("history", "Science", "https://www.science.org/content/article/have-archaeologists-found-long-lost-maya-city-sac-balam", "Have archaeologists found a lost Maya city?", "Clues in the jungle may point to Sac Balam, a Maya city that disappeared from records centuries ago.")
news("history", "Live Science", "https://www.livescience.com/archaeology/2-200-year-old-celtic-silver-coin-hoard", "A 2,200-year-old Celtic coin hoard", "Builders in Hungary uncovered a treasure of Celtic silver coins.")
news("science", "NASA", "https://science.nasa.gov/blogs/science-news/2026/12/02/signs-of-earths-oxygen-history-in-proteins", "Earth's oxygen history, written in proteins", "Proteins inside living things may still carry traces of when Earth's air first filled with oxygen.")
news("science", "Science", "https://www.science.org/content/article/little-ignorance-can-make-ai-more-creative", "A little ignorance can make AI more creative", "Researchers find that knowing less can help AI systems come up with more original ideas.")

# ---------------- VIDEOS (YouTube, official channels) ----------------
V = []
def vid(topic, by, minutes, title, yid, summary): V.append(dict(topic=topic, title=title, by=by, minutes=minutes, youtubeId=yid, summary=summary))
vid("sociology", "Sherry Turkle · TED", 19, "Connected, but alone?", "t7Xr3AsBEK4", "We are always connected, yet lonelier. A psychologist on what our devices are doing to conversation.")
vid("sociology", "The School of Life", 7, "Émile Durkheim", "z9W0GQvONKc", "The founder of sociology on why modern freedom can leave us lonely and lost.")
vid("sociology", "CrashCourse", 9, "What is sociology?", "YnCJU6PaCio", "A lively introduction to the science of how we live together.")
vid("philosophy", "TED-Ed", 5, "The philosophy of Stoicism", "R9OCA6UFE-0", "An animated introduction to the ancient philosophy of calm and courage.")
vid("philosophy", "The School of Life", 7, "Why Stoicism matters", "vOj5KLcymgA", "How the Stoics prepared for the worst so they could enjoy the best.")
vid("philosophy", "TED-Ed", 6, "Is life meaningless?", "vPtzpjC7TF4", "Camus and the absurd, explained in six beautiful animated minutes.")
vid("philosophy", "TED-Ed", 4, "Plato's Allegory of the Cave", "1RWOpQXTltA", "The famous story of prisoners and shadows, and why it still matters.")
vid("psychology", "TED-Ed", 4, "The benefits of daydreaming", "oiAQlDBJ88U", "Why letting your mind wander might be good for creativity and planning.")
vid("psychology", "The School of Life", 6, "Why we need to feel heard", "hnQwaVnv-FA", "On the quiet power of being truly listened to.")
vid("psychology", "TED-Ed", 5, "What is consciousness?", "MASBIB7zPo4", "A neuroscientist on one of the deepest questions about the mind.")
vid("nature", "TED-Ed", 5, "Inside the killer whale matriarchy", "sQpGT1BgdX4", "Why orca grandmothers lead their families long after they stop having young.")
vid("nature", "BBC Earth", 6, "Clownfish teamwork", "rn6R4ncd2OU", "A tiny family of fish works together in a remarkable way. From Blue Planet II.")
vid("nature", "TED-Ed", 4, "Why is biodiversity so important?", "GK_vRtHJZu4", "How the variety of life keeps every ecosystem, including ours, alive.")
vid("art", "Great Art Explained", 15, "Monet's Water Lilies", "fd-Me3EBGYY", "How an ageing painter turned his garden pond into one of art's great experiences.")
vid("art", "Great Art Explained", 18, "The Milkmaid by Vermeer", "z2hgtFBBbxk", "A quiet kitchen scene, and why it is one of the most loved paintings in the world.")
vid("art", "Nerdwriter1", 7, "The Death of Socrates: how to read a painting", "rKhfFBbVtFg", "A close reading of every gesture in David's famous painting.")
vid("art", "Great Art Explained", 15, "The Wanderer above the Sea of Fog", "c3NmCvrUYUA", "Caspar David Friedrich's lonely figure, and the Romantic longing behind it.")
vid("language", "RobWords", 22, "The entire history of English in 22 minutes", "0gHE9blt0mQ", "From Germanic tribes to global language: the whole story, clearly told.")
vid("language", "TED-Ed", 4, "What makes a language a language?", "_Z_FOtfKyfo", "Where does a dialect end and a language begin? It is less simple than it seems.")
vid("language", "TED-Ed", 5, "When you can't recall a word", "wtovy-1-QUM", "What happens in your brain when a word is on the tip of your tongue.")
vid("creativity", "Ethan Hawke · TED", 9, "Give yourself permission to be creative", "WRS9Gek4V5Q", "An actor on why creativity is not a luxury but a way of being human.")
vid("creativity", "Adam Grant · TED", 15, "The surprising habits of original thinkers", "fxbCHn6gE3U", "Why procrastination, doubt and failure are often part of original work.")
vid("mindfulness", "The School of Life", 4, "Why it is so hard to live in the present", "MSE6ZIaEFHM", "Why our minds keep running to the past and future, and how to come back.")
vid("mindfulness", "The School of Life", 3, "The need to be alone", "XENTaHpbb74", "A short reflection on why time alone is not selfish but necessary.")
vid("mindfulness", "TED-Ed", 5, "4 ways to fix your attention span", "N2uQWfV6Jr4", "Practical, science-based ways to focus better in a distracting world.")
vid("astronomy", "Kurzgesagt", 11, "The paradox of an infinite universe", "isdLel273rQ", "If the universe is infinite, why isn't the night sky full of light?")
vid("astronomy", "CrashCourse", 12, "Introduction to astronomy", "0rHUDWjR5gg", "A friendly first step into the science of the sky.")
vid("astronomy", "Kurzgesagt", 11, "Astronomy is in crisis, and it's exciting", "zozEm4f_dlw", "New measurements don't fit our models of the universe. Why that is wonderful news.")
vid("astrology", "TED-Ed", 4, "The myth behind the Chinese zodiac", "may2s9j4RLk", "The legend of the great race that gave the twelve animals their order.")
vid("astrology", "ShaoLan · TED", 6, "The Chinese zodiac, explained", "Kxg0_EpOcWs", "A playful guide to the twelve animal signs and what they mean in Chinese culture.")
vid("astrology", "TED-Ed", 5, "Where do superstitions come from?", "quOdF1CAPXs", "From lucky numbers to black cats: the history and psychology of superstition.")
vid("astrology", "TED-Ed", 4, "The Maya myth of the morning star", "Z2vzrQWny_c", "How the Maya read Venus in the sky, and the story they told about it.")
vid("history", "TED-Ed", 5, "A day in the life of an ancient Athenian", "ar8S6virCwM", "Walk through a single day in Athens in 415 BCE.")
vid("history", "TED-Ed", 5, "How did they build the Great Pyramid?", "fJBlEPOj4Fk", "What archaeologists know about the workers, tools and planning behind it.")
vid("history", "TED-Ed", 4, "A day in the life of a Babylonian business mogul", "ZsiHrK9DvvQ", "Trade, debts and family life in ancient Babylon.")
vid("science", "TED-Ed", 4, "Rosalind Franklin: DNA's unsung hero", "BIP0lYrdirI", "The scientist whose X-ray photograph revealed the shape of DNA.")
vid("science", "Veritasium", 23, "How imaginary numbers were invented", "cUzklzVXJwo", "A strange mathematical trick that turned out to describe reality.")
vid("science", "TED-Ed", 5, "The 2,400-year search for the atom", "xazQRcSCRaY", "From Greek philosophers to modern physics: how we found the building blocks of matter.")
vid("science", "TED-Ed", 5, "How aspirin was discovered", "uRhkDN2WjzI", "From willow bark to the medicine cabinet: the long story of a little pill.")

# ---------------- write ----------------
def slug(s):
    import re
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40]
def js(objs, prefix, keys):
    out = []
    for o in objs:
        o = dict(o); o["id"] = prefix + "-" + slug(o["title"])
        out.append("    { " + ", ".join(f"{k}: {json.dumps(o[k], ensure_ascii=False)}" for k in ["id"] + keys if k in o) + " },")
    return "\n".join(out)
with open(OUT, "w") as f:
    f.write("/*ARTICLES*/\n" + js(A, "mc", ["topic", "title", "source", "minutes", "summary", "link"]) + "\n")
    f.write("/*NEWS*/\n" + js(N, "mcn", ["topic", "title", "source", "date", "link", "summary"]) + "\n")
    f.write("/*VIDEOS*/\n" + js(V, "mcv", ["topic", "title", "by", "minutes", "youtubeId", "summary"]) + "\n")
print(len(A), "articles,", len(N), "news,", len(V), "videos")
