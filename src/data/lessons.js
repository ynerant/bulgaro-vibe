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
      }
    ]
  }
]
