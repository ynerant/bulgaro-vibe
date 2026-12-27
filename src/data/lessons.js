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
        type: 'choice',
        prompt: 'Comment prononce-t-on le son "f" en bulgare ?',
        options: ['Ф (ef)', 'Х (kha)', 'Ц (tsé)', 'Ч (tché)'],
        correct: 0,
        explanation: 'Ф (ef) correspond au son "f" français.'
      },
      {
        type: 'choice',
        prompt: 'Quelle lettre correspond au son "ch" comme dans "chat" ?',
        options: ['Ш (cha)', 'Щ (chtcha)', 'Ч (tché)', 'Ж (jè)'],
        correct: 2,
        explanation: 'Ч (tché) correspond au son "tch".'
      },
      {
        type: 'choice',
        prompt: 'Combien de lettres compte l\'alphabet bulgare ?',
        options: ['30', '32', '28', '33'],
        correct: 0,
        explanation: 'L\'alphabet bulgare compte 30 lettres.'
      },
      {
        type: 'fill',
        prompt: 'Écris en cyrillique la lettre "Б" (b) :',
        answer: 'б',
        accepted: ['Б'],
        hint: 'C\'est la deuxième lettre de l\'alphabet',
        explanation: 'Б (bè) est la deuxième lettre, prononcé "b".'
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
        type: 'choice',
        prompt: 'Comment dit-on "Au revoir" en bulgare ?',
        options: ['Довиждане (Dovijdane)', 'Здравейте (Zdravejte)', 'Благодаря (Blagodarya)', 'Моля (Molya)'],
        correct: 0,
        explanation: '"Довиждане" (Dovijdane) signifie Au revoir.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "Merci" en bulgare ?',
        options: ['Благодаря (Blagodarya)', 'Моля (Molya)', 'Да (Da)', 'Не (Ne)'],
        correct: 0,
        explanation: '"Благодаря" (Blagodarya) signifie Merci.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "Oui" en bulgare ? (en cyrillique)',
        answer: 'Да',
        accepted: ['да'],
        hint: 'Commence par Д',
        explanation: '"Да" (Da) signifie Oui.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "Non" en bulgare ? (en cyrillique)',
        answer: 'Не',
        accepted: ['не'],
        hint: 'Commence par Н',
        explanation: '"Не" (Ne) signifie Non.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "Bonsoir" en bulgare ?',
        options: ['Добър вечер (Dobar vecher)', 'Добро утро (Dobro utro)', 'Лека нощ (Leka nosht)', 'Здравейте (Zdravejte)'],
        correct: 0,
        explanation: '"Добър вечер" (Dobar vecher) signifie Bonsoir.'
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
        type: 'choice',
        prompt: 'Comment dit-on "deux" en bulgare ?',
        options: ['Две (Dve)', 'Три (Tri)', 'Пет (Pet)', 'Шест (Shest)'],
        correct: 0,
        explanation: '"Две" (Dve) signifie deux.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "trois" en bulgare ? (en cyrillique)',
        answer: 'Три',
        accepted: ['три'],
        hint: 'Commence par Т',
        explanation: '"Три" (Tri) signifie trois.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "cinq" en bulgare ? (en cyrillique)',
        answer: 'Пет',
        accepted: ['пет'],
        hint: 'Commence par П',
        explanation: '"Пет" (Pet) signifie cinq.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "dix" en bulgare ?',
        options: ['Десет (Deset)', 'Девет (Devet)', 'Осем (Osom)', 'Единайсет (Edinaïset)'],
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
        type: 'choice',
        prompt: 'Comment dit-on "père" en bulgare ?',
        options: ['Баща (Bacshta)', 'Майка (Maika)', 'Син (Syn)', 'Дъщеря (Dastcherya)'],
        correct: 0,
        explanation: '" Баща" (Bacshta) signifie père.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "frère" en bulgare ? (en cyrillique)',
        answer: 'Брат',
        accepted: ['брат'],
        hint: 'Commence par Б',
        explanation: '"Брат" (Brat) signifie frère.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "sœur" en bulgare ? (en cyrillique)',
        answer: 'Сестра',
        accepted: ['сестра'],
        hint: 'Commence par С',
        explanation: '"Сестра" (Sestra) signifie sœur.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "fils" en bulgare ?',
        options: ['Син (Syn)', 'Дъщеря (Dastcherya)', 'Брат (Brat)', 'Сестра (Sestra)'],
        correct: 0,
        explanation: '"Син" (Syn) signifie fils.'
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
        prompt: 'Comment dit-on "être" en bulgare ?',
        options: ['Съм (Sъm)', 'Имам (Imam)', 'Отивам (Otivam)', 'Виждам (Vijdam)'],
        correct: 0,
        explanation: '"Съм" (Sъm) est la forme "je suis" du verbe être.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "avoir" en bulgare ?',
        options: ['Имам (Imam)', 'Съм (Sъm)', 'Знам (Znam)', 'Мога (Moga)'],
        correct: 0,
        explanation: '"Имам" (Imam) signifie "j\'ai".'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "je sais" en bulgare ? (en cyrillique)',
        answer: 'Знам',
        accepted: ['znam'],
        hint: 'Verbe "savoir", première personne',
        explanation: '"Знам" (Znam) signifie "je sais".'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "je peux" en bulgare ? (en cyrillique)',
        answer: 'Мога',
        accepted: ['moga'],
        hint: 'Verbe "pouvoir", première personne',
        explanation: '"Мога" (Moga) signifie "je peux".'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "je veux" en bulgare ?',
        options: ['Искам (Iskam)', 'Обичам (Obicham)', 'Трябва (Tryabva)', 'Мога (Moga)'],
        correct: 0,
        explanation: '"Искам" (Iskam) signifie "je veux".'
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
        type: 'choice',
        prompt: 'Comment dit-on "bleu" en bulgare ?',
        options: ['Синьо (Sinyo)', 'Червено (Cherveno)', 'Зелено (Zeleno)', 'Бяло (Byalo)'],
        correct: 0,
        explanation: '"Синьо" (Sinyo) signifie bleu.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "vert" en bulgare ? (en cyrillique)',
        answer: 'Зелено',
        accepted: ['зелено'],
        hint: 'Commence par З',
        explanation: '"Зелено" (Zeleno) signifie vert.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "blanc" en bulgare ? (en cyrillique)',
        answer: 'Бяло',
        accepted: ['бяло'],
        hint: 'Commence par Б',
        explanation: '"Бяло" (Byalo) signifie blanc.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "noir" en bulgare ?',
        options: ['Черно (Chernо)', 'Сиво (Sivo)', 'Кафяво (Kafyavo)', 'Оранжево (Orangevo)'],
        correct: 0,
        explanation: '"Черно" (Chernо) signifie noir.'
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
        type: 'fill',
        prompt: 'Comment dit-on "eau" en bulgare ? (en cyrillique)',
        answer: 'Вода',
        accepted: ['вода'],
        hint: 'Commence par В',
        explanation: '"Вода" (Voda) signifie eau.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "fromage" en bulgare ? (en cyrillique)',
        answer: 'Сирене',
        accepted: ['сирене'],
        hint: 'Commence par С',
        explanation: '"Сирене" (Sirene) signifie fromage.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "l\'addition" en bulgare ?',
        options: ['Сметката (Smetkata)', 'Меню (Menu)', 'Порция (Portsiya)', 'Салата (Salata)'],
        correct: 0,
        explanation: '"Сметката" (Smetkata) signifie l\'addition.'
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
        type: 'fill',
        prompt: 'Comment dit-on "aéroport" en bulgare ? (en cyrillique)',
        answer: 'Летище',
        accepted: ['летище'],
        hint: 'Commence par Л',
        explanation: '"Летище" (Letishte) signifie aéroport.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "billet" en bulgare ? (en cyrillique)',
        answer: 'Билет',
        accepted: ['билет'],
        hint: 'Commence par Б',
        explanation: '"Билет" (Bilet) signifie billet.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "droite" en bulgare ?',
        options: ['Дясно (Dyasno)', 'Ляво (Lyavo)', 'Право (Pravo)', 'Наляво (Nalyavo)'],
        correct: 0,
        explanation: '"Дясно" (Dyasno) signifie droite.'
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
        type: 'fill',
        prompt: 'Comment dit-on "aujourd\'hui" en bulgare ? (en cyrillique)',
        answer: 'Днес',
        accepted: ['днес'],
        hint: 'Commence par Д',
        explanation: '"Днес" (Dnes) signifie aujourd\'hui.'
      },
      {
        type: 'fill',
        prompt: 'Comment dit-on "demain" en bulgare ? (en cyrillique)',
        answer: 'Утре',
        accepted: ['утре'],
        hint: 'Commence par У',
        explanation: '"Утре" (Utre) signifie demain.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "hier" en bulgare ?',
        options: ['Вчера (Vchera)', 'Утре (Utre)', 'Днес (Dnes)', 'Понякога (Ponyakoga)'],
        correct: 0,
        explanation: '"Вчера" (Vchera) signifie hier.'
      }
    ]
  }
]
