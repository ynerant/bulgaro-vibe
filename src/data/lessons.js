import { extraExercises } from './lessons-extra.js'

export const units = [
  {
    id: 'unit-1',
    title: 'Les bases',
    description: 'Alphabet, salutions et nombres',
    icon: '🌱',
    color: '#58cc02',
    lessons: ['alphabet', 'greetings', 'numbers', 'prices']
  },
  {
    id: 'unit-2',
    title: 'La vie quotidienne',
    description: 'Famille, corps, émotions, nourriture, routine',
    icon: '🏠',
    color: '#1cb0f6',
    lessons: ['family', 'body', 'emotions', 'food', 'routine']
  },
  {
    id: 'unit-3',
    title: 'En déplacement',
    description: 'Verbes, couleurs, voyage, temps, directions',
    icon: '✈️',
    color: '#ff9600',
    lessons: ['verbs', 'colors', 'travel', 'time', 'directions']
  },
  {
    id: 'unit-4',
    title: 'Au quotidien',
    description: 'Travail, études, santé, technology',
    icon: '💼',
    color: '#ce82ff',
    lessons: ['work', 'health', 'tech', 'school']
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
      { type: 'choice', prompt: 'Quelle est la première lettre de l\'alphabet bulgare ?', options: ['А (a)', 'Б (b)', 'В (v)', 'Г (g)'], correct: 0, explanation: 'А est la première lettre.' },
      { type: 'match', prompt: 'Associez les lettres à leur prononciation', left: [{ text: 'А', pair: 1 }, { text: 'Б', pair: 2 }, { text: 'В', pair: 3 }], right: [{ text: 'v', pair: 3 }, { text: 'a', pair: 1 }, { text: 'b', pair: 2 }], explanation: 'А=a, Б=b, В=v' },
      { type: 'choice', prompt: 'Comment prononce-t-on le son "f" en bulgare ?', options: ['Ф (ef)', 'Х (kha)', 'Ц (tsé)', 'Ч (tché)'], correct: 0, explanation: 'Ф correspond au son "f".' },
      { type: 'listen', prompt: 'Écoutez la lettre', audioText: 'Ш', options: ['Ш (cha)', 'Щ (chtcha)', 'Ч (tché)', 'Ж (jè)'], correct: 0, explanation: 'Ш (cha) correspond au "ch".' },
      { type: 'choice', prompt: 'Combien de lettres compte l\'alphabet bulgare ?', options: ['30', '32', '28', '33'], correct: 0, explanation: 'L\'alphabet bulgare compte 30 lettres.' },
      { type: 'match', prompt: 'Associez les sons', left: [{ text: 'Ж', pair: 1 }, { text: 'З', pair: 2 }, { text: 'Ц', pair: 3 }], right: [{ text: 'ts', pair: 3 }, { text: 'j', pair: 1 }, { text: 'z', pair: 2 }], explanation: 'Ж=j, З=z, Ц=ts' }
    ]
  },
  {
    id: 'greetings',
    title: 'Salutions de base',
    description: 'Apprenez à saluer en bulgare',
    icon: '👋',
    color: '#1cb0f6',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "Bonjour" en bulgare ?', options: ['Здравейте', 'Довиждане', 'Лека нощ', 'Мерси'], correct: 0, explanation: '"Здравейте" = Bonjour.' },
      { type: 'match', prompt: 'Associez les salutions', left: [{ text: 'Здравейте', pair: 1 }, { text: 'Благодаря', pair: 2 }, { text: 'Довиждане', pair: 3 }], right: [{ text: 'Merci', pair: 2 }, { text: 'Au revoir', pair: 3 }, { text: 'Bonjour', pair: 1 }], explanation: 'Здравейте=Bonjour, Благодаря=Merci' },
      { type: 'choice', prompt: 'Comment dit-on "Au revoir" ?', options: ['Довиждане', 'Здравейте', 'Благодаря', 'Моля'], correct: 0, explanation: '"Довиждане" = Au revoir.' },
      { type: 'order', prompt: 'Construis : "Bonjour, comment ça va ?"', words: ['Здравейте', ',', 'как', 'си', 'е', '?'], traps: ['добър', 'вечер'], answer: 'Здравейте , как си е ?', explanation: '"Здравейте, как си е?" = Bonjour, comment ça va ?' },
      { type: 'listen', prompt: 'Écoutez et choisissez', audioText: 'Благодаря', options: ['Merci', 'Au revoir', 'Bonjour', 'Bonne nuit'], correct: 0, explanation: '"Благодаря" = Merci.' },
      { type: 'choice', prompt: 'Comment dit-on "Bonne nuit" ?', options: ['Лека нощ', 'Добро утро', 'Добър вечер', 'Здравейте'], correct: 0, explanation: '"Лека нощ" = Bonne nuit.' }
    ]
  },
  {
    id: 'numbers',
    title: 'Les nombres (1-10)',
    description: 'Comptez de 1 à 10 en bulgare',
    icon: '🔢',
    color: '#ffc800',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "un" ?', options: ['Едно', 'Две', 'Три', 'Четири'], correct: 0, explanation: '"Едно" = un.' },
      { type: 'match', prompt: 'Associez les nombres', left: [{ text: 'Едно', pair: 1 }, { text: 'Две', pair: 2 }, { text: 'Три', pair: 3 }], right: [{ text: '2', pair: 2 }, { text: '3', pair: 3 }, { text: '1', pair: 1 }], explanation: 'Едно=1, Две=2, Три=3' },
      { type: 'listen', prompt: 'Écoutez le nombre', audioText: 'Пет', options: ['5', '3', '7', '2'], correct: 0, explanation: '"Пет" = 5.' },
      { type: 'choice', prompt: 'Comment dit-on "dix" ?', options: ['Десет', 'Девет', 'Осем', 'Единайсет'], correct: 0, explanation: '"Десет" = dix.' },
      { type: 'match', prompt: 'Associez 4 à 6', left: [{ text: 'Четири', pair: 4 }, { text: 'Пет', pair: 5 }, { text: 'Шест', pair: 6 }], right: [{ text: '6', pair: 6 }, { text: '4', pair: 4 }, { text: '5', pair: 5 }], explanation: 'Четири=4, Пет=5, Шест=6' },
      { type: 'order', prompt: 'Construis : "J\'ai deux pommes"', words: ['Имам', 'две', 'ябълки'], traps: ['три', 'едно'], answer: 'Имам две ябълки', explanation: '"Имам две ябълки" = J\'ai deux pommes.' }
    ]
  },
  {
    id: 'family',
    title: 'La famille',
    description: 'Parlez de votre famille en bulgare',
    icon: '👨‍👩‍👧',
    color: '#ce82ff',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "mère" ?', options: ['Майка', 'Баща', 'Брат', 'Сестра'], correct: 0, explanation: '"Майка" = mère.' },
      { type: 'match', prompt: 'Associez la famille', left: [{ text: 'Майка', pair: 1 }, { text: 'Баща', pair: 2 }, { text: 'Брат', pair: 3 }, { text: 'Сестра', pair: 4 }], right: [{ text: 'Frère', pair: 3 }, { text: 'Mère', pair: 1 }, { text: 'Sœur', pair: 4 }, { text: 'Père', pair: 2 }], explanation: 'Майка=mère, Баща=père' },
      { type: 'choice', prompt: 'Comment dit-on "père" ?', options: ['Баща', 'Майка', 'Син', 'Дъщеря'], correct: 0, explanation: '"Баща" = père.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Сестра', options: ['Sœur', 'Frère', 'Mère', 'Père'], correct: 0, explanation: '"Сестра" = sœur.' },
      { type: 'order', prompt: 'Construis : "C\'est ma mère"', words: ['Това', 'е', 'моята', 'майка'], traps: ['баща', 'брат'], answer: 'Това е моята майка', explanation: '"Това е моята майка" = C\'est ma mère.' },
      { type: 'choice', prompt: 'Comment dit-on "grand-mère" ?', options: ['Баба', 'Дядо', 'Майка', 'Баща'], correct: 0, explanation: '"Баба" = grand-mère.' }
    ]
  },
  {
    id: 'verbs',
    title: 'Verbes essentiels',
    description: 'Les verbes les plus utilisés',
    icon: '🏃',
    color: '#ff6b6b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "je suis" ?', options: ['Съм', 'Имам', 'Знам', 'Мога'], correct: 0, explanation: '"Съм" = je suis.' },
      { type: 'match', prompt: 'Associez les verbes', left: [{ text: 'Съм', pair: 1 }, { text: 'Имам', pair: 2 }, { text: 'Знам', pair: 3 }], right: [{ text: 'j\'ai', pair: 2 }, { text: 'je sais', pair: 3 }, { text: 'je suis', pair: 1 }], explanation: 'Съм=je suis, Имам=j\'ai' },
      { type: 'choice', prompt: 'Comment dit-on "j\'ai" ?', options: ['Имам', 'Съм', 'Знам', 'Мога'], correct: 0, explanation: '"Имам" = j\'ai.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Знам', options: ['je sais', 'je veux', 'je peux', 'je suis'], correct: 0, explanation: '"Знам" = je sais.' },
      { type: 'order', prompt: 'Construis : "Je suis bulgare"', words: ['Аз', 'съм', 'българин'], traps: ['искам', 'мога'], answer: 'Аз съм българин', explanation: '"Аз съм българин" = Je suis bulgare.' },
      { type: 'choice', prompt: 'Comment dit-on "je veux" ?', options: ['Искам', 'Обичам', 'Трябва', 'Мога'], correct: 0, explanation: '"Искам" = je veux.' }
    ]
  },
  {
    id: 'body',
    title: 'Le corps',
    description: 'Les parties du corps',
    icon: '🫀',
    color: '#ff85a2',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "tête" ?', options: ['Глава', 'Ръка', 'Крак', 'Око'], correct: 0, explanation: '"Глава" = tête.' },
      { type: 'match', prompt: 'Associez le corps', left: [{ text: 'Глава', pair: 1 }, { text: 'Ръка', pair: 2 }, { text: 'Око', pair: 3 }], right: [{ text: 'Œil', pair: 3 }, { text: 'Tête', pair: 1 }, { text: 'Main', pair: 2 }], explanation: 'Глава=tête, Ръка=main' },
      { type: 'choice', prompt: 'Comment dit-on "main" ?', options: ['Ръка', 'Крак', 'Глава', 'Око'], correct: 0, explanation: '"Ръка" = main.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Око', options: ['Œil', 'Oreille', 'Nez', 'Bouche'], correct: 0, explanation: '"Око" = œil.' },
      { type: 'order', prompt: 'Construis : "J\'ai mal à la tête"', words: ['Боли', 'ме', 'главата'], traps: ['ръка', 'око'], answer: 'Боли ме главата', explanation: '"Боли ме главата" = J\'ai mal à la tête.' },
      { type: 'choice', prompt: 'Comment dit-on "pied" ?', options: ['Крак', 'Ръка', 'Глава', 'Око'], correct: 0, explanation: '"Крак" = pied/jambe.' }
    ]
  },
  {
    id: 'emotions',
    title: 'Les émotions',
    description: 'Exprimez vos sentiments',
    icon: '😊',
    color: '#ffd93d',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "heureux" ?', options: ['Щастлив', 'Тъжен', 'Ядосан', 'Уморен'], correct: 0, explanation: '"Щастлив" = heureux.' },
      { type: 'match', prompt: 'Associez les émotions', left: [{ text: 'Щастлив', pair: 1 }, { text: 'Тъжен', pair: 2 }, { text: 'Уморен', pair: 3 }], right: [{ text: 'Fatigué', pair: 3 }, { text: 'Heureux', pair: 1 }, { text: 'Triste', pair: 2 }], explanation: 'Щастлив=heureux, Тъжен=triste' },
      { type: 'choice', prompt: 'Comment dit-on "triste" ?', options: ['Тъжен', 'Щастлив', 'Ядосан', 'Уморен'], correct: 0, explanation: '"Тъжен" = triste.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Уморен', options: ['Fatigué', 'Heureux', 'Triste', 'En colère'], correct: 0, explanation: '"Уморен" = fatigué.' },
      { type: 'order', prompt: 'Construis : "Je suis heureux"', words: ['Аз', 'съм', 'щастлив'], traps: ['тъжен', 'уморен'], answer: 'Аз съм щастлив', explanation: '"Аз съм щастлив" = Je suis heureux.' },
      { type: 'choice', prompt: 'Comment dit-on "en colère" ?', options: ['Ядосан', 'Щастлив', 'Тъжен', 'Уморен'], correct: 0, explanation: '"Ядосан" = en colère.' }
    ]
  },
  {
    id: 'food',
    title: 'La nourriture',
    description: 'Commandez au restaurant',
    icon: '🍽️',
    color: '#ff9600',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "pain" ?', options: ['Хляб', 'Вода', 'Мляко', 'Сирене'], correct: 0, explanation: '"Хляб" = pain.' },
      { type: 'match', prompt: 'Associez les aliments', left: [{ text: 'Хляб', pair: 1 }, { text: 'Вода', pair: 2 }, { text: 'Сирене', pair: 3 }], right: [{ text: 'Eau', pair: 2 }, { text: 'Fromage', pair: 3 }, { text: 'Pain', pair: 1 }], explanation: 'Хляб=pain, Вода=eau' },
      { type: 'choice', prompt: 'Comment dit-on "eau" ?', options: ['Вода', 'Хляб', 'Мляко', 'Сок'], correct: 0, explanation: '"Вода" = eau.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Сметката, моля', options: ['L\'addition, s\'il vous plaît', 'L\'eau, s\'il vous plaît', 'Le pain, s\'il vous plaît', 'Le fromage, s\'il vous plaît'], correct: 0, explanation: '"Сметката, моля" = L\'addition, s\'il vous plaît.' },
      { type: 'order', prompt: 'Construis : "Je voudrais un café"', words: ['Искам', 'едно', 'кафе'], traps: ['вода', 'хляб'], answer: 'Искам едно кафе', explanation: '"Искам едно кафе" = Je voudrais un café.' },
      { type: 'choice', prompt: 'Comment dit-on "fromage" ?', options: ['Сирене', 'Хляб', 'Вода', 'Мляко'], correct: 0, explanation: '"Сирене" = fromage.' }
    ]
  },
  {
    id: 'colors',
    title: 'Les couleurs',
    description: 'Décrivez ce qui vous entoure',
    icon: '🎨',
    color: '#9b59b6',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "rouge" ?', options: ['Червено', 'Синьо', 'Зелено', 'Жълто'], correct: 0, explanation: '"Червено" = rouge.' },
      { type: 'match', prompt: 'Associez les couleurs', left: [{ text: 'Червено', pair: 1 }, { text: 'Синьо', pair: 2 }, { text: 'Зелено', pair: 3 }], right: [{ text: 'Bleu', pair: 2 }, { text: 'Rouge', pair: 1 }, { text: 'Vert', pair: 3 }], explanation: 'Червено=rouge, Синьо=bleu' },
      { type: 'choice', prompt: 'Comment dit-on "bleu" ?', options: ['Синьо', 'Червено', 'Зелено', 'Бяло'], correct: 0, explanation: '"Синьо" = bleu.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Зелено', options: ['Vert', 'Rouge', 'Bleu', 'Blanc'], correct: 0, explanation: '"Зелено" = vert.' },
      { type: 'order', prompt: 'Construis : "Le ciel est bleu"', words: ['Небето', 'е', 'синьо'], traps: ['червено', 'зелено'], answer: 'Небето е синьо', explanation: '"Небето е синьо" = Le ciel est bleu.' },
      { type: 'choice', prompt: 'Comment dit-on "noir" ?', options: ['Черно', 'Сиво', 'Кафяво', 'Оранжево'], correct: 0, explanation: '"Черно" = noir.' }
    ]
  },
  {
    id: 'travel',
    title: 'Voyager',
    description: 'Les bases pour voyager en Bulgarie',
    icon: '✈️',
    color: '#ff4b4b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "gare" ?', options: ['Гара', 'Летище', 'Хотел', 'Магазин'], correct: 0, explanation: '"Гара" = gare.' },
      { type: 'match', prompt: 'Associez les lieux', left: [{ text: 'Гара', pair: 1 }, { text: 'Летище', pair: 2 }, { text: 'Хотел', pair: 3 }], right: [{ text: 'Hôtel', pair: 3 }, { text: 'Gare', pair: 1 }, { text: 'Aéroport', pair: 2 }], explanation: 'Гара=gare, Летище=aéroport' },
      { type: 'choice', prompt: 'Comment dit-on "aéroport" ?', options: ['Летище', 'Гара', 'Хотел', 'Ресторант'], correct: 0, explanation: '"Летище" = aéroport.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Билет', options: ['Billet', 'Passeport', 'Bagage', 'Visa'], correct: 0, explanation: '"Билет" = billet.' },
      { type: 'order', prompt: 'Construis : "Où est la gare ?"', words: ['Къде', 'е', 'гарата', '?'], traps: ['летище', 'хотел'], answer: 'Къде е гарата ?', explanation: '"Къде е гарата?" = Où est la gare ?' },
      { type: 'choice', prompt: 'Comment dit-on "droite" ?', options: ['Дясно', 'Ляво', 'Право', 'Наляво'], correct: 0, explanation: '"Дясно" = droite.' }
    ]
  },
  {
    id: 'time',
    title: 'Le temps et les jours',
    description: 'Parlez du temps et des jours',
    icon: '📅',
    color: '#00c2ff',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "lundi" ?', options: ['Понеделник', 'Вторник', 'Сряда', 'Четвъртък'], correct: 0, explanation: '"Понеделник" = lundi.' },
      { type: 'match', prompt: 'Associez les jours', left: [{ text: 'Понеделник', pair: 1 }, { text: 'Вторник', pair: 2 }, { text: 'Сряда', pair: 3 }], right: [{ text: 'Mercredi', pair: 3 }, { text: 'Lundi', pair: 1 }, { text: 'Mardi', pair: 2 }], explanation: 'Понеделник=lundi' },
      { type: 'choice', prompt: 'Comment dit-on "aujourd\'hui" ?', options: ['Днес', 'Утре', 'Вчера', 'Винаги'], correct: 0, explanation: '"Днес" = aujourd\'hui.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Утре', options: ['Demain', 'Aujourd\'hui', 'Hier', 'Toujours'], correct: 0, explanation: '"Утре" = demain.' },
      { type: 'order', prompt: 'Construis : "Je vais demain"', words: ['Аз', 'ще', 'отивам', 'утре'], traps: ['днес', 'вчера'], answer: 'Аз ще отивам утре', explanation: '"Аз ще отивам утре" = Je vais demain.' },
      { type: 'choice', prompt: 'Comment dit-on "hier" ?', options: ['Вчера', 'Утре', 'Днес', 'Понякога'], correct: 0, explanation: '"Вчера" = hier.' }
    ]
  },
  {
    id: 'prices',
    title: 'Les prix et l\'argent',
    description: 'Parlez des prix en bulgare',
    icon: '💶',
    color: '#ffd700',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "prix" ?', options: ['Цена', 'Пари', 'Билет', 'Сметка'], correct: 0, explanation: '"Цена" = prix.' },
      { type: 'match', prompt: 'Associez l\'argent', left: [{ text: 'Цена', pair: 1 }, { text: 'Пари', pair: 2 }, { text: 'Лева', pair: 3 }], right: [{ text: 'Lev (monnaie)', pair: 3 }, { text: 'Prix', pair: 1 }, { text: 'Argent', pair: 2 }], explanation: 'Цена=prix, Пари=argent, Лева=lev' },
      { type: 'choice', prompt: 'Comment dit-on "combien ça coûte ?" ?', options: ['Колко струва?', 'Къде е?', 'Как се казва?', 'Кога е?'], correct: 0, explanation: '"Колко струва?" = Combien ça coûte ?' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Десет лева', options: ['10 leva', '5 leva', '20 leva', '50 leva'], correct: 0, explanation: '"Десет лева" = 10 leva.' },
      { type: 'order', prompt: 'Construis : "Combien ça coûte ?"', words: ['Колко', 'струва', 'това', '?'], traps: ['къде', 'кога'], answer: 'Колко струва това ?', explanation: '"Колко струва това?" = Combien ça coûte ?' },
      { type: 'choice', prompt: 'Comment dit-on "cher" ?', options: ['Скъпо', 'Евтино', 'Скоро', 'Късно'], correct: 0, explanation: '"Скъпо" = cher.' }
    ]
  },
  {
    id: 'routine',
    title: 'Routine quotidienne',
    description: 'Parlez de votre journée',
    icon: '⏰',
    color: '#ff6b9d',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "se lever" ?', options: ['Станвам', 'Лягам', 'Ядам', 'Пия'], correct: 0, explanation: '"Станвам" = se lever.' },
      { type: 'match', prompt: 'Associez les activités', left: [{ text: 'Станвам', pair: 1 }, { text: 'Лягам', pair: 2 }, { text: 'Яdam', pair: 3 }], right: [{ text: 'Manger', pair: 3 }, { text: 'Se lever', pair: 1 }, { text: 'Se coucher', pair: 2 }], explanation: 'Станвам=se lever, Лягам=se coucher' },
      { type: 'choice', prompt: 'Comment dit-on "manger" ?', options: ['Ядам', 'Пия', 'Спи', 'Работя'], correct: 0, explanation: '"Ядам" = je mange.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Пия кафе', options: ['Je bois un café', 'Je mange un café', 'Je bois de l\'eau', 'Je bois du lait'], correct: 0, explanation: '"Пия кафе" = Je bois un café.' },
      { type: 'order', prompt: 'Construis : "Je me lève à 7h"', words: ['Станвам', 'в', 'седем', 'часа'], traps: ['вечер', 'нощ'], answer: 'Станвам в седем часа', explanation: '"Станвам в седем часа" = Je me lève à 7h.' },
      { type: 'choice', prompt: 'Comment dit-on "dormir" ?', options: ['Спя', 'Будя', 'Почивам', 'Работя'], correct: 0, explanation: '"Спя" = je dors.' }
    ]
  },
  {
    id: 'directions',
    title: 'Les directions',
    description: 'Vous orienter dans la ville',
    icon: '🧭',
    color: '#00bcd4',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "gauche" ?', options: ['Ляво', 'Дясно', 'Право', 'Напред'], correct: 0, explanation: '"Ляво" = gauche.' },
      { type: 'match', prompt: 'Associez les directions', left: [{ text: 'Ляво', pair: 1 }, { text: 'Дясно', pair: 2 }, { text: 'Напред', pair: 3 }], right: [{ text: 'Droite', pair: 2 }, { text: 'Gauche', pair: 1 }, { text: 'Tout droit', pair: 3 }], explanation: 'Ляво=gauche, Дясно=droite' },
      { type: 'choice', prompt: 'Comment dit-on "tout droit" ?', options: ['Напред', 'Ляво', 'Дясно', 'Назад'], correct: 0, explanation: '"Напред" = tout droit.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Наляво', options: ['À gauche', 'À droite', 'Tout droit', 'En arrière'], correct: 0, explanation: '"Наляво" = à gauche.' },
      { type: 'order', prompt: 'Construis : "Tournez à droite"', words: ['Завийте', 'надясно'], traps: ['наляво', 'напред'], answer: 'Завийте надясно', explanation: '"Завийте надясно" = Tournez à droite.' },
      { type: 'choice', prompt: 'Comment dit-on "ici" ?', options: ['Тук', 'Там', 'Надолу', 'Нагоре'], correct: 0, explanation: '"Тук" = ici.' }
    ]
  },
  {
    id: 'work',
    title: 'Le travail',
    description: 'Parlez de votre travail',
    icon: '💼',
    color: '#795548',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "travail" ?', options: ['Работа', 'Учене', 'Почивка', 'Сън'], correct: 0, explanation: '"Работа" = travail.' },
      { type: 'match', prompt: 'Associez le travail', left: [{ text: 'Работа', pair: 1 }, { text: 'Колега', pair: 2 }, { text: 'Бизнес', pair: 3 }], right: [{ text: 'Business', pair: 3 }, { text: 'Travail', pair: 1 }, { text: 'Collègue', pair: 2 }], explanation: 'Работа=travail, Колега=collègue' },
      { type: 'choice', prompt: 'Comment dit-on "je travaille" ?', options: ['Работя', 'Уча', 'Почивам', 'Спя'], correct: 0, explanation: '"Работя" = je travaille.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Аз съм инженер', options: ['Je suis ingénieur', 'Je suis médecin', 'Je suis professeur', 'Je suis étudiant'], correct: 0, explanation: '"Аз съм инженер" = Je suis ingénieur.' },
      { type: 'order', prompt: 'Construis : "Je travaille à Sofia"', words: ['Работя', 'в', 'София'], traps: ['Пловдив', 'Варна'], answer: 'Работя в София', explanation: '"Работя в София" = Je travaille à Sofia.' },
      { type: 'choice', prompt: 'Comment dit-on "réunion" ?', options: ['Среща', 'Почивка', 'Обяд', 'Вечеря'], correct: 0, explanation: '"Среща" = réunion.' }
    ]
  },
  {
    id: 'health',
    title: 'La santé',
    description: 'Parlez de votre santé',
    icon: '🏥',
    color: '#e91e63',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "malade" ?', options: ['Болен', 'Здрав', 'Уморен', 'Щастлив'], correct: 0, explanation: '"Болен" = malade.' },
      { type: 'match', prompt: 'Associez la santé', left: [{ text: 'Болен', pair: 1 }, { text: 'Лекар', pair: 2 }, { text: 'Болница', pair: 3 }], right: [{ text: 'Hôpital', pair: 3 }, { text: 'Malade', pair: 1 }, { text: 'Médecin', pair: 2 }], explanation: 'Болен=malade, Лекар=médecin' },
      { type: 'choice', prompt: 'Comment dit-on "médecin" ?', options: ['Лекар', 'Болница', 'Аптека', 'Болен'], correct: 0, explanation: '"Лекар" = médecin.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Имам температура', options: ['J\'ai de la fièvre', 'J\'ai mal à la tête', 'Je suis fatigué', 'Je suis malade'], correct: 0, explanation: '"Имам температура" = J\'ai de la fièvre.' },
      { type: 'order', prompt: 'Construis : "J\'ai besoin d\'un médecin"', words: ['Нуждая', 'се', 'от', 'лекар'], traps: ['болница', 'аптека'], answer: 'Нуждая се от лекар', explanation: '"Нуждая се от лекар" = J\'ai besoin d\'un médecin.' },
      { type: 'choice', prompt: 'Comment dit-on "pharmacie" ?', options: ['Аптека', 'Болница', 'Лекар', 'Клиника'], correct: 0, explanation: '"Аптека" = pharmacie.' }
    ]
  },
  {
    id: 'tech',
    title: 'La technologie',
    description: 'Parlez de la tech en bulgare',
    icon: '💻',
    color: '#607d8b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "ordinateur" ?', options: ['Компютър', 'Телефон', 'Таблет', 'Телевизор'], correct: 0, explanation: '"Компютър" = ordinateur.' },
      { type: 'match', prompt: 'Associez la tech', left: [{ text: 'Компютър', pair: 1 }, { text: 'Телефон', pair: 2 }, { text: 'Интернет', pair: 3 }], right: [{ text: 'Internet', pair: 3 }, { text: 'Ordinateur', pair: 1 }, { text: 'Téléphone', pair: 2 }], explanation: 'Компютър=ordinateur' },
      { type: 'choice', prompt: 'Comment dit-on "téléphone" ?', options: ['Телефон', 'Компютър', 'Таблет', 'Телевизор'], correct: 0, explanation: '"Телефон" = téléphone.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Имам интернет', options: ['J\'ai internet', 'J\'ai un ordinateur', 'J\'ai un téléphone', 'Je suis en ligne'], correct: 0, explanation: '"Имам интернет" = J\'ai internet.' },
      { type: 'order', prompt: 'Construis : "J\'utilise un ordinateur"', words: ['Използвам', 'компютър'], traps: ['телефон', 'таблет'], answer: 'Използвам компютър', explanation: '"Използвам компютър" = J\'utilise un ordinateur.' },
      { type: 'choice', prompt: 'Comment dit-on "mot de passe" ?', options: ['Парола', 'Потребител', 'Имейл', 'Сайт'], correct: 0, explanation: '"Парола" = mot de passe.' }
    ]
  },
  {
    id: 'school',
    title: 'L\'école et les études',
    description: 'Parlez de vos études',
    icon: '🎓',
    color: '#3f51b5',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "école" ?', options: ['Училище', 'Университет', 'Клас', 'Урок'], correct: 0, explanation: '"Училище" = école.' },
      { type: 'match', prompt: 'Associez l\'école', left: [{ text: 'Училище', pair: 1 }, { text: 'Ученик', pair: 2 }, { text: 'Учител', pair: 3 }], right: [{ text: 'Enseignant', pair: 3 }, { text: 'École', pair: 1 }, { text: 'Élève', pair: 2 }], explanation: 'Училище=école, Ученик=élève' },
      { type: 'choice', prompt: 'Comment dit-on "étudiant" ?', options: ['Студент', 'Ученик', 'Учител', 'Диплама'], correct: 0, explanation: '"Студент" = étudiant.' },
      { type: 'listen', prompt: 'Écoutez', audioText: 'Уча български', options: ['J\'étudie le bulgare', 'J\'enseigne le bulgare', 'Je parle bulgare', 'Je lis en bulgare'], correct: 0, explanation: '"Уча български" = J\'étudie le bulgare.' },
      { type: 'order', prompt: 'Construis : "J\'étudie le bulgare"', words: ['Уча', 'български'], traps: ['английски', 'френски'], answer: 'Уча български', explanation: '"Уча български" = J\'étudie le bulgare.' },
      { type: 'choice', prompt: 'Comment dit-on "diplôme" ?', options: ['Диплама', 'Сертификат', 'Атестат', 'Удостоверение'], correct: 0, explanation: '"Диплама" = diplôme.' }
    ]
  }
].map(lesson => ({
  ...lesson,
  exercises: [...lesson.exercises, ...(extraExercises[lesson.id] || [])]
}))
