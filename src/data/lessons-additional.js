function makeChoice(word, words, translate = false) {
  const [bulgarian, french] = word
  const options = [
    bulgarian,
    ...words.filter(item => item[0] !== bulgarian).slice(0, 3).map(item => item[0])
  ]
  return {
    type: 'choice',
    prompt: translate ? `Traduis : « ${french} »` : `Comment dit-on « ${french} » ?`,
    options,
    correct: 0,
    explanation: `${bulgarian} = ${french}.`
  }
}

function makeListen(word, words) {
  const [bulgarian, french] = word
  const options = [
    french,
    ...words.filter(item => item[0] !== bulgarian).slice(0, 3).map(item => item[1])
  ]
  return {
    type: 'listen',
    prompt: 'Écoute et choisis',
    audioText: bulgarian,
    options,
    correct: 0,
    explanation: `${bulgarian} = ${french}.`
  }
}

function makeMatch(words, prompt) {
  const left = words.map(([bulgarian], index) => ({ text: bulgarian, pair: index + 1 }))
  const right = [2, 0, 3, 1].map(index => ({ text: words[index][1], pair: index + 1 }))
  return {
    type: 'match',
    prompt,
    left,
    right,
    explanation: `${words.map(([bulgarian, french]) => `${bulgarian}=${french}`).join(', ')}.`
  }
}

function makeOrder(phrase, words) {
  const correctWords = new Set(phrase.words)
  const traps = words
    .map(([bulgarian]) => bulgarian)
    .filter(bulgarian => !correctWords.has(bulgarian))
    .slice(0, 2)
  return {
    type: 'order',
    prompt: `Construis : « ${phrase.french} »`,
    words: phrase.words,
    traps,
    answer: phrase.words.join(' '),
    explanation: `${phrase.french} : ${phrase.words.join(' ')}.`
  }
}

export function makeLesson({ words, phrases, secondListen = words[9], listenPhrases = null, ...meta }) {
  if (words.length !== 12) throw new Error(`${meta.id}: expected 12 words`)
  if (phrases.length !== 3) throw new Error(`${meta.id}: expected 3 phrases`)

  return {
    ...meta,
    vocabulary: words,
    exercises: [
      ...words.slice(0, 4).map(word => makeChoice(word, words)),
      makeMatch(words.slice(4, 8), 'Associe les mots et leurs traductions'),
      makeMatch(words.slice(8, 12), 'Associe les traductions'),
      ...(listenPhrases?.length === 2
        ? listenPhrases.map(phrase => makeListen(
            [phrase.words.join(' '), phrase.french],
            phrases.map(item => [item.words.join(' '), item.french])
          ))
        : [makeListen(words[1], words), makeListen(secondListen, words)]),
      ...phrases.map(phrase => makeOrder(phrase, words)),
      makeChoice(words[5], words, true)
    ]
  }
}

export const additionalUnits = [
  {
    id: 'unit-5',
    title: 'La ville et les services',
    description: 'Courses, restaurant, hôtel et transports',
    icon: '🏙️',
    color: '#0ea5e9',
    lessons: ['city', 'shopping', 'restaurant', 'hotel', 'transport']
  },
  {
    id: 'unit-6',
    title: 'La nature et les loisirs',
    description: 'Météo, animaux, sport et passions',
    icon: '🌿',
    color: '#22c55e',
    lessons: ['weather', 'nature', 'sports', 'hobbies']
  },
  {
    id: 'unit-7',
    title: 'La vie sociale',
    description: 'Invitations, téléphone, rendez-vous et entraide',
    icon: '🤝',
    color: '#ec4899',
    lessons: ['social', 'phone', 'dates', 'emergency']
  },
  {
    id: 'unit-8',
    title: 'La culture et les connaissances',
    description: 'Langues, lecture, arts, science et traditions',
    icon: '🎓',
    color: '#6366f1',
    lessons: ['languages', 'books', 'cinema', 'science', 'traditions']
  }
]

