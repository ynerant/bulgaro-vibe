import { courseDeepening } from './course-deepening.js'
import { courseDetails } from './course-details.js'

const baseCourses = [
  {
    id: 'alphabet',
    title: 'Alphabet et prononciation',
    subtitle: 'Comprendre les sons avant de mémoriser les mots',
    description: 'Les lettres cyrilliques, les sons particuliers et les repères pour bien prononcer.',
    icon: '🔤',
    level: 'Débutant',
    duration: '20 min',
    sections: [
      {
        title: 'Un alphabet phonétique',
        paragraphs: [
          'Le bulgare utilise l’alphabet cyrillique. La correspondance entre les lettres et les sons est généralement régulière : une fois les lettres connues, vous pouvez lire la plupart des mots.',
          'Commencez par écouter les salutations et répétez les sons à voix haute.'
        ],
        examples: [
          { bulgarian: 'Здравейте', french: 'Bonjour' },
          { bulgarian: 'Добро утро', french: 'Bonjour (le matin)' }
        ],
        tip: 'Lisez d’abord le bulgare, puis vérifiez la traduction française.'
      },
      {
        title: 'Les lettres qui demandent attention',
        paragraphs: [
          'Ъ représente un son très bref, sans équivalent exact en français. Ь ne se prononce pas comme une voyelle : il adoucit la consonne précédente. Й correspond au son de « y » dans « yaourt ».',
          'Ces trois lettres sont fréquentes et méritent un entraînement spécifique.'
        ],
        examples: [
          { bulgarian: 'мляко', french: 'lait' },
          { bulgarian: 'йога', french: 'yoga' }
        ],
        tip: 'N’imitez pas une prononciation française : écoutez le son bulgare.'
      },
      {
        title: 'L’accent et le rythme',
        paragraphs: [
          'L’accent tonique fait partie de la prononciation d’un mot. Il peut aussi signaler une forme grammaticale ou un sens particulier.',
          'Utilisez les boutons d’écoute des exemples et des leçons pour comparer votre prononciation.'
        ],
        examples: [
          { bulgarian: 'книга', french: 'livre' },
          { bulgarian: 'книги', french: 'livres' }
        ],
        tip: 'Privilégiez quelques mots écoutés régulièrement plutôt qu’une longue liste lue silencieusement.'
      },
      {
        title: 'Les groupes de lettres et les sons',
        paragraphs: [
          'Certaines combinaisons de lettres forment un son particulier. Il est utile de les reconnaître comme des blocs lors de la lecture.',
          'Les groupes consonantiques ne se traduisent pas toujours mot à mot du français : l’écoute reste la référence.'
        ],
        examples: [
          { bulgarian: 'цигулка', french: 'violon' },
          { bulgarian: 'щастие', french: 'bonheur' },
          { bulgarian: 'джоб', french: 'poche' }
        ],
        tip: 'Lisez par groupes de sons et comparez avec l’audio.'
      },
      {
        title: 'Lecture et orthographe',
        paragraphs: [
          'Le bulgare s’écrit généralement comme il se prononce. L’orthographe est donc un bon outil pour progresser en lecture.',
          'Les finales et les articles peuvent changer la forme écrite sans changer la racine du mot.'
        ],
        examples: [
          { bulgarian: 'книгата', french: 'le livre' },
          { bulgarian: 'книгите', french: 'les livres' },
          { bulgarian: 'хлябът', french: 'le pain' }
        ],
        tip: 'Comparez le singulier et le pluriel pour repérer les finales.'
      },
      {
        title: 'Entraînement de prononciation',
        paragraphs: [
          'Choisissez trois exemples, écoutez-les, répétez-les, puis lisez-les sans audio.',
          'Une courte séance quotidienne est plus efficace qu’une longue révision occasionnelle.'
        ],
        examples: [
          { bulgarian: 'Здравейте', french: 'Bonjour' },
          { bulgarian: 'Добро утро', french: 'Bonjour (le matin)' },
          { bulgarian: 'Лека нощ', french: 'Bonne nuit' }
        ],
        tip: 'Notez les sons qui vous résistent et réécoutez-les.'
      }
    ],
    keyPoints: ['30 lettres dans l’alphabet bulgare', 'Attention à ъ, ь et й', 'L’écoute fait partie de la lecture'],
    relatedLessons: ['alphabet', 'greetings']
  },
  {
    id: 'nouns-articles',
    title: 'Noms, genres et articles',
    subtitle: 'Comprendre ce que le français ne marque pas toujours',
    description: 'Le genre grammatical, l’article défini suffixe et les pluriels essentiels.',
    icon: '📗',
    level: 'Débutant',
    duration: '30 min',
    sections: [
      {
        title: 'Trois genres grammaticaux',
        paragraphs: [
          'Le bulgare possède trois genres : masculin, féminin et neutre. Le genre se retrouve dans la forme du nom, mais aussi dans les adjectifs et les pronoms.',
          'Apprenez chaque nom avec son genre plutôt que de vous fier uniquement à sa terminaison.'
        ],
        examples: [
          { bulgarian: 'хляб', french: 'pain (masculin)' },
          { bulgarian: 'книга', french: 'livre (féminin)' },
          { bulgarian: 'мляко', french: 'lait (neutre)' }
        ],
        tip: 'Un nom français peut avoir un genre différent en bulgare.'
      },
      {
        title: 'L’article défini est un suffixe',
        paragraphs: [
          'Contrairement au français, l’article défini se place généralement après le nom. Le suffixe dépend du genre et de la terminaison.',
          'Хлябът signifie « le pain », книгата « le livre » et млякото « le lait ».'
        ],
        examples: [
          { bulgarian: 'хлябът', french: 'le pain' },
          { bulgarian: 'книгата', french: 'le livre' },
          { bulgarian: 'млякото', french: 'le lait' }
        ],
        tip: 'Mémorisez le groupe nom + article, pas seulement le nom isolé.'
      },
      {
        title: 'Former le pluriel',
        paragraphs: [
          'Le pluriel dépend du genre et de la terminaison du nom. Il existe plusieurs modèles et des exceptions qu’il faut apprendre avec le vocabulaire.',
          'Книги sont des livres, ябълки des pommes et деца des enfants.'
        ],
        examples: [
          { bulgarian: 'книги', french: 'livres' },
          { bulgarian: 'ябълки', french: 'pommes' },
          { bulgarian: 'деца', french: 'enfants' }
        ],
        tip: 'Quand vous apprenez un nom, notez aussi son pluriel.'
      },
      {
        title: 'Le genre neutre',
        paragraphs: [
          'Les noms neutres se terminent souvent par -о ou -е, mais ce n’est pas une règle absolue. L’accord de l’adjectif et de l’article permet de confirmer le genre.',
          'Apprenez le nom avec un adjectif pour fixer sa classe grammaticale.'
        ],
        examples: [
          { bulgarian: 'мляко', french: 'lait (neutre)' },
          { bulgarian: 'дете', french: 'enfant (neutre)' },
          { bulgarian: 'добро', french: 'bon (neutre)' }
        ],
        tip: 'Ne vous fiez pas uniquement à la dernière lettre du nom.'
      },
      {
        title: 'L’article au pluriel',
        paragraphs: [
          'Au pluriel, l’article défini prend généralement la forme -те. Le nom et l’adjectif peuvent aussi changer de terminaison.',
          'Observez l’accord de tout le groupe nominal.'
        ],
        examples: [
          { bulgarian: 'книгите', french: 'les livres' },
          { bulgarian: 'градовете', french: 'les villes' },
          { bulgarian: 'добрите книги', french: 'les bons livres' }
        ],
        tip: 'Mémorisez le pluriel défini avec son article.'
      },
      {
        title: 'Erreurs fréquentes',
        paragraphs: [
          'Ne transposez pas automatiquement l’article français avant le nom. En bulgare, l’article défini est souvent attaché au nom ou à l’adjectif.',
          'Vérifiez aussi le genre : un nom français peut appartenir à une autre classe grammaticale en bulgare.'
        ],
        examples: [
          { bulgarian: 'млякото', french: 'le lait' },
          { bulgarian: 'добрата новина', french: 'la bonne nouvelle' }
        ],
        tip: 'Apprenez le groupe complet plutôt que le nom isolé.'
      }
    ],
    keyPoints: ['Masculin, féminin et neutre', 'L’article défini est souvent suffixe', 'Le pluriel s’apprend avec le nom'],
    relatedLessons: ['family', 'food', 'books']
  },
  {
    id: 'present-tense',
    title: 'Le présent des verbes',
    subtitle: 'Conjuguer les verbes du quotidien',
    description: 'Les terminaisons du présent, les verbes fréquents et la forme de politesse.',
    icon: '⚡',
    level: 'Débutant',
    duration: '35 min',
    sections: [
      {
        title: 'Le verbe change selon la personne',
        paragraphs: [
          'Au présent, la terminaison du verbe indique la personne. Les verbes être et avoir sont particulièrement utiles dès les premières phrases.',
          'Аз съм signifie « je suis », ти си « tu es » et той/тя е « il/elle est ».'
        ],
        examples: [
          { bulgarian: 'аз съм', french: 'je suis' },
          { bulgarian: 'ти имаш', french: 'tu as' },
          { bulgarian: 'той има', french: 'il a' }
        ],
        tip: 'Apprenez les pronoms avec les formes verbales correspondantes.'
      },
      {
        title: 'Les verbes en -ам',
        paragraphs: [
          'Beaucoup de verbes fréquents se terminent par -ам à la première personne du singulier. Leur conjugaison suit souvent un modèle régulier, avec des exceptions.',
          'Аз работя = je travaille, ти работиш = tu travailles, той работи = il travaille.'
        ],
        examples: [
          { bulgarian: 'аз работя', french: 'je travaille' },
          { bulgarian: 'ти учиш', french: 'tu étudies' },
          { bulgarian: 'те говорят', french: 'ils parlent' }
        ],
        tip: 'Repère la terminaison, mais vérifie les verbes irréguliers dans le dictionnaire.'
      },
      {
        title: 'La forme de politesse',
        paragraphs: [
          'Вие est utilisé pour « vous », que l’on s’adresse à une ou plusieurs personnes. Le verbe prend alors la forme de la deuxième personne du pluriel.',
          'Вие сте = vous êtes et Вие имате = vous avez.'
        ],
        examples: [
          { bulgarian: 'Вие сте', french: 'vous êtes' },
          { bulgarian: 'Вие имате', french: 'vous avez' }
        ],
        tip: 'Вие s’emploie pour « vous », que vous vous adressiez à une ou plusieurs personnes.'
      },
      {
        title: 'Les pronoms sujets',
        paragraphs: [
          'Les pronoms sujets sont souvent omis quand la terminaison du verbe suffit à identifier la personne. Ils restent utiles pour insister ou clarifier.',
          'Apprenez les formes avec leurs pronoms correspondants.'
        ],
        examples: [
          { bulgarian: 'аз съм', french: 'je suis' },
          { bulgarian: 'ти си', french: 'tu es' },
          { bulgarian: 'ние сме', french: 'nous sommes' },
          { bulgarian: 'те са', french: 'ils/elles sont' }
        ],
        tip: 'Le pronom peut être omis si le contexte est clair.'
      },
      {
        title: 'Verbes irréguliers fréquents',
        paragraphs: [
          'Certains verbes très utilisés ne suivent pas le modèle régulier. Il faut les mémoriser avec leurs formes principales.',
          'Les verbes être, avoir et aller sont à connaître dès le début.'
        ],
        examples: [
          { bulgarian: 'аз съм', french: 'je suis' },
          { bulgarian: 'аз имам', french: 'j’ai' },
          { bulgarian: 'аз отивам', french: 'je vais' }
        ],
        tip: 'Révisez les formes irrégulières dans des phrases courtes.'
      },
      {
        title: 'Négation et questions',
        paragraphs: [
          'La négation utilise не avant le verbe. Pour une question, on peut garder l’ordre de la phrase et adapter l’intonation.',
          'La particule ли peut également marquer une question oui/non.'
        ],
        examples: [
          { bulgarian: 'Аз не работя.', french: 'Je ne travaille pas.' },
          { bulgarian: 'Ти имаш ли книга?', french: 'Tu as un livre ?' },
          { bulgarian: 'Вие говорите ли?', french: 'Vous parlez ?' }
        ],
        tip: 'Placez не avant le verbe et ли après le mot ou le verbe interrogé.'
      }
    ],
    keyPoints: ['La terminaison indique la personne', 'Apprendre les verbes avec аз, ти, той/тя', 'Вие demande la forme de vous'],
    relatedLessons: ['routine', 'verbs', 'work']
  },
  {
    id: 'sentence-structure',
    title: 'Construire une phrase',
    subtitle: 'Sujet, verbe, négation et questions',
    description: 'Les bases de la syntaxe pour assembler des phrases compréhensibles.',
    icon: '🧩',
    level: 'Intermédiaire',
    duration: '30 min',
    sections: [
      {
        title: 'Sujet, verbe, complément',
        paragraphs: [
          'L’ordre de base est sujet + verbe + complément. Le bulgare n’a pas d’article indéfini équivalent au français « un » ou « une » : le contexte précise souvent qu’il s’agit d’un objet indéfini.',
          'Аз обичам мляко signifie « J’aime le lait » et Той чете книга « Il lit un livre ».'
        ],
        examples: [
          { bulgarian: 'Аз обичам мляко.', french: 'J’aime le lait.' },
          { bulgarian: 'Той чете книга.', french: 'Il lit un livre.' }
        ],
        tip: 'Commencez par des phrases courtes avec un sujet et un verbe.'
      },
      {
        title: 'La négation',
        paragraphs: [
          'Pour nier une action, placez не avant le verbe. Ne niez pas chaque mot de la phrase.',
          'Аз не разбирам signifie « Je ne comprends pas ».'
        ],
        examples: [
          { bulgarian: 'Аз не разбирам.', french: 'Je ne comprends pas.' },
          { bulgarian: 'Той не говори.', french: 'Il ne parle pas.' }
        ],
        tip: 'не précède le verbe conjugué.'
      },
      {
        title: 'Formuler une question',
        paragraphs: [
          'Les pronoms interrogatifs comme как, къде et кога se placent en tête de la question. Une question peut aussi reposer sur l’intonation.',
          'Как си? signifie « Comment vas-tu ? » et Къде е гарата? « Où est la gare ? ».'
        ],
        examples: [
          { bulgarian: 'Как си?', french: 'Comment vas-tu ?' },
          { bulgarian: 'Къде е гарата?', french: 'Où est la gare ?' }
        ],
        tip: 'Gardez l’ordre sujet-verbe dans les questions avec un pronom interrogatif.'
      },
      {
        title: 'Objets directs et pronoms',
        paragraphs: [
          'Le bulgare utilise des pronoms objets qui peuvent précéder le verbe. Ils ne se traduisent pas toujours par un pronom tonique français.',
          'Observez la forme du pronom selon le genre et la fonction dans la phrase.'
        ],
        examples: [
          { bulgarian: 'Той го чете.', french: 'Il le lit.' },
          { bulgarian: 'Аз я обичам.', french: 'Je l’aime.' },
          { bulgarian: 'Тя ми помага.', french: 'Elle m’aide.' }
        ],
        tip: 'Apprenez les pronoms objets dans des phrases complètes.'
      },
      {
        title: 'Questions oui ou non',
        paragraphs: [
          'La particule ли peut être ajoutée après le verbe pour former une question oui/non. L’intonation reste importante.',
          'Gardez l’ordre sujet-verbe quand la question ne contient pas de pronom interrogatif.'
        ],
        examples: [
          { bulgarian: 'Ти имаш ли книга?', french: 'Tu as un livre ?' },
          { bulgarian: 'Той идва ли?', french: 'Il vient ?' },
          { bulgarian: 'Вие говорите ли?', french: 'Vous parlez ?' }
        ],
        tip: 'Écoutez la mélodie de la question en plus des mots.'
      },
      {
        title: 'Erreurs de construction',
        paragraphs: [
          'Ne placez pas не après le verbe et ne doublez pas le sujet avec un pronom objet sans besoin.',
          'Commencez avec des phrases simples avant d’ajouter des pronoms et des compléments.'
        ],
        examples: [
          { bulgarian: 'Аз не разбирам.', french: 'Je ne comprends pas.' },
          { bulgarian: 'Той чете книга.', french: 'Il lit un livre.' }
        ],
        tip: 'Vérifiez d’abord sujet, verbe et négation avant les compléments.'
      }
    ],
    keyPoints: ['Sujet + verbe + complément comme point de départ', 'не avant le verbe', 'Les pronoms interrogatifs ouvrent la question'],
    relatedLessons: ['greetings', 'directions', 'city']
  },
  {
    id: 'cases-prepositions',
    title: 'Cases et prépositions',
    subtitle: 'Exprimer les relations entre les mots',
    description: 'Les cases des pronoms et les prépositions pour se déplacer et décrire un lieu.',
    icon: '🧭',
    level: 'Intermédiaire',
    duration: '40 min',
    sections: [
      {
        title: 'Les pronoms changent de fonction',
        paragraphs: [
          'Le bulgare utilise des cases pour marquer le sujet, l’objet direct ou la possession. Les pronoms peuvent donc avoir plusieurs formes.',
          'Аз est la forme de sujet « je », мен la forme d’objet « me » et моята « ma » au féminin.'
        ],
        examples: [
          { bulgarian: 'аз', french: 'je (sujet)' },
          { bulgarian: 'мен', french: 'me (objet)' },
          { bulgarian: 'моята', french: 'ma (féminin)' }
        ],
        tip: 'Apprenez les pronoms dans des phrases plutôt que comme une liste isolée.'
      },
      {
        title: 'Prépositions et formes du nom',
        paragraphs: [
          'Certaines prépositions appellent une forme déterminée du nom. Il est plus fiable d’apprendre le groupe préposition + nom que de traduire chaque mot isolément.',
          'С приятел signifie « avec un ami » et към гарата « vers la gare ».'
        ],
        examples: [
          { bulgarian: 'с приятел', french: 'avec un ami' },
          { bulgarian: 'към гарата', french: 'vers la gare' }
        ],
        tip: 'Conservez la préposition avec le nom dans votre carnet de vocabulaire.'
      },
      {
        title: 'Lieu et direction',
        paragraphs: [
          'La préposition change selon que vous décrivez un lieu ou une direction. В София indique le lieu « à Sofia », tandis que към гарата indique une direction « vers la gare ».',
          'Ces formes sont à apprendre avec des exemples concrets.'
        ],
        examples: [
          { bulgarian: 'в София', french: 'à Sofia' },
          { bulgarian: 'на гарата', french: 'à la gare' },
          { bulgarian: 'към гарата', french: 'vers la gare' }
        ],
        tip: 'Comparez les trois exemples pour mémoriser la différence entre lieu et direction.'
      },
      {
        title: 'Cases du nom et des pronoms',
        paragraphs: [
          'Les cases marquent les relations syntaxiques. Les noms et les pronoms peuvent changer de forme selon le rôle qu’ils jouent dans la phrase.',
          'Les pronoms sont les premiers repères à apprendre, car leurs formes sont très régulières dans les phrases fréquentes.'
        ],
        examples: [
          { bulgarian: 'аз', french: 'je (sujet)' },
          { bulgarian: 'мен', french: 'me (objet)' },
          { bulgarian: 'моя', french: 'mon (masculin)' }
        ],
        tip: 'Associez chaque forme à sa fonction dans la phrase.'
      },
      {
        title: 'Prépositions de temps',
        paragraphs: [
          'Les prépositions de temps ne se traduisent pas toujours littéralement. Apprenez les groupes usuels avec leurs exemples.',
          'От понеделник indique « depuis lundi », до вечерта « jusqu’au soir » et през лятото « pendant l’été ».'
        ],
        examples: [
          { bulgarian: 'от понеделник', french: 'depuis lundi' },
          { bulgarian: 'до вечерта', french: 'jusqu’au soir' },
          { bulgarian: 'през лятото', french: 'pendant l’été' }
        ],
        tip: 'Mémorisez la préposition avec le moment ou la période.'
      },
      {
        title: 'Erreurs fréquentes',
        paragraphs: [
          'Ne choisissez pas une préposition uniquement d’après le français. Mémorisez le groupe complet et son sens.',
          'La même préposition peut avoir plusieurs usages selon le contexte.'
        ],
        examples: [
          { bulgarian: 'в София', french: 'à Sofia' },
          { bulgarian: 'към гарата', french: 'vers la gare' },
          { bulgarian: 'с приятел', french: 'avec un ami' }
        ],
        tip: 'Comparez les exemples avant de généraliser une règle.'
      }
    ],
    keyPoints: ['Les pronoms changent selon leur fonction', 'Apprendre les groupes préposition + nom', 'Lieu et direction ne s’expriment pas toujours de la même façon'],
    relatedLessons: ['travel', 'directions', 'transport']
  },
  {
    id: 'past-future',
    title: 'Passé et futur',
    subtitle: 'Situer une action dans le temps',
    description: 'Les formes du passé et du futur avec ще.',
    icon: '⏳',
    level: 'Intermédiaire',
    duration: '35 min',
    sections: [
      {
        title: 'Le passé',
        paragraphs: [
          'Le passé peut prendre une forme synthétique ou une forme composée avec l’auxiliaire и et un participe. Le choix dépend du verbe et du sens souhaité.',
          'Аз четох signifie « j’ai lu » et Той е чел « il a lu ».'
        ],
        examples: [
          { bulgarian: 'Аз четох.', french: 'J’ai lu.' },
          { bulgarian: 'Той е чел.', french: 'Il a lu.' },
          { bulgarian: 'Те са отишли.', french: 'Ils sont allés.' }
        ],
        tip: 'Ne traduisez pas chaque forme composée mot à mot : repérez l’auxiliaire et le participe.'
      },
      {
        title: 'Le futur avec ще',
        paragraphs: [
          'Le futur se forme souvent avec ще suivi de la forme au présent du verbe. Аз ще чета signifie « je lirai ».',
          'Ти ще отидеш signifie « tu iras ».'
        ],
        examples: [
          { bulgarian: 'Аз ще чета.', french: 'Je lirai.' },
          { bulgarian: 'Ти ще отидеш.', french: 'Tu iras.' }
        ],
        tip: 'ще + verbe est un repère très productif pour parler de vos projets.'
      },
      {
        title: 'Choisir le temps avec le contexte',
        paragraphs: [
          'Les marqueurs de temps aident à choisir la forme : вчера pour « hier », утре pour « demain », ou des expressions de fréquence.',
          'Вчера четох = hier j’ai lu ; утре ще чета = demain je lirai.'
        ],
        examples: [
          { bulgarian: 'Вчера четох.', french: 'Hier, j’ai lu.' },
          { bulgarian: 'Утре ще чета.', french: 'Demain, je lirai.' }
        ],
        tip: 'Commencez la phrase par le marqueur de temps pour clarifier le sens.'
      },
      {
        title: 'Passé des verbes de mouvement',
        paragraphs: [
          'Les verbes de mouvement ont souvent des formes de passé distinctes. Le contexte indique si l’action est accomplie ou répétée.',
          'Отидох exprime une action accomplie, tandis qu’отивах décrit une action en cours ou habituelle dans le passé.'
        ],
        examples: [
          { bulgarian: 'Аз отидох.', french: 'Je suis allé.' },
          { bulgarian: 'Аз отивах.', french: 'J’allais.' },
          { bulgarian: 'Той дойде.', french: 'Il est venu.' }
        ],
        tip: 'Ne traduisez pas toutes les formes de mouvement par le même temps français.'
      },
      {
        title: 'Futur et projets',
        paragraphs: [
          'ще + présent sert à exprimer une intention ou une prédiction. Les marqueurs de temps précisent l’échéance.',
          'Cette structure est très productive pour parler de vos projets proches.'
        ],
        examples: [
          { bulgarian: 'Аз ще уча булгарски.', french: 'J’apprendrai le bulgare.' },
          { bulgarian: 'Ти ще помогнеш.', french: 'Tu aideras.' },
          { bulgarian: 'Ние ще отидем.', french: 'Nous irons.' }
        ],
        tip: 'Associez ще au verbe pour formuler un projet.'
      },
      {
        title: 'Erreurs fréquentes',
        paragraphs: [
          'Ne confondez pas le participe avec le verbe conjugué. Repérez l’auxiliaire и avant de traduire la forme composée.',
          'Les marqueurs comme вчера et утре vous aident à choisir le temps.'
        ],
        examples: [
          { bulgarian: 'Той е чел.', french: 'Il a lu.' },
          { bulgarian: 'Аз ще чета.', french: 'Je lirai.' },
          { bulgarian: 'Вчера четох.', french: 'Hier, j’ai lu.' }
        ],
        tip: 'Identifiez d’abord le marqueur de temps, puis la forme du verbe.'
      }
    ],
    keyPoints: ['Passé synthétique ou composé', 'Futur fréquent : ще + présent', 'Les marqueurs de temps guident le choix'],
    relatedLessons: ['time', 'travel', 'routine']
  },
  {
    id: 'adjectives-agreement',
    title: 'Adjectifs et accords',
    subtitle: 'Faire correspondre nom et description',
    description: 'Le genre, la forme définie et les comparatifs pour décrire précisément.',
    icon: '🎨',
    level: 'Intermédiaire',
    duration: '30 min',
    sections: [
      {
        title: 'L’accord en genre',
        paragraphs: [
          'L’adjectif bulgare s’accorde avec le nom en genre et en nombre. La terminaison change donc selon que le nom est masculin, féminin ou neutre.',
          'Добър ден = bonne journée, добра новина = bonne nouvelle et добро утро = bonjour.'
        ],
        examples: [
          { bulgarian: 'добър ден', french: 'bonne journée' },
          { bulgarian: 'добра новина', french: 'bonne nouvelle' },
          { bulgarian: 'добро утро', french: 'bonjour' }
        ],
        tip: 'Apprenez l’adjectif avec un nom de chaque genre.'
      },
      {
        title: 'La forme définie',
        paragraphs: [
          'Quand le nom est défini, l’adjectif prend généralement une forme définie assortie. La terminaison suit celle du nom.',
          'Добрата новина = la bonne nouvelle et доброто дете = le bon enfant.'
        ],
        examples: [
          { bulgarian: 'добрата новина', french: 'la bonne nouvelle' },
          { bulgarian: 'доброто дете', french: 'le bon enfant' }
        ],
        tip: 'Réfléchissez à tout le groupe nominal, pas seulement à l’adjectif.'
      },
      {
        title: 'Les comparatifs',
        paragraphs: [
          'Pour comparer, utilisez souvent по- devant l’adjectif : по-бърз signifie « plus rapide » et по-скъпо « plus cher ».',
          'La comparaison avec « que » peut être explicitée avec от.'
        ],
        examples: [
          { bulgarian: 'по-бърз', french: 'plus rapide' },
          { bulgarian: 'по-скъпо', french: 'plus cher' }
        ],
        tip: 'Retenez по- comme marqueur fréquent du comparatif.'
      },
      {
        title: 'Adjectifs avec les noms définis',
        paragraphs: [
          'Quand le nom est défini, l’adjectif peut porter lui aussi la forme définie. Les deux éléments s’accordent.',
          'Observez la terminaison de l’adjectif en plus de celle du nom.'
        ],
        examples: [
          { bulgarian: 'добрият ден', french: 'la bonne journée' },
          { bulgarian: 'добрата новина', french: 'la bonne nouvelle' },
          { bulgarian: 'доброто утро', french: 'le bon matin' }
        ],
        tip: 'Accordez tout le groupe nominal, pas seulement le nom.'
      },
      {
        title: 'Comparatifs et superlatifs',
        paragraphs: [
          'по- forme souvent le comparatif. Le superlatif peut utiliser най- devant l’adjectif.',
          'Ces préfixes se collent à l’adjectif et changent sa forme selon le genre.'
        ],
        examples: [
          { bulgarian: 'по-бърз', french: 'plus rapide' },
          { bulgarian: 'най-бърз', french: 'le plus rapide' },
          { bulgarian: 'по-скъпо', french: 'plus cher' }
        ],
        tip: 'Reconnaissez по- et най- comme des repères de comparaison.'
      },
      {
        title: 'Erreurs fréquentes',
        paragraphs: [
          'Ne laissez pas l’adjectif au masculin par défaut. Vérifiez le genre et le nombre du nom.',
          'La forme définie doit aussi être choisie selon le contexte.'
        ],
        examples: [
          { bulgarian: 'добра новина', french: 'bonne nouvelle' },
          { bulgarian: 'добро утро', french: 'bonjour' },
          { bulgarian: 'добър ден', french: 'bonne journée' }
        ],
        tip: 'Comparez les trois genres avant de choisir la terminaison.'
      }
    ],
    keyPoints: ['Adjectif accord en genre et en nombre', 'Forme définie assortie au nom', 'по- marque souvent le comparatif'],
    relatedLessons: ['colors', 'emotions', 'prices']
  },
  {
    id: 'numbers-time',
    title: 'Nombres, dates et temps',
    subtitle: 'Compter et se repérer dans le temps',
    description: 'Les nombres avec les noms, l’heure, les jours et les moments de la journée.',
    icon: '🔢',
    level: 'Débutant',
    duration: '25 min',
    sections: [
      {
        title: 'Nombres et noms',
        paragraphs: [
          'Les nombres se déclinent et s’accordent avec le nom qui suit. Les formes de un et deux, ainsi que les pluriels, sont à apprendre avec le nom.',
          'Едно дете = un enfant, две деца = deux enfants et три книги = trois livres.'
        ],
        examples: [
          { bulgarian: 'едно дете', french: 'un enfant' },
          { bulgarian: 'две деца', french: 'deux enfants' },
          { bulgarian: 'три книги', french: 'trois livres' }
        ],
        tip: 'Mémorisez le groupe nombre + nom pour éviter les accords approximatifs.'
      },
      {
        title: 'Dire l’heure',
        paragraphs: [
          'L’heure s’exprime avec е et les nombres. Les demi-heures peuvent être dites avec и половина.',
          'Е два часа = il est deux heures et Е три и половина = il est trois heures et demie.'
        ],
        examples: [
          { bulgarian: 'Е два часа.', french: 'Il est deux heures.' },
          { bulgarian: 'Е три и половина.', french: 'Il est trois heures et demie.' }
        ],
        tip: 'Écoutez l’heure complète plutôt que de traduire chaque mot séparément.'
      },
      {
        title: 'Jours et moments de la journée',
        paragraphs: [
          'Les jours de la semaine et les moments de la journée sont très utiles pour organiser vos phrases.',
          'Понеделник = lundi, вторник = mardi, сутрин = le matin et вечер = le soir.'
        ],
        examples: [
          { bulgarian: 'Понеделник', french: 'lundi' },
          { bulgarian: 'вторник', french: 'mardi' },
          { bulgarian: 'вечер', french: 'le soir' }
        ],
        tip: 'Associez chaque jour ou moment à une petite phrase du quotidien.'
      },
      {
        title: 'Nombres de 11 à 20',
        paragraphs: [
          'Les nombres composés se forment avec des éléments simples. Apprenez-les par groupes plutôt que mot à mot.',
          'Les nombres de onze à vingt sont fréquents dans les prix, les heures et les dates.'
        ],
        examples: [
          { bulgarian: 'единайсет', french: 'onze' },
          { bulgarian: 'дванайсет', french: 'douze' },
          { bulgarian: 'двадесет', french: 'vingt' }
        ],
        tip: 'Entraînez-vous avec des nombres dans des phrases concrètes.'
      },
      {
        title: 'Dates et horaires',
        paragraphs: [
          'Pour donner une date, on associe souvent le jour, le mois et l’année. Pour l’heure, on utilise е et les nombres.',
          'Les expressions complètes sont plus naturelles que une succession de mots traduits séparément.'
        ],
        examples: [
          { bulgarian: 'Понеделник', french: 'lundi' },
          { bulgarian: 'Е два часа.', french: 'Il est deux heures.' },
          { bulgarian: 'Е три и половина.', french: 'Il est trois heures et demie.' }
        ],
        tip: 'Écoutez une date ou une heure complète avant de la décomposer.'
      },
      {
        title: 'Erreurs fréquentes',
        paragraphs: [
          'Vérifiez l’accord du nombre avec le nom et ne traduisez pas chaque élément isolément.',
          'Les formes de un et deux demandent une attention particulière.'
        ],
        examples: [
          { bulgarian: 'едно дете', french: 'un enfant' },
          { bulgarian: 'две деца', french: 'deux enfants' },
          { bulgarian: 'три книги', french: 'trois livres' }
        ],
        tip: 'Mémorisez le groupe nombre + nom avec son accord.'
      }
    ],
    keyPoints: ['Nombre et nom s’accordent', 'е + nombre pour l’heure', 'Apprendre les jours avec des phrases'],
    relatedLessons: ['numbers', 'time', 'routine']
  }
]

