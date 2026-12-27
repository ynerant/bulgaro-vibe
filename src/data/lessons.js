export const units = [
  {
    id: 'unit-1',
    title: 'Les bases',
    description: 'Alphabet, salutions et nombres',
    icon: '🌱',
    color: '#58cc02',
    lessons: ['alphabet', 'greetings', 'numbers']
  },
  {
    id: 'unit-2',
    title: 'La vie quotidienne',
    description: 'Famille, corps, émotions, nourriture',
    icon: '🏠',
    color: '#1cb0f6',
    lessons: ['family', 'body', 'emotions', 'food']
  },
  {
    id: 'unit-3',
    title: 'En déplacement',
    description: 'Verbes, couleurs, voyage, temps',
    icon: '✈️',
    color: '#ff9600',
    lessons: ['verbs', 'colors', 'travel', 'time']
  }
]

export const cosmetics = [
  { id: 'theme-ocean', name: 'Thème Océan', type: 'theme', price: 100, icon: '🌊', description: 'Change les couleurs de l\'app en bleu océan' },
  { id: 'theme-sunset', name: 'Thème Coucher de soleil', type: 'theme', price: 100, icon: '🌅', description: 'Couleurs chaudes et orangées' },
  { id: 'theme-forest', name: 'Thème Forêt', type: 'theme', price: 100, icon: '🌲', description: 'Verts naturels et apaisants' },
  { id: 'frame-gold', name: 'Cadre doré', type: 'frame', price: 50, icon: '🏆', description: 'Un cadre doré pour ton avatar' },
  { id: 'frame-neon', name: 'Cadre néon', type: 'frame', price: 50, icon: '💡', description: 'Un cadre lumineux néon' },
  { id: 'mascot-owl', name: 'Mascote hibou', type: 'mascot', price: 200, icon: '🦉', description: 'Un hibou sage pour t\'accompagner' },
  { id: 'mascot-robot', name: 'Mascote robot', type: 'mascot', price: 200, icon: '🤖', description: 'Un robot futuriste' },
  { id: 'mascot-dragon', name: 'Mascote dragon', type: 'mascot', price: 200, icon: '🐉', description: 'Un dragon bulgare légendaire' }
]

