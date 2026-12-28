export const courseDeepening = {
  alphabet: {
    sections: [
      {
        title: 'Groupes vocaliques',
        paragraphs: [
          'Les lettres ю et я représentent souvent les sons de « you » et « ya » selon leur position dans le mot.',
          'Reconnaître ces groupes aide à lire plus rapidement sans épeler chaque lettre.'
        ],
        examples: [
          { bulgarian: 'юг', french: 'sud' },
          { bulgarian: 'ягода', french: 'fraise' },
          { bulgarian: 'йога', french: 'yoga' }
        ],
        tip: 'Entraînez-vous sur des mots complets, pas sur des lettres isolées.'
      },
      {
        title: 'Lire une phrase courte',
        paragraphs: [
          'Lisez d’abord la phrase entière pour comprendre son rythme, puis reprenez les mots un par un.',
          'Les salutations sont idéales pour relier lecture, écoute et mémorisation.'
        ],
        examples: [
          { bulgarian: 'Добро утро!', french: 'Bonjour !' },
          { bulgarian: 'Аз съм Анна.', french: 'Je m’appelle Anna.' },
          { bulgarian: 'Лека нощ!', french: 'Bonne nuit !' }
        ],
        tip: 'Ne vous arrêtez pas à chaque lettre : visez d’abord le sens global.'
      },
      {
        title: 'Erreurs de prononciation fréquentes',
        paragraphs: [
          'Les apprenants français confondent souvent Ъ avec un « a » long et omitent l’adoucissement de Ь.',
          'Prononcez lentement les mots avec ces lettres et comparez avec la synthèse vocale.'
        ],
        examples: [
          { bulgarian: 'мляко', french: 'lait' },
          { bulgarian: 'хлябът', french: 'le pain' },
          { bulgarian: 'книгите', french: 'les livres' }
        ],
        tip: 'Corrigez un son à la fois plutôt que de refaire toute la phrase.'
      },
      {
        title: 'Synthèse : lire et écouter',
        paragraphs: [
          'Choisissez trois expressions et alternez lecture silencieuse, écoute et répétition à voix haute.',
          'Cette routine courte renforce à la fois la reconnaissance visuelle et la prononciation.'
        ],
        examples: [
          { bulgarian: 'Здравейте', french: 'Bonjour' },
          { bulgarian: 'Довиждане', french: 'Au revoir' },
          { bulgarian: 'Благодаря', french: 'Merci' }
        ],
        tip: 'Notez les expressions que vous réussissez sans regarder la traduction.'
      }
    ],
    dialogue: {
      title: 'Se présenter',
      lines: [
        { bulgarian: 'Здравейте!', french: 'Bonjour !' },
        { bulgarian: 'Как се казвате?', french: 'Comment vous appelez-vous ?' },
        { bulgarian: 'Аз съм Анна.', french: 'Je m’appelle Anna.' },
        { bulgarian: 'Много ми е приятно.', french: 'Enchanté(e).' },
        { bulgarian: 'Довиждане!', french: 'Au revoir !' }
      ]
    },
    practice: [
      { prompt: 'Comment dit-on « Bonjour » en bulgare ?', answer: 'Здравейте', explanation: 'Forme courante de salutation.' },
      { prompt: 'Comment demande-t-on son nom ?', answer: 'Как се казвате?', explanation: 'Littéralement : comment vous appelez-vous ?' },
      { prompt: 'Comment dit-on « Au revoir » ?', answer: 'Довиждане', explanation: 'Forme de politesse pour quitter quelqu’un.' }
    ]
  },
  'nouns-articles': {
    sections: [
      {
        title: 'Pronoms possessifs',
        paragraphs: [
          'Le possessif s’accorde avec le nom possédé. Les formes моят, моята et моето correspondent à « mon » selon le genre.',
          'Apprenez le possessif avec le nom pour éviter les accords approximatifs.'
        ],
        examples: [
          { bulgarian: 'моята книга', french: 'mon livre' },
          { bulgarian: 'моят хляб', french: 'mon pain' },
          { bulgarian: 'моето мляко', french: 'mon lait' }
        ],
        tip: 'Le genre du possessif suit celui du nom, pas celui de la personne.'
      },
      {
        title: 'Pluriel avec adjectif',
        paragraphs: [
          'Au pluriel défini, le nom et l’adjectif peuvent tous deux changer de terminaison.',
          'Observez le groupe entier avant de choisir la forme.'
        ],
        examples: [
          { bulgarian: 'добрите книги', french: 'les bons livres' },
          { bulgarian: 'хубавите ябълки', french: 'les belles pommes' },
          { bulgarian: 'новите деца', french: 'les enfants nouveaux' }
        ],
        tip: 'Ne traduisez pas l’adjectif sans vérifier son accord au pluriel.'
      },
      {
        title: 'Genre et article en contexte',
        paragraphs: [
          'L’article défini aide à identifier le genre dans une phrase complète.',
          'Les adjectifs et les verbes fournissent des indices supplémentaires.'
        ],
        examples: [
          { bulgarian: 'хлябът е пресен.', french: 'Le pain est frais.' },
          { bulgarian: 'книгата е интересна.', french: 'Le livre est intéressant.' },
          { bulgarian: 'млякото е студено.', french: 'Le lait est froid.' }
        ],
        tip: 'Lisez la phrase entière pour confirmer le genre.'
      },
      {
        title: 'Synthèse : désigner un objet',
        paragraphs: [
          'Pour présenter un objet, utilisez Това е + nom. L’article indéfini n’est pas toujours nécessaire.',
          'Répétez les exemples en changeant le nom et en observant le genre.'
        ],
        examples: [
          { bulgarian: 'Това е книга.', french: 'C’est un livre.' },
          { bulgarian: 'Това е хляб.', french: 'C’est du pain.' },
          { bulgarian: 'Това е мляко.', french: 'C’est du lait.' }
        ],
        tip: 'Commencez par des phrases simples avant d’ajouter les articles définis.'
      }
    ],
    dialogue: {
      title: 'Au marché',
      lines: [
        { bulgarian: 'Искам хляб, моля.', french: 'Je veux du pain, s’il vous plaît.' },
        { bulgarian: 'Имате ли мляко?', french: 'Avez-vous du lait ?' },
        { bulgarian: 'Дайте ми килограм ябълки.', french: 'Donnez-moi un kilo de pommes.' },
        { bulgarian: 'Колко струва?', french: 'Combien ça coûte ?' },
        { bulgarian: 'Ето сметката.', french: 'Voici l’addition.' }
      ]
    },
    practice: [
      { prompt: 'Comment dit-on « le pain » avec l’article défini ?', answer: 'хлябът', explanation: 'L’article masculin est suffixe.' },
      { prompt: 'Comment dit-on « les livres » ?', answer: 'книгите', explanation: 'Pluriel défini de книга.' },
      { prompt: 'Comment demande-t-on le prix ?', answer: 'Колко струва?', explanation: 'Expression utile dans un magasin ou un restaurant.' }
    ]
  },
  'present-tense': {
    sections: [
      {
        title: 'Verbes de mouvement',
        paragraphs: [
          'Les verbes отивам, идвам et ходя expriment des mouvements différents : aller, venir et aller à pied.',
          'Leur conjugaison au présent doit être apprise avec les pronoms.'
        ],
        examples: [
          { bulgarian: 'аз отивам', french: 'je vais' },
          { bulgarian: 'ти идваш', french: 'tu viens' },
          { bulgarian: 'той ходи', french: 'il marche / il va à pied' }
        ],
        tip: 'Ne les utilisez pas comme de simples synonymes dans tous les contextes.'
      },
      {
        title: 'Verbes réflexifs',
        paragraphs: [
          'Les verbes réflexifs utilisent souvent le pronom се avant la forme conjuguée.',
          'Les routines quotidiennes sont un excellent contexte pour les mémoriser.'
        ],
        examples: [
          { bulgarian: 'аз се събуждам', french: 'je me réveille' },
          { bulgarian: 'ти се миеш', french: 'tu te laves' },
          { bulgarian: 'той се облича', french: 'il s’habille' }
        ],
        tip: 'Placez se devant le verbe conjugué, pas après le pronom sujet.'
      },
      {
        title: 'Adverbes de fréquence',
        paragraphs: [
          'Винаги, често, понякога et никога indiquent la fréquence d’une action.',
          'Ils se placent généralement avant le verbe.'
        ],
        examples: [
          { bulgarian: 'Аз винаги чета.', french: 'Je lis toujours.' },
          { bulgarian: 'Той често работи.', french: 'Il travaille souvent.' },
          { bulgarian: 'Ние понякога пътуваме.', french: 'Nous voyageons parfois.' }
        ],
        tip: 'Associez chaque adverbe à une phrase personnelle.'
      },
      {
        title: 'Synthèse : raconter sa routine',
        paragraphs: [
          'Combinez un moment de la journée, un verbe et une action pour créer une phrase complète.',
          'Parlez de votre journée en trois phrases courtes.'
        ],
        examples: [
          { bulgarian: 'Станвам рано.', french: 'Je me lève tôt.' },
          { bulgarian: 'Работя у дома.', french: 'Je travaille à la maison.' },
          { bulgarian: 'Вечерта чета.', french: 'Le soir, je lis.' }
        ],
        tip: 'Utilisez les verbes déjà connus pour construire vos propres phrases.'
      }
    ],
    dialogue: {
      title: 'Ma journée',
      lines: [
        { bulgarian: 'Станвам в седем часа.', french: 'Je me lève à sept heures.' },
        { bulgarian: 'Мия се и се обличам.', french: 'Je me lave et je m’habille.' },
        { bulgarian: 'Работя до обед.', french: 'Je travaille jusqu’à midi.' },
        { bulgarian: 'Вечерта почивам.', french: 'Le soir, je me repose.' },
        { bulgarian: 'После чета книга.', french: 'Ensuite, je lis un livre.' }
      ]
    },
    practice: [
      { prompt: 'Conjuguez работя avec ти.', answer: 'ти работиш', explanation: 'Deuxième personne du singulier.' },
      { prompt: 'Formez la négation de аз работя.', answer: 'аз не работя', explanation: 'не précède le verbe conjugué.' },
      { prompt: 'Donnez la forme de politesse avec Вие.', answer: 'Вие работите', explanation: 'Deuxième personne du pluriel.' }
    ]
  },
  'sentence-structure': {
    sections: [
      {
        title: 'Possession et pronoms possessifs',
        paragraphs: [
          'Les possessifs s’accordent avec le nom possédé : моят, моята, моето au singulier et нашият, нашата, нашето pour « notre ».',
          'Le possessif peut être suivi d’un article défini.'
        ],
        examples: [
          { bulgarian: 'Това е моята книга.', french: 'C’est mon livre.' },
          { bulgarian: 'Това е нашият дом.', french: 'C’est notre maison.' },
          { bulgarian: 'Това е тяхната кола.', french: 'C’est leur voiture.' }
        ],
        tip: 'Identifiez le genre du nom avant de choisir le possessif.'
      },
      {
        title: 'Comparaisons simples',
        paragraphs: [
          'По- devant un adjectif forme souvent un comparatif. От peut introduire l’élément de comparaison.',
          'Le superlatif utilise souvent най-.'
        ],
        examples: [
          { bulgarian: 'Този филм е по-интересен.', french: 'Ce film est plus intéressant.' },
          { bulgarian: 'Тя е по-висока от мен.', french: 'Elle est plus grande que moi.' },
          { bulgarian: 'Той е най-добър.', french: 'Il est le meilleur.' }
        ],
        tip: 'Repérez le préfixe avant de traduire toute la phrase.'
      },
      {
        title: 'Questions avec quand, pourquoi et avec qui',
        paragraphs: [
          'Кога sert à poser la question du temps, защо celle de la raison et с кого celle de la compagnie.',
          'Ces pronoms interrogatifs ouvrent généralement la question.'
        ],
        examples: [
          { bulgarian: 'Кога тръгваш?', french: 'Quand pars-tu ?' },
          { bulgarian: 'Защо учиш булгарски?', french: 'Pourquoi apprends-tu le bulgare ?' },
          { bulgarian: 'С кого отиваш?', french: 'Avec qui vas-tu ?' }
        ],
        tip: 'Gardez le verbe conjugué après le pronom interrogatif.'
      },
      {
        title: 'Synthèse : construire un message',
        paragraphs: [
          'Un message simple peut contenir une salutation, une question et une réponse.',
          'Assemblez les éléments dans cet ordre pour gagner en fluidité.'
        ],
        examples: [
          { bulgarian: 'Здравей!', french: 'Salut !' },
          { bulgarian: 'Как си?', french: 'Comment vas-tu ?' },
          { bulgarian: 'Добре съм, благодаря!', french: 'Je vais bien, merci !' }
        ],
        tip: 'Écrivez puis lisez à voix haute votre propre mini-message.'
      }
    ],
    dialogue: {
      title: 'Un message entre amis',
      lines: [
        { bulgarian: 'Здравей, Иван!', french: 'Salut Ivan !' },
        { bulgarian: 'Как си?', french: 'Comment vas-tu ?' },
        { bulgarian: 'Добре съм, благодаря!', french: 'Je vais bien, merci !' },
        { bulgarian: 'А ти?', french: 'Et toi ?' },
        { bulgarian: 'Ще се видим утре.', french: 'On se verra demain.' }
      ]
    },
    practice: [
      { prompt: 'Transformez Аз разбирам en phrase négative.', answer: 'Аз не разбирам', explanation: 'Placez не avant le verbe.' },
      { prompt: 'Formez une question avec къде.', answer: 'Къде е гарата?', explanation: 'Къде signifie « où ».' },
      { prompt: 'Complétez : Je vais bien, merci.', answer: 'Добре съм, благодаря!', explanation: 'Réponse courante à Как си?.' }
    ]
  },
  'cases-prepositions': {
    sections: [
      {
        title: 'Cases avec les noms communs',
        paragraphs: [
          'La préposition change la forme du nom ou du groupe nominal. Observez le nom avec sa préposition.',
          'Les exemples avec град montrent la différence entre lieu, direction et origine.'
        ],
        examples: [
          { bulgarian: 'в града', french: 'dans la ville' },
          { bulgarian: 'към града', french: 'vers la ville' },
          { bulgarian: 'от града', french: 'de la ville' }
        ],
        tip: 'Apprenez le groupe préposition + nom comme une unité.'
      },
      {
        title: 'Prépositions avec les verbes',
        paragraphs: [
          'Certains verbes appellent une préposition particulière : помагам на, чакам за et говоря с.',
          'Mémorisez le verbe avec sa préposition et son complément.'
        ],
        examples: [
          { bulgarian: 'помагам на приятел', french: 'j’aide un ami' },
          { bulgarian: 'чакам за автобус', french: 'j’attends un bus' },
          { bulgarian: 'говоря с приятел', french: 'je parle avec un ami' }
        ],
        tip: 'Ne choisissez pas la préposition uniquement d’après le français.'
      },
      {
        title: 'Cases avec les pronoms',
        paragraphs: [
          'Les pronoms objets peuvent prendre des formes différentes selon leur fonction.',
          'Les formes complètes sont fréquentes après certaines prépositions, tandis que les pronoms courts sont courants avec le verbe.'
        ],
        examples: [
          { bulgarian: 'Аз видях него.', french: 'Je l’ai vu (masculin).' },
          { bulgarian: 'Тя видя мен.', french: 'Elle m’a vu.' },
          { bulgarian: 'Той ми даде книга.', french: 'Il m’a donné un livre.' }
        ],
        tip: 'Apprenez les pronoms dans des phrases plutôt que comme une liste.'
      },
      {
        title: 'Synthèse : se déplacer en ville',
        paragraphs: [
          'Pour dire votre destination, votre lieu ou votre origine, choisissez la préposition adaptée au contexte.',
          'Comparez les trois phrases avant de les réutiliser.'
        ],
        examples: [
          { bulgarian: 'Отивам към гарата.', french: 'Je vais vers la gare.' },
          { bulgarian: 'Седя на гарата.', french: 'Je suis à la gare.' },
          { bulgarian: 'Тръгвам от гарата.', french: 'Je pars de la gare.' }
        ],
        tip: 'Entourez la préposition dans chaque phrase pour comparer son sens.'
      }
    ],
    dialogue: {
      title: 'À la gare',
      lines: [
        { bulgarian: 'Къде е перонът?', french: 'Où est le quai ?' },
        { bulgarian: 'Влакът тръгва в десет часа.', french: 'Le train part à dix heures.' },
        { bulgarian: 'Имам билет до Варна.', french: 'J’ai un billet pour Varna.' },
        { bulgarian: 'Къде да сменя влака?', french: 'Où dois-je changer de train ?' },
        { bulgarian: 'Благодаря ви!', french: 'Merci !' }
      ]
    },
    practice: [
      { prompt: 'Complétez avec la préposition de direction : към ______.', answer: 'към гарата', explanation: 'Vers la gare.' },
      { prompt: 'Comment demande-t-on le quai ?', answer: 'Къде е перонът?', explanation: 'перон = quai.' },
      { prompt: 'Comment dit-on « J’ai un billet pour Varna » ?', answer: 'Имам билет до Варна.', explanation: 'До introduit la destination.' }
    ]
  },
  'past-future': {
    sections: [
      {
        title: 'Passé des verbes réguliers',
        paragraphs: [
          'Les verbes réguliers ont des terminaisons de passé qui changent selon la personne.',
          'Apprenez les formes avec аз, ти, той/тя et ние.'
        ],
        examples: [
          { bulgarian: 'Аз работих.', french: 'J’ai travaillé.' },
          { bulgarian: 'Ти работеше.', french: 'Tu travaillais.' },
          { bulgarian: 'Ние работихме.', french: 'Nous avons travaillé.' }
        ],
        tip: 'Reconnaissez la terminaison avant de chercher la traduction.'
      },
      {
        title: 'Formes composées et expérience',
        paragraphs: [
          'La forme composée avec съм/е et un participe situe une action liée au présent ou à une expérience.',
          'Le participe s’accorde avec le sujet.'
        ],
        examples: [
          { bulgarian: 'Аз съм чел тази книга.', french: 'J’ai lu ce livre.' },
          { bulgarian: 'Тя е отишла.', french: 'Elle est allée.' },
          { bulgarian: 'Те са видели филма.', french: 'Ils ont vu le film.' }
        ],
        tip: 'Repérez l’auxiliaire et le participe dans la forme composée.'
      },
      {
        title: 'Futur et projets',
        paragraphs: [
          'ще + présent permet d’exprimer une intention, une prédiction ou un rendez-vous.',
          'Les marqueurs de temps clarifient l’échéance.'
        ],
        examples: [
          { bulgarian: 'Аз ще ям по-късно.', french: 'Je mangerai plus tard.' },
          { bulgarian: 'Ние ще се видим утре.', french: 'Nous nous verrons demain.' },
          { bulgarian: 'Ти ще успееш.', french: 'Tu réussiras.' }
        ],
        tip: 'Utilisez ще pour parler de vos projets personnels.'
      },
      {
        title: 'Synthèse : raconter un week-end',
        paragraphs: [
          'Combinez un marqueur de temps et une forme verbale pour raconter une action passée ou future.',
          'Alternez les deux temps dans un court texte.'
        ],
        examples: [
          { bulgarian: 'В събота отидох на планината.', french: 'Samedi, je suis allé à la montagne.' },
          { bulgarian: 'В неделя ще чета.', french: 'Dimanche, je lirai.' },
          { bulgarian: 'Беше страхотно!', french: 'C’était formidable !' }
        ],
        tip: 'Commencez par в събота ou в неделя pour structurer votre récit.'
      }
    ],
    dialogue: {
      title: 'Parler de son week-end',
      lines: [
        { bulgarian: 'Какво прави в събота?', french: 'Que fais-tu samedi ?' },
        { bulgarian: 'Отивам на планината.', french: 'Je vais à la montagne.' },
        { bulgarian: 'Ще снимам много снимки.', french: 'Je prendrai beaucoup de photos.' },
        { bulgarian: 'В неделя ще се прибера.', french: 'Dimanche, je rentrera.' },
        { bulgarian: 'Звучи страхотно!', french: 'Cela semble formidable !' }
      ]
    },
    practice: [
      { prompt: 'Mettez четох au futur avec аз.', answer: 'аз ще чета', explanation: 'Futur avec ще + forme au présent.' },
      { prompt: 'Comment dit-on « Hier, j’ai lu » ?', answer: 'Вчера четох.', explanation: 'Вчера = hier.' },
      { prompt: 'Comment dit-on « Nous nous verrons demain » ?', answer: 'Ние ще се видим утре.', explanation: 'Projet avec ще et утре.' }
    ]
  },
  'adjectives-agreement': {
    sections: [
      {
        title: 'Adjectifs avec les nombres',
        paragraphs: [
          'Quand un nombre précède un nom, l’adjectif s’accorde avec le nom en genre et en nombre.',
          'Apprenez les groupes complets plutôt que les mots isolés.'
        ],
        examples: [
          { bulgarian: 'една добра книга', french: 'un bon livre' },
          { bulgarian: 'две добри деца', french: 'deux bons enfants' },
          { bulgarian: 'три добри филма', french: 'trois bons films' }
        ],
        tip: 'Vérifiez l’accord de l’adjectif avec le nom qui suit le nombre.'
      },
      {
        title: 'Adverbes formés des adjectifs',
        paragraphs: [
          'Certains adjectifs ont une forme adverbe qui décrit la manière d’une action.',
          'Leur sens n’est pas toujours une traduction littérale de la forme adjectivale.'
        ],
        examples: [
          { bulgarian: 'бързо', french: 'rapidement' },
          { bulgarian: 'хубаво', french: 'bien / agréablement' },
          { bulgarian: 'лесно', french: 'facilement' }
        ],
        tip: 'Apprenez l’adverbe avec un verbe.'
      },
      {
        title: 'Descriptions et opinions',
        paragraphs: [
          'Pour donner votre avis, utilisez е + adjectif avec le nom décrit.',
          'Les adjectifs s’accordent avec le sujet de la description.'
        ],
        examples: [
          { bulgarian: 'Филмът е интересен.', french: 'Le film est intéressant.' },
          { bulgarian: 'Храната е вкусна.', french: 'La nourriture est délicieuse.' },
          { bulgarian: 'Градът е красив.', french: 'La ville est belle.' }
        ],
        tip: 'Choisissez un nom et donnez votre opinion avec un adjectif qui s’accorde.'
      },
      {
        title: 'Synthèse : décrire une journée',
        paragraphs: [
          'Combinez le moment de la journée, le temps qu’il fait et votre ressenti.',
          'Trois phrases suffisent pour créer une description cohérente.'
        ],
        examples: [
          { bulgarian: 'Денят е топъл.', french: 'La journée est chaude.' },
          { bulgarian: 'Времето е красиво.', french: 'Le temps est beau.' },
          { bulgarian: 'Аз съм уморен.', french: 'Je suis fatigué.' }
        ],
        tip: 'Accordez chaque adjectif avec son propre sujet.'
      }
    ],
    dialogue: {
      title: 'Donner son avis sur un film',
      lines: [
        { bulgarian: 'Филмът е много интересен.', french: 'Le film est très intéressant.' },
        { bulgarian: 'Актьорите играят добре.', french: 'Les acteurs jouent bien.' },
        { bulgarian: 'Музиката е красива.', french: 'La musique est belle.' },
        { bulgarian: 'Препоръчвам този филм.', french: 'Je recommande ce film.' },
        { bulgarian: 'Съгласен съм.', french: 'Je suis d’accord.' }
      ]
    },
    practice: [
      { prompt: 'Accordez добър avec новина au féminin.', answer: 'добра новина', explanation: 'Forme féminine de l’adjectif.' },
      { prompt: 'Formez « plus rapide » avec бърз.', answer: 'по-бърз', explanation: 'по- marque le comparatif.' },
      { prompt: 'Exprimez « Le film est intéressant ».', answer: 'Филмът е интересен.', explanation: 'Sujet défini + е + adjectif.' }
    ]
  },
  'numbers-time': {
    sections: [
      {
        title: 'Nombres et prix',
        paragraphs: [
          'Pour demander un prix, utilisez Колко струва? puis le nom ou la quantité concernée.',
          'Les nombres s’accordent avec le nom lorsqu’ils sont combinés.'
        ],
        examples: [
          { bulgarian: 'Колко струва?', french: 'Combien ça coûte ?' },
          { bulgarian: 'Това струва два лева.', french: 'Cela coûte deux leva.' },
          { bulgarian: 'Един килограм струва три лева.', french: 'Un kilogramme coûte trois leva.' }
        ],
        tip: 'Mémorisez la question complète pour l’utiliser dans un magasin.'
      },
      {
        title: 'Dates complètes',
        paragraphs: [
          'Pour indiquer un jour, utilisez Днес или Утре avec le nom du jour.',
          'Les dates peuvent aussi être dites avec на et le numéro du jour.'
        ],
        examples: [
          { bulgarian: 'Днес е понеделник.', french: 'Nous sommes lundi.' },
          { bulgarian: 'Утре е вторник.', french: 'Demain, mardi.' },
          { bulgarian: 'На първи май', french: 'le 1er mai' }
        ],
        tip: 'Apprenez les jours avec une date complète.'
      },
      {
        title: 'Heures et minutes',
        paragraphs: [
          'Les minutes s’expriment avec и pour ajouter et без pour soustraire.',
          'La demi-heure peut être dite avec и половина.'
        ],
        examples: [
          { bulgarian: 'Е пет и десет.', french: 'Il est cinq heures dix.' },
          { bulgarian: 'Е седем без четвърт.', french: 'Il est sept heures moins le quart.' },
          { bulgarian: 'Е шест и половина.', french: 'Il est six heures et demie.' }
        ],
        tip: 'Écoutez l’heure entière avant de décomposer les nombres.'
      },
      {
        title: 'Synthèse : organiser un rendez-vous',
        paragraphs: [
          'Pour proposer un rendez-vous, combinez un jour, une heure et un lieu.',
          'Les expressions de politesse rendent la phrase plus naturelle.'
        ],
        examples: [
          { bulgarian: 'Срещаме се в десет.', french: 'Nous nous retrouvons à dix heures.' },
          { bulgarian: 'На гарата съм.', french: 'Je suis à la gare.' },
          { bulgarian: 'До скоро!', french: 'À bientôt !' }
        ],
        tip: 'Écrivez votre propre invitation avec ces trois éléments.'
      }
    ],
    dialogue: {
      title: 'Fixer un rendez-vous',
      lines: [
        { bulgarian: 'Кога се срещаме?', french: 'Quand nous retrouvons-nous ?' },
        { bulgarian: 'В десет часа сутринта.', french: 'À dix heures du matin.' },
        { bulgarian: 'На гарата ли?', french: 'À la gare ?' },
        { bulgarian: 'Добре, ще те чакам.', french: 'D’accord, je t’attendrai.' },
        { bulgarian: 'До скоро!', french: 'À bientôt !' }
      ]
    },
    practice: [
      { prompt: 'Comment dit-on « Il est cinq heures dix » ?', answer: 'Е пет и десет.', explanation: 'Е + heure + и + minutes.' },
      { prompt: 'Comment dit-on « Demain, mardi » ?', answer: 'Утре е вторник.', explanation: 'Утре = demain.' },
      { prompt: 'Comment propose-t-on un rendez-vous à dix heures ?', answer: 'Срещаме се в десет.', explanation: 'Expression pour proposer une heure.' }
    ]
  }
}