export const courses = baseCourses.map(course => {
  const deepening = courseDeepening[course.id] || {}
  return {
    ...course,
    sections: [...course.sections, ...(deepening.sections || [])].map((section, index) => ({
      ...section,
      details: courseDetails[course.id]?.[index] || null
    })),
    dialogue: deepening.dialogue || null,
    practice: deepening.practice || []
  }
})

const coursesById = new Map(courses.map(course => [course.id, course]))

const courseByLesson = {
  alphabet: 'alphabet',
  greetings: 'sentence-structure',
  numbers: 'numbers-time',
  prices: 'adjectives-agreement',
  family: 'nouns-articles',
  body: 'nouns-articles',
  emotions: 'adjectives-agreement',
  food: 'nouns-articles',
  routine: 'present-tense',
  verbs: 'present-tense',
  colors: 'adjectives-agreement',
  travel: 'cases-prepositions',
  time: 'numbers-time',
  directions: 'cases-prepositions',
  work: 'present-tense',
  health: 'nouns-articles',
  tech: 'present-tense',
  school: 'nouns-articles',
  city: 'cases-prepositions',
  shopping: 'cases-prepositions',
  restaurant: 'cases-prepositions',
  hotel: 'cases-prepositions',
  transport: 'cases-prepositions',
  weather: 'present-tense',
  nature: 'present-tense',
  sports: 'present-tense',
  hobbies: 'present-tense',
  social: 'sentence-structure',
  phone: 'sentence-structure',
  dates: 'sentence-structure',
  emergency: 'sentence-structure',
  languages: 'nouns-articles',
  books: 'nouns-articles',
  cinema: 'nouns-articles',
  science: 'nouns-articles',
  traditions: 'nouns-articles'
}

