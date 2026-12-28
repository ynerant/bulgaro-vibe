import { additionalUnits, additionalLessons } from './lessons-additional.js'
import { curriculumUnits, curriculumLessons } from './curriculum.js'

const baseUnits = [
  {
    id: 'unit-1',
    title: 'Les fondations',
    description: 'Alphabet, premiers mots et nombres',
    icon: '🌱',
    color: '#58cc02',
    lessons: ['alphabet', 'greetings', 'numbers', 'prices']
  },
  {
    id: 'unit-2',
    title: 'La vie de tous les jours',
    description: 'Famille, corps, émotions, nourriture, routine',
    icon: '🏠',
    color: '#1cb0f6',
    lessons: ['family', 'body', 'emotions', 'food', 'routine']
  },
  {
    id: 'unit-3',
    title: 'Se déplacer et communiquer',
    description: 'Verbes, couleurs, voyage, temps, directions',
    icon: '✈️',
    color: '#ff9600',
    lessons: ['verbs', 'colors', 'travel', 'time', 'directions']
  },
  {
    id: 'unit-4',
    title: 'La vie active',
    description: 'Travail, santé, technologie, études',
    icon: '💼',
    color: '#ce82ff',
    lessons: ['work', 'health', 'tech', 'school']
  }
]

export const units = [...baseUnits, ...additionalUnits, ...curriculumUnits]

export const cosmetics = [
  { id: 'theme-ocean', name: 'Thème Océan', type: 'theme', price: 100, icon: '🌊', description: 'Palette bleues apaisantes' },
  { id: 'theme-sunset', name: 'Thème Coucher de soleil', type: 'theme', price: 100, icon: '🌅', description: 'Oranges et roses chaleureux' },
  { id: 'theme-forest', name: 'Thème Forêt', type: 'theme', price: 100, icon: '🌲', description: 'Verts naturels' },
  { id: 'frame-gold', name: 'Cadre doré', type: 'frame', price: 50, icon: '🏆', description: 'Un cadre élégant doré' },
  { id: 'frame-neon', name: 'Cadre néon', type: 'frame', price: 50, icon: '💡', description: 'Un cadre lumineux' },
  { id: 'mascot-owl', name: 'Mascote hibou', type: 'mascot', price: 200, icon: '🦉', description: 'Un hibou sage' },
  { id: 'mascot-robot', name: 'Mascote robot', type: 'mascot', price: 200, icon: '🤖', description: 'Un robot futé' },
  { id: 'mascot-dragon', name: 'Mascote dragon', type: 'mascot', price: 200, icon: '🐉', description: 'Un dragon mythique' }
]

