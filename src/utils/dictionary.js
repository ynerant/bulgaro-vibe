import { lessons } from '../data/lessons.js'

export function normalizeWord(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[^\p{L}\p{N}\s'-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const entries = {}

function add(bulgarian, french) {
  const key = normalizeWord(bulgarian)
  const translation = String(french ?? '').trim()
  if (!key || !translation || entries[key]) return
  entries[key] = { bulgarian, french: translation }
}

function frenchFromPrompt(prompt) {
  return String(prompt ?? '')
    .replace(/^Construis\s*:\s*/, '')
    .replace(/^Comment dit-on\s+/, '')
    .replace(/^Traduis\s*:\s*/, '')
    .replace(/\?$/, '')
    .replace(/^[«"']/, '')
    .replace(/[«"']$/, '')
    .trim()
}

for (const lesson of lessons) {
  if (lesson.vocabulary) {
    for (const [bulgarian, french] of lesson.vocabulary) {
      add(bulgarian, french)
    }
  }
  for (const exercise of lesson.exercises) {
    if (exercise.type === 'match') {
      for (const left of exercise.left) {
        const right = exercise.right.find(item => item.pair === left.pair)
        if (right) add(left.text, right.text)
      }
    }

    if (exercise.type === 'listen') {
      add(exercise.audioText, exercise.options[exercise.correct])
    }

    if (exercise.type === 'choice') {
      const bulgarian = exercise.options[exercise.correct]
      const explanation = exercise.explanation || ''
      if (explanation.includes('=')) {
        const [left, ...right] = explanation.split('=')
        add(left, right.join('=').replace(/\.$/, '').trim())
      } else {
        add(bulgarian, frenchFromPrompt(exercise.prompt))
      }
    }

    if (exercise.type === 'order') {
      add(exercise.answer, frenchFromPrompt(exercise.prompt))
    }
  }
}

const extraWords = {
  'аз': 'je', 'ти': 'tu', 'то': 'il / elle', 'ние': 'nous', 'вие': 'vous', 'те': 'ils / elles',
  'е': 'est', 'се': 'se', 'на': 'à', 'в': 'à / dans', 'от': 'de', 'и': 'et',
  'да': 'oui', 'не': 'non', 'много': 'beaucoup', 'малко': 'peu', 'хубаво': 'beau',
  'това': 'cela / ceci', 'ден': 'jour', 'лека': 'douce / bonne', 'нощ': 'nuit',
  'по': 'plus / par', 'добър': 'bon / gentil', 'колко': 'combien', 'къде': 'où',
  'как': 'comment', 'вечер': 'soir', 'почивка': 'pause / vacances', 'рожден': 'anniversaire',
  'добро': 'bon / bien', 'утро': 'matin', 'скоро': 'bientôt', 'късно': 'tard',
  'ме': 'me', 'следобедна': 'de l’après-midi', 'гарата': 'la gare', 'надолу': 'en bas',
  'нагоре': 'en haut', 'софия': 'Sofia', 'шеф': 'chef', 'аптеката': 'la pharmacie',
  'телевизор': 'téléviseur / télévision', 'сайт': 'site web', 'клас': 'classe',
  'нужда': 'besoin', 'за': 'pour', 'до': 'jusqu’à / pour', 'мерси': 'merci',
  'ябълки': 'pommes', 'години': 'années', 'тринайсет': 'treize', 'четиринайсет': 'quatorze',
  'кога': 'quand', 'твърде': 'trop', 'бързо': 'vite', 'моята': 'ma / mien (fém.)',
  'моят': 'mon / mien (masc.)', 'приятели': 'amis', 'колеги': 'collègues',
  'съсед': 'voisin', 'главата': 'la tête', 'гърлото': 'la gorge', 'брада': 'barbe',
  'сок': 'jus', 'пипер': 'poivron / poivre', 'часа': 'heures', 'зъбите': 'les dents',
  'лицето': 'le visage', 'българин': 'bulgare (personne)', 'небето': 'le ciel',
  'снегът': 'la neige', 'бял': 'blanc', 'лилаво': 'violet', 'розово': 'rose',
  'винаги': 'toujours', 'ще': 'futur / aller', 'понякога': 'parfois',
  'свободен': 'libre / disponible', 'година': 'année', 'учене': 'apprentissage / étude',
  'сън': 'sommeil / rêve', 'инженер': 'ingénieur', 'служител': 'employé',
  'клиника': 'clinique', 'витамин': 'vitamine', 'главоболие': 'mal de tête',
  'слаб': 'faible', 'потребител': 'utilisateur', 'мрежа': 'réseau',
  'сертификат': 'certificat', 'атестат': 'attestation / diplôme',
  'удостоверение': 'certificat / attestation', 'университета': 'l’université',
  'директор': 'directeur', 'банката': 'la banque', 'парка': 'le parc',
  'един': 'un / une', 'двама': 'deux personnes', 'банята': 'la salle de bain',
  'кой': 'quel / qui', 'центъра': 'le centre', 'влакът': 'le train',
  'слънчево': 'ensoleillé', 'навън': 'dehors', 'природата': 'la nature',
  'гората': 'la forêt', 'дървета': 'arbres', 'кучето': 'le chien', 'всеки': 'chaque',
  'книги': 'livres', 'време': 'temps', 'честит': 'joyeux / félicitations',
  'ела': 'viens', 'с': 'avec', 'мен': 'moi', 'батерията': 'la batterie',
  'слаба': 'faible (fém.)', 'мил': 'gentil', 'безопасно': 'sûr / en sécurité',
  'интересна': 'intéressant (fém.)', 'този': 'ce / cette', 'известен': 'célèbre / connu',
  'филмът': 'le film', 'изкуството': 'l’art', 'важно': 'important',
  'българските': 'bulgares', 'празници': 'fêtes', 'семейството': 'la famille',
  'завийте': 'tournez (impératif)', 'обади': 'appelle (impératif)',
  'изпратих': 'j’ai envoyé', 'ъ': 'lettre bulgare (ou)', 'полицията': 'la police',
  'д': 'lettre bulgare (dé)', 'ь': 'lettre bulgare adoucissant', 'ръцете': 'les mains / les bras',
  'летището': 'l’aéroport', 'хотела': 'l’hôtel', 'пловдив': 'Plovdiv', 'варна': 'Varna',
  'болницата': 'l’hôpital', 'лекаря': 'le médecin', 'училището': 'l’école', 'класа': 'la classe',
  'интересен': 'intéressant (masc.)',
  'вализа': 'valise'
}
Object.entries(extraWords).forEach(([bulgarian, french]) => add(bulgarian, french))

const verbData = {
  'съм': { french: 'être', forms: [['съм', 'az съм'], ['си', 'ti si'], ['е', 'той/тя/то е'], ['сме', 'ние сме'], ['сте', 'вие сте'], ['са', 'те са']] },
  'имам': { french: 'avoir', forms: [['имам', 'az имам'], ['имаш', 'ti имаш'], ['има', 'той/тя/то има'], ['имаме', 'ние имаме'], ['имате', 'вие имате'], ['имат', 'те имат']] },
  'знам': { french: 'savoir', forms: [['знам', 'az знам'], ['знаеш', 'ti знаеш'], ['знае', 'той/тя/то знае'], ['знаем', 'ние знаем'], ['знаете', 'вие знаете'], ['знаят', 'те знаят']] },
  'мога': { french: 'pouvoir', forms: [['мога', 'az мога'], ['можеш', 'ti можеш'], ['може', 'той/тя/то може'], ['можем', 'ние можем'], ['можете', 'вие можете'], ['могат', 'те могат']] },
  'искам': { french: 'vouloir', forms: [['искам', 'az искам'], ['искаш', 'ti искаш'], ['иска', 'той/тя/то иска'], ['искаме', 'ние искаме'], ['искате', 'вие искате'], ['искат', 'те искат']] },
  'обичам': { french: 'aimer', forms: [['обичам', 'az обичам'], ['обичаш', 'ti обичаш'], ['обича', 'той/тя/то обича'], ['обичаме', 'ние обичаме'], ['обичате', 'вие обичате'], ['обичат', 'те обичат']] },
  'работя': { french: 'travailler', forms: [['работя', 'az работя'], ['работиш', 'ti работиш'], ['работи', 'той/тя/то работи'], ['работим', 'ние работим'], ['работите', 'вие работите'], ['работят', 'те работят']] },
  'уча': { french: 'étudier', forms: [['уча', 'az уча'], ['учиш', 'ti учиш'], ['учи', 'той/тя/то учи'], ['учим', 'ние учим'], ['учите', 'вие учите'], ['учат', 'те учат']] },
  'говоря': { french: 'parler', forms: [['говоря', 'az говоря'], ['говориш', 'ti говориш'], ['говори', 'той/тя/то говори'], ['говорим', 'ние говорим'], ['говорите', 'вие говорите'], ['говорят', 'те говорят']] },
  'чета': { french: 'lire', forms: [['чета', 'az чета'], ['четеш', 'ti четеш'], ['чете', 'той/тя/то чете'], ['четем', 'ние четем'], ['четете', 'вие четете'], ['четат', 'те четат']] },
  'пиша': { french: 'écrire', forms: [['пиша', 'az пиша'], ['пишеш', 'ti пишеш'], ['пише', 'той/тя/то пише'], ['пишем', 'ние пишем'], ['пишете', 'вие пишете'], ['пишат', 'те пишат']] },
  'ям': { french: 'manger', forms: [['ям', 'az ям'], ['ядеш', 'ti ядеш'], ['яде', 'той/тя/то яде'], ['ядем', 'ние ядем'], ['ядете', 'вие ядете'], ['ядат', 'те ядат']] },
  'пия': { french: 'boire', forms: [['пия', 'az пия'], ['пиеш', 'ti пиеш'], ['пие', 'той/тя/то пие'], ['пием', 'ние пием'], ['пиете', 'вие пиете'], ['пият', 'те пият']] },
  'спя': { french: 'dormir', forms: [['спя', 'az спя'], ['спиш', 'ti спиш'], ['спи', 'той/тя/то спи'], ['спим', 'ние спим'], ['спите', 'вие спите'], ['спят', 'те спят']] },
  'ставам': { french: 'se lever', forms: [['ставам', 'az ставам'], ['ставаш', 'ti ставаш'], ['става', 'той/тя/то става'], ['ставаме', 'ние ставаме'], ['ставате', 'вие ставате'], ['стават', 'те стават']] },
  'лягам': { french: 'se coucher', forms: [['лягам', 'az лягам'], ['лягаш', 'ti лягаш'], ['ляга', 'той/тя/то ляга'], ['ля\u0433\u0430\u043c\u0435', 'ние \u043B\u044F\u0433\u0430\u043C\u0435'], ['ля\u0433\u0430\u0442\u0435', 'вие \u043B\u044F\u0433\u0430\u0442\u0435'], ['лягат', 'те лягат']] },
  'отивам': { french: 'aller', forms: [['отивам', 'az отивам'], ['отиваш', 'ti отиваш'], ['отива', 'той/тя/то отива'], ['отиваме', 'ние отиваме'], ['отивате', 'вие отивате'], ['отиват', 'те отиват']] },
  'правя': { french: 'faire', forms: [['правя', 'az правя'], ['правиш', 'ti правиш'], ['прави', 'той/тя/то прави'], ['правим', 'ние правим'], ['правите', 'вие правите'], ['правят', 'те правят']] },
  'завивам': { french: 'tourner', forms: [['завивам', 'az завивам'], ['завиваш', 'ti завиваш'], ['завива', 'той/тя/то завива'], ['завиваме', 'ние завиваме'], ['завивате', 'вие завивате'], ['завиват', 'те завиват']] },
  'струвам': { french: 'coûter', forms: [['струвам', 'az струвам'], ['струваш', 'ti струваш'], ['струва', 'той/тя/то струва'], ['струваме', 'ние струваме'], ['струвате', 'вие струвате'], ['струват', 'те струват']] },
  'казвам': { french: 'appeler / dire', forms: [['казвам', 'az казвам'], ['казваш', 'ti казваш'], ['казва', 'той/тя/то казва'], ['казваме', 'ние казваме'], ['казвате', 'вие казвате'], ['казват', 'те казват']] },
  'боли': { french: 'avoir mal', forms: [['боля', 'az боля'], ['болиш', 'ti болиш'], ['боли', 'той/тя/то боли'], ['болим', 'ние болим'], ['болите', 'вие болите'], ['болят', 'те болят']] },
  'почивам': { french: 'se reposer', forms: [['почивам', 'az почивам'], ['почиваш', 'ti почиваш'], ['почива', 'той/тя/то почива'], ['почиваме', 'ние почиваме'], ['почивате', 'вие почивате'], ['почиват', 'те почиват']] },
  'търся': { french: 'chercher', forms: [['търся', 'az търся'], ['търсиш', 'ti търсиш'], ['търси', 'той/тя/то търси'], ['търсим', 'ние търсим'], ['търсите', 'вие търсите'], ['търсят', 'те търсят']] },
  'нуждая': { french: 'avoir besoin', forms: [['нуждая', 'az нуждая'], ['нуждаеш', 'ti нуждаеш'], ['нуждае', 'той/тя/то нуждае'], ['нуждаем', 'ние нуждаем'], ['нуждаете', 'вие нуждаете'], ['нуждаят', 'те нуждаят']] },
  'будя': { french: 'se réveiller', forms: [['будя', 'az будя'], ['будиш', 'ti будиш'], ['буди', 'той/тя/то буди'], ['будим', 'ние будим'], ['будите', 'вие будите'], ['будят', 'те будят']] },
  'използвам': { french: 'utiliser', forms: [['използвам', 'az използвам'], ['използваш', 'ti използваш'], ['използва', 'той/тя/то използва'], ['използваме', 'ние използваме'], ['използвате', 'вие използвате'], ['използват', 'те използват']] },
  'каня': { french: 'inviter', forms: [['каня', 'az каня'], ['каниш', 'ti каниш'], ['кани', 'той/тя/то кани'], ['каним', 'ние каним'], ['каните', 'вие каните'], ['канят', 'те канят']] },
  'обаждам': { french: 'appeler', forms: [['обаждам', 'az обаждам'], ['обаждаш', 'ti обаждаш'], ['обажда', 'той/тя/то обажда'], ['обаждаме', 'ние обаждаме'], ['обаждате', 'вие обаждате'], ['обаждат', 'те обаждат']] },
  'изпращам': { french: 'envoyer', forms: [['изпращам', 'az изпращам'], ['изпращаш', 'ti изпращаш'], ['изпраща', 'той/тя/то изпраща'], ['изпращаме', 'ние изпращаме'], ['изпращате', 'вие изпращате'], ['изпращат', 'те изпращат']] },
  'играя': { french: 'jouer', forms: [['играя', 'az играя'], ['играеш', 'ti играеш'], ['играе', 'той/тя/то играе'], ['играем', 'ние играем'], ['играете', 'вие играете'], ['играят', 'те играят']] },
  'тренирам': { french: 's’entraîner', forms: [['тренирам', 'az тренирам'], ['тренираш', 'ti тренираш'], ['тренира', 'той/тя/то тренира'], ['тренираме', 'ние тренираме'], ['тренирате', 'вие тренирате'], ['тренират', 'те тренират']] },
  'плувам': { french: 'nager', forms: [['плувам', 'az плувам'], ['плуваш', 'ti плуваш'], ['плува', 'той/тя/то плува'], ['плуваме', 'ние плуваме'], ['плувате', 'вие плувате'], ['плуват', 'те плуват']] },
  'свиря': { french: 'jouer de / faire de la musique', forms: [['свиря', 'az свиря'], ['свириш', 'ti свириш'], ['свири', 'той/тя/то свири'], ['свирим', 'ние свирим'], ['свирите', 'вие свирите'], ['свирят', 'те свирят']] },
  'закъснявам': { french: 'être en retard', forms: [['закъснявам', 'az закъснявам'], ['закъсняваш', 'ti закъсняваш'], ['закъснява', 'той/тя/то закъснява'], ['закъсняваме', 'ние закъсняваме'], ['закъснявате', 'вие закъснявате'], ['закъсняват', 'те закъсняват']] },
  'поканя': { french: 'inviter', forms: [['поканя', 'az поканя'], ['поканиш', 'ti поканиш'], ['покани', 'той/тя/то покани'], ['поканим', 'ние поканим'], ['поканите', 'вие поканите'], ['поканят', 'те поканят']] },
  'пожелавам': { french: 'souhaiter', forms: [['пожелавам', 'az пожелавам'], ['пожелаваш', 'ti пожелаваш'], ['пожелава', 'той/тя/то пожелава'], ['пожелаваме', 'ние пожелаваме'], ['пожелавате', 'вие пожелавате'], ['пожелават', 'те пожелават']] },
  'вали': { french: 'pleuvoir', forms: [['вали', 'il pleut']] }
}

const verbForms = {}
for (const [lemma, data] of Object.entries(verbData)) {
  const conjugation = data.forms.map(([, label]) => label).join(' · ')
  for (const [form] of data.forms) {
    verbForms[normalizeWord(form)] = { lemma, french: data.french, conjugation }
  }
}

const verbAliases = {
  'завийте': 'завивам',
  'обади': 'обаждам',
  'изпратих': 'изпращам'
}
for (const [alias, lemma] of Object.entries(verbAliases)) {
  if (verbForms[lemma]) verbForms[alias] = verbForms[lemma]
}

export function getWordInfo(text) {
  const key = normalizeWord(text)
  const entry = entries[key]
  const verb = verbForms[key]
  if (!entry && !verb) return null
  return {
    bulgarian: entry?.bulgarian || text,
    french: entry?.french || verb?.french || '',
    conjugation: verb?.conjugation || ''
  }
}

export function getDictionaryEntries() {
  const result = new Map()
  const addEntry = (bulgarian, french) => {
    const key = normalizeWord(bulgarian)
    if (key && french && !result.has(key)) {
      result.set(key, { bulgarian, french })
    }
  }

  for (const lesson of lessons) {
    for (const [bulgarian, french] of lesson.vocabulary || []) addEntry(bulgarian, french)
  }
  for (const [bulgarian, french] of Object.entries(extraWords)) addEntry(bulgarian, french)
  for (const [lemma, data] of Object.entries(verbData)) {
    addEntry(lemma, data.french)
    for (const [form] of data.forms) addEntry(form, data.french)
  }
  for (const [alias, lemma] of Object.entries(verbAliases)) {
    if (verbData[lemma]) addEntry(alias, verbData[lemma].french)
  }

  return [...result.values()]
}