const courseByUnit = {
  'unit-9': 'nouns-articles',
  'unit-10': 'nouns-articles',
  'unit-11': 'nouns-articles',
  'unit-12': 'nouns-articles',
  'unit-13': 'cases-prepositions',
  'unit-14': 'cases-prepositions',
  'unit-15': 'cases-prepositions',
  'unit-16': 'cases-prepositions',
  'unit-17': 'nouns-articles',
  'unit-18': 'present-tense',
  'unit-19': 'sentence-structure',
  'unit-20': 'nouns-articles',
  'unit-21': 'cases-prepositions',
  'unit-22': 'present-tense'
}

export function getCourseById(id) {
  return coursesById.get(id) || null
}

export function getCourseForLesson(lessonId) {
  if (!lessonId) return getCourseById('sentence-structure')
  const unit = Object.keys(courseByUnit).find(unitId => lessonId.startsWith(`${unitId}-`))
  const courseId = courseByLesson[lessonId] || courseByUnit[unit] || 'sentence-structure'
  return getCourseById(courseId)
}

export function getCourseForExercise(lessonId, exercise) {
  if (exercise?.type === 'order') return getCourseById('sentence-structure')
  if (exercise?.type === 'listen' && lessonId === 'alphabet') return getCourseById('alphabet')
  return getCourseForLesson(lessonId)
}