export const lessons = [
  {
    id: 'alphabet',
    title: 'L\'alphabet cyrillique',
    description: 'Découvrez les 30 lettres de l\'alphabet bulgare',
    icon: '🔤',
    color: '#58cc02',
    exercises: [
      {
        type: 'choice',
        prompt: 'Quelle est la première lettre de l\'alphabet bulgare ?',
        options: ['А (a)', 'Б (b)', 'В (v)', 'Г (g)'],
        correct: 0,
        explanation: 'А est la première lettre, prononcé "a" comme en français.'
      },
      {
        type: 'match',
        prompt: 'Associez les lettres à leur prononciation',
        left: [
          { text: 'А', pair: 1 },
          { text: 'Б', pair: 2 },
          { text: 'В', pair: 3 }
        ],
        right: [
          { text: 'v', pair: 3 },
          { text: 'a', pair: 1 },
          { text: 'b', pair: 2 }
        ],
        explanation: 'А=a, Б=b, В=v'
      },
      {
        type: 'fill',
        prompt: 'Écris en cyrillique la lettre "Б" (b) :',
        answer: 'б',
        transliteration: 'b',
        accepted: ['Б'],
        hint: 'C\'est la deuxième lettre de l\'alphabet',
        explanation: 'Б (bè) est la deuxième lettre, prononcé "b".'
      },
      {
        type: 'choice',
        prompt: 'Combien de lettres compte l\'alphabet bulgare ?',
        options: ['30', '32', '28', '33'],
        correct: 0,
        explanation: 'L\'alphabet bulgare compte 30 lettres.'
      }
    ]
  },
  {
    id: 'greetings',
    title: 'Salutions de base',
    description: 'Apprenez à saluer en bulgare',
    icon: '👋',
    color: '#1cb0f6',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "Bonjour" en bulgare ?',
        options: ['Здравейте (Zdravejte)', 'Довиждане (Dovijdane)', 'Лека нощ (Leka nosht)', 'Мерси (Mersi)'],
        correct: 0,
        explanation: '"Здравейте" (Zdravejte) signifie Bonjour.'
      },
      {
        type: 'match',
        prompt: 'Associez les salutions à leur sens',
        left: [
          { text: 'Здравейте', pair: 1 },
          { text: 'Благодаря', pair: 2 },
          { text: 'Довиждане', pair: 3 }
        ],
        right: [
          { text: 'Merci', pair: 2 },
          { text: 'Au revoir', pair: 3 },
          { text: 'Bonjour', pair: 1 }
        ],
        explanation: 'Здравейте=Bonjour, Благодаря=Merci, Довиждане=Au revoir'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "Merci" en bulgare ?',
        answer: 'Благодаря',
        transliteration: 'Blagodarya',
        accepted: ['благодаря', 'blagodarya'],
        hint: 'Commence par Б',
        explanation: '"Благодаря" (Blagodarya) signifie Merci.'
      },
      {
        type: 'order',
        prompt: 'Construis : "Bonjour, comment ça va ?"',
        words: ['Здравейте', ',', 'как', 'си', 'е', '?'],
        answer: 'Здравейте , как си е ?',
        explanation: '"Здравейте, как си е?" = Bonjour, comment ça va ?'
      }
    ]
  },
  {
    id: 'numbers',
    title: 'Les nombres (1-10)',
    description: 'Comptez de 1 à 10 en bulgare',
    icon: '🔢',
    color: '#ffc800',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "un" en bulgare ?',
        options: ['Едно (Edno)', 'Две (Dve)', 'Три (Tri)', 'Четири (Chetiri)'],
        correct: 0,
        explanation: '"Едно" (Edno) signifie un.'
      },
      {
        type: 'match',
        prompt: 'Associez les nombres',
        left: [
          { text: 'Едно', pair: 1 },
          { text: 'Две', pair: 2 },
          { text: 'Три', pair: 3 }
        ],
        right: [
          { text: '2', pair: 2 },
          { text: '3', pair: 3 },
          { text: '1', pair: 1 }
        ],
        explanation: 'Едно=1, Две=2, Три=3'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "cinq" en bulgare ?',
        answer: 'Пет',
        transliteration: 'Pet',
        accepted: ['пет', 'pet'],
        hint: 'Commence par П',
        explanation: '"Пет" (Pet) signifie cinq.'
      },
      {
        type: 'listen',
        prompt: 'Écoutez et choisissez le nombre',
        audioText: 'Десет',
        options: ['Десет (10)', 'Девет (9)', 'Осем (8)', 'Пет (5)'],
        correct: 0,
        explanation: '"Десет" (Deset) signifie dix.'
      }
    ]
  },
  {
    id: 'family',
    title: 'La famille',
    description: 'Parlez de votre famille en bulgare',
    icon: '👨‍👩‍👧',
    color: '#ce82ff',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "mère" en bulgare ?',
        options: ['Майка (Maika)', 'Баща (Bacshta)', 'Брат (Brat)', 'Сестра (Sestra)'],
        correct: 0,
        explanation: '"Майка" (Maika) signifie mère.'
      },
      {
        type: 'match',
        prompt: 'Associez les membres de la famille',
        left: [
          { text: 'Майка', pair: 1 },
          { text: 'Баща', pair: 2 },
          { text: 'Брат', pair: 3 },
          { text: 'Сестра', pair: 4 }
        ],
        right: [
          { text: 'Frère', pair: 3 },
          { text: 'Mère', pair: 1 },
          { text: 'Sœur', pair: 4 },
          { text: 'Père', pair: 2 }
        ],
        explanation: 'Майка=mère, Баща=père, Брат=frère, Сестра=sœur'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "frère" en bulgare ?',
        answer: 'Брат',
        transliteration: 'Brat',
        accepted: ['брат', 'brat'],
        hint: 'Commence par Б',
        explanation: '"Брат" (Brat) signifie frère.'
      }
    ]
  },
  {
    id: 'verbs',
    title: 'Verbes essentiels',
    description: 'Les verbes les plus utilisés au présent',
    icon: '🏃',
    color: '#ff6b6b',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "je suis" en bulgare ?',
        options: ['Съм (Sъm)', 'Имам (Imam)', 'Знам (Znam)', 'Мога (Moga)'],
        correct: 0,
        explanation: '"Съм" (Sъm) est la forme "je suis" du verbe être.'
      },
      {
        type: 'match',
        prompt: 'Associez les verbes',
        left: [
          { text: 'Съм', pair: 1 },
          { text: 'Имам', pair: 2 },
          { text: 'Знам', pair: 3 }
        ],
        right: [
          { text: 'j\'ai', pair: 2 },
          { text: 'je sais', pair: 3 },
          { text: 'je suis', pair: 1 }
        ],
        explanation: 'Съм=je suis, Имам=j\'ai, Знам=je sais'
      },
      {
        type: 'order',
        prompt: 'Construis : "Je suis bulgare"',
        words: ['Аз', 'съм', 'българин'],
        answer: 'Аз съм българин',
        explanation: '"Аз съм българин" = Je suis bulgare.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "je sais" en bulgare ?',
        answer: 'Знам',
        transliteration: 'Znam',
        accepted: ['znam'],
        hint: 'Verbe "savoir", première personne',
        explanation: '"Знам" (Znam) signifie "je sais".'
      }
    ]
  },
  {
    id: 'body',
    title: 'Le corps',
    description: 'Les parties du corps en bulgare',
    icon: '🫀',
    color: '#ff85a2',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "tête" en bulgare ?',
        options: ['Глава (Glava)', 'Ръка (R\'ka)', 'Крак (Krak)', 'Око (Oko)'],
        correct: 0,
        explanation: '"Глава" (Glava) signifie tête.'
      },
      {
        type: 'match',
        prompt: 'Associez les parties du corps',
        left: [
          { text: 'Глава', pair: 1 },
          { text: 'Ръка', pair: 2 },
          { text: 'Око', pair: 3 }
        ],
        right: [
          { text: 'Œil', pair: 3 },
          { text: 'Tête', pair: 1 },
          { text: 'Main', pair: 2 }
        ],
        explanation: 'Глава=tête, Ръка=main, Око=œil'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "œil" en bulgare ?',
        answer: 'Око',
        transliteration: 'Oko',
        accepted: ['око', 'oko'],
        hint: 'Commence par О',
        explanation: '"Око" (Oko) signifie œil.'
      }
    ]
  },
  {
    id: 'emotions',
    title: 'Les émotions',
    description: 'Exprimez vos sentiments en bulgare',
    icon: '😊',
    color: '#ffd93d',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "heureux" en bulgare ?',
        options: ['Щастлив (Shtastliv)', 'Тъжен (Tzhan)', 'Ядосан (Yadosan)', 'Уморен (Umoren)'],
        correct: 0,
        explanation: '"Щастлив" (Shtastliv) signifie heureux.'
      },
      {
        type: 'match',
        prompt: 'Associez les émotions',
        left: [
          { text: 'Щастлив', pair: 1 },
          { text: 'Тъжен', pair: 2 },
          { text: 'Уморен', pair: 3 }
        ],
        right: [
          { text: 'Fatigué', pair: 3 },
          { text: 'Heureux', pair: 1 },
          { text: 'Triste', pair: 2 }
        ],
        explanation: 'Щастлив=heureux, Тъжен=triste, Уморен=fatigué'
      },
      {
        type: 'order',
        prompt: 'Construis : "Je suis heureux"',
        words: ['Аз', 'съм', 'щастлив'],
        answer: 'Аз съм щастлив',
        explanation: '"Аз съм щастлив" = Je suis heureux.'
      }
    ]
  },
  {
    id: 'food',
    title: 'La nourriture',
    description: 'Commandez au restaurant en bulgare',
    icon: '🍽️',
    color: '#ff9600',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "pain" en bulgare ?',
        options: ['Хляб (Hlyab)', 'Вода (Voda)', 'Мляко (Mlyako)', 'Сирене (Sirene)'],
        correct: 0,
        explanation: '"Хляб" (Hlyab) signifie pain.'
      },
      {
        type: 'match',
        prompt: 'Associez les aliments',
        left: [
          { text: 'Хляб', pair: 1 },
          { text: 'Вода', pair: 2 },
          { text: 'Сирене', pair: 3 }
        ],
        right: [
          { text: 'Eau', pair: 2 },
          { text: 'Fromage', pair: 3 },
          { text: 'Pain', pair: 1 }
        ],
        explanation: 'Хляб=pain, Вода=eau, Сирене=fromage'
      },
      {
        type: 'listen',
        prompt: 'Écoutez et choisissez',
        audioText: 'Сметката, моля',
        options: ['L\'addition, s\'il vous plaît', 'L\'eau, s\'il vous plaît', 'Le pain, s\'il vous plaît', 'Le fromage, s\'il vous plaît'],
        correct: 0,
        explanation: '"Сметката, моля" = L\'addition, s\'il vous plaît.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "fromage" en bulgare ?',
        answer: 'Сирене',
        transliteration: 'Sirene',
        accepted: ['сирене', 'sirene'],
        hint: 'Commence par С',
        explanation: '"Сирене" (Sirene) signifie fromage.'
      }
    ]
  },
  {
    id: 'colors',
    title: 'Les couleurs',
    description: 'Décrivez ce qui vous entoure',
    icon: '🎨',
    color: '#9b59b6',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "rouge" en bulgare ?',
        options: ['Червено (Cherveno)', 'Синьо (Sinyo)', 'Зелено (Zeleno)', 'Жълто (Zhãlto)'],
        correct: 0,
        explanation: '"Червено" (Cherveno) signifie rouge.'
      },
      {
        type: 'match',
        prompt: 'Associez les couleurs',
        left: [
          { text: 'Червено', pair: 1 },
          { text: 'Синьо', pair: 2 },
          { text: 'Зелено', pair: 3 }
        ],
        right: [
          { text: 'Bleu', pair: 2 },
          { text: 'Rouge', pair: 1 },
          { text: 'Vert', pair: 3 }
        ],
        explanation: 'Червено=rouge, Синьо=bleu, Зелено=vert'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "blanc" en bulgare ?',
        answer: 'Бяло',
        transliteration: 'Byalo',
        accepted: ['бяло', 'byalo'],
        hint: 'Commence par Б',
        explanation: '"Бяло" (Byalo) signifie blanc.'
      }
    ]
  },
  {
    id: 'travel',
    title: 'Voyager',
    description: 'Les bases pour voyager en Bulgarie',
    icon: '✈️',
    color: '#ff4b4b',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "gare" en bulgare ?',
        options: ['Гара (Gara)', 'Летище (Letishte)', 'Хотел (Hotel)', 'Магазин (Magazin)'],
        correct: 0,
        explanation: '"Гара" (Gara) signifie gare.'
      },
      {
        type: 'match',
        prompt: 'Associez les lieux de voyage',
        left: [
          { text: 'Гара', pair: 1 },
          { text: 'Летище', pair: 2 },
          { text: 'Хотел', pair: 3 }
        ],
        right: [
          { text: 'Hôtel', pair: 3 },
          { text: 'Gare', pair: 1 },
          { text: 'Aéroport', pair: 2 }
        ],
        explanation: 'Гара=gare, Летище=aéroport, Хотел=hôtel'
      },
      {
        type: 'order',
        prompt: 'Construis : "Où est la gare ?"',
        words: ['Къде', 'е', 'гарата', '?'],
        answer: 'Къде е гарата ?',
        explanation: '"Къде е гарата?" = Où est la gare ?'
      }
    ]
  },
  {
    id: 'time',
    title: 'Le temps et les jours',
    description: 'Parlez du temps et des jours de la semaine',
    icon: '📅',
    color: '#00c2ff',
    exercises: [
      {
        type: 'choice',
        prompt: 'Comment dit-on "lundi" en bulgare ?',
        options: ['Понеделник (Ponedelnik)', 'Вторник (Vtornik)', 'Сряда (Sryada)', 'Четвъртък (Chetvartak)'],
        correct: 0,
        explanation: '"Понеделник" (Ponedelnik) signifie lundi.'
      },
      {
        type: 'match',
        prompt: 'Associez les jours',
        left: [
          { text: 'Понеделник', pair: 1 },
          { text: 'Вторник', pair: 2 },
          { text: 'Сряда', pair: 3 }
        ],
        right: [
          { text: 'Mercredi', pair: 3 },
          { text: 'Lundi', pair: 1 },
          { text: 'Mardi', pair: 2 }
        ],
        explanation: 'Понеделник=lundi, Вторник=mardi, Сряда=mercredi'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "aujourd\'hui" en bulgare ?',
        answer: 'Днес',
        transliteration: 'Dnes',
        accepted: ['днес', 'dnes'],
        hint: 'Commence par Д',
        explanation: '"Днес" (Dnes) signifie aujourd\'hui.'
      }
    ]
  }
]
