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
        type: 'choice',
        prompt: 'Quelle lettre prononce-t-on "cha" ?',
        options: ['Ш', 'Щ', 'Ч', 'Ж'],
        correct: 0,
        explanation: 'Ш (cha) correspond au "ch" de "chat".'
      },
      {
        type: 'choice',
        prompt: 'Le son "j" se note comment en bulgare ?',
        options: ['Ж', 'З', 'Й', 'Ш'],
        correct: 0,
        explanation: 'Ж (jè) correspond au son "j".'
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
        type: 'choice',
        prompt: 'Comment dit-on "Oui" en bulgare ?',
        options: ['Да (Da)', 'Не (Ne)', 'Може (Može)', 'Сигурно (Sigurno)'],
        correct: 0,
        explanation: '"Да" (Da) signifie Oui.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "Non" en bulgare ?',
        options: ['Не (Ne)', 'Да (Da)', 'Моля (Molya)', 'Благодаря (Blagodarya)'],
        correct: 0,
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
        type: 'choice',
        prompt: 'Comment dit-on "trois" en bulgare ?',
        options: ['Три (Tri)', 'Четири (Chetiri)', 'Пет (Pet)', 'Седем (Sедем)'],
        correct: 0,
        explanation: '"Три" (Tri) signifie trois.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "quatre" en bulgare ?',
        options: ['Четири (Chetiri)', 'Пет (Pet)', 'Шест (Shest)', 'Седем (Sедем)'],
        correct: 0,
        explanation: '"Четири" (Chetiri) signifie quatre.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "cinq" en bulgare ?',
        options: ['Пет (Pet)', 'Шест (Shest)', 'Седем (Sедем)', 'Осем (Osom)'],
        correct: 0,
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
        explanation: '"Баща" (Bacshta) signifie père.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "frère" en bulgare ?',
        options: ['Брат (Brat)', 'Сестра (Sestra)', 'Баба (Baba)', 'Дядо (Dyado)'],
        correct: 0,
        explanation: '"Брат" (Brat) signifie frère.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "sœur" en bulgare ?',
        options: ['Сестра (Sestra)', 'Брат (Brat)', 'Майка (Maika)', 'Баща (Bacshta)'],
        correct: 0,
        explanation: '"Сестра" (Sestra) signifie sœur.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "fils" en bulgare ?',
        options: ['Син (Syn)', 'Дъщеря (Dastcherya)', 'Брат (Brat)', 'Сестра (Sestra)'],
        correct: 0,
        explanation: '"Син" (Syn) signifie fils.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "fille" en bulgare ?',
        options: ['Дъщеря (Dastcherya)', 'Син (Syn)', 'Сестра (Sestra)', 'Брат (Brat)'],
        correct: 0,
        explanation: '"Дъщеря" (Dastcherya) signifie fille.'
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
        type: 'choice',
        prompt: 'Comment dit-on "eau" en bulgare ?',
        options: ['Вода (Voda)', 'Хляб (Hlyab)', 'Мляко (Mlyako)', 'Кафе (Kafe)'],
        correct: 0,
        explanation: '"Вода" (Voda) signifie eau.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "lait" en bulgare ?',
        options: ['Мляко (Mlyako)', 'Вода (Voda)', 'Сок (Sok)', 'Вино (Vino)'],
        correct: 0,
        explanation: '"Мляко" (Mlyako) signifie lait.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "fromage" en bulgare ?',
        options: ['Сирене (Sirene)', 'Хляб (Hlyab)', 'Мляко (Mlyako)', 'Яйца (Yaytsa)'],
        correct: 0,
        explanation: '"Сирене" (Sirene) signifie fromage.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "poulet" en bulgare ?',
        options: ['Пиле (Pile)', 'Говеждо (Govezhdo)', 'Риба (Riba)', 'Картофи (Kartofi)'],
        correct: 0,
        explanation: '"Пиле" (Pile) signifie poulet.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "addition" en bulgare ?',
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
        type: 'choice',
        prompt: 'Comment dit-on "aéroport" en bulgare ?',
        options: ['Летище (Letishte)', 'Гара (Gara)', 'Пристанище (Pristanishte)', 'Автогара (Avtogara)'],
        correct: 0,
        explanation: '"Летище" (Letishte) signifie aéroport.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "hôtel" en bulgare ?',
        options: ['Хотел (Hotel)', 'Гара (Gara)', 'Летище (Letishte)', 'Ресторант (Restorant)'],
        correct: 0,
        explanation: '"Хотел" (Hotel) signifie hôtel.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "billet" en bulgare ?',
        options: ['Билет (Bilet)', 'Паспорт (Pasport)', 'Виза (Viza)', 'Багаж (Bagazh)'],
        correct: 0,
        explanation: '"Билет" (Bilet) signifie billet.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "passage/piéton" en bulgare ?',
        options: ['Пешеходна пътека (Peshehodna puteka)', 'Шосе (Shose)', 'Улица (Ulitsa)', 'Площад (Ploshtad)'],
        correct: 0,
        explanation: '"Пешеходна пътека" signifie passage piéton.'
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
        type: 'choice',
        prompt: 'Comment dit-on "mardi" en bulgare ?',
        options: ['Вторник (Vtornik)', 'Сряда (Sryada)', 'Четвъртък (Chetvartak)', 'Петък (Petak)'],
        correct: 0,
        explanation: '"Вторник" (Vtornik) signifie mardi.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "mercredi" en bulgare ?',
        options: ['Сряда (Sryada)', 'Четвъртък (Chetvartak)', 'Петък (Petak)', 'Събота (Sabota)'],
        correct: 0,
        explanation: '"Сряда" (Sryada) signifie mercredi.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "aujourd\'hui" en bulgare ?',
        options: ['Днес (Dnes)', 'Утре (Utre)', 'Вчера (Vchera)', 'Вечер (Vechер)'],
        correct: 0,
        explanation: '"Днес" (Dnes) signifie aujourd\'hui.'
      },
      {
        type: 'choice',
        prompt: 'Comment dit-on "demain" en bulgare ?',
        options: ['Утре (Utre)', 'Днес (Dnes)', 'Вчера (Vchera)', 'Винаги (Vinagi)'],
        correct: 0,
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