const baseLessons = [
  // ═══════════════════════════════════════════════
  // UNIT 1 — LES FONDATIONS
  // ═══════════════════════════════════════════════
  {
    id: 'alphabet',
    title: 'L\'alphabet cyrillique',
    description: 'Les 30 lettres et leurs sons',
    icon: '🔤',
    color: '#58cc02',
    exercises: [
      { type: 'choice', prompt: 'Quelle est la première lettre de l\'alphabet bulgare ?', options: ['А (a)', 'Б (b)', 'В (v)', 'Г (g)'], correct: 0, explanation: 'А se prononce comme le "a" français.' },
      { type: 'match', prompt: 'Associe chaque lettre à son son', left: [{ text: 'А', pair: 1 }, { text: 'Б', pair: 2 }, { text: 'В', pair: 3 }, { text: 'Г', pair: 4 }], right: [{ text: 'v', pair: 3 }, { text: 'a', pair: 1 }, { text: 'b', pair: 2 }, { text: 'g', pair: 4 }], explanation: 'А=a, Б=b, В=v. Г=g.' },
      { type: 'choice', prompt: 'Quel son fait la lettre Ф ?', options: ['f', 'kh', 'ts', 'tch'], correct: 0, explanation: 'Ф (ef) = son "f".' },
      { type: 'listen', prompt: 'Écoute la lettre', audioText: 'Ш', options: ['Ш (cha)', 'Щ (chtcha)', 'Ч (tché)', 'Ж (jè)'], correct: 0, explanation: 'Ш (cha) = son "ch".' },
      { type: 'choice', prompt: 'Combien de lettres dans l\'alphabet bulgare ?', options: ['30', '32', '28', '33'], correct: 0, explanation: 'L\'alphabet bulgare compte 30 lettres.' },
      { type: 'match', prompt: 'Associe les sons difficiles', left: [{ text: 'Ж', pair: 1 }, { text: 'З', pair: 2 }, { text: 'Ц', pair: 3 }, { text: 'Ш', pair: 4 }], right: [{ text: 'ts', pair: 3 }, { text: 'j', pair: 1 }, { text: 'z', pair: 2 }, { text: 'cha', pair: 4 }], explanation: 'Ж=j, З=z, Ц=ts. Ш=cha.' },
      { type: 'choice', prompt: 'Quel son fait la lettre Ч ?', options: ['tch', 'ch', 'j', 'ts'], correct: 0, explanation: 'Ч (tché) = son "tch".' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Щ', options: ['chtcha', 'cha', 'tché', 'jè'], correct: 0, explanation: 'Щ (chtcha) = son "tch-tch".' },
      { type: 'order', prompt: 'Écris les 3 premières lettres', words: ['А', ',', 'Б', ',', 'В'], traps: ['Г', 'Д'], answer: 'А , Б , В', explanation: 'А, Б, В dans cet ordre.' },
      { type: 'choice', prompt: 'Laquelle est la dernière lettre ?', options: ['Я', 'Ю', 'Ь', 'Ъ'], correct: 0, explanation: 'Я (ya) est la 30ème lettre.' },
      { type: 'match', prompt: 'Associe les lettres voyelles', left: [{ text: 'А', pair: 1 }, { text: 'Е', pair: 2 }, { text: 'И', pair: 3 }, { text: 'О', pair: 4 }], right: [{ text: 'o', pair: 4 }, { text: 'a', pair: 1 }, { text: 'i', pair: 3 }, { text: 'e', pair: 2 }], explanation: 'А=a, Е=e, И=i, О=o.' },
      { type: 'listen', prompt: 'Écoute et identifie', audioText: 'Ю', options: ['Yu', 'Ya', 'Yo', 'Ye'], correct: 0, explanation: 'Ю (yu) = son "you".' }
    ]
  },
  {
    id: 'greetings',
    title: 'Salutions et politesses',
    description: 'Dire bonjour, merci, au revoir...',
    icon: '👋',
    color: '#1cb0f6',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "Bonjour" ?', options: ['Здравейте', 'Довиждане', 'Лека нощ', 'Мерси'], correct: 0, explanation: 'Здравейте = Bonjour.' },
      { type: 'match', prompt: 'Associe chaque salutation à son sens', left: [{ text: 'Здравейте', pair: 1 }, { text: 'Благодаря', pair: 2 }, { text: 'Довиждане', pair: 3 }, { text: 'Лека нощ', pair: 4 }], right: [{ text: 'Merci', pair: 2 }, { text: 'Au revoir', pair: 3 }, { text: 'Bonjour', pair: 1 }, { text: 'Bonne nuit', pair: 4 }], explanation: 'Здравейте=Bonjour, Благодаря=Merci, Довиждане=Au revoir. Лека нощ=Bonne nuit.' },
      { type: 'choice', prompt: 'Comment dit-on "Au revoir" ?', options: ['Довиждане', 'Здравейте', 'Благодаря', 'Моля'], correct: 0, explanation: 'Довиждане = Au revoir.' },
      { type: 'order', prompt: 'Construis : "Bonjour, comment ça va ?"', words: ['Здравейте', ',', 'как', 'си', 'е', '?'], traps: ['добър', 'вечер'], answer: 'Здравейте , как си е ?', explanation: 'Здравейте, как си е? = Bonjour, comment ça va ?' },
      { type: 'listen', prompt: 'Écoute et choisis', audioText: 'Благодаря', options: ['Merci', 'Au revoir', 'Bonjour', 'Bonne nuit'], correct: 0, explanation: 'Благодаря = Merci.' },
      { type: 'choice', prompt: 'Comment dit-on "Bonne nuit" ?', options: ['Лека нощ', 'Добро утро', 'Добър вечер', 'Здравейте'], correct: 0, explanation: 'Лека нощ = Bonne nuit.' },
      { type: 'match', prompt: 'Associe les moments de la journée', left: [{ text: 'Добро утро', pair: 1 }, { text: 'Добър вечер', pair: 2 }, { text: 'Лека нощ', pair: 3 }, { text: 'Добър ден', pair: 4 }], right: [{ text: 'Bonne nuit', pair: 3 }, { text: 'Bonjour (matin)', pair: 1 }, { text: 'Bonsoir', pair: 2 }, { text: 'Bonjour (après-midi)', pair: 4 }], explanation: 'Добро утро=matin, Добър вечер=soir, Лека нощ=nuit. Добър ден=Bonjour (après-midi).' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Добър вечер', options: ['Bonsoir', 'Bonjour', 'Bonne nuit', 'Au revoir'], correct: 0, explanation: 'Добър вечер = Bonsoir.' },
      { type: 'order', prompt: 'Construis : "Bonne nuit !"', words: ['Лека', 'нощ', '!'], traps: ['добър', 'вечер'], answer: 'Лека нощ !', explanation: 'Лека нощ = Bonne nuit.' },
      { type: 'choice', prompt: 'Comment dit-on "De rien" / "S\'il vous plaît" ?', options: ['Моля', 'Благодаря', 'Да', 'Не'], correct: 0, explanation: 'Моля = De rien / S\'il vous plaît.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Извинете', options: ['Excusez-moi', 'Merci', 'Bonjour', 'Au revoir'], correct: 0, explanation: 'Извинете = Excusez-moi.' },
      { type: 'match', prompt: 'Associe les expressions de politesse', left: [{ text: 'Моля', pair: 1 }, { text: 'Извинете', pair: 2 }, { text: 'Благодаря', pair: 3 }, { text: 'Довиждане', pair: 4 }], right: [{ text: 'Merci', pair: 3 }, { text: 'Excusez-moi', pair: 2 }, { text: 'S\'il vous plaît', pair: 1 }, { text: 'Au revoir', pair: 4 }], explanation: 'Моля=S\'il vous plaît, Извинете=Excusez-moi, Благодаря=Merci. Довиждане=Au revoir.' },
    ]
  },
  {
    id: 'numbers',
    title: 'Les nombres (1-20)',
    description: 'Compter de 1 à 20 en bulgare',
    icon: '🔢',
    color: '#ffc800',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "un" ?', options: ['Едно', 'Две', 'Три', 'Четири'], correct: 0, explanation: 'Едно = un.' },
      { type: 'match', prompt: 'Associe les nombres 1-4', left: [{ text: 'Едно', pair: 1 }, { text: 'Две', pair: 2 }, { text: 'Три', pair: 3 }, { text: 'Четири', pair: 4 }], right: [{ text: '2', pair: 2 }, { text: '3', pair: 3 }, { text: '1', pair: 1 }, { text: '4', pair: 4 }], explanation: 'Едно=1, Две=2, Три=3. Четири=4.' },
      { type: 'listen', prompt: 'Écoute le nombre', audioText: 'Пет', options: ['5', '3', '7', '2'], correct: 0, explanation: 'Пет = 5.' },
      { type: 'choice', prompt: 'Comment dit-on "dix" ?', options: ['Десет', 'Девет', 'Осем', 'Единайсет'], correct: 0, explanation: 'Десет = 10.' },
      { type: 'match', prompt: 'Associe les nombres 4-7', left: [{ text: 'Четири', pair: 4 }, { text: 'Пет', pair: 5 }, { text: 'Шест', pair: 6 }, { text: 'Седем', pair: 7 }], right: [{ text: '6', pair: 6 }, { text: '4', pair: 4 }, { text: '5', pair: 5 }, { text: '7', pair: 7 }], explanation: 'Четири=4, Пет=5, Шест=6. Седем=7.' },
      { type: 'order', prompt: 'Construis : "J\'ai deux pommes"', words: ['Имам', 'две', 'ябълки'], traps: ['три', 'едно'], answer: 'Имам две ябълки', explanation: 'Имам две ябълки = J\'ai deux pommes.' },
      { type: 'choice', prompt: 'Comment dit-on "sept" ?', options: ['Седем', 'Шест', 'Осем', 'Девет'], correct: 0, explanation: 'Седем = 7.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Осем', options: ['8', '7', '9', '6'], correct: 0, explanation: 'Осем = 8.' },
      { type: 'match', prompt: 'Associe les nombres 7-10', left: [{ text: 'Седем', pair: 7 }, { text: 'Осем', pair: 8 }, { text: 'Девет', pair: 9 }, { text: 'Десет', pair: 10 }], right: [{ text: '9', pair: 9 }, { text: '7', pair: 7 }, { text: '8', pair: 8 }, { text: '10', pair: 10 }], explanation: 'Седем=7, Осем=8, Девет=9. Десет=10.' },
      { type: 'order', prompt: 'Construis : "J\'ai cinq ans"', words: ['Имам', 'пет', 'години'], traps: ['три', 'шест'], answer: 'Имам пет години', explanation: 'Имам пет години = J\'ai cinq ans.' },
      { type: 'choice', prompt: 'Comment dit-on "onze" ?', options: ['Единайсет', 'Дванайсет', 'Тринайсет', 'Четиринайсет'], correct: 0, explanation: 'Единайсет = 11.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Дванайсет', options: ['12', '11', '13', '14'], correct: 0, explanation: 'Дванайсет = 12.' }
    ]
  },
  {
    id: 'prices',
    title: 'Prix et argent',
    description: 'Parler des prix et faire ses achats',
    icon: '💶',
    color: '#ffd700',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "prix" ?', options: ['Цена', 'Пари', 'Билет', 'Сметка'], correct: 0, explanation: 'Цена = prix.' },
      { type: 'match', prompt: 'Associe les termes d\'argent', left: [{ text: 'Цена', pair: 1 }, { text: 'Пари', pair: 2 }, { text: 'Лева', pair: 3 }, { text: 'Сметка', pair: 4 }], right: [{ text: 'Lev (monnaie)', pair: 3 }, { text: 'Prix', pair: 1 }, { text: 'Argent', pair: 2 }, { text: 'Addition', pair: 4 }], explanation: 'Цена=prix, Пари=argent, Лева=lev. Сметка=Addition.' },
      { type: 'choice', prompt: 'Comment dit-on "Combien ça coûte ?" ?', options: ['Колко струва?', 'Къде е?', 'Как се казва?', 'Кога е?'], correct: 0, explanation: 'Колко струва? = Combien ça coûte ?' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Десет лева', options: ['10 leva', '5 leva', '20 leva', '50 leva'], correct: 0, explanation: 'Десет лева = 10 leva.' },
      { type: 'order', prompt: 'Construis : "Combien ça coûte ?"', words: ['Колко', 'струва', 'това', '?'], traps: ['къде', 'кога'], answer: 'Колко струва това ?', explanation: 'Колко струва това? = Combien ça coûte ?' },
      { type: 'choice', prompt: 'Comment dit-on "cher" ?', options: ['Скъпо', 'Евтино', 'Скоро', 'Късно'], correct: 0, explanation: 'Скъпо = cher.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Това е скъпо', options: ['C\'est cher', 'C\'est bon marché', 'C\'est grand', 'C\'est petit'], correct: 0, explanation: 'Това е скъпо = C\'est cher.' },
      { type: 'match', prompt: 'Associe les expressions de prix', left: [{ text: 'Скъпо', pair: 1 }, { text: 'Евтино', pair: 2 }, { text: 'Безплатно', pair: 3 }, { text: 'По-евтино', pair: 4 }], right: [{ text: 'Gratuit', pair: 3 }, { text: 'Cher', pair: 1 }, { text: 'Bon marché', pair: 2 }, { text: 'Moins cher', pair: 4 }], explanation: 'Скъпо=cher, Евтино=bon marché, Безплатно=gratuit. По-евтино=Moins cher.' },
      { type: 'order', prompt: 'Construis : "C\'est trop cher"', words: ['Това', 'е', 'твърде', 'скъпо'], traps: ['евтино', 'безплатно'], answer: 'Това е твърде скъпо', explanation: 'Това е твърде скъпо = C\'est trop cher.' },
      { type: 'choice', prompt: 'Comment dit-on "moins cher" ?', options: ['По-евтино', 'По-скъпо', 'По-бързо', 'По-късно'], correct: 0, explanation: 'По-евтино = moins cher.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Колко струва?', options: ['Combien ça coûte ?', 'Où est-ce ?', 'Quand est-ce ?', 'Comment ça va ?'], correct: 0, explanation: 'Колко струва? = Combien ça coûte ?' },
      { type: 'choice', prompt: 'Comment dit-on "gratuit" ?', options: ['Безплатно', 'Скъпо', 'Евтино', 'Скоро'], correct: 0, explanation: 'Безплатно = gratuit.' }
    ]
  },
  // ═══════════════════════════════════════════════
  // UNIT 2 — LA VIE DE TOUS LES JOURS
  // ═══════════════════════════════════════════════
  {
    id: 'family',
    title: 'La famille',
    description: 'Parler de sa famille et de ses proches',
    icon: '👨‍👩‍👧',
    color: '#ce82ff',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "mère" ?', options: ['Майка', 'Баща', 'Брат', 'Сестра'], correct: 0, explanation: 'Майка = mère.' },
      { type: 'match', prompt: 'Associe les membres de la famille', left: [{ text: 'Майка', pair: 1 }, { text: 'Баща', pair: 2 }, { text: 'Брат', pair: 3 }, { text: 'Сестра', pair: 4 }], right: [{ text: 'Frère', pair: 3 }, { text: 'Mère', pair: 1 }, { text: 'Sœur', pair: 4 }, { text: 'Père', pair: 2 }], explanation: 'Майка=mère, Баща=père, Брат=frère, Сестра=sœur.' },
      { type: 'choice', prompt: 'Comment dit-on "père" ?', options: ['Баща', 'Майка', 'Син', 'Дъщеря'], correct: 0, explanation: 'Баща = père.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Сестра', options: ['Sœur', 'Frère', 'Mère', 'Père'], correct: 0, explanation: 'Сестра = sœur.' },
      { type: 'order', prompt: 'Construis : "C\'est ma mère"', words: ['Това', 'е', 'моята', 'майка'], traps: ['баща', 'брат'], answer: 'Това е моята майка', explanation: 'Това е моята майка = C\'est ma mère.' },
      { type: 'choice', prompt: 'Comment dit-on "grand-mère" ?', options: ['Баба', 'Дядо', 'Майка', 'Баща'], correct: 0, explanation: 'Баба = grand-mère.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Дъщеря', options: ['Fille', 'Fils', 'Sœur', 'Frère'], correct: 0, explanation: 'Дъщеря = fille.' },
      { type: 'match', prompt: 'Associe les grands-parents et enfants', left: [{ text: 'Баба', pair: 1 }, { text: 'Дядо', pair: 2 }, { text: 'Син', pair: 3 }, { text: 'Дъщеря', pair: 4 }], right: [{ text: 'Fils', pair: 3 }, { text: 'Grand-mère', pair: 1 }, { text: 'Grand-père', pair: 2 }, { text: 'Fille', pair: 4 }], explanation: 'Баба=grand-mère, Дядо=grand-père, Син=fils. Дъщеря=Fille.' },
      { type: 'order', prompt: 'Construis : "C\'est mon frère"', words: ['Това', 'е', 'моят', 'брат'], traps: ['сестра', 'майка'], answer: 'Това е моят брат', explanation: 'Това е моят брат = C\'est mon frère.' },
      { type: 'choice', prompt: 'Comment dit-on "famille" ?', options: ['Семейство', 'Приятели', 'Колеги', 'Съсед'], correct: 0, explanation: 'Семейство = famille.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Син', options: ['Fils', 'Fille', 'Frère', 'Père'], correct: 0, explanation: 'Син = fils.' },
      { type: 'choice', prompt: 'Comment dit-on "grand-père" ?', options: ['Дядо', 'Баба', 'Баща', 'Майка'], correct: 0, explanation: 'Дядо = grand-père.' }
    ]
  },
  {
    id: 'body',
    title: 'Le corps',
    description: 'Les parties du corps et les sensations',
    icon: '🫀',
    color: '#ff85a2',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "tête" ?', options: ['Глава', 'Ръка', 'Крак', 'Око'], correct: 0, explanation: 'Глава = tête.' },
      { type: 'match', prompt: 'Associe les parties du corps', left: [{ text: 'Глава', pair: 1 }, { text: 'Ръка', pair: 2 }, { text: 'Око', pair: 3 }, { text: 'Крак', pair: 4 }], right: [{ text: 'Œil', pair: 3 }, { text: 'Tête', pair: 1 }, { text: 'Main', pair: 2 }, { text: 'Pied', pair: 4 }], explanation: 'Глава=tête, Ръка=main, Око=œil. Крак=Pied.' },
      { type: 'choice', prompt: 'Comment dit-on "main" ?', options: ['Ръка', 'Крак', 'Глава', 'Око'], correct: 0, explanation: 'Ръка = main.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Око', options: ['Œil', 'Oreille', 'Nez', 'Bouche'], correct: 0, explanation: 'Око = œil.' },
      { type: 'order', prompt: 'Construis : "J\'ai mal à la tête"', words: ['Боли', 'ме', 'главата'], traps: ['ръка', 'око'], answer: 'Боли ме главата', explanation: 'Боли ме главата = J\'ai mal à la tête.' },
      { type: 'choice', prompt: 'Comment dit-on "pied" / "jambe" ?', options: ['Крак', 'Ръка', 'Глава', 'Око'], correct: 0, explanation: 'Крак = pied / jambe.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Ухо', options: ['Oreille', 'Nez', 'Bouche', 'Dent'], correct: 0, explanation: 'Ухо = oreille.' },
      { type: 'match', prompt: 'Associe la tête et le visage', left: [{ text: 'Ухо', pair: 1 }, { text: 'Нос', pair: 2 }, { text: 'Уста', pair: 3 }, { text: 'Зъб', pair: 4 }], right: [{ text: 'Bouche', pair: 3 }, { text: 'Nez', pair: 2 }, { text: 'Oreille', pair: 1 }, { text: 'Dent', pair: 4 }], explanation: 'Ухо=oreille, Нос=nez, Уста=bouche. Зъб=Dent.' },
      { type: 'order', prompt: 'Construis : "J\'ai mal à la gorge"', words: ['Боли', 'ме', 'гърлото'], traps: ['ухо', 'нос'], answer: 'Боли ме гърлото', explanation: 'Боли ме гърлото = J\'ai mal à la gorge.' },
      { type: 'choice', prompt: 'Comment dit-on "dent" ?', options: ['Зъб', 'Език', 'Брада', 'Коса'], correct: 0, explanation: 'Зъб = dent.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Коса', options: ['Cheveux', 'Barbe', 'Sourcils', 'Cils'], correct: 0, explanation: 'Коса = cheveux.' },
      { type: 'choice', prompt: 'Comment dit-on "nez" ?', options: ['Нос', 'Ухо', 'Уста', 'Зъб'], correct: 0, explanation: 'Нос = nez.' }
    ]
  },
  {
    id: 'emotions',
    title: 'Les émotions',
    description: 'Exprimer ses sentiments et ses états',
    icon: '😊',
    color: '#ffd93d',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "heureux" ?', options: ['Щастлив', 'Тъжен', 'Ядосан', 'Уморен'], correct: 0, explanation: 'Щастлив = heureux.' },
      { type: 'match', prompt: 'Associe les émotions', left: [{ text: 'Щастлив', pair: 1 }, { text: 'Тъжен', pair: 2 }, { text: 'Уморен', pair: 3 }, { text: 'Ядосан', pair: 4 }], right: [{ text: 'Fatigué', pair: 3 }, { text: 'Heureux', pair: 1 }, { text: 'Triste', pair: 2 }, { text: 'En colère', pair: 4 }], explanation: 'Щастлив=heureux, Тъжен=triste, Уморен=fatigué. Ядосан=En colère.' },
      { type: 'choice', prompt: 'Comment dit-on "triste" ?', options: ['Тъжен', 'Щастлив', 'Ядосан', 'Уморен'], correct: 0, explanation: 'Тъжен = triste.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Уморен', options: ['Fatigué', 'Heureux', 'Triste', 'En colère'], correct: 0, explanation: 'Уморен = fatigué.' },
      { type: 'order', prompt: 'Construis : "Je suis heureux"', words: ['Аз', 'съм', 'щастлив'], traps: ['тъжен', 'уморен'], answer: 'Аз съм щастлив', explanation: 'Аз съм щастлив = Je suis heureux.' },
      { type: 'choice', prompt: 'Comment dit-on "en colère" ?', options: ['Ядосан', 'Щастлив', 'Тъжен', 'Уморен'], correct: 0, explanation: 'Ядосан = en colère.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Ядосан', options: ['En colère', 'Heureux', 'Triste', 'Fatigué'], correct: 0, explanation: 'Ядосан = en colère.' },
      { type: 'match', prompt: 'Associe les émotions fortes', left: [{ text: 'Ядосан', pair: 1 }, { text: 'Уплашен', pair: 2 }, { text: 'Изненадан', pair: 3 }, { text: 'Спокоен', pair: 4 }], right: [{ text: 'Surpris', pair: 3 }, { text: 'En colère', pair: 1 }, { text: 'Effrayé', pair: 2 }, { text: 'Calme', pair: 4 }], explanation: 'Ядосан=en colère, Уплашен=effrayé, Изненадан=surpris. Спокоен=Calme.' },
      { type: 'order', prompt: 'Construis : "Je suis fatigué"', words: ['Аз', 'съм', 'уморен'], traps: ['щастлив', 'тъжен'], answer: 'Аз съм уморен', explanation: 'Аз съм уморен = Je suis fatigué.' },
      { type: 'choice', prompt: 'Comment dit-on "effrayé" ?', options: ['Уплашен', 'Ядосан', 'Уморен', 'Тъжен'], correct: 0, explanation: 'Уплашен = effrayé.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Изненадан', options: ['Surpris', 'Heureux', 'En colère', 'Triste'], correct: 0, explanation: 'Изненадан = surpris.' },
      { type: 'choice', prompt: 'Comment dit-on "calme" ?', options: ['Спокоен', 'Ядосан', 'Тъжен', 'Уплашен'], correct: 0, explanation: 'Спокоен = calme.' }
    ]
  },
  {
    id: 'food',
    title: 'La nourriture et les boissons',
    description: 'Commander au restaurant et parler de repas',
    icon: '🍽️',
    color: '#ff9600',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "pain" ?', options: ['Хляб', 'Вода', 'Мляко', 'Сирене'], correct: 0, explanation: 'Хляб = pain.' },
      { type: 'match', prompt: 'Associe les aliments', left: [{ text: 'Хляб', pair: 1 }, { text: 'Вода', pair: 2 }, { text: 'Сирене', pair: 3 }, { text: 'Мляко', pair: 4 }], right: [{ text: 'Eau', pair: 2 }, { text: 'Fromage', pair: 3 }, { text: 'Pain', pair: 1 }, { text: 'Lait', pair: 4 }], explanation: 'Хляб=pain, Вода=eau, Сирене=fromage. Мляко=Lait.' },
      { type: 'choice', prompt: 'Comment dit-on "eau" ?', options: ['Вода', 'Хляб', 'Мляко', 'Сок'], correct: 0, explanation: 'Вода = eau.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Сметката, моля', options: ['L\'addition, s\'il vous plaît', 'L\'eau, s\'il vous plaît', 'Le pain, s\'il vous plaît', 'Le fromage, s\'il vous plaît'], correct: 0, explanation: 'Сметката, моля = L\'addition, s\'il vous plaît.' },
      { type: 'order', prompt: 'Construis : "Je voudrais un café"', words: ['Искам', 'едно', 'кафе'], traps: ['вода', 'хляб'], answer: 'Искам едно кафе', explanation: 'Искам едно кафе = Je voudrais un café.' },
      { type: 'choice', prompt: 'Comment dit-on "fromage" ?', options: ['Сирене', 'Хляб', 'Вода', 'Мляко'], correct: 0, explanation: 'Сирене = fromage.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Кафе', options: ['Café', 'Thé', 'Lait', 'Eau'], correct: 0, explanation: 'Кафе = café.' },
      { type: 'match', prompt: 'Associe les boissons', left: [{ text: 'Вода', pair: 1 }, { text: 'Мляко', pair: 2 }, { text: 'Кафе', pair: 3 }, { text: 'Чай', pair: 4 }], right: [{ text: 'Café', pair: 3 }, { text: 'Eau', pair: 1 }, { text: 'Lait', pair: 2 }, { text: 'Thé', pair: 4 }], explanation: 'Вода=eau, Мляко=lait, Кафе=café. Чай=Thé.' },
      { type: 'order', prompt: 'Construis : "Je veux de l\'eau"', words: ['Искам', 'вода'], traps: ['хляб', 'сирене'], answer: 'Искам вода', explanation: 'Искам вода = Je veux de l\'eau.' },
      { type: 'choice', prompt: 'Comment dit-on "sucre" ?', options: ['Захар', 'Сол', 'Пипер', 'Масло'], correct: 0, explanation: 'Захар = sucre.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Сол', options: ['Sel', 'Sucre', 'Poivre', 'Beurre'], correct: 0, explanation: 'Сол = sel.' },
      { type: 'choice', prompt: 'Comment dit-on "l\'addition" ?', options: ['Сметката', 'Меню', 'Порция', 'Салата'], correct: 0, explanation: 'Сметката = l\'addition.' }
    ]
  },
  {
    id: 'routine',
    title: 'La routine quotidienne',
    description: 'Parler de ses activités quotidiennes',
    icon: '⏰',
    color: '#ff6b9d',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "se lever" ?', options: ['Ставам', 'Лягам', 'Ядам', 'Пия'], correct: 0, explanation: 'Ставам = se lever.' },
      { type: 'match', prompt: 'Associe les activités', left: [{ text: 'Ставам', pair: 1 }, { text: 'Лягам', pair: 2 }, { text: 'Ядам', pair: 3 }, { text: 'Пия', pair: 4 }], right: [{ text: 'Manger', pair: 3 }, { text: 'Se lever', pair: 1 }, { text: 'Se coucher', pair: 2 }, { text: 'Boire', pair: 4 }], explanation: 'Ставам=se lever, Лягам=se coucher, Ядам=manger. Пия=boire.' },
      { type: 'choice', prompt: 'Comment dit-on "manger" (je mange) ?', options: ['Ядам', 'Пия', 'Спя', 'Работя'], correct: 0, explanation: 'Ядам = je mange.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Пия кафе', options: ['Je bois un café', 'Je mange un café', 'Je bois de l\'eau', 'Je bois du lait'], correct: 0, explanation: 'Пия кафе = Je bois un café.' },
      { type: 'order', prompt: 'Construis : "Je me lève à 7h"', words: ['Ставам', 'в', 'седем', 'часа'], traps: ['вечер', 'нощ'], answer: 'Ставам в седем часа', explanation: 'Ставам в седем часа = Je me lève à 7h.' },
      { type: 'choice', prompt: 'Comment dit-on "dormir" (je dors) ?', options: ['Спя', 'Будя', 'Почивам', 'Работя'], correct: 0, explanation: 'Спя = je dors.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Мия зъбите', options: ['Je me brosse les dents', 'Je me lave les mains', 'Je me brosse les cheveux', 'Je me lave le visage'], correct: 0, explanation: 'Мия зъбите = Je me brosse les dents.' },
      { type: 'match', prompt: 'Associe les routines du matin', left: [{ text: 'Ставам', pair: 1 }, { text: 'Мия', pair: 2 }, { text: 'Обличам', pair: 3 }, { text: 'Ядам', pair: 4 }], right: [{ text: 'S\'habiller', pair: 3 }, { text: 'Se laver', pair: 2 }, { text: 'Se lever', pair: 1 }, { text: 'Manger', pair: 4 }], explanation: 'Ставам=se lever, Мия=se laver, Обличам=s\'habiller. Ядам=manger.' },
      { type: 'order', prompt: 'Construis : "Je me lave le visage"', words: ['Мия', 'си', 'лицето'], traps: ['зъбите', 'ръцете'], answer: 'Мия си лицето', explanation: 'Мия си лицето = Je me lave le visage.' },
      { type: 'choice', prompt: 'Comment dit-on "petit-déjeuner" ?', options: ['Закуска', 'Обяд', 'Вечеря', 'Следобедна закуска'], correct: 0, explanation: 'Закуска = petit-déjeuner.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Обяд', options: ['Déjeuner', 'Dîner', 'Petit-déjeuner', 'Goûter'], correct: 0, explanation: 'Обяд = déjeuner.' },
      { type: 'choice', prompt: 'Comment dit-on "dîner" ?', options: ['Вечеря', 'Обяд', 'Закуска', 'Следобедна закуска'], correct: 0, explanation: 'Вечеря = dîner.' }
    ]
  },
  // ═══════════════════════════════════════════════
  // UNIT 3 — SE DÉPLACER ET COMMUNIQUER
  // ═══════════════════════════════════════════════
  {
    id: 'verbs',
    title: 'Les verbes essentiels',
    description: 'Les verbes les plus utilisés au présent',
    icon: '🏃',
    color: '#ff6b6b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "je suis" ?', options: ['Съм', 'Имам', 'Знам', 'Мога'], correct: 0, explanation: 'Съм = je suis (verbe être).' },
      { type: 'match', prompt: 'Associe les verbes', left: [{ text: 'Съм', pair: 1 }, { text: 'Имам', pair: 2 }, { text: 'Знам', pair: 3 }, { text: 'Мога', pair: 4 }], right: [{ text: 'j\'ai', pair: 2 }, { text: 'je sais', pair: 3 }, { text: 'je suis', pair: 1 }, { text: 'Je peux', pair: 4 }], explanation: 'Съм=je suis, Имам=j\'ai, Знам=je sais. Мога=Je peux.' },
      { type: 'choice', prompt: 'Comment dit-on "j\'ai" ?', options: ['Имам', 'Съм', 'Знам', 'Мога'], correct: 0, explanation: 'Имам = j\'ai (verbe avoir).' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Знам', options: ['je sais', 'je veux', 'je peux', 'je suis'], correct: 0, explanation: 'Знам = je sais.' },
      { type: 'order', prompt: 'Construis : "Je suis bulgare"', words: ['Аз', 'съм', 'българин'], traps: ['искам', 'мога'], answer: 'Аз съм българин', explanation: 'Аз съм българин = Je suis bulgare.' },
      { type: 'choice', prompt: 'Comment dit-on "je veux" ?', options: ['Искам', 'Обичам', 'Трябва', 'Мога'], correct: 0, explanation: 'Искам = je veux.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Искам', options: ['Je veux', 'J\'aime', 'Je dois', 'Je peux'], correct: 0, explanation: 'Искам = je veux.' },
      { type: 'match', prompt: 'Associe les verbes modaux', left: [{ text: 'Мога', pair: 1 }, { text: 'Искам', pair: 2 }, { text: 'Обичам', pair: 3 }, { text: 'Трябва', pair: 4 }], right: [{ text: 'J\'aime', pair: 3 }, { text: 'Je peux', pair: 1 }, { text: 'Je veux', pair: 2 }, { text: 'Je dois', pair: 4 }], explanation: 'Мога=je peux, Искам=je veux, Обичам=j\'aime. Трябва=Je dois.' },
      { type: 'order', prompt: 'Construis : "Je veux du pain"', words: ['Искам', 'хляб'], traps: ['вода', 'мляко'], answer: 'Искам хляб', explanation: 'Искам хляб = Je veux du pain.' },
      { type: 'choice', prompt: 'Comment dit-on "je dois" ?', options: ['Трябва', 'Мога', 'Искам', 'Знам'], correct: 0, explanation: 'Трябва = je dois.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Обичам', options: ['J\'aime', 'Je veux', 'Je peux', 'Je sais'], correct: 0, explanation: 'Обичам = j\'aime.' },
      { type: 'choice', prompt: 'Comment dit-on "je peux" ?', options: ['Мога', 'Искам', 'Обичам', 'Трябва'], correct: 0, explanation: 'Мога = je peux.' }
    ]
  },
  {
    id: 'colors',
    title: 'Les couleurs',
    description: 'Décrire les objets et leur couleur',
    icon: '🎨',
    color: '#9b59b6',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "rouge" ?', options: ['Червено', 'Синьо', 'Зелено', 'Жълто'], correct: 0, explanation: 'Червено = rouge.' },
      { type: 'match', prompt: 'Associe les couleurs', left: [{ text: 'Червено', pair: 1 }, { text: 'Синьо', pair: 2 }, { text: 'Зелено', pair: 3 }, { text: 'Жълто', pair: 4 }], right: [{ text: 'Bleu', pair: 2 }, { text: 'Rouge', pair: 1 }, { text: 'Vert', pair: 3 }, { text: 'Jaune', pair: 4 }], explanation: 'Червено=rouge, Синьо=bleu, Зелено=vert. Жълто=Jaune.' },
      { type: 'choice', prompt: 'Comment dit-on "bleu" ?', options: ['Синьо', 'Червено', 'Зелено', 'Бяло'], correct: 0, explanation: 'Синьо = bleu.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Зелено', options: ['Vert', 'Rouge', 'Bleu', 'Blanc'], correct: 0, explanation: 'Зелено = vert.' },
      { type: 'order', prompt: 'Construis : "Le ciel est bleu"', words: ['Небето', 'е', 'синьо'], traps: ['червено', 'зелено'], answer: 'Небето е синьо', explanation: 'Небето е синьо = Le ciel est bleu.' },
      { type: 'choice', prompt: 'Comment dit-on "noir" ?', options: ['Черно', 'Сиво', 'Кафяво', 'Оранжево'], correct: 0, explanation: 'Черно = noir.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Черно', options: ['Noir', 'Blanc', 'Gris', 'Brun'], correct: 0, explanation: 'Черно = noir.' },
      { type: 'match', prompt: 'Associe les couleurs neutres', left: [{ text: 'Черно', pair: 1 }, { text: 'Бяло', pair: 2 }, { text: 'Сиво', pair: 3 }, { text: 'Кафяво', pair: 4 }], right: [{ text: 'Gris', pair: 3 }, { text: 'Noir', pair: 1 }, { text: 'Blanc', pair: 2 }, { text: 'Brun', pair: 4 }], explanation: 'Черно=noir, Бяло=blanc, Сиво=gris. Кафяво=Brun.' },
      { type: 'order', prompt: 'Construis : "La neige est blanche"', words: ['Снегът', 'е', 'бял'], traps: ['черно', 'синьо'], answer: 'Снегът е бял', explanation: 'Снегът е бял = La neige est blanche.' },
      { type: 'choice', prompt: 'Comment dit-on "jaune" ?', options: ['Жълто', 'Черно', 'Сиво', 'Кафяво'], correct: 0, explanation: 'Жълто = jaune.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Оранжево', options: ['Orange', 'Rose', 'Violet', 'Brun'], correct: 0, explanation: 'Оранжево = orange.' },
      { type: 'choice', prompt: 'Comment dit-on "brun" ?', options: ['Кафяво', 'Оранжево', 'Лилаво', 'Розово'], correct: 0, explanation: 'Кафяво = brun.' }
    ]
  },
  {
    id: 'travel',
    title: 'Voyager et se déplacer',
    description: 'Transport, hôtel, billet, bagage',
    icon: '✈️',
    color: '#ff4b4b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "gare" ?', options: ['Гара', 'Летище', 'Хотел', 'Магазин'], correct: 0, explanation: 'Гара = gare.' },
      { type: 'match', prompt: 'Associe les lieux de voyage', left: [{ text: 'Гара', pair: 1 }, { text: 'Летище', pair: 2 }, { text: 'Хотел', pair: 3 }, { text: 'Ресторант', pair: 4 }], right: [{ text: 'Hôtel', pair: 3 }, { text: 'Gare', pair: 1 }, { text: 'Aéroport', pair: 2 }, { text: 'Restaurant', pair: 4 }], explanation: 'Гара=gare, Летище=aéroport, Хотел=hôtel. Ресторант=Restaurant.' },
      { type: 'choice', prompt: 'Comment dit-on "aéroport" ?', options: ['Летище', 'Гара', 'Хотел', 'Ресторант'], correct: 0, explanation: 'Летище = aéroport.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Билет', options: ['Billet', 'Passeport', 'Bagage', 'Visa'], correct: 0, explanation: 'Билет = billet.' },
      { type: 'order', prompt: 'Construis : "Où est la gare ?"', words: ['Къде', 'е', 'гарата', '?'], traps: ['летище', 'хотел'], answer: 'Къде е гарата ?', explanation: 'Къде е гарата? = Où est la gare ?' },
      { type: 'choice', prompt: 'Comment dit-on "droite" ?', options: ['Дясно', 'Ляво', 'Право', 'Наляво'], correct: 0, explanation: 'Дясно = droite.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Паспорт', options: ['Passeport', 'Billet', 'Bagage', 'Visa'], correct: 0, explanation: 'Паспорт = passeport.' },
      { type: 'match', prompt: 'Associe les documents de voyage', left: [{ text: 'Билет', pair: 1 }, { text: 'Паспорт', pair: 2 }, { text: 'Багаж', pair: 3 }, { text: 'Виза', pair: 4 }], right: [{ text: 'Bagage', pair: 3 }, { text: 'Billet', pair: 1 }, { text: 'Passeport', pair: 2 }, { text: 'Visa', pair: 4 }], explanation: 'Билет=billet, Паспорт=passeport, Багаж=bagage. Виза=Visa.' },
      { type: 'order', prompt: 'Construis : "Je cherche la gare"', words: ['Търся', 'гарата'], traps: ['летището', 'хотела'], answer: 'Търся гарата', explanation: 'Търся гарата = Je cherche la gare.' },
      { type: 'choice', prompt: 'Comment dit-on "valise" ?', options: ['Вализа', 'Багаж', 'Паспорт', 'Виза'], correct: 0, explanation: 'Вализа = valise.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Хотел', options: ['Hôtel', 'Restaurant', 'Magasin', 'Gare'], correct: 0, explanation: 'Хотел = hôtel.' },
      { type: 'choice', prompt: 'Comment dit-on "restaurant" ?', options: ['Ресторант', 'Хотел', 'Магазин', 'Гара'], correct: 0, explanation: 'Ресторант = restaurant.' }
    ]
  },
  {
    id: 'time',
    title: 'Le temps et les jours',
    description: 'Jours de la semaine, moments, heures',
    icon: '📅',
    color: '#00c2ff',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "lundi" ?', options: ['Понеделник', 'Вторник', 'Сряда', 'Четвъртък'], correct: 0, explanation: 'Понеделник = lundi.' },
      { type: 'match', prompt: 'Associe les jours de la semaine', left: [{ text: 'Понеделник', pair: 1 }, { text: 'Вторник', pair: 2 }, { text: 'Сряда', pair: 3 }, { text: 'Четвъртък', pair: 4 }], right: [{ text: 'Mercredi', pair: 3 }, { text: 'Lundi', pair: 1 }, { text: 'Mardi', pair: 2 }, { text: 'Jeudi', pair: 4 }], explanation: 'Понеделник=lundi, Вторник=mardi, Сряда=mercredi. Четвъртък=Jeudi.' },
      { type: 'choice', prompt: 'Comment dit-on "aujourd\'hui" ?', options: ['Днес', 'Утре', 'Вчера', 'Винаги'], correct: 0, explanation: 'Днес = aujourd\'hui.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Утре', options: ['Demain', 'Aujourd\'hui', 'Hier', 'Toujours'], correct: 0, explanation: 'Утре = demain.' },
      { type: 'order', prompt: 'Construis : "Je vais demain"', words: ['Аз', 'ще', 'отивам', 'утре'], traps: ['днес', 'вчера'], answer: 'Аз ще отивам утре', explanation: 'Аз ще отивам утре = Je vais demain.' },
      { type: 'choice', prompt: 'Comment dit-on "hier" ?', options: ['Вчера', 'Утре', 'Днес', 'Понякога'], correct: 0, explanation: 'Вчера = hier.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Събота', options: ['Samedi', 'Dimanche', 'Lundi', 'Vendredi'], correct: 0, explanation: 'Събота = samedi.' },
      { type: 'match', prompt: 'Associe le week-end', left: [{ text: 'Събота', pair: 1 }, { text: 'Неделя', pair: 2 }, { text: 'Понеделник', pair: 3 }, { text: 'Петък', pair: 4 }], right: [{ text: 'Lundi', pair: 3 }, { text: 'Samedi', pair: 1 }, { text: 'Dimanche', pair: 2 }, { text: 'Vendredi', pair: 4 }], explanation: 'Събота=samedi, Неделя=dimanche, Понеделник=lundi. Петък=Vendredi.' },
      { type: 'order', prompt: 'Construis : "Je suis libre dimanche"', words: ['Аз', 'съм', 'свободен', 'в', 'неделя'], traps: ['събота', 'понеделник'], answer: 'Аз съм свободен в неделя', explanation: 'Аз съм свободен в неделя = Je suis libre dimanche.' },
      { type: 'choice', prompt: 'Comment dit-on "semaine" ?', options: ['Седмица', 'Месец', 'Година', 'Ден'], correct: 0, explanation: 'Седмица = semaine.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Месец', options: ['Mois', 'Semaine', 'Année', 'Jour'], correct: 0, explanation: 'Месец = mois.' },
      { type: 'choice', prompt: 'Comment dit-on "vendredi" ?', options: ['Петък', 'Събота', 'Неделя', 'Понеделник'], correct: 0, explanation: 'Петък = vendredi.' }
    ]
  },
  {
    id: 'directions',
    title: 'S\'orienter',
    description: 'Donner et comprendre des directions',
    icon: '🧭',
    color: '#00bcd4',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "gauche" ?', options: ['Ляво', 'Дясно', 'Право', 'Напред'], correct: 0, explanation: 'Ляво = gauche.' },
      { type: 'match', prompt: 'Associe les directions de base', left: [{ text: 'Ляво', pair: 1 }, { text: 'Дясно', pair: 2 }, { text: 'Напред', pair: 3 }, { text: 'Назад', pair: 4 }], right: [{ text: 'Droite', pair: 2 }, { text: 'Gauche', pair: 1 }, { text: 'Tout droit', pair: 3 }, { text: 'En arrière', pair: 4 }], explanation: 'Ляво=gauche, Дясно=droite, Напред=tout droit. Назад=En arrière.' },
      { type: 'choice', prompt: 'Comment dit-on "tout droit" ?', options: ['Напред', 'Ляво', 'Дясно', 'Назад'], correct: 0, explanation: 'Напред = tout droit.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Наляво', options: ['À gauche', 'À droite', 'Tout droit', 'En arrière'], correct: 0, explanation: 'Наляво = à gauche.' },
      { type: 'order', prompt: 'Construis : "Tournez à droite"', words: ['Завийте', 'надясно'], traps: ['наляво', 'напред'], answer: 'Завийте надясно', explanation: 'Завийте надясно = Tournez à droite.' },
      { type: 'choice', prompt: 'Comment dit-on "ici" ?', options: ['Тук', 'Там', 'Надолу', 'Нагоре'], correct: 0, explanation: 'Тук = ici.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Надясно', options: ['À droite', 'À gauche', 'Tout droit', 'En arrière'], correct: 0, explanation: 'Надясно = à droite.' },
      { type: 'match', prompt: 'Associe les directions (avec préfixe)', left: [{ text: 'Наляво', pair: 1 }, { text: 'Надясно', pair: 2 }, { text: 'Напред', pair: 3 }, { text: 'Назад', pair: 4 }], right: [{ text: 'Tout droit', pair: 3 }, { text: 'À gauche', pair: 1 }, { text: 'À droite', pair: 2 }, { text: 'En arrière', pair: 4 }], explanation: 'Наляво=à gauche, Надясно=à droite, Напред=tout droit. Назад=En arrière.' },
      { type: 'order', prompt: 'Construis : "Tournez à gauche"', words: ['Завийте', 'наляво'], traps: ['надясно', 'напред'], answer: 'Завийте наляво', explanation: 'Завийте наляво = Tournez à gauche.' },
      { type: 'choice', prompt: 'Comment dit-on "là-bas" ?', options: ['Там', 'Тук', 'Нагоре', 'Надолу'], correct: 0, explanation: 'Там = là-bas.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Право', options: ['Droit (devant)', 'Gauche', 'Droite', 'Arrière'], correct: 0, explanation: 'Право = droit / devant.' },
      { type: 'choice', prompt: 'Comment dit-on "en arrière" ?', options: ['Назад', 'Напред', 'Наляво', 'Надясно'], correct: 0, explanation: 'Назад = en arrière.' }
    ]
  },
  // ═══════════════════════════════════════════════
  // UNIT 4 — LA VIE ACTIVE
  // ═══════════════════════════════════════════════
  {
    id: 'work',
    title: 'Le travail',
    description: 'Parler de son emploi et du bureau',
    icon: '💼',
    color: '#795548',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "travail" ?', options: ['Работа', 'Учене', 'Почивка', 'Сън'], correct: 0, explanation: 'Работа = travail.' },
      { type: 'match', prompt: 'Associe le vocabulaire du travail', left: [{ text: 'Работа', pair: 1 }, { text: 'Колега', pair: 2 }, { text: 'Бизнес', pair: 3 }, { text: 'Среща', pair: 4 }], right: [{ text: 'Business', pair: 3 }, { text: 'Travail', pair: 1 }, { text: 'Collègue', pair: 2 }, { text: 'Réunion', pair: 4 }], explanation: 'Работа=travail, Колега=collègue, Бизнес=business. Среща=Réunion.' },
      { type: 'choice', prompt: 'Comment dit-on "je travaille" ?', options: ['Работя', 'Уча', 'Почивам', 'Спя'], correct: 0, explanation: 'Работя = je travaille.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Аз съм инженер', options: ['Je suis ingénieur', 'Je suis médecin', 'Je suis professeur', 'Je suis étudiant'], correct: 0, explanation: 'Аз съм инженер = Je suis ingénieur.' },
      { type: 'order', prompt: 'Construis : "Je travaille à Sofia"', words: ['Работя', 'в', 'София'], traps: ['Пловдив', 'Варна'], answer: 'Работя в София', explanation: 'Работя в София = Je travaille à Sofia.' },
      { type: 'choice', prompt: 'Comment dit-on "réunion" ?', options: ['Среща', 'Почивка', 'Обяд', 'Вечеря'], correct: 0, explanation: 'Среща = réunion.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Аз работя', options: ['Je travaille', 'Je suis en réunion', 'Je suis en pause', 'Je finis'], correct: 0, explanation: 'Аз работя = Je travaille.' },
      { type: 'match', prompt: 'Associe le vocabulaire du bureau', left: [{ text: 'Работа', pair: 1 }, { text: 'Среща', pair: 2 }, { text: 'Заплата', pair: 3 }, { text: 'Колега', pair: 4 }], right: [{ text: 'Salaire', pair: 3 }, { text: 'Travail', pair: 1 }, { text: 'Réunion', pair: 2 }, { text: 'Collègue', pair: 4 }], explanation: 'Работа=travail, Среща=réunion, Заплата=salaire. Колега=Collègue.' },
      { type: 'order', prompt: 'Construis : "J\'ai une réunion"', words: ['Имам', 'среща'], traps: ['работа', 'заплата'], answer: 'Имам среща', explanation: 'Имам среща = J\'ai une réunion.' },
      { type: 'choice', prompt: 'Comment dit-on "salaire" ?', options: ['Заплата', 'Работа', 'Среща', 'Почивка'], correct: 0, explanation: 'Заплата = salaire.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Аз съм шеф', options: ['Je suis chef', 'Je suis collègue', 'Je suis employé', 'Je suis client'], correct: 0, explanation: 'Аз съм шеф = Je suis chef.' },
      { type: 'choice', prompt: 'Comment dit-on "collègue" ?', options: ['Колега', 'Шеф', 'Служител', 'Бизнес'], correct: 0, explanation: 'Колега = collègue.' }
    ]
  },
  {
    id: 'health',
    title: 'La santé',
    description: 'Parler de sa santé et consulter un médecin',
    icon: '🏥',
    color: '#e91e63',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "malade" ?', options: ['Болен', 'Здрав', 'Уморен', 'Щастлив'], correct: 0, explanation: 'Болен = malade.' },
      { type: 'match', prompt: 'Associe le vocabulaire médical', left: [{ text: 'Болен', pair: 1 }, { text: 'Лекар', pair: 2 }, { text: 'Болница', pair: 3 }, { text: 'Здрав', pair: 4 }], right: [{ text: 'Hôpital', pair: 3 }, { text: 'Malade', pair: 1 }, { text: 'Médecin', pair: 2 }, { text: 'En bonne santé', pair: 4 }], explanation: 'Болен=malade, Лекар=médecin, Болница=hôpital. Здрав=En bonne santé.' },
      { type: 'choice', prompt: 'Comment dit-on "médecin" ?', options: ['Лекар', 'Болница', 'Аптека', 'Болен'], correct: 0, explanation: 'Лекар = médecin.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Имам температура', options: ['J\'ai de la fièvre', 'J\'ai mal à la tête', 'Je suis fatigué', 'Je suis malade'], correct: 0, explanation: 'Имам температура = J\'ai de la fièvre.' },
      { type: 'order', prompt: 'Construis : "J\'ai besoin d\'un médecin"', words: ['Нуждая', 'се', 'от', 'лекар'], traps: ['болница', 'аптека'], answer: 'Нуждая се от лекар', explanation: 'Нуждая се от лекар = J\'ai besoin d\'un médecin.' },
      { type: 'choice', prompt: 'Comment dit-on "pharmacie" ?', options: ['Аптека', 'Болница', 'Лекар', 'Клиника'], correct: 0, explanation: 'Аптека = pharmacie.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Аптека', options: ['Pharmacie', 'Hôpital', 'Médecin', 'Clinique'], correct: 0, explanation: 'Аптека = pharmacie.' },
      { type: 'match', prompt: 'Associe les lieux de santé', left: [{ text: 'Здрав', pair: 1 }, { text: 'Болница', pair: 2 }, { text: 'Аптека', pair: 3 }, { text: 'Лекар', pair: 4 }], right: [{ text: 'Pharmacie', pair: 3 }, { text: 'En bonne santé', pair: 1 }, { text: 'Hôpital', pair: 2 }, { text: 'Médecin', pair: 4 }], explanation: 'Здрав=en bonne santé, Болница=hôpital, Аптека=pharmacie. Лекар=Médecin.' },
      { type: 'order', prompt: 'Construis : "Je vais à la pharmacie"', words: ['Отивам', 'в', 'аптеката'], traps: ['болницата', 'лекаря'], answer: 'Отивам в аптеката', explanation: 'Отивам в аптеката = Je vais à la pharmacie.' },
      { type: 'choice', prompt: 'Comment dit-on "médicament" ?', options: ['Лекарство', 'Витамин', 'Храна', 'Вода'], correct: 0, explanation: 'Лекарство = médicament.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Имам главоболие', options: ['J\'ai mal à la tête', 'J\'ai de la fièvre', 'J\'ai mal au ventre', 'Je suis fatigué'], correct: 0, explanation: 'Имам главоболие = J\'ai mal à la tête.' },
      { type: 'choice', prompt: 'Comment dit-on "en bonne santé" ?', options: ['Здрав', 'Болен', 'Уморен', 'Слаб'], correct: 0, explanation: 'Здрав = en bonne santé.' }
    ]
  },
  {
    id: 'tech',
    title: 'La technologie',
    description: 'Parler de l\'ordinateur, du téléphone, d\'internet',
    icon: '💻',
    color: '#607d8b',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "ordinateur" ?', options: ['Компютър', 'Телефон', 'Таблет', 'Телевизор'], correct: 0, explanation: 'Компютър = ordinateur.' },
      { type: 'match', prompt: 'Associe la technologie', left: [{ text: 'Компютър', pair: 1 }, { text: 'Телефон', pair: 2 }, { text: 'Интернет', pair: 3 }, { text: 'Таблет', pair: 4 }], right: [{ text: 'Internet', pair: 3 }, { text: 'Ordinateur', pair: 1 }, { text: 'Téléphone', pair: 2 }, { text: 'Tablette', pair: 4 }], explanation: 'Компютър=ordinateur, Телефон=téléphone, Интернет=internet. Таблет=Tablette.' },
      { type: 'choice', prompt: 'Comment dit-on "téléphone" ?', options: ['Телефон', 'Компютър', 'Таблет', 'Телевизор'], correct: 0, explanation: 'Телефон = téléphone.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Имам интернет', options: ['J\'ai internet', 'J\'ai un ordinateur', 'J\'ai un téléphone', 'Je suis en ligne'], correct: 0, explanation: 'Имам интернет = J\'ai internet.' },
      { type: 'order', prompt: 'Construis : "J\'utilise un ordinateur"', words: ['Използвам', 'компютър'], traps: ['телефон', 'таблет'], answer: 'Използвам компютър', explanation: 'Използвам компютър = J\'utilise un ordinateur.' },
      { type: 'choice', prompt: 'Comment dit-on "mot de passe" ?', options: ['Парола', 'Потребител', 'Имейл', 'Сайт'], correct: 0, explanation: 'Парола = mot de passe.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Имейл', options: ['Email', 'Mot de passe', 'Site', 'Réseau'], correct: 0, explanation: 'Имейл = email.' },
      { type: 'match', prompt: 'Associe le matériel informatique', left: [{ text: 'Екран', pair: 1 }, { text: 'Клавиатура', pair: 2 }, { text: 'Мишка', pair: 3 }, { text: 'Принтер', pair: 4 }], right: [{ text: 'Souris', pair: 3 }, { text: 'Écran', pair: 1 }, { text: 'Clavier', pair: 2 }, { text: 'Imprimante', pair: 4 }], explanation: 'Екран=écran, Клавиатура=clavier, Мишка=souris. Принтер=Imprimante.' },
      { type: 'order', prompt: 'Construis : "J\'ai un téléphone"', words: ['Имам', 'телефон'], traps: ['компютър', 'таблет'], answer: 'Имам телефон', explanation: 'Имам телефон = J\'ai un téléphone.' },
      { type: 'choice', prompt: 'Comment dit-on "internet" ?', options: ['Интернет', 'Мрежа', 'Сайт', 'Имейл'], correct: 0, explanation: 'Интернет = internet.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Парола', options: ['Mot de passe', 'Nom d\'utilisateur', 'Email', 'Site'], correct: 0, explanation: 'Парола = mot de passe.' },
      { type: 'choice', prompt: 'Comment dit-on "écran" ?', options: ['Екран', 'Клавиатура', 'Мишка', 'Принтер'], correct: 0, explanation: 'Екран = écran.' }
    ]
  },
  {
    id: 'school',
    title: 'L\'école et les études',
    description: 'Parler de l\'école, des études et de l\'apprentissage',
    icon: '🎓',
    color: '#3f51b5',
    exercises: [
      { type: 'choice', prompt: 'Comment dit-on "école" ?', options: ['Училище', 'Университет', 'Клас', 'Урок'], correct: 0, explanation: 'Училище = école.' },
      { type: 'match', prompt: 'Associe le vocabulaire scolaire', left: [{ text: 'Училище', pair: 1 }, { text: 'Ученик', pair: 2 }, { text: 'Учител', pair: 3 }, { text: 'Студент', pair: 4 }], right: [{ text: 'Enseignant', pair: 3 }, { text: 'École', pair: 1 }, { text: 'Élève', pair: 2 }, { text: 'Étudiant', pair: 4 }], explanation: 'Училище=école, Ученик=élève, Учител=enseignant. Студент=Étudiant.' },
      { type: 'choice', prompt: 'Comment dit-on "étudiant" ?', options: ['Студент', 'Ученик', 'Учител', 'Диплома'], correct: 0, explanation: 'Студент = étudiant.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Уча български', options: ['J\'étudie le bulgare', 'J\'enseigne le bulgare', 'Je parle bulgare', 'Je lis en bulgare'], correct: 0, explanation: 'Уча български = J\'étudie le bulgare.' },
      { type: 'order', prompt: 'Construis : "Je lis une leçon"', words: ['Чета', 'урок'], traps: ['училище', 'изпит'], answer: 'Чета урок', explanation: 'Чета урок = Je lis une leçon.' },
      { type: 'choice', prompt: 'Comment dit-on "diplôme" ?', options: ['Диплома', 'Сертификат', 'Атестат', 'Удостоверение'], correct: 0, explanation: 'Диплома = diplôme.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Университет', options: ['Université', 'École', 'Collège', 'Lycée'], correct: 0, explanation: 'Университет = université.' },
      { type: 'match', prompt: 'Associe l\'éducation', left: [{ text: 'Училище', pair: 1 }, { text: 'Университет', pair: 2 }, { text: 'Ученик', pair: 3 }, { text: 'Учител', pair: 4 }], right: [{ text: 'Élève', pair: 3 }, { text: 'École', pair: 1 }, { text: 'Université', pair: 2 }, { text: 'Enseignant', pair: 4 }], explanation: 'Училище=école, Университет=université, Ученик=élève. Учител=Enseignant.' },
      { type: 'order', prompt: 'Construis : "J\'étudie à l\'université"', words: ['Уча', 'в', 'университета'], traps: ['училището', 'класа'], answer: 'Уча в университета', explanation: 'Уча в университета = J\'étudie à l\'université.' },
      { type: 'choice', prompt: 'Comment dit-on "leçon" ?', options: ['Урок', 'Училище', 'Клас', 'Изпит'], correct: 0, explanation: 'Урок = leçon.' },
      { type: 'listen', prompt: 'Écoute', audioText: 'Изпит', options: ['Examen', 'Leçon', 'Devoir', 'Note'], correct: 0, explanation: 'Изпит = examen.' },
      { type: 'choice', prompt: 'Comment dit-on "professeur" ?', options: ['Учител', 'Ученик', 'Студент', 'Директор'], correct: 0, explanation: 'Учител = professeur.' }
    ]
  }
]

export const lessons = [...baseLessons, ...additionalLessons, ...curriculumLessons]