export const additionalLessons = [
  makeLesson({
    id: 'city',
    title: 'La ville et les lieux',
    description: 'Se repérer dans une ville et nommer ses lieux',
    icon: '🏙️',
    color: '#0ea5e9',
    words: [
      ['улица', 'rue'], ['площад', 'place'], ['магазин', 'magasin'], ['аптека', 'pharmacie'],
      ['банка', 'banque'], ['ресторант', 'restaurant'], ['хотел', 'hôtel'], ['парк', 'parc'],
      ['църква', 'église'], ['музей', 'musée'], ['театър', 'théâtre'], ['училище', 'école']
    ],
    phrases: [
      { words: ['Търся', 'аптеката'], french: 'Je cherche la pharmacie.' },
      { words: ['Къде', 'е', 'банката', '?'], french: 'Où est la banque ?' },
      { words: ['Отивам', 'в', 'парка'], french: 'Je vais au parc.' }
    ]
  }),
  makeLesson({
    id: 'shopping',
    title: 'Les courses et les achats',
    description: 'Parler des produits, des prix et du panier',
    icon: '🛍️',
    color: '#f59e0b',
    words: [
      ['хляб', 'pain'], ['мляко', 'lait'], ['сирене', 'fromage'], ['плодове', 'fruits'],
      ['зеленчуци', 'légumes'], ['месо', 'viande'], ['риба', 'poisson'], ['захар', 'sucre'],
      ['сол', 'sel'], ['масло', 'beurre'], ['яйца', 'œufs'], ['кошница', 'panier']
    ],
    phrases: [
      { words: ['Искам', 'един', 'хляб'], french: 'Je veux un pain.' },
      { words: ['Искам', 'плодове'], french: 'Je veux des fruits.' },
      { words: ['Имам', 'нужда', 'от', 'мляко'], french: "J'ai besoin de lait." }
    ]
  }),
  makeLesson({
    id: 'restaurant',
    title: 'Au restaurant',
    description: 'Commander, demander l’addition et parler des plats',
    icon: '🍽️',
    color: '#ef4444',
    words: [
      ['меню', 'menu'], ['порция', 'portion'], ['салата', 'salade'], ['супа', 'soupe'],
      ['пиле', 'poulet'], ['говеждо', 'bœuf'], ['риба', 'poisson'], ['картофи', 'pommes de terre'],
      ['десерт', 'dessert'], ['сметка', 'addition'], ['вода', 'eau'], ['бутилка', 'bouteille']
    ],
    phrases: [
      { words: ['Искам', 'меню', 'моля'], french: 'Je voudrais le menu, s’il vous plaît.' },
      { words: ['Сметката', 'моля'], french: "L’addition, s’il vous plaît." },
      { words: ['Имам', 'нужда', 'от', 'вода'], french: "J'ai besoin d’eau." }
    ]
  }),
  makeLesson({
    id: 'hotel',
    title: 'À l’hôtel',
    description: 'Réserver, description d’une chambre et services',
    icon: '🛏️',
    color: '#8b5cf6',
    words: [
      ['рецепция', 'réception'], ['стая', 'chambre'], ['ключ', 'clé'], ['легло', 'lit'],
      ['баня', 'salle de bain'], ['кърпа', 'serviette'], ['чисто', 'propre'], ['мръсно', 'sale'],
      ['топло', 'chaud'], ['студено', 'froid'], ['резервация', 'réservation'], ['регистрация', 'enregistrement']
    ],
    phrases: [
      { words: ['Имам', 'резервация'], french: 'J’ai une réservation.' },
      { words: ['Искам', 'стая', 'за', 'двама'], french: 'Je veux une chambre pour deux.' },
      { words: ['Къде', 'е', 'банята', '?'], french: 'Où est la salle de bain ?' }
    ]
  }),
  makeLesson({
    id: 'transport',
    title: 'Les transports',
    description: 'Voyager en bus, train, métro ou avion',
    icon: '🚆',
    color: '#64748b',
    words: [
      ['автобус', 'bus'], ['трамвай', 'tram'], ['метро', 'métro'], ['влак', 'train'],
      ['самолет', 'avion'], ['билет', 'billet'], ['спирка', 'arrêt'], ['гара', 'gare'],
      ['летище', 'aéroport'], ['карта', 'carte'], ['закъснение', 'retard'], ['пътуване', 'voyage']
    ],
    phrases: [
      { words: ['Кой', 'автобус', 'отива', 'до', 'центъра', '?'], french: 'Quel bus va au centre ?' },
      { words: ['Имам', 'билет', 'до', 'София'], french: 'J’ai un billet pour Sofia.' },
      { words: ['Влакът', 'закъснява'], french: 'Le train est en retard.' }
    ]
  }),
  makeLesson({
    id: 'weather',
    title: 'Le temps qu’il fait',
    description: 'Décrire le soleil, la pluie, le vent et les températures',
    icon: '🌦️',
    color: '#38bdf8',
    words: [
      ['слънце', 'soleil'], ['дъжд', 'pluie'], ['сняг', 'neige'], ['вятър', 'vent'],
      ['облак', 'nuage'], ['температура', 'température'], ['топло', 'chaud'], ['студено', 'froid'],
      ['днес', 'aujourd’hui'], ['утре', 'demain'], ['горещо', 'canicule'], ['хладно', 'frais']
    ],
    secondListen: ['слънце', 'soleil'],
    phrases: [
      { words: ['Днес', 'е', 'слънчево'], french: 'Aujourd’hui, il fait soleil.' },
      { words: ['Вали', 'дъжд'], french: 'Il pleut.' },
      { words: ['Студено', 'е', 'навън'], french: 'Il fait froid dehors.' }
    ]
  }),
  makeLesson({
    id: 'nature',
    title: 'La nature et les animaux',
    description: 'Découvrir les paysages, les plantes et les animaux',
    icon: '🌿',
    color: '#22c55e',
    words: [
      ['гора', 'forêt'], ['река', 'rivière'], ['езеро', 'lac'], ['планина', 'montagne'],
      ['дърво', 'arbre'], ['цвят', 'fleur'], ['птица', 'oiseau'], ['риба', 'poisson'],
      ['куче', 'chien'], ['котка', 'chat'], ['кон', 'cheval'], ['слон', 'éléphant']
    ],
    phrases: [
      { words: ['Обичам', 'природата'], french: 'J’aime la nature.' },
      { words: ['В', 'гората', 'има', 'дървета'], french: 'Dans la forêt, il y a des arbres.' },
      { words: ['Кучето', 'е', 'приятел'], french: 'Le chien est un ami.' }
    ]
  }),
  makeLesson({
    id: 'sports',
    title: 'Le sport et le mouvement',
    description: 'Parler des sports, des équipes et de l’entraînement',
    icon: '⚽',
    color: '#f97316',
    words: [
      ['спорт', 'sport'], ['футбол', 'football'], ['баскетбол', 'basketball'], ['тенис', 'tennis'],
      ['плуване', 'natation'], ['бягане', 'course'], ['колело', 'vélo'], ['топ', 'ballon'],
      ['игра', 'jeu'], ['отбор', 'équipe'], ['победа', 'victoire'], ['тренировка', 'entraînement']
    ],
    phrases: [
      { words: ['Играя', 'футбол'], french: 'Je joue au football.' },
      { words: ['Тренирам', 'всеки', 'ден'], french: 'Je m’entraîne tous les jours.' },
      { words: ['Обичам', 'да', 'плувам'], french: 'J’aime nager.' }
    ]
  }),
  makeLesson({
    id: 'hobbies',
    title: 'Les loisirs et la musique',
    description: 'Parler de ses passions, de la musique et du temps libre',
    icon: '🎵',
    color: '#a855f7',
    words: [
      ['музика', 'musique'], ['песен', 'chanson'], ['китара', 'guitare'], ['пиано', 'piano'],
      ['танц', 'danse'], ['книга', 'livre'], ['филм', 'film'], ['снимка', 'photo'],
      ['рисуване', 'dessin'], ['четене', 'lecture'], ['колекциониране', 'collection'], ['свободно', 'libre']
    ],
    secondListen: ['китара', 'guitare'],
    phrases: [
      { words: ['Свиря', 'на', 'китара'], french: 'Je joue de la guitare.' },
      { words: ['Обичам', 'да', 'чета', 'книги'], french: 'J’aime lire des livres.' },
      { words: ['Имам', 'много', 'свободно', 'време'], french: 'J’ai beaucoup de temps libre.' }
    ]
  }),
  makeLesson({
    id: 'social',
    title: 'Les relations et les invitations',
    description: 'Inviter, célébrer et parler des proches',
    icon: '🎉',
    color: '#ec4899',
    words: [
      ['приятел', 'ami'], ['приятелка', 'amie'], ['среща', 'rencontre'], ['покана', 'invitation'],
      ['празник', 'fête'], ['рожден ден', 'anniversaire'], ['парти', 'soirée'], ['гости', 'invités'],
      ['подарък', 'cadeau'], ['цветя', 'fleurs'], ['шоколад', 'chocolat'], ['заедно', 'ensemble']
    ],
    phrases: [
      { words: ['Каня', 'те', 'на', 'парти'], french: 'Je t’invite à une soirée.' },
      { words: ['Честит', 'рожден', 'ден', '!'], french: 'Joyeux anniversaire !' },
      { words: ['Ела', 'с', 'мен'], french: 'Viens avec moi.' }
    ]
  }),
  makeLesson({
    id: 'phone',
    title: 'Le téléphone et les messages',
    description: 'Appeler, écrire et parler de sa connexion',
    icon: '📱',
    color: '#06b6d4',
    words: [
      ['телефон', 'téléphone'], ['съобщение', 'message'], ['обаждане', 'appel'], ['контакт', 'contact'],
      ['име', 'nom'], ['номер', 'numéro'], ['имейл', 'email'], ['интернет', 'internet'],
      ['батерия', 'batterie'], ['зареждане', 'recharge'], ['глас', 'voix'], ['връзка', 'connexion']
    ],
    phrases: [
      { words: ['Обаждам', 'ти', 'се'], french: 'Je t’appelle.' },
      { words: ['Изпратих', 'ти', 'съобщение'], french: 'Je t’ai envoyé un message.' },
      { words: ['Батерията', 'е', 'слаба'], french: 'La batterie est faible.' }
    ]
  }),
  makeLesson({
    id: 'dates',
    title: 'Les rendez-vous et les sentiments',
    description: 'Parler d’un rendez-vous, des sentiments et des qualités',
    icon: '💘',
    color: '#f43f5e',
    words: [
      ['среща', 'rendez-vous'], ['дата', 'date'], ['час', 'heure'], ['ресторант', 'restaurant'],
      ['цветя', 'fleurs'], ['подарък', 'cadeau'], ['усмивка', 'sourire'], ['любезен', 'gentil'],
      ['романтичен', 'romantique'], ['търпелив', 'patient'], ['честен', 'honnête'], ['заедно', 'ensemble']
    ],
    phrases: [
      { words: ['Имам', 'среща', 'в', 'петък'], french: 'J’ai un rendez-vous vendredi.' },
      { words: ['Искам', 'да', 'те', 'поканя'], french: 'Je veux t’inviter.' },
      { words: ['Ти', 'си', 'много', 'мил'], french: 'Tu es très gentil.' }
    ]
  }),
  makeLesson({
    id: 'emergency',
    title: 'L’entraide et les urgences',
    description: 'Demander de l’aide et nommer les services d’urgence',
    icon: '🚑',
    color: '#dc2626',
    words: [
      ['помощ', 'aide'], ['спешно', 'urgent'], ['лекар', 'médecin'], ['болница', 'hôpital'],
      ['полиция', 'police'], ['пожарникар', 'pompier'], ['безопасност', 'sécurité'], ['опасност', 'danger'],
      ['страх', 'peur'], ['спокойно', 'calme'], ['телефон', 'téléphone'], ['адрес', 'adresse']
    ],
    phrases: [
      { words: ['Нуждая', 'се', 'от', 'помощ'], french: 'J’ai besoin d’aide.' },
      { words: ['Обади', 'се', 'на', 'полицията'], french: 'Appelle la police.' },
      { words: ['Тук', 'е', 'безопасно'], french: 'Ici, c’est sûr.' }
    ]
  }),
  makeLesson({
    id: 'languages',
    title: 'Les langues',
    description: 'Nommer les langues et parler de l’apprentissage',
    icon: '🗣️',
    color: '#6366f1',
    words: [
      ['език', 'langue'], ['български', 'bulgare'], ['френски', 'français'], ['английски', 'anglais'],
      ['немски', 'allemand'], ['испански', 'espagnol'], ['дума', 'mot'], ['изречение', 'phrase'],
      ['превод', 'traduction'], ['реч', 'discours'], ['граматика', 'grammaire'], ['учебник', 'manuel']
    ],
    phrases: [
      { words: ['Уча', 'български'], french: 'J’étudie le bulgare.' },
      { words: ['Говоря', 'малко', 'френски'], french: 'Je parle un peu français.' },
      { words: ['Как', 'се', 'казва', 'това', 'на', 'български', '?'], french: 'Comment dit-on cela en bulgare ?' }
    ]
  }),
  makeLesson({
    id: 'books',
    title: 'Les livres et la lecture',
    description: 'Parler des auteurs, des histoires et de la bibliothèque',
    icon: '📚',
    color: '#92400e',
    words: [
      ['книга', 'livre'], ['автор', 'auteur'], ['история', 'histoire'], ['герой', 'personnage'],
      ['страница', 'page'], ['глава', 'chapitre'], ['роман', 'roman'], ['поема', 'poème'],
      ['библиотека', 'bibliothèque'], ['четене', 'lecture'], ['смисъл', 'sens'], ['въпрос', 'question']
    ],
    phrases: [
      { words: ['Чета', 'интересна', 'книга'], french: 'Je lis un livre intéressant.' },
      { words: ['Този', 'автор', 'е', 'известен'], french: 'Cet auteur est célèbre.' },
      { words: ['Обичам', 'да', 'чета'], french: 'J’aime lire.' }
    ]
  }),
  makeLesson({
    id: 'cinema',
    title: 'Le cinéma et les arts',
    description: 'Parler des films, des artistes et des expositions',
    icon: '🎬',
    color: '#7c3aed',
    words: [
      ['кино', 'cinéma'], ['филм', 'film'], ['актьор', 'acteur'], ['актриса', 'actrice'],
      ['сцена', 'scène'], ['постановка', 'mise en scène'], ['музика', 'musique'], ['танц', 'danse'],
      ['галерия', 'galerie'], ['изложба', 'exposition'], ['изкуство', 'art'], ['талант', 'talent']
    ],
    phrases: [
      { words: ['Отивам', 'на', 'кино'], french: 'Je vais au cinéma.' },
      { words: ['Филмът', 'е', 'интересен'], french: 'Le film est intéressant.' },
      { words: ['Обичам', 'изкуството'], french: 'J’aime l’art.' }
    ]
  }),
  makeLesson({
    id: 'science',
    title: 'La science et la découverte',
    description: 'Parler des expériences, des théories et des recherches',
    icon: '🔬',
    color: '#0891b2',
    words: [
      ['наука', 'science'], ['откритие', 'découverte'], ['експеримент', 'expérience'], ['въпрос', 'question'],
      ['отговор', 'réponse'], ['знание', 'connaissance'], ['теория', 'théorie'], ['изследване', 'recherche'],
      ['компютър', 'ordinateur'], ['лаборатория', 'laboratoire'], ['наблюдение', 'observation'], ['хипотеза', 'hypothèse']
    ],
    phrases: [
      { words: ['Правя', 'експеримент'], french: 'Je fais une expérience.' },
      { words: ['Това', 'е', 'важно', 'откритие'], french: 'C’est une découverte importante.' },
      { words: ['Уча', 'за', 'изпит'], french: 'J’étudie pour l’examen.' }
    ]
  }),
  makeLesson({
    id: 'traditions',
    title: 'Les traditions et les fêtes',
    description: 'Découvrir les coutumes, les célébrations et le partage',
    icon: '🎊',
    color: '#d97706',
    words: [
      ['традиция', 'tradition'], ['празник', 'fête'], ['обичай', 'coutume'], ['танц', 'danse'],
      ['песен', 'chanson'], ['храна', 'nourriture'], ['маса', 'table'], ['гост', 'invité'],
      ['подарък', 'cadeau'], ['късмет', 'chance'], ['щастие', 'bonheur'], ['заедно', 'ensemble']
    ],
    phrases: [
      { words: ['Обичам', 'българските', 'празници'], french: 'J’aime les fêtes bulgares.' },
      { words: ['Семейството', 'е', 'заедно'], french: 'La famille est ensemble.' },
      { words: ['Пожелавам', 'ти', 'късмет', '!'], french: 'Je te souhaite de la chance !' }
    ]
  })
]
