/* =====================================================================
   ANTI-BRAIN ROT APP — ALL DAILY CONTENT LIVES IN THIS ONE FILE
   =====================================================================

   How it works
   ------------
   Every list below is a pool of items. Each day the app picks ONE item
   from each list, based on the date (Explore lists also follow the
   user's interests). When a list ends, it starts again from the top.

   To change content: edit the text between the quotes "...".
   To add content:    copy one { ... } block, paste it after the last
                      one, put a comma between blocks, change the text
                      and give it a NEW unique "id".

   "topic" decides where the star goes on the Curiosity Map. Use one of:
     sociology, philosophy, psychology, nature, art, language,
     creativity, mindfulness, astronomy, astrology, history, science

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
    mindfulness: { label: "Mindfulness" },
    astronomy:   { label: "Astronomy" },
    astrology:   { label: "Astrology" },
    history:     { label: "History" },
    science:     { label: "Science" }
  },

  /* =================================================================
     ARTICULATION — questions shown before the 2-minute speaking step.
     One is chosen each day. {book} is replaced by the book's title.
     ================================================================= */
  speakPrompts: [
    "Tell what you remember from today's page of {book}. What hit you most? Do you agree or disagree with the author, and why?",
    "Retell today's page of {book} in your own words, as if to a friend who has never read it. Then say one thing you liked and one thing you questioned.",
    "Which sentence, image or idea from today's page of {book} stayed with you? Why do you think it stayed? Does it remind you of something in your own life?",
    "If you could ask the author of {book} one question about today's page, what would it be? Explain why that question matters to you.",
    "What was the author of {book} trying to make you feel or think on this page? Did it work on you? Agree, disagree, or somewhere in between?",
    "Describe the main idea or moment of today's page of {book}. Then connect it to something happening in the world today.",
    "What surprised you on today's page of {book}? What did you already know, and what was new? Would you recommend this page to someone? Why?"
  ],

  /* =================================================================
     EXPLORE — five small things each day: an article, a news page,
     a video, a song and a poem. Chosen by the user's interests.
     Only reliable sources. Clicking opens the original website.
     "summary" is our own short description (never copied text).
     ================================================================= */
  articles: [
    { id: "art-pale-blue-dot", topic: "astronomy", title: "Pale Blue Dot", source: "Wikipedia", minutes: 8,
      summary: "The famous 1990 photo of Earth from six billion kilometres away, and why it changed how many people see our planet.",
      link: "https://en.wikipedia.org/wiki/Pale_Blue_Dot" },
    { id: "art-andromeda", topic: "astronomy", title: "The Andromeda Galaxy", source: "Wikipedia", minutes: 10,
      summary: "Our nearest big neighbour galaxy: visible to the naked eye on a dark night, and slowly coming towards us.",
      link: "https://en.wikipedia.org/wiki/Andromeda_Galaxy" },
    { id: "art-zodiac", topic: "astrology", title: "The zodiac", source: "Wikipedia", minutes: 8,
      summary: "Where the twelve signs come from: a band of the sky the ancient Babylonians divided into twelve parts.",
      link: "https://en.wikipedia.org/wiki/Zodiac" },
    { id: "art-babylonian-astrology", topic: "astrology", title: "Babylonian astrology", source: "Wikipedia", minutes: 10,
      summary: "The oldest known astrology: how priests read the sky as messages from the gods, more than 3,000 years ago.",
      link: "https://en.wikipedia.org/wiki/Babylonian_astrology" },
    { id: "art-astrology", topic: "astrology", title: "Astrology: history and science", source: "Wikipedia", minutes: 15,
      summary: "A balanced overview: astrology's long cultural history, and what scientific tests have found about it.",
      link: "https://en.wikipedia.org/wiki/Astrology" },
    { id: "art-alexandria", topic: "history", title: "The Library of Alexandria", source: "Wikipedia", minutes: 12,
      summary: "The great library of the ancient world: what it really was, and the myths about how it was lost.",
      link: "https://en.wikipedia.org/wiki/Library_of_Alexandria" },
    { id: "art-silk-road", topic: "history", title: "The Silk Road", source: "Wikipedia", minutes: 12,
      summary: "Not one road but a web of routes that carried silk, spices, ideas and religions between East and West.",
      link: "https://en.wikipedia.org/wiki/Silk_Road" },
    { id: "art-scientific-method", topic: "science", title: "The scientific method", source: "Wikipedia", minutes: 12,
      summary: "Question, guess, test, doubt, repeat: how science tries to stop us from fooling ourselves.",
      link: "https://en.wikipedia.org/wiki/Scientific_method" },
    { id: "art-tardigrade", topic: "science", title: "Tardigrades", source: "Wikipedia", minutes: 6,
      summary: "Tiny eight-legged animals that can survive boiling, freezing and even the vacuum of space.",
      link: "https://en.wikipedia.org/wiki/Tardigrade" },
    { id: "art-camus", topic: "philosophy", title: "Albert Camus", source: "Stanford Encyclopedia of Philosophy", minutes: 20,
      summary: "Absurdity, revolt and the search for meaning: a clear, scholarly introduction to the life and thought of Camus.",
      link: "https://plato.stanford.edu/entries/camus/" },
    { id: "art-existentialism", topic: "philosophy", title: "Existentialism", source: "Stanford Encyclopedia of Philosophy", minutes: 25,
      summary: "Freedom, anxiety and authenticity: what Kierkegaard, Sartre and de Beauvoir shared, and where they disagreed.",
      link: "https://plato.stanford.edu/entries/existentialism/" },
    { id: "art-friendship", topic: "philosophy", title: "Friendship", source: "Stanford Encyclopedia of Philosophy", minutes: 20,
      summary: "What makes a real friend? From Aristotle to today, philosophers ask what friendship is and why it matters so much.",
      link: "https://plato.stanford.edu/entries/friendship/" },
    { id: "art-emotion", topic: "psychology", title: "Emotion", source: "Stanford Encyclopedia of Philosophy", minutes: 25,
      summary: "Are emotions feelings, judgements or bodily reactions? A careful map of one of the oldest questions about the mind.",
      link: "https://plato.stanford.edu/entries/emotion/" },
    { id: "art-flow", topic: "psychology", title: "Flow: the psychology of optimal experience", source: "Wikipedia", minutes: 10,
      summary: "Why we feel happiest when we are fully absorbed in something difficult but possible, and lose track of time.",
      link: "https://en.wikipedia.org/wiki/Flow_(psychology)" },
    { id: "art-commons", topic: "sociology", title: "The Tragedy of the Commons", source: "Wikipedia", minutes: 8,
      summary: "When everyone shares a resource, each person has a reason to take a little more, until nothing is left. And how communities solve it.",
      link: "https://en.wikipedia.org/wiki/Tragedy_of_the_commons" },
    { id: "art-dunbar", topic: "sociology", title: "Dunbar's number", source: "Wikipedia", minutes: 6,
      summary: "Why humans may keep only about 150 stable relationships, and what that means for friendship online.",
      link: "https://en.wikipedia.org/wiki/Dunbar%27s_number" },
    { id: "art-mycorrhiza", topic: "nature", title: "Mycorrhizal networks", source: "Wikipedia", minutes: 8,
      summary: "Under the forest floor, fungi connect the roots of trees. Scientists still argue about how much the trees share.",
      link: "https://en.wikipedia.org/wiki/Mycorrhizal_network" },
    { id: "art-overview", topic: "nature", title: "The overview effect", source: "Wikipedia", minutes: 6,
      summary: "Many astronauts describe a deep change in how they see life after looking at Earth from space.",
      link: "https://en.wikipedia.org/wiki/Overview_effect" },
    { id: "art-kintsugi", topic: "art", title: "Kintsugi: the art of golden repair", source: "Wikipedia", minutes: 6,
      summary: "Broken pottery is repaired with gold, so the cracks become the most beautiful part of the object.",
      link: "https://en.wikipedia.org/wiki/Kintsugi" },
    { id: "art-aesthetic", topic: "art", title: "The concept of the aesthetic", source: "Stanford Encyclopedia of Philosophy", minutes: 25,
      summary: "What do we mean when we call something beautiful? A history of the idea of aesthetic experience.",
      link: "https://plato.stanford.edu/entries/aesthetic-concept/" },
    { id: "art-relativity", topic: "language", title: "Linguistic relativity", source: "Wikipedia", minutes: 10,
      summary: "Does the language you speak shape the way you think? The evidence, the myths and the open questions.",
      link: "https://en.wikipedia.org/wiki/Linguistic_relativity" },
    { id: "art-orwell", topic: "language", title: "Politics and the English Language", source: "Wikipedia", minutes: 8,
      summary: "Orwell's famous essay on how lazy language leads to lazy thinking, with six simple rules for clear writing.",
      link: "https://en.wikipedia.org/wiki/Politics_and_the_English_Language" },
    { id: "art-great-work", topic: "creativity", title: "How to Do Great Work", source: "Paul Graham", minutes: 25,
      summary: "A long essay about curiosity, choosing what to work on, and why excited curiosity is the engine of great work.",
      link: "https://paulgraham.com/greatwork.html" },
    { id: "art-wabi-sabi", topic: "mindfulness", title: "Wabi-sabi", source: "Wikipedia", minutes: 7,
      summary: "Beauty that is imperfect, impermanent and incomplete: a worn cup, a mossy stone, an autumn leaf.",
      link: "https://en.wikipedia.org/wiki/Wabi-sabi" }
  ],

  /* News: links to the news section of a reliable source.
     (Later, an AI service will pick one real headline per day.) */
  news: [
    { id: "news-apod", topic: "astronomy", title: "Astronomy Picture of the Day", source: "NASA", link: "https://apod.nasa.gov/apod/",
      summary: "Every day a new image of the universe, explained by a professional astronomer." },
    { id: "news-nasa", topic: "astronomy", title: "Space news", source: "NASA", link: "https://www.nasa.gov/news/",
      summary: "The latest missions, discoveries and images from NASA." },
    { id: "news-smithsonian-history", topic: "history", title: "History stories", source: "Smithsonian Magazine", link: "https://www.smithsonianmag.com/history/",
      summary: "Well-researched stories about the past and the people who lived it." },
    { id: "news-quanta", topic: "science", title: "Science, explained clearly", source: "Quanta Magazine", link: "https://www.quantamagazine.org/",
      summary: "Deep, readable reporting on mathematics, physics, biology and computer science." },
    { id: "news-sciencenews", topic: "science", title: "Science news", source: "Science News", link: "https://www.sciencenews.org/",
      summary: "Independent news about research across all fields of science." },
    { id: "news-guardian-society", topic: "sociology", title: "Society today", source: "The Guardian", link: "https://www.theguardian.com/society",
      summary: "Housing, health, communities and inequality: today's reporting on how we live together." },
    { id: "news-ap-world", topic: "sociology", title: "World news", source: "AP News", link: "https://apnews.com/world-news",
      summary: "Fact-focused reporting from one of the world's oldest news agencies." },
    { id: "news-bbc-future", topic: "psychology", title: "Ideas about the mind and the future", source: "BBC Future", link: "https://www.bbc.com/future",
      summary: "Long reads on psychology, health and the science of everyday life." },
    { id: "news-guardian-environment", topic: "nature", title: "Environment today", source: "The Guardian", link: "https://www.theguardian.com/environment",
      summary: "Climate, wildlife and the living planet: today's environmental reporting." },
    { id: "news-nature", topic: "nature", title: "Science news", source: "Nature", link: "https://www.nature.com/news",
      summary: "News from one of the world's leading science journals." },
    { id: "news-guardian-art", topic: "art", title: "Art and design today", source: "The Guardian", link: "https://www.theguardian.com/artanddesign",
      summary: "Exhibitions, artists and debates from the art world." },
    { id: "news-bbc-culture", topic: "art", title: "Culture stories", source: "BBC Culture", link: "https://www.bbc.com/culture",
      summary: "Film, books, music and art, with stories behind the work." },
    { id: "news-guardian-books", topic: "language", title: "Books today", source: "The Guardian", link: "https://www.theguardian.com/books",
      summary: "Reviews, interviews and essays about books and writing." },
    { id: "news-guardian-philosophy", topic: "philosophy", title: "Philosophy in the news", source: "The Guardian", link: "https://www.theguardian.com/world/philosophy",
      summary: "Philosophical ideas meeting the questions of today." }
  ],

  /* Videos: TED talks (TED allows embedding its talks). */
  videos: [
    { id: "vid-hawking", topic: "astronomy", title: "Questioning the universe", by: "Stephen Hawking", minutes: 10, ted: "stephen_hawking_asks_big_questions_about_the_universe",
      summary: "How did the universe begin? Are we alone? The great physicist on the biggest questions we can ask." },
    { id: "vid-big-history", topic: "history", title: "The history of our world in 18 minutes", by: "David Christian", minutes: 18, ted: "david_christian_the_history_of_our_world_in_18_minutes",
      summary: "From the Big Bang to the internet: the whole story of the universe and humanity, in one talk." },
    { id: "vid-rosling", topic: "science", title: "The best stats you've ever seen", by: "Hans Rosling", minutes: 20, ted: "hans_rosling_the_best_stats_you_ve_ever_seen",
      summary: "A doctor and statistician makes world data come alive and shows how wrong our picture of the world can be." },
    { id: "vid-vulnerability", topic: "psychology", title: "The power of vulnerability", by: "Brené Brown", minutes: 20, ted: "brene_brown_the_power_of_vulnerability",
      summary: "A researcher on shame and connection explains why the courage to be imperfect is the root of real connection." },
    { id: "vid-happiness", topic: "psychology", title: "The surprising science of happiness", by: "Dan Gilbert", minutes: 21, ted: "dan_gilbert_the_surprising_science_of_happiness",
      summary: "Why we are bad at predicting what will make us happy, and why we can be happy even when things go wrong." },
    { id: "vid-single-story", topic: "sociology", title: "The danger of a single story", by: "Chimamanda Ngozi Adichie", minutes: 19, ted: "chimamanda_ngozi_adichie_the_danger_of_a_single_story",
      summary: "How hearing only one story about a people or a place creates stereotypes." },
    { id: "vid-trees", topic: "nature", title: "How trees talk to each other", by: "Suzanne Simard", minutes: 18, ted: "suzanne_simard_how_trees_talk_to_each_other",
      summary: "A forest ecologist shows how trees may share food and warnings through underground fungal networks." },
    { id: "vid-language", topic: "language", title: "How language shapes the way we think", by: "Lera Boroditsky", minutes: 14, ted: "lera_boroditsky_how_language_shapes_the_way_we_think",
      summary: "How the languages we speak may change how we see time, space, colour and blame." },
    { id: "vid-creativity", topic: "creativity", title: "Do schools kill creativity?", by: "Ken Robinson", minutes: 19, ted: "sir_ken_robinson_do_schools_kill_creativity",
      summary: "The most-watched TED talk: a funny and moving case for taking creativity as seriously as literacy." },
    { id: "vid-genius", topic: "art", title: "Your elusive creative genius", by: "Elizabeth Gilbert", minutes: 19, ted: "elizabeth_gilbert_your_elusive_creative_genius",
      summary: "A writer on the fear of never repeating a success, and an old idea about where creativity comes from." },
    { id: "vid-mindful", topic: "mindfulness", title: "All it takes is 10 mindful minutes", by: "Andy Puddicombe", minutes: 9, ted: "andy_puddicombe_all_it_takes_is_10_mindful_minutes",
      summary: "A former monk on the simple power of doing nothing for ten minutes a day." },
    { id: "vid-success", topic: "philosophy", title: "A kinder, gentler philosophy of success", by: "Alain de Botton", minutes: 17, ted: "alain_de_botton_a_kinder_gentler_philosophy_of_success",
      summary: "Why success feels so stressful, and how to make sure our ideas of success are truly our own." }
  ],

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
        /* BEGINNER — 30 days of everyday, high-frequency words (3 a day).
           After day 30 it starts again.
           gloss: the example split into pieces, "French = English | …",
           shown word by word under the sentence. */
        beginner: [
          { words: [
              { word: "d'habitude", kind: "adverb", meaning: "usually", example: "D'habitude, je me lève à sept heures.",
                gloss: "D'habitude, = Usually, | je = I | me lève = get up | à = at | sept heures. = seven o'clock.", translation: "Usually, I get up at seven." },
              { word: "souvent", kind: "adverb", meaning: "often", example: "Je vais souvent au parc le dimanche.",
                gloss: "Je = I | vais = go | souvent = often | au parc = to the park | le dimanche. = on Sundays.", translation: "I often go to the park on Sundays." },
              { word: "parfois", kind: "adverb", meaning: "sometimes", example: "Parfois, je travaille le samedi.",
                gloss: "Parfois, = Sometimes, | je = I | travaille = work | le samedi. = on Saturdays.", translation: "Sometimes I work on Saturdays." } ],
            exercises: [
              { type: "blank", prompt: "___, je bois un café le matin.", answer: "D'habitude" },
              { type: "blank", prompt: "Il pleut ___ en novembre.", answer: "souvent" },
              { type: "rewrite", prompt: "Add « parfois »: « Je cuisine le soir. »", answer: "Parfois, je cuisine le soir." } ] },

          { words: [
              { word: "essayer", kind: "verb", meaning: "to try", example: "J'essaie de lire un peu chaque jour.",
                gloss: "J'essaie = I try | de lire = to read | un peu = a little | chaque jour. = every day.", translation: "I try to read a little every day." },
              { word: "oublier", kind: "verb", meaning: "to forget", example: "J'ai oublié mes clés.",
                gloss: "J'ai oublié = I forgot | mes clés. = my keys.", translation: "I forgot my keys." },
              { word: "se souvenir de", kind: "verb", meaning: "to remember", example: "Tu te souviens de ce film ?",
                gloss: "Tu te souviens = Do you remember | de ce film ? = this film?", translation: "Do you remember this film?" } ],
            exercises: [
              { type: "blank", prompt: "Zut ! J'ai ___ mon parapluie.", answer: "oublié" },
              { type: "blank", prompt: "Je ne me ___ pas de son nom.", answer: "souviens" },
              { type: "rewrite", prompt: "Use « essayer de »: « Je parle français tous les jours. »", answer: "J'essaie de parler français tous les jours." } ] },

          { words: [
              { word: "avoir besoin de", kind: "expression", meaning: "to need", example: "J'ai besoin d'un café.",
                gloss: "J'ai besoin = I need | d'un café. = a coffee.", translation: "I need a coffee." },
              { word: "avoir envie de", kind: "expression", meaning: "to feel like, to want", example: "J'ai envie de sortir ce soir.",
                gloss: "J'ai envie = I feel like | de sortir = going out | ce soir. = tonight.", translation: "I feel like going out tonight." },
              { word: "chercher", kind: "verb", meaning: "to look for", example: "Je cherche mes lunettes.",
                gloss: "Je cherche = I'm looking for | mes lunettes. = my glasses.", translation: "I'm looking for my glasses." } ],
            exercises: [
              { type: "blank", prompt: "J'ai ___ d'aide, s'il te plaît.", answer: "besoin" },
              { type: "blank", prompt: "Tu as ___ d'une glace ?", answer: "envie" },
              { type: "rewrite", prompt: "Make it negative: « J'ai besoin de ma voiture. »", answer: "Je n'ai pas besoin de ma voiture." } ] },

          { words: [
              { word: "déjà", kind: "adverb", meaning: "already; ever", example: "Tu as déjà mangé ?",
                gloss: "Tu as = Have you | déjà = already | mangé ? = eaten?", translation: "Have you already eaten?" },
              { word: "encore", kind: "adverb", meaning: "still; again", example: "Il dort encore.",
                gloss: "Il = He | dort = is sleeping | encore. = still.", translation: "He's still sleeping." },
              { word: "bientôt", kind: "adverb", meaning: "soon", example: "À bientôt !",
                gloss: "À = (see you) | bientôt ! = soon!", translation: "See you soon!" } ],
            exercises: [
              { type: "blank", prompt: "Le film a ___ commencé, viens vite !", answer: "déjà" },
              { type: "blank", prompt: "Merci pour tout, à ___ !", answer: "bientôt" },
              { type: "rewrite", prompt: "Add « encore »: « Elle travaille. »", answer: "Elle travaille encore." } ] },

          { words: [
              { word: "ça marche", kind: "expression, informal", meaning: "OK, sounds good", example: "— On se voit à huit heures ? — Ça marche !",
                gloss: "— On se voit = — Shall we meet | à huit heures ? = at eight? | — Ça marche ! = — Sounds good!", translation: "— Shall we meet at eight? — Sounds good!" },
              { word: "pas de souci", kind: "expression, informal", meaning: "no problem", example: "Pas de souci, je t'attends.",
                gloss: "Pas de souci, = No problem, | je = I | t'attends. = (will) wait for you.", translation: "No problem, I'll wait for you." },
              { word: "ça dépend", kind: "expression", meaning: "it depends", example: "— Tu viens ? — Ça dépend de la météo.",
                gloss: "— Tu viens ? = — Are you coming? | — Ça dépend = — It depends | de la météo. = on the weather.", translation: "— Are you coming? — It depends on the weather." } ],
            exercises: [
              { type: "blank", prompt: "— Rendez-vous à midi ? — Ça ___ !", answer: "marche" },
              { type: "blank", prompt: "— Merci beaucoup ! — Pas de ___.", answer: "souci" },
              { type: "rewrite", prompt: "Answer with « ça dépend de » + le travail: « Tu sors ce soir ? »", answer: "Ça dépend du travail." } ] },

          { words: [
              { word: "attendre", kind: "verb", meaning: "to wait (for)", example: "J'attends le bus.",
                gloss: "J'attends = I'm waiting for | le bus. = the bus.", translation: "I'm waiting for the bus." },
              { word: "rester", kind: "verb", meaning: "to stay", example: "Ce soir, je reste à la maison.",
                gloss: "Ce soir, = Tonight, | je reste = I'm staying | à la maison. = at home.", translation: "Tonight I'm staying at home." },
              { word: "rentrer", kind: "verb", meaning: "to go back home", example: "Je rentre tard ce soir.",
                gloss: "Je rentre = I'm coming home | tard = late | ce soir. = tonight.", translation: "I'm coming home late tonight." } ],
            exercises: [
              { type: "blank", prompt: "J'___ mon ami devant le cinéma.", answer: "attends" },
              { type: "blank", prompt: "Il pleut, je ___ à la maison.", answer: "reste" },
              { type: "rewrite", prompt: "Put it in the past (passé composé): « Je rentre à minuit. »", answer: "Je suis rentré(e) à minuit." } ] },

          { words: [
              { word: "le quartier", kind: "noun, masculine", meaning: "neighbourhood", example: "J'aime beaucoup mon quartier.",
                gloss: "J'aime = I like | beaucoup = a lot | mon quartier. = my neighbourhood.", translation: "I really like my neighbourhood." },
              { word: "le voisin / la voisine", kind: "noun", meaning: "neighbour", example: "Ma voisine est très gentille.",
                gloss: "Ma voisine = My neighbour | est = is | très = very | gentille. = kind.", translation: "My neighbour is very kind." },
              { word: "la boulangerie", kind: "noun, feminine", meaning: "bakery", example: "La boulangerie ouvre à sept heures.",
                gloss: "La boulangerie = The bakery | ouvre = opens | à sept heures. = at seven o'clock.", translation: "The bakery opens at seven." } ],
            exercises: [
              { type: "blank", prompt: "J'achète une baguette à la ___.", answer: "boulangerie" },
              { type: "blank", prompt: "Mon ___ joue du piano le soir.", answer: "voisin" },
              { type: "rewrite", prompt: "Make it about a woman: « Mon voisin est sympa. »", answer: "Ma voisine est sympa." } ] },

          { words: [
              { word: "les courses", kind: "noun, feminine, plural", meaning: "grocery shopping", example: "Je fais les courses le samedi.",
                gloss: "Je fais = I do | les courses = the shopping | le samedi. = on Saturdays.", translation: "I do the shopping on Saturdays." },
              { word: "le prix", kind: "noun, masculine", meaning: "price; prize", example: "Quel est le prix de ce livre ?",
                gloss: "Quel est = What is | le prix = the price | de ce livre ? = of this book?", translation: "What is the price of this book?" },
              { word: "la monnaie", kind: "noun, feminine", meaning: "change (coins); currency", example: "Vous avez de la monnaie ?",
                gloss: "Vous avez = Do you have | de la monnaie ? = any change?", translation: "Do you have any change?" } ],
            exercises: [
              { type: "blank", prompt: "Je fais les ___ au marché.", answer: "courses" },
              { type: "blank", prompt: "Désolé, je n'ai pas de ___.", answer: "monnaie" },
              { type: "rewrite", prompt: "Ask about the price: « Ce pull coûte trente euros. »", answer: "Quel est le prix de ce pull ?" } ] },

          { words: [
              { word: "pressé / pressée", kind: "adjective", meaning: "in a hurry", example: "Je suis pressé, à plus tard !",
                gloss: "Je suis = I am | pressé, = in a hurry, | à plus tard ! = see you later!", translation: "I'm in a hurry, see you later!" },
              { word: "en retard", kind: "expression", meaning: "late", example: "Le train est en retard.",
                gloss: "Le train = The train | est = is | en retard. = late.", translation: "The train is late." },
              { word: "à l'heure", kind: "expression", meaning: "on time", example: "Pour une fois, je suis à l'heure !",
                gloss: "Pour une fois, = For once, | je suis = I am | à l'heure ! = on time!", translation: "For once, I'm on time!" } ],
            exercises: [
              { type: "blank", prompt: "Dépêche-toi, on est en ___ !", answer: "retard" },
              { type: "blank", prompt: "Le bus arrive toujours à l'___.", answer: "heure" },
              { type: "rewrite", prompt: "Say the opposite: « Je suis en retard. »", answer: "Je suis à l'heure." } ] },

          { words: [
              { word: "vraiment", kind: "adverb", meaning: "really", example: "C'est vraiment bon !",
                gloss: "C'est = It's | vraiment = really | bon ! = good!", translation: "It's really good!" },
              { word: "peut-être", kind: "adverb", meaning: "maybe", example: "Peut-être demain.",
                gloss: "Peut-être = Maybe | demain. = tomorrow.", translation: "Maybe tomorrow." },
              { word: "sûrement", kind: "adverb", meaning: "surely, most likely", example: "Il est sûrement chez lui.",
                gloss: "Il est = He is | sûrement = most likely | chez lui. = at home.", translation: "He's most likely at home." } ],
            exercises: [
              { type: "blank", prompt: "Ce gâteau est ___ délicieux.", answer: "vraiment" },
              { type: "blank", prompt: "Je ne sais pas… ___ ce soir.", answer: "peut-être" },
              { type: "rewrite", prompt: "Add « sûrement »: « Elle est au bureau. »", answer: "Elle est sûrement au bureau." } ] },

          { words: [
              { word: "le trajet", kind: "noun, masculine", meaning: "journey, commute", example: "Mon trajet dure vingt minutes.",
                gloss: "Mon trajet = My commute | dure = lasts | vingt minutes. = twenty minutes.", translation: "My commute takes twenty minutes." },
              { word: "la correspondance", kind: "noun, feminine", meaning: "connection (train, metro)", example: "J'ai raté ma correspondance.",
                gloss: "J'ai raté = I missed | ma correspondance. = my connection.", translation: "I missed my connection." },
              { word: "le quai", kind: "noun, masculine", meaning: "platform; riverbank", example: "Le train part du quai trois.",
                gloss: "Le train = The train | part = leaves | du quai trois. = from platform three.", translation: "The train leaves from platform three." } ],
            exercises: [
              { type: "blank", prompt: "Le ___ en métro est assez long.", answer: "trajet" },
              { type: "blank", prompt: "Ne restez pas au bord du ___.", answer: "quai" },
              { type: "rewrite", prompt: "Put it in the past: « Je rate ma correspondance. »", answer: "J'ai raté ma correspondance." } ] },

          { words: [
              { word: "partager", kind: "verb", meaning: "to share", example: "On partage une pizza ?",
                gloss: "On partage = Shall we share | une pizza ? = a pizza?", translation: "Shall we share a pizza?" },
              { word: "prêter", kind: "verb", meaning: "to lend", example: "Tu peux me prêter ton stylo ?",
                gloss: "Tu peux = Can you | me prêter = lend me | ton stylo ? = your pen?", translation: "Can you lend me your pen?" },
              { word: "emprunter", kind: "verb", meaning: "to borrow", example: "J'emprunte des livres à la bibliothèque.",
                gloss: "J'emprunte = I borrow | des livres = books | à la bibliothèque. = from the library.", translation: "I borrow books from the library." } ],
            exercises: [
              { type: "blank", prompt: "Tu me ___ ton vélo demain ?", answer: "prêtes" },
              { type: "blank", prompt: "J'___ un livre à la bibliothèque.", answer: "emprunte" },
              { type: "rewrite", prompt: "Make it a polite question with « Est-ce que tu peux »: « Prête-moi ton livre. »", answer: "Est-ce que tu peux me prêter ton livre ?" } ] },

          { words: [
              { word: "gentil / gentille", kind: "adjective", meaning: "kind, nice", example: "Merci, c'est très gentil.",
                gloss: "Merci, = Thanks, | c'est = that's | très gentil. = very kind.", translation: "Thanks, that's very kind." },
              { word: "drôle", kind: "adjective", meaning: "funny", example: "Ce film est vraiment drôle.",
                gloss: "Ce film = This film | est = is | vraiment = really | drôle. = funny.", translation: "This film is really funny." },
              { word: "sympa", kind: "adjective, informal", meaning: "nice, friendly", example: "Ton frère est sympa.",
                gloss: "Ton frère = Your brother | est = is | sympa. = nice.", translation: "Your brother is nice." } ],
            exercises: [
              { type: "blank", prompt: "Ce professeur est ___ : il nous fait toujours rire.", answer: "drôle" },
              { type: "blank", prompt: "C'est très ___ de m'aider.", answer: "gentil" },
              { type: "rewrite", prompt: "Make it about a woman: « Il est gentil et drôle. »", answer: "Elle est gentille et drôle." } ] },

          { words: [
              { word: "se dépêcher", kind: "verb", meaning: "to hurry", example: "Dépêche-toi, le film commence !",
                gloss: "Dépêche-toi, = Hurry up, | le film = the film | commence ! = is starting!", translation: "Hurry up, the film is starting!" },
              { word: "se reposer", kind: "verb", meaning: "to rest", example: "Le dimanche, je me repose.",
                gloss: "Le dimanche, = On Sundays, | je me repose. = I rest.", translation: "On Sundays, I rest." },
              { word: "s'habiller", kind: "verb", meaning: "to get dressed", example: "Je m'habille vite le matin.",
                gloss: "Je m'habille = I get dressed | vite = quickly | le matin. = in the morning.", translation: "I get dressed quickly in the morning." } ],
            exercises: [
              { type: "blank", prompt: "On va rater le train, ___-toi !", answer: "dépêche" },
              { type: "blank", prompt: "Tu es fatigué ? ___-toi un peu.", answer: "Repose" },
              { type: "rewrite", prompt: "Change « je » to « nous »: « Je me dépêche. »", answer: "Nous nous dépêchons." } ] },

          { words: [
              { word: "à mon avis", kind: "expression", meaning: "in my opinion", example: "À mon avis, c'est une bonne idée.",
                gloss: "À mon avis, = In my opinion, | c'est = it's | une bonne idée. = a good idea.", translation: "In my opinion, it's a good idea." },
              { word: "d'accord", kind: "expression", meaning: "OK, agreed", example: "D'accord, on y va.",
                gloss: "D'accord, = OK, | on y va. = let's go.", translation: "OK, let's go." },
              { word: "pourtant", kind: "adverb", meaning: "yet, however", example: "Il est riche, pourtant il n'est pas heureux.",
                gloss: "Il est riche, = He is rich, | pourtant = yet | il n'est pas = he is not | heureux. = happy.", translation: "He is rich, yet he isn't happy." } ],
            exercises: [
              { type: "blank", prompt: "— On dîne ensemble ? — D'___ !", answer: "accord" },
              { type: "blank", prompt: "À mon ___, ce livre est trop long.", answer: "avis" },
              { type: "rewrite", prompt: "Join with « pourtant »: « Il fait beau. » + « Je reste à la maison. »", answer: "Il fait beau, pourtant je reste à la maison." } ] },

          { words: [
              { word: "le loisir", kind: "noun, masculine", meaning: "free time; hobby", example: "Quels sont tes loisirs ?",
                gloss: "Quels sont = What are | tes loisirs ? = your hobbies?", translation: "What are your hobbies?" },
              { word: "la randonnée", kind: "noun, feminine", meaning: "hike", example: "On fait une randonnée en montagne.",
                gloss: "On fait = We're going on | une randonnée = a hike | en montagne. = in the mountains.", translation: "We're going on a hike in the mountains." },
              { word: "la séance", kind: "noun, feminine", meaning: "showing (film); session", example: "La séance commence à vingt heures.",
                gloss: "La séance = The showing | commence = starts | à vingt heures. = at 8 p.m.", translation: "The showing starts at 8 p.m." } ],
            exercises: [
              { type: "blank", prompt: "Mon ___ préféré, c'est la lecture.", answer: "loisir" },
              { type: "blank", prompt: "Dimanche, nous faisons une ___ en forêt.", answer: "randonnée" },
              { type: "rewrite", prompt: "Make a question with « À quelle heure »: « La séance commence à vingt heures. »", answer: "À quelle heure commence la séance ?" } ] },

          { words: [
              { word: "le loyer", kind: "noun, masculine", meaning: "rent", example: "Le loyer est cher dans ce quartier.",
                gloss: "Le loyer = The rent | est cher = is expensive | dans ce quartier. = in this neighbourhood.", translation: "The rent is expensive in this neighbourhood." },
              { word: "déménager", kind: "verb", meaning: "to move (house)", example: "Nous déménageons en juin.",
                gloss: "Nous déménageons = We're moving | en juin. = in June.", translation: "We're moving in June." },
              { word: "l'appartement", kind: "noun, masculine", meaning: "flat, apartment", example: "Mon appartement est au troisième étage.",
                gloss: "Mon appartement = My flat | est = is | au troisième étage. = on the third floor.", translation: "My flat is on the third floor." } ],
            exercises: [
              { type: "blank", prompt: "Je paie le ___ chaque mois.", answer: "loyer" },
              { type: "blank", prompt: "Ils ___ à Lyon l'année prochaine.", answer: "déménagent" },
              { type: "rewrite", prompt: "Put it in the near future with « aller »: « Je déménage. »", answer: "Je vais déménager." } ] },

          { words: [
              { word: "le plat", kind: "noun, masculine", meaning: "dish (food)", example: "Le plat du jour est un poisson.",
                gloss: "Le plat du jour = Today's special | est = is | un poisson. = a fish.", translation: "Today's special is a fish." },
              { word: "l'addition", kind: "noun, feminine", meaning: "the bill (at a restaurant)", example: "L'addition, s'il vous plaît !",
                gloss: "L'addition, = The bill, | s'il vous plaît ! = please!", translation: "The bill, please!" },
              { word: "réserver", kind: "verb", meaning: "to book", example: "J'ai réservé une table pour deux.",
                gloss: "J'ai réservé = I booked | une table = a table | pour deux. = for two.", translation: "I booked a table for two." } ],
            exercises: [
              { type: "blank", prompt: "L'___, s'il vous plaît !", answer: "addition" },
              { type: "blank", prompt: "J'ai ___ une table pour ce soir.", answer: "réservé" },
              { type: "rewrite", prompt: "Make it polite with « Je voudrais »: « Je veux le plat du jour. »", answer: "Je voudrais le plat du jour." } ] },

          { words: [
              { word: "avoir mal à", kind: "expression", meaning: "to have a pain in, to hurt", example: "J'ai mal au dos.",
                gloss: "J'ai mal = I have a pain | au dos. = in the back.", translation: "My back hurts." },
              { word: "la pharmacie", kind: "noun, feminine", meaning: "pharmacy, chemist's", example: "La pharmacie est ouverte jusqu'à vingt heures.",
                gloss: "La pharmacie = The pharmacy | est ouverte = is open | jusqu'à = until | vingt heures. = 8 p.m.", translation: "The pharmacy is open until 8 p.m." },
              { word: "se sentir", kind: "verb", meaning: "to feel", example: "Je me sens mieux aujourd'hui.",
                gloss: "Je me sens = I feel | mieux = better | aujourd'hui. = today.", translation: "I feel better today." } ],
            exercises: [
              { type: "blank", prompt: "J'ai ___ à la tête.", answer: "mal" },
              { type: "blank", prompt: "Tu te ___ bien ?", answer: "sens" },
              { type: "rewrite", prompt: "Say you feel better: « Je me sens bien. »", answer: "Je me sens mieux." } ] },

          { words: [
              { word: "la météo", kind: "noun, feminine", meaning: "weather forecast", example: "La météo annonce de la pluie.",
                gloss: "La météo = The forecast | annonce = says | de la pluie. = rain.", translation: "The forecast says rain." },
              { word: "il fait froid", kind: "expression", meaning: "it's cold", example: "Prends un pull, il fait froid.",
                gloss: "Prends = Take | un pull, = a sweater, | il fait froid. = it's cold.", translation: "Take a sweater, it's cold." },
              { word: "il fait chaud", kind: "expression", meaning: "it's hot", example: "En juillet, il fait très chaud.",
                gloss: "En juillet, = In July, | il fait = it is | très chaud. = very hot.", translation: "In July, it's very hot." } ],
            exercises: [
              { type: "blank", prompt: "Tu as regardé la ___ pour demain ?", answer: "météo" },
              { type: "blank", prompt: "Mets ton manteau, il fait ___.", answer: "froid" },
              { type: "rewrite", prompt: "Say the opposite: « Il fait chaud. »", answer: "Il fait froid." } ] },

          { words: [
              { word: "le portable", kind: "noun, masculine", meaning: "mobile phone", example: "J'ai oublié mon portable.",
                gloss: "J'ai oublié = I forgot | mon portable. = my phone.", translation: "I forgot my phone." },
              { word: "envoyer", kind: "verb", meaning: "to send", example: "Je t'envoie un message.",
                gloss: "Je t'envoie = I'm sending you | un message. = a message.", translation: "I'm sending you a message." },
              { word: "appeler", kind: "verb", meaning: "to call", example: "Appelle-moi ce soir.",
                gloss: "Appelle-moi = Call me | ce soir. = tonight.", translation: "Call me tonight." } ],
            exercises: [
              { type: "blank", prompt: "Je t'___ une photo tout de suite.", answer: "envoie" },
              { type: "blank", prompt: "Mon ___ n'a plus de batterie.", answer: "portable" },
              { type: "rewrite", prompt: "Make it an instruction (imperative): « Tu m'appelles demain. »", answer: "Appelle-moi demain." } ] },

          { words: [
              { word: "ranger", kind: "verb", meaning: "to tidy up, to put away", example: "Je range ma chambre.",
                gloss: "Je range = I'm tidying | ma chambre. = my room.", translation: "I'm tidying my room." },
              { word: "le ménage", kind: "noun, masculine", meaning: "housework, cleaning", example: "Je fais le ménage le samedi.",
                gloss: "Je fais le ménage = I do the cleaning | le samedi. = on Saturdays.", translation: "I do the cleaning on Saturdays." },
              { word: "la vaisselle", kind: "noun, feminine", meaning: "the dishes", example: "Qui fait la vaisselle ce soir ?",
                gloss: "Qui = Who | fait la vaisselle = does the dishes | ce soir ? = tonight?", translation: "Who's doing the dishes tonight?" } ],
            exercises: [
              { type: "blank", prompt: "Ce soir, c'est toi qui fais la ___ !", answer: "vaisselle" },
              { type: "blank", prompt: "Ta chambre est en désordre, ___-la !", answer: "range" },
              { type: "rewrite", prompt: "Make it negative: « Je fais le ménage. »", answer: "Je ne fais pas le ménage." } ] },

          { words: [
              { word: "avant", kind: "preposition", meaning: "before", example: "Je lis un peu avant de dormir.",
                gloss: "Je lis = I read | un peu = a little | avant de dormir. = before sleeping.", translation: "I read a little before I sleep." },
              { word: "après", kind: "preposition", meaning: "after", example: "On se voit après le travail ?",
                gloss: "On se voit = Shall we meet | après le travail ? = after work?", translation: "Shall we meet after work?" },
              { word: "pendant", kind: "preposition", meaning: "during, for", example: "J'ai dormi pendant le film.",
                gloss: "J'ai dormi = I slept | pendant le film. = during the film.", translation: "I slept during the film." } ],
            exercises: [
              { type: "blank", prompt: "Je me brosse les dents ___ de dormir.", answer: "avant" },
              { type: "blank", prompt: "On prend un verre ___ le travail ?", answer: "après" },
              { type: "rewrite", prompt: "Use « pendant que »: « Quand je cours, j'écoute de la musique. »", answer: "J'écoute de la musique pendant que je cours." } ] },

          { words: [
              { word: "ouvrir", kind: "verb", meaning: "to open", example: "Le magasin ouvre à neuf heures.",
                gloss: "Le magasin = The shop | ouvre = opens | à neuf heures. = at nine o'clock.", translation: "The shop opens at nine." },
              { word: "fermer", kind: "verb", meaning: "to close", example: "Ferme la porte, s'il te plaît.",
                gloss: "Ferme = Close | la porte, = the door, | s'il te plaît. = please.", translation: "Close the door, please." },
              { word: "allumer", kind: "verb", meaning: "to switch on, to light", example: "Tu peux allumer la lumière ?",
                gloss: "Tu peux = Can you | allumer = switch on | la lumière ? = the light?", translation: "Can you switch on the light?" } ],
            exercises: [
              { type: "blank", prompt: "Il fait noir, ___ la lumière.", answer: "allume" },
              { type: "blank", prompt: "La boulangerie ___ à sept heures.", answer: "ouvre" },
              { type: "rewrite", prompt: "Say the opposite: « Ferme la fenêtre. »", answer: "Ouvre la fenêtre." } ] },

          { words: [
              { word: "il vaut mieux", kind: "expression", meaning: "it's better to", example: "Il vaut mieux partir tôt.",
                gloss: "Il vaut mieux = It's better to | partir = leave | tôt. = early.", translation: "It's better to leave early." },
              { word: "ça vaut le coup", kind: "expression, informal", meaning: "it's worth it", example: "Ce musée, ça vaut le coup !",
                gloss: "Ce musée, = This museum, | ça vaut le coup ! = it's worth it!", translation: "This museum is worth it!" },
              { word: "tant pis", kind: "expression", meaning: "too bad, never mind", example: "Il n'y a plus de gâteau ? Tant pis.",
                gloss: "Il n'y a plus = There's no more | de gâteau ? = cake? | Tant pis. = Never mind.", translation: "There's no more cake? Never mind." } ],
            exercises: [
              { type: "blank", prompt: "Il pleut ? Tant ___, on reste ici.", answer: "pis" },
              { type: "blank", prompt: "Il ___ mieux prendre un parapluie.", answer: "vaut" },
              { type: "rewrite", prompt: "Give advice with « Il vaut mieux »: « Dors plus. »", answer: "Il vaut mieux dormir plus." } ] },

          { words: [
              { word: "le / la collègue", kind: "noun", meaning: "colleague", example: "Je déjeune avec mes collègues.",
                gloss: "Je déjeune = I have lunch | avec = with | mes collègues. = my colleagues.", translation: "I have lunch with my colleagues." },
              { word: "la pause", kind: "noun, feminine", meaning: "break", example: "On fait une pause café ?",
                gloss: "On fait = Shall we take | une pause café ? = a coffee break?", translation: "Shall we take a coffee break?" },
              { word: "le congé", kind: "noun, masculine", meaning: "day off, leave", example: "Je suis en congé vendredi.",
                gloss: "Je suis = I am | en congé = off work | vendredi. = on Friday.", translation: "I'm off work on Friday." } ],
            exercises: [
              { type: "blank", prompt: "Je prends une ___ de dix minutes.", answer: "pause" },
              { type: "blank", prompt: "Lundi, je suis en ___ : pas de travail !", answer: "congé" },
              { type: "rewrite", prompt: "Make it plural: « Mon collègue est sympa. »", answer: "Mes collègues sont sympas." } ] },

          { words: [
              { word: "inviter", kind: "verb", meaning: "to invite", example: "J'invite mes amis samedi.",
                gloss: "J'invite = I'm inviting | mes amis = my friends | samedi. = on Saturday.", translation: "I'm inviting my friends on Saturday." },
              { word: "fêter", kind: "verb", meaning: "to celebrate", example: "On fête son nouveau travail ce soir.",
                gloss: "On fête = We're celebrating | son nouveau travail = her/his new job | ce soir. = tonight.", translation: "We're celebrating her new job tonight." },
              { word: "l'anniversaire", kind: "noun, masculine", meaning: "birthday; anniversary", example: "Joyeux anniversaire !",
                gloss: "Joyeux = Happy | anniversaire ! = birthday!", translation: "Happy birthday!" } ],
            exercises: [
              { type: "blank", prompt: "Joyeux ___ ! Tu as quel âge ?", answer: "anniversaire" },
              { type: "blank", prompt: "Ce soir, on ___ sa réussite.", answer: "fête" },
              { type: "rewrite", prompt: "Put it in the past: « J'invite mes amis. »", answer: "J'ai invité mes amis." } ] },

          { words: [
              { word: "presque", kind: "adverb", meaning: "almost", example: "J'ai presque fini.",
                gloss: "J'ai = I have | presque = almost | fini. = finished.", translation: "I've almost finished." },
              { word: "assez", kind: "adverb", meaning: "enough; quite", example: "Ce café est assez fort.",
                gloss: "Ce café = This coffee | est = is | assez = quite | fort. = strong.", translation: "This coffee is quite strong." },
              { word: "trop", kind: "adverb", meaning: "too, too much", example: "C'est trop cher pour moi.",
                gloss: "C'est = It's | trop cher = too expensive | pour moi. = for me.", translation: "It's too expensive for me." } ],
            exercises: [
              { type: "blank", prompt: "J'ai ___ fini, encore deux minutes !", answer: "presque" },
              { type: "blank", prompt: "C'est ___ cher, je ne l'achète pas.", answer: "trop" },
              { type: "rewrite", prompt: "Use « assez de »: « J'ai le temps. »", answer: "J'ai assez de temps." } ] },

          { words: [
              { word: "en fait", kind: "expression", meaning: "actually, in fact", example: "En fait, je préfère le thé.",
                gloss: "En fait, = Actually, | je préfère = I prefer | le thé. = tea.", translation: "Actually, I prefer tea." },
              { word: "au fait", kind: "expression", meaning: "by the way", example: "Au fait, tu as vu Marie ?",
                gloss: "Au fait, = By the way, | tu as vu = have you seen | Marie ? = Marie?", translation: "By the way, have you seen Marie?" },
              { word: "du coup", kind: "expression, informal", meaning: "so, as a result", example: "Il pleuvait, du coup on est restés à la maison.",
                gloss: "Il pleuvait, = It was raining, | du coup = so | on est restés = we stayed | à la maison. = at home.", translation: "It was raining, so we stayed at home." } ],
            exercises: [
              { type: "blank", prompt: "___ fait, je préfère rester à la maison.", answer: "En" },
              { type: "blank", prompt: "Au ___, tu viens samedi ?", answer: "fait" },
              { type: "rewrite", prompt: "Join with « du coup »: « Le bus était en retard. » + « J'ai pris un taxi. »", answer: "Le bus était en retard, du coup j'ai pris un taxi." } ] },

          { words: [
              { word: "profiter de", kind: "verb", meaning: "to enjoy, to make the most of", example: "Profite bien de tes vacances !",
                gloss: "Profite bien = Really enjoy | de tes vacances ! = your holidays!", translation: "Enjoy your holidays!" },
              { word: "se détendre", kind: "verb", meaning: "to relax", example: "Je me détends avec un bon livre.",
                gloss: "Je me détends = I relax | avec = with | un bon livre. = a good book.", translation: "I relax with a good book." },
              { word: "le bien-être", kind: "noun, masculine", meaning: "well-being", example: "Le sport est bon pour le bien-être.",
                gloss: "Le sport = Exercise | est bon = is good | pour le bien-être. = for well-being.", translation: "Exercise is good for well-being." } ],
            exercises: [
              { type: "blank", prompt: "___ bien du soleil !", answer: "Profite" },
              { type: "blank", prompt: "Le soir, je me ___ dans un bain chaud.", answer: "détends" },
              { type: "rewrite", prompt: "Change « je » to « nous »: « Je profite du week-end. »", answer: "Nous profitons du week-end." } ] }
        ],

        /* INTERMEDIATE — kept for later. Not shown yet (see levelOptions below). */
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
  /* Levels shown to the user. For now only beginner.
     Later: ["beginner", "intermediate", "advanced"] */
  levelOptions: ["beginner"]
};
