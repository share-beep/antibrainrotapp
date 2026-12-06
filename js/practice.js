/* =====================================================================
   FRENCH PRACTICE — one fill-in-the-blank and one rewrite for every
   beginner word, with the meaning of the whole sentence and of each piece.
   Keyed by word id: "d<day>w<word>" (day 0–29, word 0–2).
   ===================================================================== */

(function () {
  var PRACTICE = {
 "d0w0": {
  "blank": {
   "prompt": "___, nous mangeons à midi.",
   "answer": "D'habitude",
   "translation": "Usually, we eat at noon.",
   "gloss": "___ = Usually, | nous mangeons = we eat | à midi. = at noon."
  },
  "rewrite": {
   "task": "Add « d'habitude » at the start.",
   "sentence": "Je prends le bus.",
   "translation": "I take the bus.",
   "gloss": "Je prends = I take | le bus. = the bus.",
   "answer": "D'habitude, je prends le bus.",
   "answerTranslation": "Usually, I take the bus."
  }
 },
 "d0w1": {
  "blank": {
   "prompt": "Elle lit ___ le soir.",
   "answer": "souvent",
   "translation": "She often reads in the evening.",
   "gloss": "Elle lit = She reads | ___ = often | le soir. = in the evening."
  },
  "rewrite": {
   "task": "Add « souvent » after the verb.",
   "sentence": "Nous mangeons au restaurant.",
   "translation": "We eat at the restaurant.",
   "gloss": "Nous mangeons = We eat | au restaurant. = at the restaurant.",
   "answer": "Nous mangeons souvent au restaurant.",
   "answerTranslation": "We often eat at the restaurant."
  }
 },
 "d0w2": {
  "blank": {
   "prompt": "___, il pleut en été.",
   "answer": "Parfois",
   "translation": "Sometimes, it rains in summer.",
   "gloss": "___ = Sometimes, | il pleut = it rains | en été. = in summer."
  },
  "rewrite": {
   "task": "Add « parfois » at the start.",
   "sentence": "Je cuisine pour mes amis.",
   "translation": "I cook for my friends.",
   "gloss": "Je cuisine = I cook | pour mes amis. = for my friends.",
   "answer": "Parfois, je cuisine pour mes amis.",
   "answerTranslation": "Sometimes, I cook for my friends."
  }
 },
 "d1w0": {
  "blank": {
   "prompt": "Nous ___ une nouvelle recette ce soir.",
   "answer": "essayons",
   "translation": "We are trying a new recipe tonight.",
   "gloss": "Nous = We | ___ = are trying | une nouvelle recette = a new recipe | ce soir. = tonight."
  },
  "rewrite": {
   "task": "Start with « J'essaie de » and put the verb in the infinitive.",
   "sentence": "Je parle français.",
   "translation": "I speak French.",
   "gloss": "Je parle = I speak | français. = French.",
   "answer": "J'essaie de parler français.",
   "answerTranslation": "I try to speak French."
  }
 },
 "d1w1": {
  "blank": {
   "prompt": "Il ___ toujours son téléphone.",
   "answer": "oublie",
   "translation": "He always forgets his phone.",
   "gloss": "Il = He | ___ = forgets | toujours = always | son téléphone. = his phone."
  },
  "rewrite": {
   "task": "Replace « cherche » with the right form of « oublier ».",
   "sentence": "Je cherche le nom du film.",
   "translation": "I'm looking for the name of the film.",
   "gloss": "Je cherche = I'm looking for | le nom = the name | du film. = of the film.",
   "answer": "J'oublie le nom du film.",
   "answerTranslation": "I forget the name of the film."
  }
 },
 "d1w2": {
  "blank": {
   "prompt": "Je me ___ de mon premier jour d'école.",
   "answer": "souviens",
   "translation": "I remember my first day of school.",
   "gloss": "Je me = I | ___ = remember | de mon premier jour = my first day | d'école. = of school."
  },
  "rewrite": {
   "task": "Replace « connaissons » with the right form of « se souvenir de ».",
   "sentence": "Nous connaissons ce restaurant.",
   "translation": "We know this restaurant.",
   "gloss": "Nous connaissons = We know | ce restaurant. = this restaurant.",
   "answer": "Nous nous souvenons de ce restaurant.",
   "answerTranslation": "We remember this restaurant."
  }
 },
 "d2w0": {
  "blank": {
   "prompt": "Elle ___ d'un nouveau manteau.",
   "answer": "a besoin",
   "translation": "She needs a new coat.",
   "gloss": "Elle = She | ___ = needs | d'un nouveau manteau. = a new coat."
  },
  "rewrite": {
   "task": "Replace « veux » with the right form of « avoir besoin de ».",
   "sentence": "Je veux un stylo.",
   "translation": "I want a pen.",
   "gloss": "Je veux = I want | un stylo. = a pen.",
   "answer": "J'ai besoin d'un stylo.",
   "answerTranslation": "I need a pen."
  }
 },
 "d2w1": {
  "blank": {
   "prompt": "Nous ___ de manger une pizza.",
   "answer": "avons envie",
   "translation": "We feel like eating a pizza.",
   "gloss": "Nous = We | ___ = feel like | de manger = eating | une pizza. = a pizza."
  },
  "rewrite": {
   "task": "Say you don't feel like it: use « ne pas avoir envie de ».",
   "sentence": "Je regarde la télé.",
   "translation": "I watch TV.",
   "gloss": "Je regarde = I watch | la télé. = TV.",
   "answer": "Je n'ai pas envie de regarder la télé.",
   "answerTranslation": "I don't feel like watching TV."
  }
 },
 "d2w2": {
  "blank": {
   "prompt": "Ils ___ un appartement en ville.",
   "answer": "cherchent",
   "translation": "They are looking for an apartment in town.",
   "gloss": "Ils = They | ___ = are looking for | un appartement = an apartment | en ville. = in town."
  },
  "rewrite": {
   "task": "Replace « trouve » with the right form of « chercher ».",
   "sentence": "Je trouve un taxi.",
   "translation": "I find a taxi.",
   "gloss": "Je trouve = I find | un taxi. = a taxi.",
   "answer": "Je cherche un taxi.",
   "answerTranslation": "I'm looking for a taxi."
  }
 },
 "d3w0": {
  "blank": {
   "prompt": "Il est ___ midi !",
   "answer": "déjà",
   "translation": "It's already noon!",
   "gloss": "Il est = It is | ___ = already | midi ! = noon!"
  },
  "rewrite": {
   "task": "Add « déjà » after « as » to ask if they have ever done it.",
   "sentence": "Tu as visité Paris ?",
   "translation": "Have you visited Paris?",
   "gloss": "Tu as visité = Have you visited | Paris ? = Paris?",
   "answer": "Tu as déjà visité Paris ?",
   "answerTranslation": "Have you ever visited Paris?"
  }
 },
 "d3w1": {
  "blank": {
   "prompt": "Tu as ___ faim ?",
   "answer": "encore",
   "translation": "Are you still hungry?",
   "gloss": "Tu as = Are you | ___ = still | faim ? = hungry?"
  },
  "rewrite": {
   "task": "Add « encore » after the verb.",
   "sentence": "Elle travaille.",
   "translation": "She works.",
   "gloss": "Elle travaille. = She works.",
   "answer": "Elle travaille encore.",
   "answerTranslation": "She is still working."
  }
 },
 "d3w2": {
  "blank": {
   "prompt": "Nous partons ___ en vacances.",
   "answer": "bientôt",
   "translation": "We are going on holiday soon.",
   "gloss": "Nous partons = We are leaving | ___ = soon | en vacances. = on holiday."
  },
  "rewrite": {
   "task": "Replace « demain » with « bientôt ».",
   "sentence": "Mon frère arrive demain.",
   "translation": "My brother is arriving tomorrow.",
   "gloss": "Mon frère = My brother | arrive = is arriving | demain. = tomorrow.",
   "answer": "Mon frère arrive bientôt.",
   "answerTranslation": "My brother is arriving soon."
  }
 },
 "d4w0": {
  "blank": {
   "prompt": "___, à demain alors !",
   "answer": "Ça marche",
   "translation": "Sounds good, see you tomorrow then!",
   "gloss": "___ = Sounds good, | à demain = see you tomorrow | alors ! = then!"
  },
  "rewrite": {
   "task": "Replace « D'accord » with « ça marche ».",
   "sentence": "D'accord, je viens à midi.",
   "translation": "OK, I'm coming at noon.",
   "gloss": "D'accord, = OK, | je viens = I'm coming | à midi. = at noon.",
   "answer": "Ça marche, je viens à midi.",
   "answerTranslation": "Sounds good, I'm coming at noon."
  }
 },
 "d4w1": {
  "blank": {
   "prompt": "___, je peux t'aider demain.",
   "answer": "Pas de souci",
   "translation": "No problem, I can help you tomorrow.",
   "gloss": "___ = No problem, | je peux = I can | t'aider = help you | demain. = tomorrow."
  },
  "rewrite": {
   "task": "Replace « Bien sûr » with « pas de souci ».",
   "sentence": "Bien sûr, je ferme la porte.",
   "translation": "Of course, I'll close the door.",
   "gloss": "Bien sûr, = Of course, | je ferme = I'll close | la porte. = the door.",
   "answer": "Pas de souci, je ferme la porte.",
   "answerTranslation": "No problem, I'll close the door."
  }
 },
 "d4w2": {
  "blank": {
   "prompt": "___ du prix, mais je pense que oui.",
   "answer": "Ça dépend",
   "translation": "It depends on the price, but I think so.",
   "gloss": "___ = It depends | du prix, = on the price, | mais je pense = but I think | que oui. = so."
  },
  "rewrite": {
   "task": "Replace « change avec » with « dépend de ».",
   "sentence": "Ça change avec la saison.",
   "translation": "It changes with the season.",
   "gloss": "Ça change = It changes | avec la saison. = with the season.",
   "answer": "Ça dépend de la saison.",
   "answerTranslation": "It depends on the season."
  }
 },
 "d5w0": {
  "blank": {
   "prompt": "Nous ___ nos amis devant la gare.",
   "answer": "attendons",
   "translation": "We are waiting for our friends in front of the station.",
   "gloss": "Nous = We | ___ = are waiting for | nos amis = our friends | devant la gare. = in front of the station."
  },
  "rewrite": {
   "task": "Replace « appelle » with the right form of « attendre ».",
   "sentence": "Elle appelle sa sœur.",
   "translation": "She calls her sister.",
   "gloss": "Elle appelle = She calls | sa sœur. = her sister.",
   "answer": "Elle attend sa sœur.",
   "answerTranslation": "She is waiting for her sister."
  }
 },
 "d5w1": {
  "blank": {
   "prompt": "Il ___ au lit le dimanche matin.",
   "answer": "reste",
   "translation": "He stays in bed on Sunday mornings.",
   "gloss": "Il = He | ___ = stays | au lit = in bed | le dimanche matin. = on Sunday mornings."
  },
  "rewrite": {
   "task": "Replace « partons » with the right form of « rester ».",
   "sentence": "Nous partons une semaine à Nice.",
   "translation": "We are going to Nice for a week.",
   "gloss": "Nous partons = We are going | une semaine = for a week | à Nice. = to Nice.",
   "answer": "Nous restons une semaine à Nice.",
   "answerTranslation": "We are staying in Nice for a week."
  }
 },
 "d5w2": {
  "blank": {
   "prompt": "Tu ___ à quelle heure ce soir ?",
   "answer": "rentres",
   "translation": "What time are you coming home tonight?",
   "gloss": "Tu = You | ___ = come home | à quelle heure = at what time | ce soir ? = tonight?"
  },
  "rewrite": {
   "task": "Replace « sors » with the right form of « rentrer ».",
   "sentence": "Je sors à six heures.",
   "translation": "I go out at six o'clock.",
   "gloss": "Je sors = I go out | à six heures. = at six o'clock.",
   "answer": "Je rentre à six heures.",
   "answerTranslation": "I go home at six o'clock."
  }
 },
 "d6w0": {
  "blank": {
   "prompt": "Mon ___ est très calme.",
   "answer": "quartier",
   "translation": "My neighbourhood is very quiet.",
   "gloss": "Mon = My | ___ = neighbourhood | est très calme. = is very quiet."
  },
  "rewrite": {
   "task": "Replace « ville » with « quartier » (careful: it is masculine).",
   "sentence": "Ma ville est jolie.",
   "translation": "My town is pretty.",
   "gloss": "Ma ville = My town | est jolie. = is pretty.",
   "answer": "Mon quartier est joli.",
   "answerTranslation": "My neighbourhood is pretty."
  }
 },
 "d6w1": {
  "blank": {
   "prompt": "Mon ___ joue du piano le soir.",
   "answer": "voisin",
   "translation": "My neighbour plays the piano in the evening.",
   "gloss": "Mon = My | ___ = neighbour | joue du piano = plays the piano | le soir. = in the evening."
  },
  "rewrite": {
   "task": "Replace « Mon ami » with « Ma voisine » and adjust the adjective.",
   "sentence": "Mon ami est très grand.",
   "translation": "My friend is very tall.",
   "gloss": "Mon ami = My friend | est très grand. = is very tall.",
   "answer": "Ma voisine est très grande.",
   "answerTranslation": "My neighbour is very tall."
  }
 },
 "d6w2": {
  "blank": {
   "prompt": "Je vais à la ___ pour acheter du pain.",
   "answer": "boulangerie",
   "translation": "I'm going to the bakery to buy bread.",
   "gloss": "Je vais = I'm going | à la = to the | ___ = bakery | pour acheter = to buy | du pain. = bread."
  },
  "rewrite": {
   "task": "Replace « au supermarché » with « à la boulangerie ».",
   "sentence": "J'achète des croissants au supermarché.",
   "translation": "I buy croissants at the supermarket.",
   "gloss": "J'achète = I buy | des croissants = croissants | au supermarché. = at the supermarket.",
   "answer": "J'achète des croissants à la boulangerie.",
   "answerTranslation": "I buy croissants at the bakery."
  }
 },
 "d7w0": {
  "blank": {
   "prompt": "Tu fais les ___ avec moi ?",
   "answer": "courses",
   "translation": "Will you do the grocery shopping with me?",
   "gloss": "Tu fais = Will you do | les = the | ___ = grocery shopping | avec moi ? = with me?"
  },
  "rewrite": {
   "task": "Replace « le ménage » with « les courses ».",
   "sentence": "Je fais le ménage ce matin.",
   "translation": "I'm doing the housework this morning.",
   "gloss": "Je fais = I'm doing | le ménage = the housework | ce matin. = this morning.",
   "answer": "Je fais les courses ce matin.",
   "answerTranslation": "I'm doing the grocery shopping this morning."
  }
 },
 "d7w1": {
  "blank": {
   "prompt": "Les ___ sont très hauts ici.",
   "answer": "prix",
   "translation": "Prices are very high here.",
   "gloss": "Les = The | ___ = prices | sont très hauts = are very high | ici. = here."
  },
  "rewrite": {
   "task": "Replace « la couleur » with « le prix ».",
   "sentence": "Je regarde la couleur de la voiture.",
   "translation": "I'm looking at the colour of the car.",
   "gloss": "Je regarde = I'm looking at | la couleur = the colour | de la voiture. = of the car.",
   "answer": "Je regarde le prix de la voiture.",
   "answerTranslation": "I'm looking at the price of the car."
  }
 },
 "d7w2": {
  "blank": {
   "prompt": "Je n'ai pas de ___ pour le parcmètre.",
   "answer": "monnaie",
   "translation": "I don't have any change for the parking meter.",
   "gloss": "Je n'ai pas = I don't have | de = any | ___ = change | pour le parcmètre. = for the parking meter."
  },
  "rewrite": {
   "task": "Replace « un sac » with « de la monnaie ».",
   "sentence": "Elle cherche un sac.",
   "translation": "She is looking for a bag.",
   "gloss": "Elle cherche = She is looking for | un sac. = a bag.",
   "answer": "Elle cherche de la monnaie.",
   "answerTranslation": "She is looking for some change."
  }
 },
 "d8w0": {
  "blank": {
   "prompt": "Elle est très ___ ce matin.",
   "answer": "pressée",
   "translation": "She is in a big hurry this morning.",
   "gloss": "Elle est = She is | très = very much | ___ = in a hurry | ce matin. = this morning."
  },
  "rewrite": {
   "task": "Replace « fatigués » with « pressé » (careful with the agreement).",
   "sentence": "Nous sommes fatigués.",
   "translation": "We are tired.",
   "gloss": "Nous sommes = We are | fatigués. = tired.",
   "answer": "Nous sommes pressés.",
   "answerTranslation": "We are in a hurry."
  }
 },
 "d8w1": {
  "blank": {
   "prompt": "Il arrive toujours ___ au travail.",
   "answer": "en retard",
   "translation": "He always arrives late to work.",
   "gloss": "Il arrive = He arrives | toujours = always | ___ = late | au travail. = to work."
  },
  "rewrite": {
   "task": "Replace « fatiguée » with « en retard ».",
   "sentence": "Je suis fatiguée aujourd'hui.",
   "translation": "I'm tired today.",
   "gloss": "Je suis = I am | fatiguée = tired | aujourd'hui. = today.",
   "answer": "Je suis en retard aujourd'hui.",
   "answerTranslation": "I'm late today."
  }
 },
 "d8w2": {
  "blank": {
   "prompt": "Le bus arrive ___ ce matin.",
   "answer": "à l'heure",
   "translation": "The bus is arriving on time this morning.",
   "gloss": "Le bus arrive = The bus is arriving | ___ = on time | ce matin. = this morning."
  },
  "rewrite": {
   "task": "Replace « en retard » with « à l'heure ».",
   "sentence": "Les enfants sont en retard pour l'école.",
   "translation": "The children are late for school.",
   "gloss": "Les enfants = The children | sont en retard = are late | pour l'école. = for school.",
   "answer": "Les enfants sont à l'heure pour l'école.",
   "answerTranslation": "The children are on time for school."
  }
 },
 "d9w0": {
  "blank": {
   "prompt": "Ce livre est ___ intéressant.",
   "answer": "vraiment",
   "translation": "This book is really interesting.",
   "gloss": "Ce livre est = This book is | ___ = really | intéressant. = interesting."
  },
  "rewrite": {
   "task": "Add « vraiment » after the verb.",
   "sentence": "J'aime cette chanson.",
   "translation": "I like this song.",
   "gloss": "J'aime = I like | cette chanson. = this song.",
   "answer": "J'aime vraiment cette chanson.",
   "answerTranslation": "I really like this song."
  }
 },
 "d9w1": {
  "blank": {
   "prompt": "Il va ___ pleuvoir cet après-midi.",
   "answer": "peut-être",
   "translation": "It might rain this afternoon.",
   "gloss": "Il va = It is going | ___ = maybe | pleuvoir = to rain | cet après-midi. = this afternoon."
  },
  "rewrite": {
   "task": "Add « peut-être » after the verb.",
   "sentence": "Nous allons au cinéma samedi.",
   "translation": "We are going to the cinema on Saturday.",
   "gloss": "Nous allons = We are going | au cinéma = to the cinema | samedi. = on Saturday.",
   "answer": "Nous allons peut-être au cinéma samedi.",
   "answerTranslation": "Maybe we are going to the cinema on Saturday."
  }
 },
 "d9w2": {
  "blank": {
   "prompt": "Elle est ___ fatiguée après le voyage.",
   "answer": "sûrement",
   "translation": "She is surely tired after the trip.",
   "gloss": "Elle est = She is | ___ = surely | fatiguée = tired | après le voyage. = after the trip."
  },
  "rewrite": {
   "task": "Add « sûrement » after the verb.",
   "sentence": "Le magasin ferme à vingt heures.",
   "translation": "The shop closes at 8 p.m.",
   "gloss": "Le magasin = The shop | ferme = closes | à vingt heures. = at 8 p.m.",
   "answer": "Le magasin ferme sûrement à vingt heures.",
   "answerTranslation": "The shop most likely closes at 8 p.m."
  }
 },
 "d10w0": {
  "blank": {
   "prompt": "Le ___ en bus est long.",
   "answer": "trajet",
   "translation": "The journey by bus is long.",
   "gloss": "Le = The | ___ = journey | en bus = by bus | est long. = is long."
  },
  "rewrite": {
   "task": "Replace « le voyage » with « le trajet ».",
   "sentence": "Le voyage est court.",
   "translation": "The trip is short.",
   "gloss": "Le voyage = The trip | est court. = is short.",
   "answer": "Le trajet est court.",
   "answerTranslation": "The commute is short."
  }
 },
 "d10w1": {
  "blank": {
   "prompt": "À Lyon, nous avons une ___ pour Marseille.",
   "answer": "correspondance",
   "translation": "In Lyon, we have a connection to Marseille.",
   "gloss": "À Lyon, = In Lyon, | nous avons = we have | une = a | ___ = connection | pour Marseille. = to Marseille."
  },
  "rewrite": {
   "task": "Replace « mon train » with « ma correspondance ».",
   "sentence": "Je cherche mon train.",
   "translation": "I'm looking for my train.",
   "gloss": "Je cherche = I'm looking for | mon train. = my train.",
   "answer": "Je cherche ma correspondance.",
   "answerTranslation": "I'm looking for my connection."
  }
 },
 "d10w2": {
  "blank": {
   "prompt": "Je t'attends sur le ___ numéro deux.",
   "answer": "quai",
   "translation": "I'm waiting for you on platform number two.",
   "gloss": "Je t'attends = I'm waiting for you | sur le = on | ___ = platform | numéro deux. = number two."
  },
  "rewrite": {
   "task": "Add « sur le quai » at the end.",
   "sentence": "Les voyageurs attendent.",
   "translation": "The passengers are waiting.",
   "gloss": "Les voyageurs = The passengers | attendent. = are waiting.",
   "answer": "Les voyageurs attendent sur le quai.",
   "answerTranslation": "The passengers are waiting on the platform."
  }
 },
 "d11w0": {
  "blank": {
   "prompt": "Nous ___ un gâteau avec nos amis.",
   "answer": "partageons",
   "translation": "We share a cake with our friends.",
   "gloss": "Nous = We | ___ = share | un gâteau = a cake | avec nos amis. = with our friends."
  },
  "rewrite": {
   "task": "Replace « mange » with the right form of « partager ».",
   "sentence": "Je mange mon sandwich avec Paul.",
   "translation": "I eat my sandwich with Paul.",
   "gloss": "Je mange = I eat | mon sandwich = my sandwich | avec Paul. = with Paul.",
   "answer": "Je partage mon sandwich avec Paul.",
   "answerTranslation": "I share my sandwich with Paul."
  }
 },
 "d11w1": {
  "blank": {
   "prompt": "Mon frère me ___ son vélo.",
   "answer": "prête",
   "translation": "My brother lends me his bike.",
   "gloss": "Mon frère = My brother | me = (to) me | ___ = lends | son vélo. = his bike."
  },
  "rewrite": {
   "task": "Replace « donne » with the right form of « prêter ».",
   "sentence": "Elle donne un livre à Marie.",
   "translation": "She gives a book to Marie.",
   "gloss": "Elle donne = She gives | un livre = a book | à Marie. = to Marie.",
   "answer": "Elle prête un livre à Marie.",
   "answerTranslation": "She lends a book to Marie."
  }
 },
 "d11w2": {
  "blank": {
   "prompt": "Est-ce que je peux ___ ton parapluie ?",
   "answer": "emprunter",
   "translation": "Can I borrow your umbrella?",
   "gloss": "Est-ce que = (question) | je peux = can I | ___ = borrow | ton parapluie ? = your umbrella?"
  },
  "rewrite": {
   "task": "Replace « achète » with the right form of « emprunter ».",
   "sentence": "Il achète la voiture de son père.",
   "translation": "He buys his father's car.",
   "gloss": "Il achète = He buys | la voiture = the car | de son père. = of his father.",
   "answer": "Il emprunte la voiture de son père.",
   "answerTranslation": "He borrows his father's car."
  }
 },
 "d12w0": {
  "blank": {
   "prompt": "Ma voisine est très ___ avec moi.",
   "answer": "gentille",
   "translation": "My neighbour is very kind to me.",
   "gloss": "Ma voisine = My neighbour | est très = is very | ___ = kind | avec moi. = to me."
  },
  "rewrite": {
   "task": "Replace « calme » with « gentil » in the right form.",
   "sentence": "Ma tante est calme.",
   "translation": "My aunt is calm.",
   "gloss": "Ma tante = My aunt | est calme. = is calm.",
   "answer": "Ma tante est gentille.",
   "answerTranslation": "My aunt is kind."
  }
 },
 "d12w1": {
  "blank": {
   "prompt": "Mes amis sont ___ et gentils.",
   "answer": "drôles",
   "translation": "My friends are funny and kind.",
   "gloss": "Mes amis = My friends | sont = are | ___ = funny | et gentils. = and kind."
  },
  "rewrite": {
   "task": "Replace « triste » with « drôle ».",
   "sentence": "C'est une histoire triste.",
   "translation": "It's a sad story.",
   "gloss": "C'est = It's | une histoire = a story | triste. = sad.",
   "answer": "C'est une histoire drôle.",
   "answerTranslation": "It's a funny story."
  }
 },
 "d12w2": {
  "blank": {
   "prompt": "Ton collègue est ___ avec tout le monde.",
   "answer": "sympa",
   "translation": "Your colleague is friendly with everyone.",
   "gloss": "Ton collègue = Your colleague | est = is | ___ = friendly | avec tout le monde. = with everyone."
  },
  "rewrite": {
   "task": "Answer the question using « sympa ».",
   "sentence": "Elle est comment, ta prof ?",
   "translation": "What's your teacher like?",
   "gloss": "Elle est comment, = What is she like, | ta prof ? = your teacher?",
   "answer": "Elle est sympa.",
   "answerTranslation": "She's nice."
  }
 },
 "d13w0": {
  "blank": {
   "prompt": "Nous ___ pour ne pas rater le bus.",
   "answer": "nous dépêchons",
   "translation": "We hurry so as not to miss the bus.",
   "gloss": "Nous = We | ___ = hurry | pour ne pas rater = so as not to miss | le bus. = the bus."
  },
  "rewrite": {
   "task": "Replace « marche » with the right form of « se dépêcher ».",
   "sentence": "Il marche pour aller à l'école.",
   "translation": "He walks to go to school.",
   "gloss": "Il marche = He walks | pour aller = to go | à l'école. = to school.",
   "answer": "Il se dépêche pour aller à l'école.",
   "answerTranslation": "He hurries to go to school."
  }
 },
 "d13w1": {
  "blank": {
   "prompt": "Après le travail, tu ___ un peu ?",
   "answer": "te reposes",
   "translation": "After work, do you rest a little?",
   "gloss": "Après le travail, = After work, | tu = you | ___ = rest | un peu ? = a little?"
  },
  "rewrite": {
   "task": "Replace « travaille » with the right form of « se reposer ».",
   "sentence": "Ma mère travaille l'après-midi.",
   "translation": "My mother works in the afternoon.",
   "gloss": "Ma mère = My mother | travaille = works | l'après-midi. = in the afternoon.",
   "answer": "Ma mère se repose l'après-midi.",
   "answerTranslation": "My mother rests in the afternoon."
  }
 },
 "d13w2": {
  "blank": {
   "prompt": "Les enfants ___ avant le petit-déjeuner.",
   "answer": "s'habillent",
   "translation": "The children get dressed before breakfast.",
   "gloss": "Les enfants = The children | ___ = get dressed | avant le petit-déjeuner. = before breakfast."
  },
  "rewrite": {
   "task": "Replace « te lèves » with the right form of « s'habiller ».",
   "sentence": "Tu te lèves à sept heures.",
   "translation": "You get up at seven o'clock.",
   "gloss": "Tu te lèves = You get up | à sept heures. = at seven o'clock.",
   "answer": "Tu t'habilles à sept heures.",
   "answerTranslation": "You get dressed at seven o'clock."
  }
 },
 "d14w0": {
  "blank": {
   "prompt": "___, ce restaurant est trop cher.",
   "answer": "À mon avis",
   "translation": "In my opinion, this restaurant is too expensive.",
   "gloss": "___ = In my opinion, | ce restaurant = this restaurant | est trop cher. = is too expensive."
  },
  "rewrite": {
   "task": "Add « à mon avis » at the start.",
   "sentence": "Il va pleuvoir.",
   "translation": "It's going to rain.",
   "gloss": "Il va = It's going | pleuvoir. = to rain.",
   "answer": "À mon avis, il va pleuvoir.",
   "answerTranslation": "In my opinion, it's going to rain."
  }
 },
 "d14w1": {
  "blank": {
   "prompt": "___, je viens avec toi.",
   "answer": "D'accord",
   "translation": "OK, I'm coming with you.",
   "gloss": "___ = OK, | je viens = I'm coming | avec toi. = with you."
  },
  "rewrite": {
   "task": "Say you agree: replace « contre » with « d'accord avec ».",
   "sentence": "Je suis contre cette idée.",
   "translation": "I am against this idea.",
   "gloss": "Je suis = I am | contre = against | cette idée. = this idea.",
   "answer": "Je suis d'accord avec cette idée.",
   "answerTranslation": "I agree with this idea."
  }
 },
 "d14w2": {
  "blank": {
   "prompt": "Il fait beau, ___ je reste à la maison.",
   "answer": "pourtant",
   "translation": "The weather is nice, yet I'm staying at home.",
   "gloss": "Il fait beau, = The weather is nice, | ___ = yet | je reste = I'm staying | à la maison. = at home."
  },
  "rewrite": {
   "task": "Join the two sentences with « pourtant ».",
   "sentence": "Elle est fatiguée. Elle travaille encore.",
   "translation": "She is tired. She is still working.",
   "gloss": "Elle est fatiguée. = She is tired. | Elle travaille = She is working | encore. = still.",
   "answer": "Elle est fatiguée, pourtant elle travaille encore.",
   "answerTranslation": "She is tired, yet she is still working."
  }
 },
 "d15w0": {
  "blank": {
   "prompt": "La lecture est mon ___ préféré.",
   "answer": "loisir",
   "translation": "Reading is my favourite hobby.",
   "gloss": "La lecture = Reading | est = is | mon = my | ___ = hobby | préféré. = favourite."
  },
  "rewrite": {
   "task": "Replace « mon sport » with « mon loisir ».",
   "sentence": "Le tennis est mon sport préféré.",
   "translation": "Tennis is my favourite sport.",
   "gloss": "Le tennis = Tennis | est = is | mon sport = my sport | préféré. = favourite.",
   "answer": "Le tennis est mon loisir préféré.",
   "answerTranslation": "Tennis is my favourite hobby."
  }
 },
 "d15w1": {
  "blank": {
   "prompt": "Samedi, nous faisons une ___ dans la forêt.",
   "answer": "randonnée",
   "translation": "On Saturday, we are going on a hike in the forest.",
   "gloss": "Samedi, = On Saturday, | nous faisons = we are going on | une = a | ___ = hike | dans la forêt. = in the forest."
  },
  "rewrite": {
   "task": "Replace « du vélo » with « de la randonnée ».",
   "sentence": "J'aime faire du vélo.",
   "translation": "I like cycling.",
   "gloss": "J'aime = I like | faire du vélo. = cycling.",
   "answer": "J'aime faire de la randonnée.",
   "answerTranslation": "I like hiking."
  }
 },
 "d15w2": {
  "blank": {
   "prompt": "La prochaine ___ est à dix-huit heures.",
   "answer": "séance",
   "translation": "The next showing is at six p.m.",
   "gloss": "La prochaine = The next | ___ = showing | est = is | à dix-huit heures. = at six p.m."
  },
  "rewrite": {
   "task": "Replace « le film » with « la séance ».",
   "sentence": "Le film finit à vingt-deux heures.",
   "translation": "The film ends at ten p.m.",
   "gloss": "Le film = The film | finit = ends | à vingt-deux heures. = at ten p.m.",
   "answer": "La séance finit à vingt-deux heures.",
   "answerTranslation": "The showing ends at ten p.m."
  }
 },
 "d16w0": {
  "blank": {
   "prompt": "Je paie le ___ au début du mois.",
   "answer": "loyer",
   "translation": "I pay the rent at the beginning of the month.",
   "gloss": "Je paie = I pay | le = the | ___ = rent | au début du mois. = at the beginning of the month."
  },
  "rewrite": {
   "task": "Replace « l'électricité » with « le loyer ».",
   "sentence": "L'électricité coûte cher.",
   "translation": "Electricity is expensive.",
   "gloss": "L'électricité = Electricity | coûte cher. = is expensive.",
   "answer": "Le loyer coûte cher.",
   "answerTranslation": "The rent is expensive."
  }
 },
 "d16w1": {
  "blank": {
   "prompt": "Mes parents ___ à la campagne.",
   "answer": "déménagent",
   "translation": "My parents are moving to the countryside.",
   "gloss": "Mes parents = My parents | ___ = are moving | à la campagne. = to the countryside."
  },
  "rewrite": {
   "task": "Replace « habite » with the right form of « déménager ».",
   "sentence": "Ma cousine habite à Paris.",
   "translation": "My cousin lives in Paris.",
   "gloss": "Ma cousine = My cousin | habite = lives | à Paris. = in Paris.",
   "answer": "Ma cousine déménage à Paris.",
   "answerTranslation": "My cousin is moving to Paris."
  }
 },
 "d16w2": {
  "blank": {
   "prompt": "Notre ___ a deux chambres.",
   "answer": "appartement",
   "translation": "Our flat has two bedrooms.",
   "gloss": "Notre = Our | ___ = flat | a deux chambres. = has two bedrooms."
  },
  "rewrite": {
   "task": "Replace « la maison » with « l'appartement » and make the adjectives agree.",
   "sentence": "La maison est petite mais jolie.",
   "translation": "The house is small but pretty.",
   "gloss": "La maison = The house | est petite = is small | mais jolie. = but pretty.",
   "answer": "L'appartement est petit mais joli.",
   "answerTranslation": "The flat is small but pretty."
  }
 },
 "d17w0": {
  "blank": {
   "prompt": "Ce ___ est délicieux !",
   "answer": "plat",
   "translation": "This dish is delicious!",
   "gloss": "Ce = This | ___ = dish | est délicieux ! = is delicious!"
  },
  "rewrite": {
   "task": "Replace « la soupe » with « le plat » and make the adjective agree.",
   "sentence": "La soupe est froide.",
   "translation": "The soup is cold.",
   "gloss": "La soupe = The soup | est froide. = is cold.",
   "answer": "Le plat est froid.",
   "answerTranslation": "The dish is cold."
  }
 },
 "d17w1": {
  "blank": {
   "prompt": "Nous demandons ___ au serveur.",
   "answer": "l'addition",
   "translation": "We ask the waiter for the bill.",
   "gloss": "Nous demandons = We ask for | ___ = the bill | au serveur. = from the waiter."
  },
  "rewrite": {
   "task": "Replace « le menu » with « l'addition ».",
   "sentence": "Vous pouvez apporter le menu, s'il vous plaît ?",
   "translation": "Can you bring the menu, please?",
   "gloss": "Vous pouvez = Can you | apporter = bring | le menu, = the menu, | s'il vous plaît ? = please?",
   "answer": "Vous pouvez apporter l'addition, s'il vous plaît ?",
   "answerTranslation": "Can you bring the bill, please?"
  }
 },
 "d17w2": {
  "blank": {
   "prompt": "Je voudrais ___ une chambre pour ce soir.",
   "answer": "réserver",
   "translation": "I would like to book a room for tonight.",
   "gloss": "Je voudrais = I would like | ___ = to book | une chambre = a room | pour ce soir. = for tonight."
  },
  "rewrite": {
   "task": "Replace « achète » with the right form of « réserver ».",
   "sentence": "Il achète deux billets de train.",
   "translation": "He buys two train tickets.",
   "gloss": "Il achète = He buys | deux billets = two tickets | de train. = train (tickets).",
   "answer": "Il réserve deux billets de train.",
   "answerTranslation": "He books two train tickets."
  }
 },
 "d18w0": {
  "blank": {
   "prompt": "Après le sport, elle ___ aux jambes.",
   "answer": "a mal",
   "translation": "After sport, her legs hurt.",
   "gloss": "Après le sport, = After sport, | elle = she | ___ = has a pain | aux jambes. = in the legs."
  },
  "rewrite": {
   "task": "Answer the question with « avoir mal à » and « la gorge ».",
   "sentence": "Qu'est-ce que tu as ?",
   "translation": "What's wrong with you?",
   "gloss": "Qu'est-ce que = What | tu as ? = is wrong with you?",
   "answer": "J'ai mal à la gorge.",
   "answerTranslation": "I have a sore throat."
  }
 },
 "d18w1": {
  "blank": {
   "prompt": "Je vais à la ___ pour acheter de l'aspirine.",
   "answer": "pharmacie",
   "translation": "I'm going to the pharmacy to buy some aspirin.",
   "gloss": "Je vais = I'm going | à la = to the | ___ = pharmacy | pour acheter = to buy | de l'aspirine. = some aspirin."
  },
  "rewrite": {
   "task": "Replace « la boulangerie » with « la pharmacie ».",
   "sentence": "La boulangerie est fermée le lundi.",
   "translation": "The bakery is closed on Mondays.",
   "gloss": "La boulangerie = The bakery | est fermée = is closed | le lundi. = on Mondays.",
   "answer": "La pharmacie est fermée le lundi.",
   "answerTranslation": "The pharmacy is closed on Mondays."
  }
 },
 "d18w2": {
  "blank": {
   "prompt": "Tu ___ bien ce matin ?",
   "answer": "te sens",
   "translation": "Do you feel well this morning?",
   "gloss": "Tu = You | ___ = feel | bien = well | ce matin ? = this morning?"
  },
  "rewrite": {
   "task": "Replace « est » with the right form of « se sentir ».",
   "sentence": "Elle est fatiguée.",
   "translation": "She is tired.",
   "gloss": "Elle est = She is | fatiguée. = tired.",
   "answer": "Elle se sent fatiguée.",
   "answerTranslation": "She feels tired."
  }
 },
 "d19w0": {
  "blank": {
   "prompt": "Je regarde la ___ avant de partir.",
   "answer": "météo",
   "translation": "I check the weather forecast before leaving.",
   "gloss": "Je regarde = I check | la = the | ___ = weather forecast | avant de partir. = before leaving."
  },
  "rewrite": {
   "task": "Add « selon la météo » at the start.",
   "sentence": "Il va neiger demain.",
   "translation": "It's going to snow tomorrow.",
   "gloss": "Il va neiger = It's going to snow | demain. = tomorrow.",
   "answer": "Selon la météo, il va neiger demain.",
   "answerTranslation": "According to the weather forecast, it's going to snow tomorrow."
  }
 },
 "d19w1": {
  "blank": {
   "prompt": "En hiver, ___ à Montréal.",
   "answer": "il fait froid",
   "translation": "In winter, it's cold in Montreal.",
   "gloss": "En hiver, = In winter, | ___ = it's cold | à Montréal. = in Montreal."
  },
  "rewrite": {
   "task": "Say the opposite: replace « il fait chaud » with « il fait froid ».",
   "sentence": "Il fait chaud dans la cuisine.",
   "translation": "It's hot in the kitchen.",
   "gloss": "Il fait chaud = It's hot | dans la cuisine. = in the kitchen.",
   "answer": "Il fait froid dans la cuisine.",
   "answerTranslation": "It's cold in the kitchen."
  }
 },
 "d19w2": {
  "blank": {
   "prompt": "Ouvre la fenêtre, ___ ici !",
   "answer": "il fait chaud",
   "translation": "Open the window, it's hot in here!",
   "gloss": "Ouvre la fenêtre, = Open the window, | ___ = it's hot | ici ! = in here!"
  },
  "rewrite": {
   "task": "Replace « il pleut beaucoup » with « il fait très chaud ».",
   "sentence": "Dans le sud, il pleut beaucoup.",
   "translation": "In the south, it rains a lot.",
   "gloss": "Dans le sud, = In the south, | il pleut = it rains | beaucoup. = a lot.",
   "answer": "Dans le sud, il fait très chaud.",
   "answerTranslation": "In the south, it's very hot."
  }
 },
 "d20w0": {
  "blank": {
   "prompt": "Mon ___ est dans mon sac.",
   "answer": "portable",
   "translation": "My mobile phone is in my bag.",
   "gloss": "Mon = My | ___ = mobile phone | est = is | dans mon sac. = in my bag."
  },
  "rewrite": {
   "task": "Replace « téléphone » with « portable ».",
   "sentence": "Je cherche mon téléphone.",
   "translation": "I'm looking for my phone.",
   "gloss": "Je cherche = I'm looking for | mon téléphone. = my phone.",
   "answer": "Je cherche mon portable.",
   "answerTranslation": "I'm looking for my mobile phone."
  }
 },
 "d20w1": {
  "blank": {
   "prompt": "J'___ une carte à ma grand-mère.",
   "answer": "envoie",
   "translation": "I'm sending a card to my grandmother.",
   "gloss": "J' = I | ___ = am sending | une carte = a card | à ma grand-mère. = to my grandmother."
  },
  "rewrite": {
   "task": "Replace « écris » with the right form of « envoyer ».",
   "sentence": "J'écris une lettre à Paul.",
   "translation": "I'm writing a letter to Paul.",
   "gloss": "J'écris = I'm writing | une lettre = a letter | à Paul. = to Paul.",
   "answer": "J'envoie une lettre à Paul.",
   "answerTranslation": "I'm sending a letter to Paul."
  }
 },
 "d20w2": {
  "blank": {
   "prompt": "Nous ___ le médecin demain.",
   "answer": "appelons",
   "translation": "We are calling the doctor tomorrow.",
   "gloss": "Nous = We | ___ = are calling | le médecin = the doctor | demain. = tomorrow."
  },
  "rewrite": {
   "task": "Replace « parle à » with the right form of « appeler ».",
   "sentence": "Je parle à ma mère tous les dimanches.",
   "translation": "I talk to my mother every Sunday.",
   "gloss": "Je parle à = I talk to | ma mère = my mother | tous les dimanches. = every Sunday.",
   "answer": "J'appelle ma mère tous les dimanches.",
   "answerTranslation": "I call my mother every Sunday."
  }
 },
 "d21w0": {
  "blank": {
   "prompt": "Les enfants ___ leurs jouets.",
   "answer": "rangent",
   "translation": "The children put away their toys.",
   "gloss": "Les enfants = The children | ___ = put away | leurs jouets. = their toys."
  },
  "rewrite": {
   "task": "Replace « nettoie » with the right form of « ranger ».",
   "sentence": "Je nettoie mon bureau.",
   "translation": "I'm cleaning my desk.",
   "gloss": "Je nettoie = I'm cleaning | mon bureau. = my desk.",
   "answer": "Je range mon bureau.",
   "answerTranslation": "I'm tidying my desk."
  }
 },
 "d21w1": {
  "blank": {
   "prompt": "Mon frère fait le ___ aujourd'hui.",
   "answer": "ménage",
   "translation": "My brother is doing the housework today.",
   "gloss": "Mon frère = My brother | fait le = is doing the | ___ = housework | aujourd'hui. = today."
  },
  "rewrite": {
   "task": "Replace « les courses » with « le ménage ».",
   "sentence": "Nous faisons les courses ensemble.",
   "translation": "We do the shopping together.",
   "gloss": "Nous faisons = We do | les courses = the shopping | ensemble. = together.",
   "answer": "Nous faisons le ménage ensemble.",
   "answerTranslation": "We do the housework together."
  }
 },
 "d21w2": {
  "blank": {
   "prompt": "Après le dîner, je fais la ___ avec ma sœur.",
   "answer": "vaisselle",
   "translation": "After dinner, I do the dishes with my sister.",
   "gloss": "Après le dîner, = After dinner, | je fais la = I do the | ___ = dishes | avec ma sœur. = with my sister."
  },
  "rewrite": {
   "task": "Replace « la cuisine » with « la vaisselle ».",
   "sentence": "Mon père fait la cuisine.",
   "translation": "My father does the cooking.",
   "gloss": "Mon père = My father | fait = does | la cuisine. = the cooking.",
   "answer": "Mon père fait la vaisselle.",
   "answerTranslation": "My father does the dishes."
  }
 },
 "d22w0": {
  "blank": {
   "prompt": "Je me lave les mains ___ le repas.",
   "answer": "avant",
   "translation": "I wash my hands before the meal.",
   "gloss": "Je me lave = I wash | les mains = my hands | ___ = before | le repas. = the meal."
  },
  "rewrite": {
   "task": "Replace « après » with « avant ».",
   "sentence": "Je bois un café après le travail.",
   "translation": "I drink a coffee after work.",
   "gloss": "Je bois = I drink | un café = a coffee | après le travail. = after work.",
   "answer": "Je bois un café avant le travail.",
   "answerTranslation": "I drink a coffee before work."
  }
 },
 "d22w1": {
  "blank": {
   "prompt": "On va au parc ___ le déjeuner.",
   "answer": "après",
   "translation": "We're going to the park after lunch.",
   "gloss": "On va = We're going | au parc = to the park | ___ = after | le déjeuner. = lunch."
  },
  "rewrite": {
   "task": "Replace « avant » with « après ».",
   "sentence": "Je fais mes devoirs avant le dîner.",
   "translation": "I do my homework before dinner.",
   "gloss": "Je fais = I do | mes devoirs = my homework | avant le dîner. = before dinner.",
   "answer": "Je fais mes devoirs après le dîner.",
   "answerTranslation": "I do my homework after dinner."
  }
 },
 "d22w2": {
  "blank": {
   "prompt": "Il a plu ___ deux jours.",
   "answer": "pendant",
   "translation": "It rained for two days.",
   "gloss": "Il a plu = It rained | ___ = for | deux jours. = two days."
  },
  "rewrite": {
   "task": "Add « pendant les vacances » at the end.",
   "sentence": "Je lis beaucoup.",
   "translation": "I read a lot.",
   "gloss": "Je lis = I read | beaucoup. = a lot.",
   "answer": "Je lis beaucoup pendant les vacances.",
   "answerTranslation": "I read a lot during the holidays."
  }
 },
 "d23w0": {
  "blank": {
   "prompt": "J'___ la fenêtre, il fait chaud.",
   "answer": "ouvre",
   "translation": "I'm opening the window, it's hot.",
   "gloss": "J' = I | ___ = am opening | la fenêtre, = the window, | il fait chaud. = it's hot."
  },
  "rewrite": {
   "task": "Replace « ferme » with the right form of « ouvrir ».",
   "sentence": "Elle ferme la porte.",
   "translation": "She closes the door.",
   "gloss": "Elle ferme = She closes | la porte. = the door.",
   "answer": "Elle ouvre la porte.",
   "answerTranslation": "She opens the door."
  }
 },
 "d23w1": {
  "blank": {
   "prompt": "La boulangerie ___ à dix-neuf heures.",
   "answer": "ferme",
   "translation": "The bakery closes at 7 p.m.",
   "gloss": "La boulangerie = The bakery | ___ = closes | à dix-neuf heures. = at 7 p.m."
  },
  "rewrite": {
   "task": "Replace « ouvre » with the right form of « fermer ».",
   "sentence": "Il ouvre son livre.",
   "translation": "He opens his book.",
   "gloss": "Il ouvre = He opens | son livre. = his book.",
   "answer": "Il ferme son livre.",
   "answerTranslation": "He closes his book."
  }
 },
 "d23w2": {
  "blank": {
   "prompt": "Le soir, j'___ une bougie.",
   "answer": "allume",
   "translation": "In the evening, I light a candle.",
   "gloss": "Le soir, = In the evening, | j' = I | ___ = light | une bougie. = a candle."
  },
  "rewrite": {
   "task": "Replace « regarde » with the right form of « allumer ».",
   "sentence": "Je regarde la télé.",
   "translation": "I'm watching the TV.",
   "gloss": "Je regarde = I'm watching | la télé. = the TV.",
   "answer": "J'allume la télé.",
   "answerTranslation": "I'm switching on the TV."
  }
 },
 "d24w0": {
  "blank": {
   "prompt": "___ prendre un parapluie.",
   "answer": "Il vaut mieux",
   "translation": "It's better to take an umbrella.",
   "gloss": "___ = It's better to | prendre = take | un parapluie. = an umbrella."
  },
  "rewrite": {
   "task": "Start with « Il vaut mieux » and put the verb in the infinitive.",
   "sentence": "On mange des légumes.",
   "translation": "We eat vegetables.",
   "gloss": "On mange = We eat | des légumes. = vegetables.",
   "answer": "Il vaut mieux manger des légumes.",
   "answerTranslation": "It's better to eat vegetables."
  }
 },
 "d24w1": {
  "blank": {
   "prompt": "___ d'aller voir ce spectacle.",
   "answer": "Ça vaut le coup",
   "translation": "It's worth going to see this show.",
   "gloss": "___ = It's worth | d'aller voir = going to see | ce spectacle. = this show."
  },
  "rewrite": {
   "task": "Answer the question with « ça vaut le coup ».",
   "sentence": "Le marché du dimanche, c'est bien ?",
   "translation": "The Sunday market, is it good?",
   "gloss": "Le marché = The market | du dimanche, = on Sundays, | c'est bien ? = is it good?",
   "answer": "Oui, ça vaut le coup !",
   "answerTranslation": "Yes, it's worth it!"
  }
 },
 "d24w2": {
  "blank": {
   "prompt": "Le bus est parti ? ___, je vais marcher.",
   "answer": "Tant pis",
   "translation": "The bus has left? Never mind, I'll walk.",
   "gloss": "Le bus = The bus | est parti ? = has left? | ___ = Never mind, | je vais marcher. = I'll walk."
  },
  "rewrite": {
   "task": "Add « Tant pis » after the question.",
   "sentence": "Il pleut ? On reste ici.",
   "translation": "It's raining? We're staying here.",
   "gloss": "Il pleut ? = It's raining? | On reste = We're staying | ici. = here.",
   "answer": "Il pleut ? Tant pis, on reste ici.",
   "answerTranslation": "It's raining? Never mind, we're staying here."
  }
 },
 "d25w0": {
  "blank": {
   "prompt": "Ma ___ s'appelle Sophie.",
   "answer": "collègue",
   "translation": "My colleague is called Sophie.",
   "gloss": "Ma = My | ___ = colleague | s'appelle = is called | Sophie. = Sophie."
  },
  "rewrite": {
   "task": "Replace « amie » with « collègue ».",
   "sentence": "Je prends un café avec une amie.",
   "translation": "I'm having a coffee with a friend.",
   "gloss": "Je prends = I'm having | un café = a coffee | avec une amie. = with a friend.",
   "answer": "Je prends un café avec une collègue.",
   "answerTranslation": "I'm having a coffee with a colleague."
  }
 },
 "d25w1": {
  "blank": {
   "prompt": "À midi, j'ai une ___ d'une heure.",
   "answer": "pause",
   "translation": "At noon, I have a one-hour break.",
   "gloss": "À midi, = At noon, | j'ai une = I have a | ___ = break | d'une heure. = of one hour."
  },
  "rewrite": {
   "task": "Replace « je travaille » with « je fais une pause ».",
   "sentence": "Il est quinze heures, je travaille.",
   "translation": "It's 3 p.m., I'm working.",
   "gloss": "Il est quinze heures, = It's 3 p.m., | je travaille. = I'm working.",
   "answer": "Il est quinze heures, je fais une pause.",
   "answerTranslation": "It's 3 p.m., I'm taking a break."
  }
 },
 "d25w2": {
  "blank": {
   "prompt": "J'ai un jour de ___ demain.",
   "answer": "congé",
   "translation": "I have a day off tomorrow.",
   "gloss": "J'ai = I have | un jour de = a day | ___ = off | demain. = tomorrow."
  },
  "rewrite": {
   "task": "Replace « au bureau » with « en congé ».",
   "sentence": "Mon chef est au bureau cette semaine.",
   "translation": "My boss is at the office this week.",
   "gloss": "Mon chef = My boss | est = is | au bureau = at the office | cette semaine. = this week.",
   "answer": "Mon chef est en congé cette semaine.",
   "answerTranslation": "My boss is on leave this week."
  }
 },
 "d26w0": {
  "blank": {
   "prompt": "Nous ___ nos voisins à dîner.",
   "answer": "invitons",
   "translation": "We're inviting our neighbours to dinner.",
   "gloss": "Nous = We | ___ = are inviting | nos voisins = our neighbours | à dîner. = to dinner."
  },
  "rewrite": {
   "task": "Replace « appelles » with the right form of « inviter ».",
   "sentence": "Tu appelles Léa ce soir ?",
   "translation": "Are you calling Léa tonight?",
   "gloss": "Tu appelles = Are you calling | Léa = Léa | ce soir ? = tonight?",
   "answer": "Tu invites Léa ce soir ?",
   "answerTranslation": "Are you inviting Léa tonight?"
  }
 },
 "d26w1": {
  "blank": {
   "prompt": "Nous ___ Noël en famille.",
   "answer": "fêtons",
   "translation": "We celebrate Christmas with the family.",
   "gloss": "Nous = We | ___ = celebrate | Noël = Christmas | en famille. = with the family."
  },
  "rewrite": {
   "task": "Replace « préparons » with the right form of « fêter ».",
   "sentence": "Nous préparons l'anniversaire de Paul.",
   "translation": "We're preparing Paul's birthday.",
   "gloss": "Nous préparons = We're preparing | l'anniversaire = the birthday | de Paul. = of Paul.",
   "answer": "Nous fêtons l'anniversaire de Paul.",
   "answerTranslation": "We're celebrating Paul's birthday."
  }
 },
 "d26w2": {
  "blank": {
   "prompt": "Mon ___ est en mai.",
   "answer": "anniversaire",
   "translation": "My birthday is in May.",
   "gloss": "Mon = My | ___ = birthday | est = is | en mai. = in May."
  },
  "rewrite": {
   "task": "Replace « Le mariage » with « L'anniversaire ».",
   "sentence": "Le mariage de Julie est samedi.",
   "translation": "Julie's wedding is on Saturday.",
   "gloss": "Le mariage = The wedding | de Julie = of Julie | est samedi. = is on Saturday.",
   "answer": "L'anniversaire de Julie est samedi.",
   "answerTranslation": "Julie's birthday is on Saturday."
  }
 },
 "d27w0": {
  "blank": {
   "prompt": "Il est ___ midi.",
   "answer": "presque",
   "translation": "It's almost noon.",
   "gloss": "Il est = It's | ___ = almost | midi. = noon."
  },
  "rewrite": {
   "task": "Add « presque » after « est ».",
   "sentence": "Le repas est prêt.",
   "translation": "The meal is ready.",
   "gloss": "Le repas = The meal | est = is | prêt. = ready.",
   "answer": "Le repas est presque prêt.",
   "answerTranslation": "The meal is almost ready."
  }
 },
 "d27w1": {
  "blank": {
   "prompt": "Tu as ___ d'argent pour le cinéma ?",
   "answer": "assez",
   "translation": "Do you have enough money for the cinema?",
   "gloss": "Tu as = Do you have | ___ = enough | d'argent = money | pour le cinéma ? = for the cinema?"
  },
  "rewrite": {
   "task": "Add « assez » before « grand ».",
   "sentence": "Notre appartement est grand.",
   "translation": "Our flat is big.",
   "gloss": "Notre appartement = Our flat | est = is | grand. = big.",
   "answer": "Notre appartement est assez grand.",
   "answerTranslation": "Our flat is quite big."
  }
 },
 "d27w2": {
  "blank": {
   "prompt": "La soupe est ___ chaude.",
   "answer": "trop",
   "translation": "The soup is too hot.",
   "gloss": "La soupe = The soup | est = is | ___ = too | chaude. = hot."
  },
  "rewrite": {
   "task": "Add « trop » before « vite ».",
   "sentence": "Tu marches vite.",
   "translation": "You walk fast.",
   "gloss": "Tu marches = You walk | vite. = fast.",
   "answer": "Tu marches trop vite.",
   "answerTranslation": "You walk too fast."
  }
 },
 "d28w0": {
  "blank": {
   "prompt": "___, je ne suis pas libre ce soir.",
   "answer": "En fait",
   "translation": "Actually, I'm not free tonight.",
   "gloss": "___ = Actually, | je ne suis pas = I'm not | libre = free | ce soir. = tonight."
  },
  "rewrite": {
   "task": "Add « En fait » at the start.",
   "sentence": "Je n'aime pas le fromage.",
   "translation": "I don't like cheese.",
   "gloss": "Je n'aime pas = I don't like | le fromage. = cheese.",
   "answer": "En fait, je n'aime pas le fromage.",
   "answerTranslation": "Actually, I don't like cheese."
  }
 },
 "d28w1": {
  "blank": {
   "prompt": "___, tu viens dîner samedi ?",
   "answer": "Au fait",
   "translation": "By the way, are you coming to dinner on Saturday?",
   "gloss": "___ = By the way, | tu viens = are you coming | dîner = to dinner | samedi ? = on Saturday?"
  },
  "rewrite": {
   "task": "Add « Au fait » at the start.",
   "sentence": "Tu as les clés ?",
   "translation": "Do you have the keys?",
   "gloss": "Tu as = Do you have | les clés ? = the keys?",
   "answer": "Au fait, tu as les clés ?",
   "answerTranslation": "By the way, do you have the keys?"
  }
 },
 "d28w2": {
  "blank": {
   "prompt": "J'ai raté le train, ___ je suis en retard.",
   "answer": "du coup",
   "translation": "I missed the train, so I'm late.",
   "gloss": "J'ai raté = I missed | le train, = the train, | ___ = so | je suis en retard. = I'm late."
  },
  "rewrite": {
   "task": "Join the two sentences with « du coup ».",
   "sentence": "Le magasin est fermé. Je rentre à la maison.",
   "translation": "The shop is closed. I'm going back home.",
   "gloss": "Le magasin = The shop | est fermé. = is closed. | Je rentre = I'm going back | à la maison. = home.",
   "answer": "Le magasin est fermé, du coup je rentre à la maison.",
   "answerTranslation": "The shop is closed, so I'm going back home."
  }
 },
 "d29w0": {
  "blank": {
   "prompt": "On ___ du beau temps pour aller à la plage.",
   "answer": "profite",
   "translation": "We're making the most of the nice weather to go to the beach.",
   "gloss": "On = We | ___ = are making the most | du beau temps = of the nice weather | pour aller = to go | à la plage. = to the beach."
  },
  "rewrite": {
   "task": "Replace « aime » with the right form of « profiter de » (watch out: de + le = du).",
   "sentence": "J'aime le soleil.",
   "translation": "I like the sun.",
   "gloss": "J'aime = I like | le soleil. = the sun.",
   "answer": "Je profite du soleil.",
   "answerTranslation": "I'm enjoying the sun."
  }
 },
 "d29w1": {
  "blank": {
   "prompt": "Le dimanche, nous ___ au jardin.",
   "answer": "nous détendons",
   "translation": "On Sundays, we relax in the garden.",
   "gloss": "Le dimanche, = On Sundays, | nous = we | ___ = relax | au jardin. = in the garden."
  },
  "rewrite": {
   "task": "Replace « travaille » with the right form of « se détendre ».",
   "sentence": "Elle travaille après le dîner.",
   "translation": "She works after dinner.",
   "gloss": "Elle travaille = She works | après le dîner. = after dinner.",
   "answer": "Elle se détend après le dîner.",
   "answerTranslation": "She relaxes after dinner."
  }
 },
 "d29w2": {
  "blank": {
   "prompt": "Le ___ des enfants est important.",
   "answer": "bien-être",
   "translation": "Children's well-being is important.",
   "gloss": "Le = The | ___ = well-being | des enfants = of children | est important. = is important."
  },
  "rewrite": {
   "task": "Replace « ma santé » with « mon bien-être ».",
   "sentence": "Je pense à ma santé.",
   "translation": "I think about my health.",
   "gloss": "Je pense à = I think about | ma santé. = my health.",
   "answer": "Je pense à mon bien-être.",
   "answerTranslation": "I think about my well-being."
  }
 }
};

  // What the three words of each day have in common (shown next to "French").
  var THEMES = ["Adverbs of frequency: how often", "Verbs of memory and effort", "Saying what you want or need", "Common time adverbs: already, still, soon", "Short replies for everyday conversation", "Verbs for staying, waiting and going home", "People and places in your neighbourhood", "Shopping, prices and paying", "Being in a hurry, late or on time", "Adverbs of certainty: really, maybe, surely", "Getting around by train and metro", "Verbs for sharing, lending and borrowing", "Adjectives to describe people", "Reflexive verbs of your daily routine", "Giving your opinion in a conversation", "Free time and hobbies", "Renting and moving home", "Eating out at a restaurant", "Talking about pain and how you feel", "Talking about the weather", "Phones and staying in touch", "Housework and tidying up", "Prepositions of time: before, after, during", "Everyday action verbs: open, close, switch on", "Set phrases for advice and reactions", "Words for the workplace", "Invitations and celebrations", "Adverbs of degree: almost, enough, too much", "Spoken connectors: actually, by the way, so", "Rest, relaxation and well-being"];

  // A short tag for each day, used when swapped words mix two themes ("Everyday adverbs: time & certainty").
  var TAGS = ["frequency", "memory & effort", "wants & needs", "time", "quick replies", "staying & going", "the neighbourhood", "shopping", "being on time", "certainty", "transport", "sharing", "describing people", "daily routine", "opinions", "hobbies", "home", "the restaurant", "health", "the weather", "phones", "housework", "time order", "daily actions", "set phrases", "work", "celebrations", "degree", "conversation", "well-being"];

  var days = window.CONTENT.language.fr.levels.beginner;
  days.forEach(function (d, i) {
    d.theme = THEMES[i]; d.tag = TAGS[i];
    d.words.forEach(function (w, j) { w.id = "d" + i + "w" + j; if (PRACTICE[w.id]) w.practice = PRACTICE[w.id]; });
  });
})();
