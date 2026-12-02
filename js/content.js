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
        /* BEGINNER — 30 days, 3 new words a day. After day 30 it starts again. */
        beginner: [
          { words: [
              { word: "bonjour", kind: "expression", meaning: "hello, good morning, good day", etymology: "bon (good) + jour (day). Literally: \"good day\".", example: "Bonjour, madame !" },
              { word: "merci", kind: "expression", meaning: "thank you", etymology: "From Latin 'mercedem', which meant a reward or a payment.", example: "Merci pour le café." },
              { word: "s'il vous plaît", kind: "expression", meaning: "please (polite)", etymology: "Literally \"if it pleases you\".", example: "Un croissant, s'il vous plaît." } ],
            exercises: [
              { type: "blank", prompt: "___, je m'appelle Léa.", answer: "Bonjour" },
              { type: "blank", prompt: "Un thé, s'il vous ___.", answer: "plaît" },
              { type: "rewrite", prompt: "Make it polite: « Un café. »", answer: "Un café, s'il vous plaît." } ] },

          { words: [
              { word: "la famille", kind: "noun, feminine", meaning: "family", etymology: "From Latin 'familia', which meant the whole household, even the servants.", example: "Ma famille habite à Lyon." },
              { word: "la mère", kind: "noun, feminine", meaning: "mother", etymology: "From Latin 'mater', like English 'maternal'.", example: "Ma mère aime lire." },
              { word: "le frère", kind: "noun, masculine", meaning: "brother", etymology: "From Latin 'frater', like English 'fraternity'.", example: "J'ai un frère et une sœur." } ],
            exercises: [
              { type: "blank", prompt: "Ma ___ est grande : nous sommes six.", answer: "famille" },
              { type: "blank", prompt: "J'ai deux ___ : Paul et Marc.", answer: "frères" },
              { type: "rewrite", prompt: "Change « brother » to « sister »: « J'ai un frère. »", answer: "J'ai une sœur." } ] },

          { words: [
              { word: "le pain", kind: "noun, masculine", meaning: "bread", etymology: "From Latin 'panis', like Spanish 'pan'.", example: "Je mange du pain le matin." },
              { word: "le fromage", kind: "noun, masculine", meaning: "cheese", etymology: "From Latin 'formaticus': cheese \"made in a mould\" (forma).", example: "Il y a beaucoup de fromages en France." },
              { word: "l'eau", kind: "noun, feminine", meaning: "water", etymology: "From Latin 'aqua', like English 'aquarium'.", example: "Un verre d'eau, s'il vous plaît." } ],
            exercises: [
              { type: "blank", prompt: "Je voudrais du ___ avec mon fromage.", answer: "pain" },
              { type: "blank", prompt: "J'ai soif : je bois de l'___.", answer: "eau" },
              { type: "rewrite", prompt: "Make it negative: « Je mange du fromage. »", answer: "Je ne mange pas de fromage." } ] },

          { words: [
              { word: "la maison", kind: "noun, feminine", meaning: "house, home", etymology: "From Latin 'mansio', a place to stay, like English 'mansion'.", example: "Ma maison est petite." },
              { word: "la cuisine", kind: "noun, feminine", meaning: "kitchen; cooking", etymology: "From Latin 'coquina', from 'coquere' (to cook).", example: "Nous mangeons dans la cuisine." },
              { word: "la fenêtre", kind: "noun, feminine", meaning: "window", etymology: "From Latin 'fenestra'. The ê shows a lost 's': in old French it was 'fenestre'.", example: "J'ouvre la fenêtre." } ],
            exercises: [
              { type: "blank", prompt: "Il fait chaud, ouvre la ___ !", answer: "fenêtre" },
              { type: "blank", prompt: "Je prépare le dîner dans la ___.", answer: "cuisine" },
              { type: "rewrite", prompt: "Make it plural: « La maison est grande. »", answer: "Les maisons sont grandes." } ] },

          { words: [
              { word: "il fait beau", kind: "expression", meaning: "the weather is nice", etymology: "Literally \"it makes beautiful\". French uses 'faire' for the weather.", example: "Aujourd'hui, il fait beau." },
              { word: "la pluie", kind: "noun, feminine", meaning: "rain", etymology: "From Latin 'pluvia'.", example: "J'aime le bruit de la pluie." },
              { word: "le soleil", kind: "noun, masculine", meaning: "sun", etymology: "From Latin 'soliculus', \"little sun\", from 'sol' (sun).", example: "Le soleil se lève à sept heures." } ],
            exercises: [
              { type: "blank", prompt: "Il fait ___ : allons au parc !", answer: "beau" },
              { type: "blank", prompt: "Prends ton parapluie, il y a de la ___.", answer: "pluie" },
              { type: "rewrite", prompt: "Say the opposite: « Il fait beau. »", answer: "Il fait mauvais." } ] },

          { words: [
              { word: "aujourd'hui", kind: "adverb", meaning: "today", etymology: "\"au jour d'hui\": 'hui' already meant today (Latin 'hodie'). The word says \"today\" twice!", example: "Aujourd'hui, je travaille." },
              { word: "demain", kind: "adverb", meaning: "tomorrow", etymology: "From Latin 'de mane', \"from the morning\".", example: "À demain !" },
              { word: "hier", kind: "adverb", meaning: "yesterday", etymology: "From Latin 'heri'.", example: "Hier, j'ai vu un film." } ],
            exercises: [
              { type: "blank", prompt: "___, nous sommes mercredi.", answer: "Aujourd'hui" },
              { type: "blank", prompt: "À ___ ! Bonne nuit.", answer: "demain" },
              { type: "rewrite", prompt: "Put it in the past with « hier »: « Aujourd'hui, je mange une pomme. »", answer: "Hier, j'ai mangé une pomme." } ] },

          { words: [
              { word: "la tête", kind: "noun, feminine", meaning: "head", etymology: "From Latin 'testa', a pot or a shell: once a joke word for the head.", example: "J'ai mal à la tête." },
              { word: "la main", kind: "noun, feminine", meaning: "hand", etymology: "From Latin 'manus', like English 'manual'.", example: "Lève la main." },
              { word: "le cœur", kind: "noun, masculine", meaning: "heart", etymology: "From Latin 'cor', like English 'cordial' and 'courage'.", example: "Mon cœur bat vite." } ],
            exercises: [
              { type: "blank", prompt: "J'ai mal à la ___ : je prends un médicament.", answer: "tête" },
              { type: "blank", prompt: "On écrit avec la ___.", answer: "main" },
              { type: "rewrite", prompt: "Change the body part to « le dos » (the back): « J'ai mal à la tête. »", answer: "J'ai mal au dos." } ] },

          { words: [
              { word: "la chemise", kind: "noun, feminine", meaning: "shirt", etymology: "From Late Latin 'camisia', like Spanish 'camisa'.", example: "Il porte une chemise blanche." },
              { word: "les chaussures", kind: "noun, feminine, plural", meaning: "shoes", etymology: "From 'chausser' (to put shoes on), from Latin 'calceus' (shoe).", example: "Mes chaussures sont neuves." },
              { word: "le manteau", kind: "noun, masculine", meaning: "coat", etymology: "From Latin 'mantellum', a cloak, like English 'mantle'.", example: "Mets ton manteau, il fait froid." } ],
            exercises: [
              { type: "blank", prompt: "Il fait froid, prends ton ___.", answer: "manteau" },
              { type: "blank", prompt: "J'achète des ___ pour courir.", answer: "chaussures" },
              { type: "rewrite", prompt: "Change the colour to black (noire): « une chemise blanche »", answer: "une chemise noire" } ] },

          { words: [
              { word: "la rue", kind: "noun, feminine", meaning: "street", etymology: "From Latin 'ruga', a wrinkle or a furrow.", example: "J'habite dans une petite rue." },
              { word: "la gare", kind: "noun, feminine", meaning: "train station", etymology: "From 'garer', to shelter or to park.", example: "La gare est près d'ici." },
              { word: "le marché", kind: "noun, masculine", meaning: "market", etymology: "From Latin 'mercatus', like English 'merchant'.", example: "Le samedi, je vais au marché." } ],
            exercises: [
              { type: "blank", prompt: "Le train part de la ___ à neuf heures.", answer: "gare" },
              { type: "blank", prompt: "J'achète des fruits au ___.", answer: "marché" },
              { type: "rewrite", prompt: "Make it a question with « Où » (where): « La gare est ici. »", answer: "Où est la gare ?" } ] },

          { words: [
              { word: "l'arbre", kind: "noun, masculine", meaning: "tree", etymology: "From Latin 'arbor', like English 'arboretum'.", example: "Il y a un grand arbre dans le jardin." },
              { word: "la fleur", kind: "noun, feminine", meaning: "flower", etymology: "From Latin 'florem', like English 'floral'.", example: "Cette fleur sent très bon." },
              { word: "la mer", kind: "noun, feminine", meaning: "sea", etymology: "From Latin 'mare', like English 'marine'.", example: "Nous allons à la mer en été." } ],
            exercises: [
              { type: "blank", prompt: "En été, je nage dans la ___.", answer: "mer" },
              { type: "blank", prompt: "Cette ___ est rouge et jolie.", answer: "fleur" },
              { type: "rewrite", prompt: "Make it plural: « un arbre et une fleur »", answer: "des arbres et des fleurs" } ] },

          { words: [
              { word: "heureux / heureuse", kind: "adjective", meaning: "happy", etymology: "From old French 'heur', luck. 'Bonheur' is \"good luck\", happiness.", example: "Je suis heureux aujourd'hui." },
              { word: "triste", kind: "adjective", meaning: "sad", etymology: "From Latin 'tristis'.", example: "Ce film est triste." },
              { word: "fatigué / fatiguée", kind: "adjective", meaning: "tired", etymology: "From Latin 'fatigare', like English 'fatigue'.", example: "Le soir, je suis fatigué." } ],
            exercises: [
              { type: "blank", prompt: "J'ai beaucoup travaillé, je suis ___.", answer: "fatigué(e)" },
              { type: "blank", prompt: "Elle a perdu son chat, elle est ___.", answer: "triste" },
              { type: "rewrite", prompt: "Make it about a woman: « Il est heureux. »", answer: "Elle est heureuse." } ] },

          { words: [
              { word: "aller", kind: "verb", meaning: "to go", etymology: "Its forms come from three different Latin verbs: 'ambulare' (nous allons), 'vadere' (je vais) and 'ire' (j'irai).", example: "Je vais au travail à pied." },
              { word: "faire", kind: "verb", meaning: "to do, to make", etymology: "From Latin 'facere', like English 'factory'.", example: "Qu'est-ce que tu fais ?" },
              { word: "prendre", kind: "verb", meaning: "to take", etymology: "From Latin 'prehendere', to grasp.", example: "Je prends le bus." } ],
            exercises: [
              { type: "blank", prompt: "Nous ___ au cinéma ce soir.", answer: "allons" },
              { type: "blank", prompt: "Je ___ un café, et toi ?", answer: "prends" },
              { type: "rewrite", prompt: "Change « je » to « nous »: « Je fais la cuisine. »", answer: "Nous faisons la cuisine." } ] },

          { words: [
              { word: "noir / noire", kind: "adjective", meaning: "black", etymology: "From Latin 'niger'.", example: "J'ai un chat noir." },
              { word: "blanc / blanche", kind: "adjective", meaning: "white", etymology: "From an old Germanic word meaning shining, like English 'blank'.", example: "La neige est blanche." },
              { word: "gris / grise", kind: "adjective", meaning: "grey", etymology: "From an old Germanic word 'grîs'.", example: "Le ciel est gris." } ],
            exercises: [
              { type: "blank", prompt: "La neige est ___.", answer: "blanche" },
              { type: "blank", prompt: "Le ciel est ___ : il va pleuvoir.", answer: "gris" },
              { type: "rewrite", prompt: "Change « un pull » (masc.) to « une robe » (fem.): « un pull blanc »", answer: "une robe blanche" } ] },

          { words: [
              { word: "l'école", kind: "noun, feminine", meaning: "school", etymology: "From Greek 'scholē', which first meant free time: learning was what you did with your leisure.", example: "Les enfants vont à l'école." },
              { word: "le livre", kind: "noun, masculine", meaning: "book", etymology: "From Latin 'liber', the inner bark of a tree, once used to write on.", example: "Je lis un livre." },
              { word: "apprendre", kind: "verb", meaning: "to learn", etymology: "From Latin 'apprehendere', to seize: you \"catch\" the knowledge.", example: "J'apprends le français." } ],
            exercises: [
              { type: "blank", prompt: "J'___ le français tous les jours.", answer: "apprends" },
              { type: "blank", prompt: "Ce ___ est très intéressant.", answer: "livre" },
              { type: "rewrite", prompt: "Change « je » to « nous »: « J'apprends le français. »", answer: "Nous apprenons le français." } ] },

          { words: [
              { word: "le travail", kind: "noun, masculine", meaning: "work, job", etymology: "Possibly from Latin 'tripalium', a tool of torture. Some mornings it feels true!", example: "Mon travail commence à neuf heures." },
              { word: "le bureau", kind: "noun, masculine", meaning: "office; desk", etymology: "From 'bure', a rough woollen cloth that once covered desks.", example: "Je suis au bureau." },
              { word: "la réunion", kind: "noun, feminine", meaning: "meeting", etymology: "re (again) + union: people joining together again.", example: "J'ai une réunion à midi." } ],
            exercises: [
              { type: "blank", prompt: "Je vais au ___ en métro.", answer: "bureau" },
              { type: "blank", prompt: "La ___ commence à dix heures.", answer: "réunion" },
              { type: "rewrite", prompt: "Make it a question with « Est-ce que »: « Tu aimes ton travail. »", answer: "Est-ce que tu aimes ton travail ?" } ] },

          { words: [
              { word: "le voyage", kind: "noun, masculine", meaning: "trip, journey", etymology: "From Latin 'viaticum', food for the road ('via' = road).", example: "Bon voyage !" },
              { word: "la valise", kind: "noun, feminine", meaning: "suitcase", etymology: "From Italian 'valigia'.", example: "Ma valise est lourde." },
              { word: "le billet", kind: "noun, masculine", meaning: "ticket; banknote", etymology: "A \"little bill\": a small written note.", example: "J'ai acheté un billet de train." } ],
            exercises: [
              { type: "blank", prompt: "Bon ___ ! Envoie-moi des photos.", answer: "voyage" },
              { type: "blank", prompt: "Je fais ma ___ pour les vacances.", answer: "valise" },
              { type: "rewrite", prompt: "Change one ticket to two: « J'ai un billet. »", answer: "J'ai deux billets." } ] },

          { words: [
              { word: "le chat", kind: "noun, masculine", meaning: "cat", etymology: "From Late Latin 'cattus'.", example: "Le chat dort sur le canapé." },
              { word: "le chien", kind: "noun, masculine", meaning: "dog", etymology: "From Latin 'canis', like English 'canine'.", example: "Mon chien s'appelle Max." },
              { word: "l'oiseau", kind: "noun, masculine", meaning: "bird", etymology: "From Latin 'avicellus', little bird. Fun fact: 'oiseau' contains all five vowels a, e, i, o, u.", example: "Un oiseau chante dans l'arbre." } ],
            exercises: [
              { type: "blank", prompt: "Le ___ aboie (barks) dans le jardin.", answer: "chien" },
              { type: "blank", prompt: "L'___ vole au-dessus de la maison.", answer: "oiseau" },
              { type: "rewrite", prompt: "Make it plural: « Le chat dort. »", answer: "Les chats dorment." } ] },

          { words: [
              { word: "lire", kind: "verb", meaning: "to read", etymology: "From Latin 'legere', like English 'legible'.", example: "J'aime lire le soir." },
              { word: "écouter", kind: "verb", meaning: "to listen", etymology: "From Latin 'auscultare', like a doctor who listens to your heart.", example: "J'écoute de la musique." },
              { word: "la promenade", kind: "noun, feminine", meaning: "a walk", etymology: "From 'promener', to take for a walk.", example: "Faisons une promenade." } ],
            exercises: [
              { type: "blank", prompt: "Le soir, j'___ de la musique.", answer: "écoute" },
              { type: "blank", prompt: "Il fait beau : on fait une ___ ?", answer: "promenade" },
              { type: "rewrite", prompt: "Replace « lire » with « écouter de la musique »: « J'aime lire. »", answer: "J'aime écouter de la musique." } ] },

          { words: [
              { word: "lundi", kind: "noun, masculine", meaning: "Monday", etymology: "The day of the moon (Latin 'lunae dies'), like English Monday.", example: "Lundi, je commence tôt." },
              { word: "la semaine", kind: "noun, feminine", meaning: "week", etymology: "From Latin 'septimana', a group of seven (days).", example: "Une semaine a sept jours." },
              { word: "le week-end", kind: "noun, masculine", meaning: "weekend", etymology: "Borrowed from English.", example: "Bon week-end !" } ],
            exercises: [
              { type: "blank", prompt: "Le jour après dimanche, c'est ___.", answer: "lundi" },
              { type: "blank", prompt: "Il y a sept jours dans une ___.", answer: "semaine" },
              { type: "rewrite", prompt: "Make it a question with « Est-ce que »: « Tu fais du sport le week-end. »", answer: "Est-ce que tu fais du sport le week-end ?" } ] },

          { words: [
              { word: "acheter", kind: "verb", meaning: "to buy", etymology: "From Latin 'accaptare', to acquire.", example: "J'achète du pain." },
              { word: "combien", kind: "adverb", meaning: "how much, how many", etymology: "comme (how) + bien (much).", example: "C'est combien ?" },
              { word: "cher / chère", kind: "adjective", meaning: "expensive; dear", etymology: "From Latin 'carus', which meant both dear and costly.", example: "Ce sac est trop cher." } ],
            exercises: [
              { type: "blank", prompt: "C'est ___, ce livre ?", answer: "combien" },
              { type: "blank", prompt: "Je ne l'achète pas, c'est trop ___.", answer: "cher" },
              { type: "rewrite", prompt: "Ask the price: « Le pain coûte deux euros. »", answer: "Combien coûte le pain ?" } ] },

          { words: [
              { word: "la tasse", kind: "noun, feminine", meaning: "cup", etymology: "From Arabic 'ṭās', a bowl, through Italian.", example: "Une tasse de thé ?" },
              { word: "la fourchette", kind: "noun, feminine", meaning: "fork", etymology: "A little 'fourche' (pitchfork).", example: "Je mange avec une fourchette." },
              { word: "le couteau", kind: "noun, masculine", meaning: "knife", etymology: "From Latin 'cultellus', little knife.", example: "Passe-moi le couteau, s'il te plaît." } ],
            exercises: [
              { type: "blank", prompt: "Je bois mon café dans une grande ___.", answer: "tasse" },
              { type: "blank", prompt: "On coupe le pain avec un ___.", answer: "couteau" },
              { type: "rewrite", prompt: "Make it polite with « vous »: « Passe-moi la fourchette. »", answer: "Passez-moi la fourchette, s'il vous plaît." } ] },

          { words: [
              { word: "aimer", kind: "verb", meaning: "to love, to like", etymology: "From Latin 'amare', like English 'amateur' (someone who does it for love).", example: "J'aime le chocolat." },
              { word: "rire", kind: "verb", meaning: "to laugh", etymology: "From Latin 'ridere', like English 'ridiculous'.", example: "Nous rions beaucoup ensemble." },
              { word: "avoir peur", kind: "expression", meaning: "to be afraid", etymology: "Literally \"to have fear\".", example: "J'ai peur des araignées." } ],
            exercises: [
              { type: "blank", prompt: "Il ___ quand il regarde ce film comique.", answer: "rit" },
              { type: "blank", prompt: "Mon fils a ___ du noir.", answer: "peur" },
              { type: "rewrite", prompt: "Make it negative: « J'aime le café. »", answer: "Je n'aime pas le café." } ] },

          { words: [
              { word: "le printemps", kind: "noun, masculine", meaning: "spring", etymology: "\"Prime temps\": the first time of the year.", example: "Au printemps, les fleurs reviennent." },
              { word: "l'été", kind: "noun, masculine", meaning: "summer", etymology: "From Latin 'aestas'.", example: "En été, il fait chaud." },
              { word: "l'hiver", kind: "noun, masculine", meaning: "winter", etymology: "From Latin 'hibernum', like English 'hibernate'.", example: "En hiver, il neige." } ],
            exercises: [
              { type: "blank", prompt: "En ___, il fait froid.", answer: "hiver" },
              { type: "blank", prompt: "Les vacances d'___ sont longues.", answer: "été" },
              { type: "rewrite", prompt: "Change to winter and the mountains (la montagne): « En été, je vais à la mer. »", answer: "En hiver, je vais à la montagne." } ] },

          { words: [
              { word: "le vélo", kind: "noun, masculine", meaning: "bike", etymology: "Short for 'vélocipède', \"fast foot\".", example: "Je vais au parc à vélo." },
              { word: "la voiture", kind: "noun, feminine", meaning: "car", etymology: "From Latin 'vectura', transport.", example: "Ma voiture est rouge." },
              { word: "le métro", kind: "noun, masculine", meaning: "underground, subway", etymology: "Short for 'chemin de fer métropolitain' (city railway).", example: "Je prends le métro tous les jours." } ],
            exercises: [
              { type: "blank", prompt: "À Paris, je prends le ___.", answer: "métro" },
              { type: "blank", prompt: "Je fais du ___ le dimanche.", answer: "vélo" },
              { type: "rewrite", prompt: "Add « by car » (en voiture): « Je vais au travail. »", answer: "Je vais au travail en voiture." } ] },

          { words: [
              { word: "le médecin", kind: "noun, masculine", meaning: "doctor", etymology: "From Latin 'medicus', like English 'medicine'.", example: "Je vais chez le médecin." },
              { word: "malade", kind: "adjective", meaning: "ill, sick", etymology: "From Latin 'male habitus', \"in bad condition\".", example: "Je suis malade aujourd'hui." },
              { word: "la santé", kind: "noun, feminine", meaning: "health", etymology: "From Latin 'sanitas'. « À votre santé ! » means \"Cheers!\"", example: "À votre santé !" } ],
            exercises: [
              { type: "blank", prompt: "Je tousse, je vais chez le ___.", answer: "médecin" },
              { type: "blank", prompt: "Il ne va pas à l'école : il est ___.", answer: "malade" },
              { type: "rewrite", prompt: "Give advice with « Tu dois » (you must): « aller chez le médecin »", answer: "Tu dois aller chez le médecin." } ] },

          { words: [
              { word: "la chanson", kind: "noun, feminine", meaning: "song", etymology: "From Latin 'cantio', from 'canere' (to sing).", example: "J'adore cette chanson." },
              { word: "chanter", kind: "verb", meaning: "to sing", etymology: "From Latin 'cantare', like English 'chant'.", example: "Elle chante très bien." },
              { word: "danser", kind: "verb", meaning: "to dance", etymology: "From old French 'dancier', probably from a Germanic word.", example: "On danse ce soir ?" } ],
            exercises: [
              { type: "blank", prompt: "Elle ___ sous la douche.", answer: "chante" },
              { type: "blank", prompt: "Cette ___ me rend heureux.", answer: "chanson" },
              { type: "rewrite", prompt: "Change « je » to « nous »: « Je danse. »", answer: "Nous dansons." } ] },

          { words: [
              { word: "l'ami / l'amie", kind: "noun", meaning: "friend", etymology: "From Latin 'amicus', from 'amare' (to love).", example: "C'est mon amie Claire." },
              { word: "ensemble", kind: "adverb", meaning: "together", etymology: "From Latin 'insimul', at the same time.", example: "Nous dînons ensemble." },
              { word: "le rendez-vous", kind: "noun, masculine", meaning: "appointment, date", etymology: "Literally \"present yourselves\".", example: "J'ai rendez-vous à dix-huit heures." } ],
            exercises: [
              { type: "blank", prompt: "Nous travaillons ___ sur ce projet.", answer: "ensemble" },
              { type: "blank", prompt: "J'ai un ___ chez le dentiste.", answer: "rendez-vous" },
              { type: "rewrite", prompt: "Make it about a female friend: « C'est mon ami. »", answer: "C'est mon amie." } ] },

          { words: [
              { word: "se réveiller", kind: "verb", meaning: "to wake up", etymology: "From 'éveiller', from Latin 'exvigilare', to keep awake.", example: "Je me réveille à sept heures." },
              { word: "le petit-déjeuner", kind: "noun, masculine", meaning: "breakfast", etymology: "\"Little un-fasting\": 'déjeuner' comes from Latin 'disjejunare', to break the fast.", example: "Le petit-déjeuner est prêt." },
              { word: "la douche", kind: "noun, feminine", meaning: "shower", etymology: "From Italian 'doccia', a water pipe.", example: "Je prends une douche." } ],
            exercises: [
              { type: "blank", prompt: "Je me ___ à sept heures.", answer: "réveille" },
              { type: "blank", prompt: "Au ___, je mange des tartines.", answer: "petit-déjeuner" },
              { type: "rewrite", prompt: "Join with « puis » (then): « Je me réveille. » + « Je prends une douche. »", answer: "Je me réveille, puis je prends une douche." } ] },

          { words: [
              { word: "la lune", kind: "noun, feminine", meaning: "moon", etymology: "From Latin 'luna', like English 'lunar'.", example: "Ce soir, la lune est pleine." },
              { word: "l'étoile", kind: "noun, feminine", meaning: "star", etymology: "From Latin 'stella', like English 'stellar'.", example: "Regarde cette étoile !" },
              { word: "la nuit", kind: "noun, feminine", meaning: "night", etymology: "From Latin 'noctem', like English 'nocturnal'.", example: "Bonne nuit !" } ],
            exercises: [
              { type: "blank", prompt: "La nuit, on voit les ___.", answer: "étoiles" },
              { type: "blank", prompt: "Bonne ___, dors bien !", answer: "nuit" },
              { type: "rewrite", prompt: "Make it plural: « Une étoile brille. »", answer: "Des étoiles brillent." } ] },

          { words: [
              { word: "le bonheur", kind: "noun, masculine", meaning: "happiness", etymology: "bon (good) + heur (luck): happiness was \"good luck\".", example: "Le bonheur est simple." },
              { word: "le sourire", kind: "noun, masculine", meaning: "smile", etymology: "From Latin 'subridere', \"to laugh underneath\".", example: "Elle a un joli sourire." },
              { word: "doucement", kind: "adverb", meaning: "gently, softly, slowly", etymology: "From 'doux' (soft, sweet).", example: "Parle doucement, le bébé dort." } ],
            exercises: [
              { type: "blank", prompt: "Le bébé dort : parle ___.", answer: "doucement" },
              { type: "blank", prompt: "Ton ___ est magnifique.", answer: "sourire" },
              { type: "rewrite", prompt: "Finish the sentence for yourself: « Le bonheur, c'est… »", answer: "Le bonheur, c'est un café au soleil." } ] }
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
