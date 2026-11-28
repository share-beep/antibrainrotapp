/* =====================================================================
   ANTI-BRAIN ROT APP — ALL DAILY CONTENT LIVES IN THIS ONE FILE
   =====================================================================

   How it works
   ------------
   Every list below is a pool of items. Each day the app picks ONE item
   from each list (for "editions": one group of 3 recommendations),
   based on the date. When the list ends, it starts again from the top.

   To change content: edit the text between the quotes "...".
   To add content:    copy one { ... } block, paste it after the last
                      one, put a comma between blocks, change the text
                      and give it a NEW unique "id".

   "topic" decides where the star goes on the Curiosity Map. Use one of:
     sociology, philosophy, psychology, nature, art,
     language, creativity, mindfulness

   Later, an AI service can replace this file with real daily content
   that has the same shape.
   ===================================================================== */

window.CONTENT = {

  /* ---------- Topics: regions of the night sky ---------- */
  topics: {
    sociology:   { label: "Sociology" },
    philosophy:  { label: "Philosophy" },
    psychology:  { label: "Psychology" },
    nature:      { label: "Nature" },
    art:         { label: "Art" },
    language:    { label: "Language" },
    creativity:  { label: "Creativity" },
    mindfulness: { label: "Mindfulness" }
  },

  /* ---------- Daily Practice → Explore: "Today's Edition" ----------
     Each edition = exactly 3 recommendations.
     type: "book" | "article" | "video" | "course"                      */
  editions: [
    {
      recs: [
        {
          id: "rec-meditations", type: "book", topic: "philosophy",
          title: "Meditations", by: "Marcus Aurelius", minutes: 15,
          summary: "The private notebook of a Roman emperor, written to remind himself how to stay calm, fair and humble while holding enormous power.",
          why: "Read just Book II today. Notice how often he talks to himself as 'you'. What would you write in your own notebook to yourself?",
          link: "https://www.gutenberg.org/ebooks/search/?query=meditations+marcus+aurelius", linkLabel: "Read free on Project Gutenberg"
        },
        {
          id: "rec-flow", type: "article", topic: "psychology",
          title: "Flow: the psychology of optimal experience", by: "Overview of Mihaly Csikszentmihalyi's work", minutes: 10,
          summary: "Why we feel happiest when we are fully absorbed in something difficult but possible, and lose track of time.",
          why: "Think of the last time you lost track of time in a good way. What made it possible?",
          link: "https://en.wikipedia.org/wiki/Flow_(psychology)", linkLabel: "Read the article"
        },
        {
          id: "rec-trees-talk", type: "video", topic: "nature",
          title: "How trees talk to each other", by: "Suzanne Simard (TED)", minutes: 18,
          summary: "A forest ecologist shows how trees share food and warnings through underground fungal networks.",
          why: "Afterwards, look at one tree near you and imagine what is happening under the ground.",
          link: "https://www.youtube.com/results?search_query=Suzanne+Simard+How+trees+talk+to+each+other+TED", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-bowling-alone", type: "book", topic: "sociology",
          title: "Bowling Alone", by: "Robert D. Putnam", minutes: 15,
          summary: "A famous study of how community life, clubs and neighbourly trust slowly declined, and why it matters for democracy and happiness.",
          why: "Read about the idea of 'social capital'. Where do you have yours?",
          link: "https://en.wikipedia.org/wiki/Bowling_Alone", linkLabel: "Read about the book"
        },
        {
          id: "rec-kintsugi", type: "article", topic: "art",
          title: "Kintsugi: the art of golden repair", by: "Japanese craft tradition", minutes: 6,
          summary: "Broken pottery is repaired with gold, so the cracks become the most beautiful part of the object.",
          why: "Is there something 'broken' in your life that became more interesting because of the repair?",
          link: "https://en.wikipedia.org/wiki/Kintsugi", linkLabel: "Read the article"
        },
        {
          id: "rec-wellbeing", type: "course", topic: "psychology",
          title: "The Science of Well-Being", by: "Laurie Santos, Yale University", minutes: 20,
          summary: "One of the most popular online courses ever: what research really says about happiness, and why our minds often get it wrong.",
          why: "Watch only the first lesson today. One step is enough.",
          link: "https://www.coursera.org/learn/the-science-of-well-being", linkLabel: "Open the free course"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-cave", type: "article", topic: "philosophy",
          title: "Plato's Allegory of the Cave", by: "Plato, The Republic", minutes: 8,
          summary: "Prisoners who have only ever seen shadows on a wall believe the shadows are reality. What happens when one of them walks outside?",
          why: "What are the 'shadows on the wall' of our time?",
          link: "https://en.wikipedia.org/wiki/Allegory_of_the_cave", linkLabel: "Read the article"
        },
        {
          id: "rec-walden", type: "book", topic: "nature",
          title: "Walden", by: "Henry David Thoreau", minutes: 15,
          summary: "Two years living in a small cabin by a pond, to find out what life really needs.",
          why: "Read the chapter 'Where I Lived, and What I Lived For'. Underline one sentence.",
          link: "https://www.gutenberg.org/ebooks/search/?query=walden+thoreau", linkLabel: "Read free on Project Gutenberg"
        },
        {
          id: "rec-boroditsky", type: "video", topic: "language",
          title: "How language shapes the way we think", by: "Lera Boroditsky (TED)", minutes: 14,
          summary: "A cognitive scientist shows how the languages we speak change how we see time, space, colour and blame.",
          why: "Does your mother tongue make you notice something that English doesn't?",
          link: "https://www.youtube.com/results?search_query=Lera+Boroditsky+How+language+shapes+the+way+we+think", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-frankl", type: "book", topic: "psychology",
          title: "Man's Search for Meaning", by: "Viktor E. Frankl", minutes: 15,
          summary: "A psychiatrist who survived the concentration camps explains why meaning, not pleasure, is what keeps people alive.",
          why: "Frankl says we can always choose our attitude. Do you agree completely?",
          link: "https://en.wikipedia.org/wiki/Man%27s_Search_for_Meaning", linkLabel: "Read about the book"
        },
        {
          id: "rec-commons", type: "article", topic: "sociology",
          title: "The Tragedy of the Commons", by: "Classic idea in social science", minutes: 8,
          summary: "When everyone shares a resource, each person has a reason to take a little more, until nothing is left.",
          why: "Also read about Elinor Ostrom, who showed that communities often solve this problem themselves.",
          link: "https://en.wikipedia.org/wiki/Tragedy_of_the_commons", linkLabel: "Read the article"
        },
        {
          id: "rec-ways-of-seeing", type: "video", topic: "art",
          title: "Ways of Seeing, Episode 1", by: "John Berger (BBC, 1972)", minutes: 30,
          summary: "A short TV series that changed how people look at paintings, advertising and images.",
          why: "Watch the first ten minutes. Then look at one advertisement with new eyes.",
          link: "https://www.youtube.com/results?search_query=John+Berger+Ways+of+Seeing+episode+1", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-great-work", type: "article", topic: "creativity",
          title: "How to Do Great Work", by: "Paul Graham", minutes: 25,
          summary: "A long essay about curiosity, choosing what to work on, and why 'excited curiosity' is the engine of all great work.",
          why: "Read slowly. Stop at the first idea that surprises you, and write it down.",
          link: "https://paulgraham.com/greatwork.html", linkLabel: "Read the essay"
        },
        {
          id: "rec-sisyphus", type: "book", topic: "philosophy",
          title: "The Myth of Sisyphus", by: "Albert Camus", minutes: 12,
          summary: "Sisyphus must push a rock up a hill forever. Camus asks: can he still be happy?",
          why: "'One must imagine Sisyphus happy.' What is your rock?",
          link: "https://en.wikipedia.org/wiki/The_Myth_of_Sisyphus", linkLabel: "Read about the book"
        },
        {
          id: "rec-pale-blue-dot", type: "video", topic: "nature",
          title: "Pale Blue Dot", by: "Carl Sagan", minutes: 4,
          summary: "A photo of Earth taken from six billion kilometres away, and one of the most moving short speeches ever written.",
          why: "Watch it once with the sound on, eyes closed for the last minute.",
          link: "https://www.youtube.com/results?search_query=Carl+Sagan+Pale+Blue+Dot", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-hidden-trees", type: "book", topic: "nature",
          title: "The Hidden Life of Trees", by: "Peter Wohlleben", minutes: 15,
          summary: "A forester describes trees as social beings that care for their young and feel pain.",
          why: "Is it science, poetry, or both? Notice where you believe him and where you doubt him.",
          link: "https://en.wikipedia.org/wiki/The_Hidden_Life_of_Trees", linkLabel: "Read about the book"
        },
        {
          id: "rec-orwell-language", type: "article", topic: "language",
          title: "Politics and the English Language", by: "George Orwell", minutes: 20,
          summary: "Orwell's famous essay on how lazy language leads to lazy thinking, with six simple rules for clear writing.",
          why: "Take one of his six rules and use it in everything you write today.",
          link: "https://en.wikipedia.org/wiki/Politics_and_the_English_Language", linkLabel: "Read about the essay"
        },
        {
          id: "rec-sandel-justice", type: "course", topic: "philosophy",
          title: "Justice: What's the Right Thing to Do?", by: "Michael Sandel, Harvard", minutes: 55,
          summary: "A legendary lecture series. Episode 1 begins with a runaway tram and a terrible choice.",
          why: "Pause before each answer from the students and decide what you would say.",
          link: "https://www.youtube.com/results?search_query=Justice+Michael+Sandel+episode+1", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-wabi-sabi", type: "article", topic: "mindfulness",
          title: "Wabi-sabi", by: "Japanese aesthetic", minutes: 7,
          summary: "Beauty that is imperfect, impermanent and incomplete: a worn cup, a moss-covered stone, an autumn leaf.",
          why: "Find one wabi-sabi object in your home.",
          link: "https://en.wikipedia.org/wiki/Wabi-sabi", linkLabel: "Read the article"
        },
        {
          id: "rec-kahneman", type: "book", topic: "psychology",
          title: "Thinking, Fast and Slow", by: "Daniel Kahneman", minutes: 15,
          summary: "Two systems in your head: one fast and intuitive, one slow and careful. Most mistakes happen when the fast one takes over.",
          why: "Catch yourself once today making a fast judgement. Slow it down.",
          link: "https://en.wikipedia.org/wiki/Thinking,_Fast_and_Slow", linkLabel: "Read about the book"
        },
        {
          id: "rec-single-story", type: "video", topic: "sociology",
          title: "The danger of a single story", by: "Chimamanda Ngozi Adichie (TED)", minutes: 19,
          summary: "A novelist explains how hearing only one story about a people or a place creates stereotypes.",
          why: "What is the 'single story' people often tell about where you come from?",
          link: "https://www.youtube.com/results?search_query=Chimamanda+Adichie+The+danger+of+a+single+story", linkLabel: "Find it on YouTube"
        }
      ]
    },
    {
      recs: [
        {
          id: "rec-dunbar", type: "article", topic: "sociology",
          title: "Dunbar's number", by: "Robin Dunbar's research", minutes: 6,
          summary: "Why humans can keep only about 150 stable relationships, and what that means for friendship in the age of social media.",
          why: "Count, roughly, the people you would really call. Is it closer to 5, 15, 50 or 150?",
          link: "https://en.wikipedia.org/wiki/Dunbar%27s_number", linkLabel: "Read the article"
        },
        {
          id: "rec-rilke", type: "book", topic: "creativity",
          title: "Letters to a Young Poet", by: "Rainer Maria Rilke", minutes: 12,
          summary: "Ten letters to a young man who asked if his poems were good. Rilke answers: look inside, and be patient with what is unsolved.",
          why: "Read the first letter. 'Go into yourself.'",
          link: "https://www.gutenberg.org/ebooks/search/?query=rilke+letters+to+a+young+poet", linkLabel: "Search on Project Gutenberg"
        },
        {
          id: "rec-vulnerability", type: "video", topic: "psychology",
          title: "The power of vulnerability", by: "Brené Brown (TED)", minutes: 20,
          summary: "A researcher on shame and connection explains why the courage to be imperfect is the root of real connection.",
          why: "When did being honest about a weakness bring you closer to someone?",
          link: "https://www.youtube.com/results?search_query=Brene+Brown+The+power+of+vulnerability+TED", linkLabel: "Find it on YouTube"
        }
      ]
    }
  ],

  /* ---------- Daily Practice → Express ----------
     The question shown above the chat with the AI coach.              */
  express: {
    short: "In two minutes: which idea from today's edition stayed with you, and why?",
    deep: "In five minutes: choose one of today's picks. What does it say, do you agree, and where do you see it in your own life?"
  },

  /* ---------- Poem of the Day (public domain only) ---------- */
  poems: [
    {
      id: "poem-ozymandias", topic: "philosophy",
      title: "Ozymandias", poet: "Percy Bysshe Shelley", year: 1818,
      text:
`I met a traveller from an antique land,
Who said—"Two vast and trunkless legs of stone
Stand in the desert. . . . Near them, on the sand,
Half sunk a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them, and the heart that fed;
And on the pedestal, these words appear:
My name is Ozymandias, King of Kings;
Look on my Works, ye Mighty, and despair!
Nothing beside remains. Round the decay
Of that colossal Wreck, boundless and bare
The lone and level sands stretch far away."`,
      aboutPoet: "Shelley was expelled from Oxford at nineteen for writing a pamphlet on atheism, and spent his short life as a rebel against kings, churches and conventions. He wrote this sonnet in a friendly competition with a friend; the friend's poem is forgotten, Shelley's became immortal. He drowned at 29 when his boat sank in a storm off the Italian coast."
    },
    {
      id: "poem-astronomer", topic: "nature",
      title: "When I Heard the Learn'd Astronomer", poet: "Walt Whitman", year: 1865,
      text:
`When I heard the learn'd astronomer,
When the proofs, the figures, were ranged in columns before me,
When I was shown the charts and diagrams, to add, divide, and measure them,
When I sitting heard the astronomer where he lectured with much applause in the lecture-room,
How soon unaccountable I became tired and sick,
Till rising and gliding out I wander'd off by myself,
In the mystical moist night-air, and from time to time,
Look'd up in perfect silence at the stars.`,
      aboutPoet: "Whitman printed the first edition of Leaves of Grass himself and even set some of the type by hand. He kept rewriting the same book for almost forty years. During the American Civil War he volunteered in hospitals, sitting with wounded soldiers, writing their letters home and bringing them small gifts."
    },
    {
      id: "poem-hope-feathers", topic: "psychology",
      title: "\"Hope\" is the thing with feathers", poet: "Emily Dickinson", year: 1891,
      text:
`"Hope" is the thing with feathers -
That perches in the soul -
And sings the tune without the words -
And never stops - at all -

And sweetest - in the Gale - is heard -
And sore must be the storm -
That could abash the little Bird
That kept so many warm -

I've heard it in the chillest land -
And on the strangest Sea -
Yet - never - in Extremity,
It asked a crumb - of me.`,
      aboutPoet: "Dickinson wrote almost 1,800 poems, but fewer than a dozen were published while she was alive. She rarely left her family's house in Amherst and spoke to visitors through a half-open door. After her death, her sister found the poems sewn by hand into small booklets, hidden in a drawer."
    },
    {
      id: "poem-nobody", topic: "sociology",
      title: "I'm nobody! Who are you?", poet: "Emily Dickinson", year: 1891,
      text:
`I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us — don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!`,
      aboutPoet: "Dickinson chose a quiet life in a time that loved public fame, and this poem reads almost like a message to the age of social media. She signed some letters simply 'Your Scholar' or 'Your Gnome'. Today she is considered one of the greatest poets in the English language: the 'nobody' became one of the most famous somebodies."
    },
    {
      id: "poem-innisfree", topic: "mindfulness",
      title: "The Lake Isle of Innisfree", poet: "W. B. Yeats", year: 1890,
      text:
`I will arise and go now, and go to Innisfree,
And a small cabin build there, of clay and wattles made;
Nine bean-rows will I have there, a hive for the honey-bee,
And live alone in the bee-loud glade.

And I shall have some peace there, for peace comes dropping slow,
Dropping from the veils of the morning to where the cricket sings;
There midnight's all a glimmer, and noon a purple glow,
And evening full of the linnet's wings.

I will arise and go now, for always night and day
I hear lake water lapping with low sounds by the shore;
While I stand on the roadway, or on the pavements grey,
I hear it in the deep heart's core.`,
      aboutPoet: "Yeats wrote this poem as a homesick young man in London, after a small fountain in a shop window reminded him of the lakes of his Irish childhood. He was fascinated by myths, magic and ghosts, and later became a senator of the new Irish state. In 1923 he received the Nobel Prize in Literature."
    },
    {
      id: "poem-road-not-taken", topic: "philosophy",
      title: "The Road Not Taken", poet: "Robert Frost", year: 1916,
      text:
`Two roads diverged in a yellow wood,
And sorry I could not travel both
And be one traveler, long I stood
And looked down one as far as I could
To where it bent in the undergrowth;

Then took the other, as just as fair,
And having perhaps the better claim,
Because it was grassy and wanted wear;
Though as for that the passing there
Had worn them really about the same,

And both that morning equally lay
In leaves no step had trodden black.
Oh, I kept the first for another day!
Yet knowing how way leads on to way,
I doubted if I should ever come back.

I shall be telling this with a sigh
Somewhere ages and ages hence:
Two roads diverged in a wood, and I—
I took the one less traveled by,
And that has made all the difference.`,
      aboutPoet: "Frost wrote this poem partly as a joke about his friend Edward Thomas, who on their walks always worried that the other path would have been better. Read closely: the two roads are 'really about the same'. Frost often warned that it was 'a tricky poem, very tricky', and loved that most readers miss the irony."
    },
    {
      id: "poem-daffodils", topic: "nature",
      title: "I Wandered Lonely as a Cloud", poet: "William Wordsworth", year: 1815,
      text:
`I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.`,
      aboutPoet: "The walk in this poem really happened, but Wordsworth was not alone: his sister Dorothy was with him and described the daffodils in her diary first. He borrowed some of her words. Wordsworth walked an estimated 290,000 kilometres in his life, and believed nature could heal the mind."
    },
    {
      id: "poem-remember", topic: "art",
      title: "Remember", poet: "Christina Rossetti", year: 1862,
      text:
`Remember me when I am gone away,
Gone far away into the silent land;
When you can no more hold me by the hand,
Nor I half turn to go yet turning stay.
Remember me when no more day by day
You tell me of our future that you planned:
Only remember me; you understand
It will be late to counsel then or pray.
Yet if you should forget me for a while
And afterwards remember, do not grieve:
For if the darkness and corruption leave
A vestige of the thoughts that once I had,
Better by far you should forget and smile
Than that you should remember and be sad.`,
      aboutPoet: "Rossetti grew up in a London house full of Italian exiles, painters and poets; her brother was the painter Dante Gabriel Rossetti, and she often sat as a model for his paintings. She turned down two marriage proposals. Her poem 'In the Bleak Midwinter' is still sung as a Christmas carol."
    }
  ],

  /* ---------- Song of the Day ----------
     youtubeId = the code after "watch?v=" in a YouTube link.
     Nothing plays automatically.                                       */
  songs: [
    { id: "song-here-comes-the-sun", topic: "nature", title: "Here Comes the Sun", artist: "The Beatles", year: 1969, youtubeId: "KQetemT1sWc",
      note: "George Harrison wrote it in a friend's garden on the first sunny day of spring, after skipping a stressful business meeting." },
    { id: "song-over-the-rainbow", topic: "mindfulness", title: "Somewhere Over the Rainbow / What a Wonderful World", artist: "Israel Kamakawiwoʻole", year: 1993, youtubeId: "V1bFr2SWP1I",
      note: "Recorded in a single take at 3 a.m., when he called a studio and asked if he could come in right away." },
    { id: "song-take-on-me", topic: "art", title: "Take On Me", artist: "a-ha", year: 1985, youtubeId: "djV11Xbc914",
      note: "The famous video mixes pencil drawing and live action. Thousands of frames were drawn by hand over four months." },
    { id: "song-hurt", topic: "psychology", title: "Hurt", artist: "Johnny Cash", year: 2002, youtubeId: "8AHCfZTRGiI",
      note: "A cover of a Nine Inch Nails song, recorded near the end of Cash's life. Its writer said: 'That song isn't mine anymore.'" },
    { id: "song-viva-la-vida", topic: "sociology", title: "Viva la Vida", artist: "Coldplay", year: 2008, youtubeId: "dvgZkm1xWPE",
      note: "A song sung by a king who has lost his kingdom. The title comes from a painting by Frida Kahlo." },
    { id: "song-bohemian-rhapsody", topic: "creativity", title: "Bohemian Rhapsody", artist: "Queen", year: 1975, youtubeId: "fJ9rUzIMcZQ",
      note: "Six minutes, no chorus, and opera in the middle. The record company said it was too long for radio. It became one of the best-selling singles ever." },
    { id: "song-somebody", topic: "psychology", title: "Somebody That I Used to Know", artist: "Gotye feat. Kimbra", year: 2011, youtubeId: "8UVNT4wvIGY",
      note: "One breakup, two sides of the story. Listen to how the second voice changes everything you thought about the first." },
    { id: "song-happy", topic: "mindfulness", title: "Happy", artist: "Pharrell Williams", year: 2013, youtubeId: "ZbZSe6N_BXs",
      note: "The original video was 24 hours long: one continuous day of people dancing through Los Angeles." }
  ],

  /* ---------- Daily Creative Prompt ---------- */
  creative: [
    { id: "cre-one-line", topic: "creativity", title: "One-line portrait", minutes: 5, materials: "Pen and paper",
      task: "Draw the face of someone near you (or yourself in a mirror) without lifting the pen from the paper. Don't look at the paper more than three times. Ugly is perfect." },
    { id: "cre-paper-boat", topic: "creativity", title: "A boat for one worry", minutes: 10, materials: "One sheet of paper",
      task: "Write one worry you would like to let go of on a sheet of paper. Fold it into a paper boat. Put it somewhere you will see it tomorrow, and decide then if it can sail away." },
    { id: "cre-sound-map", topic: "creativity", title: "Draw what you hear", minutes: 5, materials: "Pencil and paper",
      task: "Sit still for three minutes. Put a dot in the middle of the page: that's you. Draw every sound you hear as a shape, placed where it comes from. Loud sounds big, soft sounds small." },
    { id: "cre-found-poem", topic: "creativity", title: "A found poem", minutes: 10, materials: "A newspaper, magazine or receipt",
      task: "Take any printed text. Circle exactly ten words you like. Use only those words to write a poem of four lines. Give it a title." },
    { id: "cre-rubbing", topic: "creativity", title: "Texture collection", minutes: 10, materials: "Thin paper and a soft pencil",
      task: "Place thin paper over three different surfaces (a leaf, a coin, a wall, a shoe sole) and rub gently with the side of a pencil. Arrange the three textures on one page." },
    { id: "cre-six-words", topic: "creativity", title: "Six-word story", minutes: 5, materials: "Anything to write with",
      task: "Write the story of your day so far in exactly six words. Then write it again in six completely different words." },
    { id: "cre-tiny-sculpture", topic: "creativity", title: "A tiny sculpture", minutes: 10, materials: "Aluminium foil, clay or bread dough",
      task: "Make a small animal that fits in your palm, using only one material. No tools. Give it a name and a personality." },
    { id: "cre-room-memory", topic: "creativity", title: "Your room from memory", minutes: 8, materials: "Pencil and paper",
      task: "Close your eyes and picture a room you know well. Draw it as a map from above, from memory only. Then compare it with the real room. What did you forget?" }
  ],

  /* ---------- Be in the Moment ---------- */
  moments: [
    { id: "mom-slow-dinner", topic: "mindfulness", title: "A slow dinner",
      text: "Cook dinner slowly with soft jazz and two candles, alone.",
      longer: "Choose something simple. Chop slowly, smell each ingredient, and listen to the sound of the pan. Eat at a table with nothing else in front of you: no screen, no book. Let the meal take twice as long as usual." },
    { id: "mom-tea", topic: "mindfulness", title: "Tea and steam",
      text: "Make a cup of tea and drink it with your phone in another room.",
      longer: "Watch the steam rise. Hold the cup with both hands and feel the warmth. Take at least ten sips before you think about anything else. If your mind wanders, return to the taste." },
    { id: "mom-walk", topic: "mindfulness", title: "A walk to nowhere",
      text: "Take a 15-minute walk without a destination.",
      longer: "At every corner, choose the direction that looks more interesting. Notice five things you have never noticed before: a door, a crack, a sound, a smell, a face. Don't take photos. Just remember." },
    { id: "mom-floor", topic: "mindfulness", title: "Listen to the house",
      text: "Lie on the floor for ten minutes with your eyes closed.",
      longer: "Feel the floor holding your weight. Listen to the house: the fridge, a neighbour, the wind, your breath. Name each sound silently, then let it go." },
    { id: "mom-dishes", topic: "mindfulness", title: "The dish ritual",
      text: "Wash the dishes by hand, as if it were a ceremony.",
      longer: "Use warm water. Feel the temperature, the soap, the shape of every cup. There is a famous idea: wash the dishes to wash the dishes, not to finish them. Try it tonight." },
    { id: "mom-sunset", topic: "mindfulness", title: "From light to the first star",
      text: "Watch the sky from a window, from sunset until the first star appears.",
      longer: "Sit comfortably near a window or go outside. Watch how slowly the light changes. Try to notice the exact moment you can see the first star. Make a quiet wish if you like." },
    { id: "mom-letter", topic: "mindfulness", title: "A letter by hand",
      text: "Write a letter by hand to someone you love. Don't send it today.",
      longer: "Use real paper and a pen. Write slowly, without crossing out. Tell them one specific memory and why it still matters to you. Keep the letter for a day before deciding whether to send it." },
    { id: "mom-candle-shower", topic: "mindfulness", title: "Shower by candlelight",
      text: "Take a slow shower in the dark, with only one candle lit.",
      longer: "Turn off the lights. Let the water be a little warmer than usual. Feel each drop. When you are finished, sit for one minute in the soft light before you turn the lights back on." }
  ],

  /* ---------- Language Corner ----------
     language → level → list of days.
     Each day: 3 words + 3 exercises.
     Exercise types: "blank" (fill in the blank, use ___ for the gap)
                     "rewrite" (rewrite a sentence)                     */
  language: {
    fr: {
      name: "French",
      speechLang: "fr-FR",
      levels: {
        intermediate: [
          {
            words: [
              { word: "flâner", kind: "verb", meaning: "to stroll without a goal, enjoying the walk",
                etymology: "Probably from Old Norse 'flana' (to wander). In 19th-century Paris the 'flâneur' became a famous figure: a person who walks the city just to observe it.",
                example: "Le dimanche, j'aime flâner sur les quais de la Seine." },
              { word: "le dépaysement", kind: "noun", meaning: "the strange, refreshing feeling of being out of your usual surroundings",
                etymology: "dé- (out of) + pays (country), from Latin 'pagus' (rural district). Literally: being taken out of your country.",
                example: "En arrivant à Tokyo, j'ai ressenti un vrai dépaysement." },
              { word: "les retrouvailles", kind: "noun, plural", meaning: "the joy of meeting again after a long time apart",
                etymology: "re- (again) + trouver (to find). Always plural, as if one reunion contains many small ones.",
                example: "Les retrouvailles avec ma sœur ont été très émouvantes." }
            ],
            exercises: [
              { type: "blank", prompt: "Après dix ans, les ___ avec mes amis d'enfance étaient magiques.", answer: "retrouvailles" },
              { type: "blank", prompt: "J'adore ___ dans les petites rues, sans plan précis.", answer: "flâner" },
              { type: "rewrite", prompt: "Rewrite using « dépaysement »: Quand je suis arrivé au Maroc, tout était nouveau et étrange pour moi.", answer: "En arrivant au Maroc, j'ai ressenti un grand dépaysement." }
            ]
          },
          {
            words: [
              { word: "s'épanouir", kind: "verb", meaning: "to blossom, to flourish (a flower or a person)",
                etymology: "From Old French 'espanir', from a Frankish word meaning 'to stretch out'. A flower that opens fully.",
                example: "Elle s'épanouit dans son nouveau travail." },
              { word: "la flemme", kind: "noun, informal", meaning: "the feeling of being too lazy to do something",
                etymology: "From Greek 'phlegma' (phlegm). Old medicine believed too much phlegm in the body made people slow and lazy.",
                example: "J'ai la flemme de faire la vaisselle ce soir." },
              { word: "chuchoter", kind: "verb", meaning: "to whisper",
                etymology: "An onomatopoeia: the word imitates the soft 'ch-ch' sound of whispering.",
                example: "Les enfants chuchotent pendant le film." }
            ],
            exercises: [
              { type: "blank", prompt: "Dans la bibliothèque, il faut ___.", answer: "chuchoter" },
              { type: "blank", prompt: "Depuis qu'il fait de la musique, mon frère s'___ vraiment.", answer: "épanouit" },
              { type: "rewrite", prompt: "Rewrite informally with « avoir la flemme »: Je n'ai pas envie de sortir ce soir.", answer: "J'ai la flemme de sortir ce soir." }
            ]
          },
          {
            words: [
              { word: "le crépuscule", kind: "noun", meaning: "twilight, dusk",
                etymology: "From Latin 'crepusculum', from 'creper' (dark, uncertain): the uncertain hour between day and night.",
                example: "Au crépuscule, la ville devient silencieuse." },
              { word: "éphémère", kind: "adjective", meaning: "lasting a very short time, fleeting",
                etymology: "From Greek 'ephēmeros': epi (on) + hēmera (day). Something that lives only for one day, like the mayfly.",
                example: "La beauté des fleurs de cerisier est éphémère." },
              { word: "apprivoiser", kind: "verb", meaning: "to tame; to slowly make something less wild or frightening",
                etymology: "From Latin 'privatus' (one's own): to make something your own. Famous from Le Petit Prince, where the fox asks to be tamed.",
                example: "Le renard demande au petit prince de l'apprivoiser." }
            ],
            exercises: [
              { type: "blank", prompt: "Le bonheur est parfois ___ : il faut en profiter.", answer: "éphémère" },
              { type: "blank", prompt: "Nous avons marché sur la plage jusqu'au ___.", answer: "crépuscule" },
              { type: "rewrite", prompt: "Rewrite using « apprivoiser »: Il a appris petit à petit à ne plus avoir peur de la solitude.", answer: "Il a peu à peu apprivoisé la solitude." }
            ]
          },
          {
            words: [
              { word: "la sérendipité", kind: "noun", meaning: "finding something good by happy accident",
                etymology: "Borrowed from English 'serendipity', invented in 1754 by Horace Walpole from 'Serendip', an old name for Sri Lanka, from a fairy tale about three lucky princes.",
                example: "J'ai trouvé ce livre par sérendipité." },
              { word: "bouleverser", kind: "verb", meaning: "to deeply move someone; to turn something upside down",
                etymology: "bouler (to roll like a ball) + verser (to tip over), from Latin 'versare' (to turn). Your feelings roll over.",
                example: "Ce film m'a bouleversé." },
              { word: "la nostalgie", kind: "noun", meaning: "a sweet sadness for the past or for home",
                etymology: "Greek 'nostos' (return home) + 'algos' (pain). Invented in 1688 by a Swiss doctor to describe homesick soldiers.",
                example: "L'odeur du pain me donne la nostalgie de mon enfance." }
            ],
            exercises: [
              { type: "blank", prompt: "Cette lettre de mon grand-père m'a profondément ___.", answer: "bouleversé(e)" },
              { type: "blank", prompt: "En regardant les vieilles photos, j'ai ressenti de la ___.", answer: "nostalgie" },
              { type: "rewrite", prompt: "Rewrite using « sérendipité »: C'est par un heureux hasard que j'ai rencontré mon meilleur ami.", answer: "J'ai rencontré mon meilleur ami par sérendipité." }
            ]
          },
          {
            words: [
              { word: "rêvasser", kind: "verb", meaning: "to daydream, to let the mind drift",
                etymology: "rêver (to dream) + the suffix '-asser', which makes a verb a little lazy or aimless.",
                example: "Au lieu de travailler, il rêvasse en regardant par la fenêtre." },
              { word: "la quiétude", kind: "noun", meaning: "calm, peaceful quiet",
                etymology: "From Latin 'quietudo', from 'quies' (rest). The same root as 'quiet' in English.",
                example: "J'aime la quiétude des matins d'hiver." },
              { word: "l'engouement", kind: "noun, masculine", meaning: "a sudden enthusiasm or craze for something",
                etymology: "From 's'engouer', which first meant 'to choke by swallowing too fast': an appetite so eager it gets stuck in the throat.",
                example: "L'engouement pour le vélo ne cesse de grandir." }
            ],
            exercises: [
              { type: "blank", prompt: "Pendant le cours de maths, je ___ souvent.", answer: "rêvasse" },
              { type: "blank", prompt: "Ce petit village offre une ___ rare.", answer: "quiétude" },
              { type: "rewrite", prompt: "Rewrite using « engouement »: Tout le monde est soudain devenu fou des jeux de société.", answer: "Il y a un véritable engouement pour les jeux de société." }
            ]
          },
          {
            words: [
              { word: "la convivialité", kind: "noun", meaning: "a warm, friendly atmosphere of people enjoying time together",
                etymology: "From Latin 'convivium' (a feast): con- (together) + vivere (to live). Living together around a table.",
                example: "Ce restaurant est connu pour sa convivialité." },
              { word: "se débrouiller", kind: "verb", meaning: "to manage, to find a way, to get by",
                etymology: "dé- (un-) + brouiller (to mix up, to tangle). To untangle a situation by yourself.",
                example: "Je me débrouille assez bien en espagnol." },
              { word: "l'aubaine", kind: "noun, feminine", meaning: "an unexpected piece of luck, a godsend",
                etymology: "From Old French 'aubain' (foreigner). Under the old 'droit d'aubaine', the king inherited the goods of foreigners who died in France: unexpected profit.",
                example: "Ce billet à moitié prix est une vraie aubaine." }
            ],
            exercises: [
              { type: "blank", prompt: "Sans GPS, il a dû se ___ pour trouver la route.", answer: "débrouiller" },
              { type: "blank", prompt: "Ces soldes sont une vraie ___ !", answer: "aubaine" },
              { type: "rewrite", prompt: "Rewrite using « convivialité »: Les repas chez eux sont chaleureux, tout le monde partage et rit.", answer: "Les repas chez eux sont pleins de convivialité." }
            ]
          },
          {
            words: [
              { word: "l'insouciance", kind: "noun, feminine", meaning: "a carefree state, without worries",
                etymology: "in- (without) + souci (worry), from Latin 'sollicitare' (to disturb).",
                example: "Je me souviens de l'insouciance de mes vacances d'été." },
              { word: "ressasser", kind: "verb", meaning: "to go over the same thoughts again and again",
                etymology: "re- (again) + sasser (to sift flour), from 'sas' (a sieve). Sifting the same thoughts again and again.",
                example: "Arrête de ressasser cette dispute." },
              { word: "le réconfort", kind: "noun", meaning: "comfort, consolation",
                etymology: "re- + conforter, from Latin 'confortare' (to strengthen), from 'fortis' (strong).",
                example: "Ta lettre m'a apporté beaucoup de réconfort." }
            ],
            exercises: [
              { type: "blank", prompt: "Il ___ toujours les mêmes erreurs du passé.", answer: "ressasse" },
              { type: "blank", prompt: "Un bol de soupe chaude, quel ___ !", answer: "réconfort" },
              { type: "rewrite", prompt: "Rewrite using « insouciance »: Quand j'étais enfant, je ne me faisais aucun souci.", answer: "Enfant, je vivais dans l'insouciance." }
            ]
          },
          {
            words: [
              { word: "émerveiller", kind: "verb", meaning: "to fill with wonder",
                etymology: "é- + merveille (marvel), from Latin 'mirabilia' (wonderful things), from 'mirari' (to wonder).",
                example: "Le ciel étoilé m'émerveille toujours." },
              { word: "l'esprit de l'escalier", kind: "expression", meaning: "thinking of the perfect reply only when it is too late",
                etymology: "From the philosopher Diderot, who found his clever answer only on the staircase, after leaving a dinner party.",
                example: "J'ai eu l'esprit de l'escalier : la bonne réponse m'est venue une heure après." },
              { word: "le recueillement", kind: "noun", meaning: "a moment of quiet, inward reflection",
                etymology: "From 'recueillir', Latin 'recolligere' (to gather again): gathering yourself back together.",
                example: "Une minute de recueillement avant le concert." }
            ],
            exercises: [
              { type: "blank", prompt: "Les enfants sont ___ par le spectacle de magie.", answer: "émerveillés" },
              { type: "blank", prompt: "Avant de commencer, prenons une minute de ___.", answer: "recueillement" },
              { type: "rewrite", prompt: "Rewrite using « l'esprit de l'escalier »: Je n'ai trouvé la réponse parfaite qu'après être parti.", answer: "J'ai eu l'esprit de l'escalier." }
            ]
          }
        ]
      }
    }
  },

  /* Languages and levels shown in the Language Corner settings.
     A language/level without content above shows "coming soon". */
  languageOptions: [
    { code: "fr", name: "French" },
    { code: "es", name: "Spanish" },
    { code: "de", name: "German" },
    { code: "it", name: "Italian" }
  ],
  levelOptions: ["beginner", "intermediate", "advanced"]
};
