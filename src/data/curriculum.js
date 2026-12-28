import { makeLesson } from './lessons-additional.js'

const unitDefinitions = [
  {
    id: 'unit-9',
    title: 'Boulangerie et cuisine',
    description: 'Pains, pâtisseries et ingrédients de cuisine',
    icon: '🥖',
    color: '#d97706',
    words: [
      ['хляб', 'pain'], ['кифла', 'croissant'], ['баница', 'banitsa'], ['пита', 'tarte'],
      ['торта', 'gâteau'], ['сладкиш', 'pâtisserie'], ['бисквита', 'biscuit'], ['кекс', 'cake'],
      ['пудинг', 'pudding'], ['супа', 'soupe'], ['манджа', 'plat'], ['яхния', 'ragoût'],
      ['салата', 'salade'], ['гарнитура', 'accompagnement'], ['подправка', 'assaisonnement'], ['сол', 'sel'],
      ['пипер', 'poivron / poivre'], ['захар', 'sucre'], ['брашно', 'farine'], ['масло', 'beurre'],
      ['мляко', 'lait'], ['яйца', 'œufs'], ['сирене', 'fromage'], ['сметана', 'crème']
    ]
  },
  {
    id: 'unit-10',
    title: 'Fruits et légumes',
    description: 'Nommer les produits frais du marché',
    icon: '🍎',
    color: '#16a34a',
    words: [
      ['ябълка', 'pomme'], ['портокал', 'orange'], ['банан', 'banane'], ['лимон', 'citron'],
      ['ягода', 'fraise'], ['малина', 'framboise'], ['грозде', 'raisin'], ['диня', 'pastèque'],
      ['пъпеш', 'melon'], ['круша', 'poire'], ['праскова', 'pêche'], ['слива', 'prune'],
      ['череша', 'cerise'], ['смокиня', 'figue'], ['домат', 'tomate'], ['краставица', 'concombre'],
      ['морков', 'carotte'], ['картоф', 'pomme de terre'], ['лук', 'oignon'], ['чесън', 'ail'],
      ['зеле', 'chou'], ['спанак', 'épinard'], ['грах', 'petit pois'], ['боб', 'haricot']
    ]
  },
  {
    id: 'unit-11',
    title: 'Viande, poisson et produits frais',
    description: 'Commander au boucher, au poissonnier et au fromager',
    icon: '🥩',
    color: '#dc2626',
    words: [
      ['месо', 'viande'], ['говеждо', 'bœuf'], ['свинско', 'porc'], ['пилешко', 'viande de poulet'],
      ['агнешко', 'agneau'], ['риба', 'poisson'], ['сьомга', 'saumon'], ['скумрия', 'maquereau'],
      ['скарида', 'crevette'], ['калмар', 'calmar'], ['сирене', 'fromage'], ['масло', 'beurre'],
      ['яйца', 'œufs'], ['мляко', 'lait'], ['сметана', 'crème'], ['извара', 'fromage blanc'],
      ['кашкавал', 'fromage fondu'], ['колбас', 'charcuterie'], ['наденица', 'saucisse'], ['шунка', 'jambon'],
      ['пастърма', 'pastrami'], ['дроб', 'foie'], ['бъбрек', 'rein'], ['сърце', 'cœur']
    ]
  },
  {
    id: 'unit-12',
    title: 'Restaurant et boissons',
    description: 'Lire une carte, commander et payer au restaurant',
    icon: '🍽️',
    color: '#ea580c',
    words: [
      ['ресторант', 'restaurant'], ['меню', 'menu'], ['порция', 'portion'], ['сметка', 'addition'],
      ['напитка', 'boisson'], ['вода', 'eau'], ['сок', 'jus'], ['кафе', 'café'],
      ['чай', 'thé'], ['бира', 'bière'], ['вино', 'vin'], ['ракия', 'rakia'],
      ['мляко', 'lait'], ['плодове', 'fruits'], ['зеленчуци', 'légumes'], ['хляб', 'pain'],
      ['сирене', 'fromage'], ['салата', 'salade'], ['супа', 'soupe'], ['месо', 'viande'],
      ['риба', 'poisson'], ['десерт', 'dessert'], ['коктейл', 'cocktail'], ['лимонада', 'limonade']
    ]
  },
  {
    id: 'unit-13',
    title: 'Transports en commun',
    description: 'Prendre un bus, un train ou un avion en ville',
    icon: '🚌',
    color: '#0284c7',
    words: [
      ['автобус', 'bus'], ['трамвай', 'tram'], ['тролейбус', 'trolleybus'], ['метро', 'métro'],
      ['влак', 'train'], ['самолет', 'avion'], ['кораб', 'bateau'], ['ферибот', 'ferry'],
      ['спирка', 'arrêt'], ['гара', 'gare'], ['летище', 'aéroport'], ['пристанище', 'port'],
      ['билет', 'billet'], ['карта', 'carte'], ['разписание', 'horaire'], ['маршрут', 'itinéraire'],
      ['посока', 'direction'], ['път', 'chemin'], ['пътуване', 'voyage'], ['пътник', 'passager'],
      ['шофьор', 'chauffeur'], ['водач', 'conducteur'], ['такси', 'taxi'], ['бензин', 'essence']
    ]
  },
  {
    id: 'unit-14',
    title: 'Gare et aéroport',
    description: 'Voyager, enregistrer ses bagages et trouver son chemin',
    icon: '✈️',
    color: '#2563eb',
    words: [
      ['перон', 'quai'], ['вагон', 'wagon'], ['седалка', 'siège'], ['багаж', 'bagage'],
      ['вализа', 'valise'], ['раница', 'sac à dos'], ['паспорт', 'passeport'], ['виза', 'visa'],
      ['проверка', 'contrôle'], ['митница', 'douane'], ['полет', 'vol'], ['кацане', 'atterrissage'],
      ['излитане', 'décollage'], ['закъснение', 'retard'], ['бординг', 'embarquement'], ['места', 'places'],
      ['чакане', 'attente'], ['анонс', 'annonce'], ['информация', 'information'], ['терминал', 'terminal'],
      ['изход', 'sortie'], ['вход', 'entrée'], ['кафене', 'café'], ['магазин', 'magasin']
    ]
  },
  {
    id: 'unit-15',
    title: 'Hôtel et services',
    description: 'Réserver une chambre et utiliser les services de l’hôtel',
    icon: '🏨',
    color: '#7c3aed',
    words: [
      ['хотел', 'hôtel'], ['рецепция', 'réception'], ['стая', 'chambre'], ['ключ', 'clé'],
      ['легло', 'lit'], ['възглавница', 'oreiller'], ['чаршаф', 'drap'], ['кърпа', 'serviette'],
      ['сапун', 'savon'], ['душ', 'douche'], ['баня', 'salle de bain'], ['климатик', 'climatisation'],
      ['отопление', 'chauffage'], ['чистене', 'ménage'], ['сервиз', 'service'], ['резервация', 'réservation'],
      ['регистрация', 'enregistrement'], ['фактура', 'facture'], ['такса', 'taxe'], ['паркинг', 'parking'],
      ['асансьор', 'ascenseur'], ['стълбище', 'escalier'], ['коридор', 'couloir'], ['сейф', 'coffre']
    ]
  },
  {
    id: 'unit-16',
    title: 'Achats et marchés',
    description: 'Faire ses courses, comparer les prix et payer',
    icon: '🛒',
    color: '#ca8a04',
    words: [
      ['магазин', 'magasin'], ['пазар', 'marché'], ['кошница', 'panier'], ['количка', 'chariot'],
      ['цена', 'prix'], ['пари', 'argent'], ['лев', 'lev'], ['стотинка', 'stotinka'],
      ['сметка', 'addition'], ['отстъпка', 'réduction'], ['промоция', 'promotion'], ['каса', 'caisse'],
      ['артикул', 'article'], ['продукт', 'produit'], ['стока', 'marchandise'], ['наличност', 'stock'],
      ['количество', 'quantité'], ['тегло', 'poids'], ['килограм', 'kilogramme'], ['литър', 'litre'],
      ['опаковка', 'emballage'], ['етикет', 'étiquette'], ['бележка', 'note'], ['валута', 'devise']
    ]
  },
  {
    id: 'unit-17',
    title: 'Santé et pharmacie',
    description: 'Décrire un problème et demander de l’aide',
    icon: '🩺',
    color: '#059669',
    words: [
      ['болница', 'hôpital'], ['клиника', 'clinique'], ['лекар', 'médecin'], ['зъболекар', 'dentiste'],
      ['аптека', 'pharmacie'], ['лекарство', 'médicament'], ['витамин', 'vitamine'], ['болка', 'douleur'],
      ['температура', 'température'], ['кашлица', 'toux'], ['главоболие', 'mal de tête'], ['настинка', 'rhume'],
      ['грип', 'grippe'], ['алергия', 'allergie'], ['инжекция', 'injection'], ['рецепта', 'ordonnance'],
      ['бинт', 'bandage'], ['пластир', 'pansement'], ['термометър', 'thermomètre'], ['хирург', 'chirurgien'],
      ['здраве', 'santé'], ['здравеопазване', 'santé publique'], ['медицина', 'médecine'], ['доза', 'dose']
    ]
  },
  {
    id: 'unit-18',
    title: 'Sport et forme',
    description: 'Parler du sport, de l’entraînement et du bien-être',
    icon: '⚽',
    color: '#65a30d',
    words: [
      ['волейбол', 'volley'], ['ръгби', 'rugby'], ['хокей', 'hockey'], ['голф', 'golf'],
      ['гребане', 'aviron'], ['ходене', 'marche'], ['ролери', 'rollers'], ['топка', 'ballon'],
      ['игрище', 'terrain'], ['отбор', 'équipe'], ['победа', 'victoire'], ['тренировка', 'entraînement'],
      ['мускул', 'muscle'], ['сила', 'force'], ['издръжливост', 'endurance'], ['гъвкавост', 'souplesse'],
      ['диета', 'régime'], ['хранене', 'alimentation'], ['почивка', 'repos'], ['сън', 'sommeil'],
      ['медал', 'médaille'], ['състезание', 'compétition'], ['публика', 'public'], ['треньор', 'entraîneur']
    ]
  },
  {
    id: 'unit-19',
    title: 'Musique et instruments',
    description: 'Découvrir les instruments, les concerts et la musique',
    icon: '🎵',
    color: '#9333ea',
    words: [
      ['музика', 'musique'], ['песен', 'chanson'], ['китара', 'guitare'], ['пиано', 'piano'],
      ['цигулка', 'violon'], ['тъпан', 'tambour'], ['тръба', 'trompette'], ['саксофон', 'saxophone'],
      ['флейта', 'flûte'], ['хармоника', 'accordéon'], ['микрофон', 'microphone'], ['концерт', 'concert'],
      ['зала', 'salle'], ['сцена', 'scène'], ['публика', 'public'], ['нота', 'note'],
      ['ритъм', 'rythme'], ['мелодия', 'mélodie'], ['танц', 'danse'], ['хор', 'chœur'],
      ['соло', 'solo'], ['албум', 'album'], ['билет', 'billet'], ['репетиция', 'répétition']
    ]
  },
  {
    id: 'unit-20',
    title: 'Cinéma et lecture',
    description: 'Parler de films, livres, auteurs et histoires',
    icon: '🎬',
    color: '#4f46e5',
    words: [
      ['филм', 'film'], ['кино', 'cinéma'], ['сцена', 'scène'], ['актьор', 'acteur'],
      ['актриса', 'actrice'], ['режисьор', 'réalisateur'], ['сценарий', 'scénario'], ['роман', 'roman'],
      ['книга', 'livre'], ['автор', 'auteur'], ['разказ', 'récit'], ['повест', 'conte'],
      ['страница', 'page'], ['глава', 'chapitre'], ['поема', 'poème'], ['библиотека', 'bibliothèque'],
      ['четене', 'lecture'], ['списание', 'magazine'], ['вестник', 'journal'], ['комикс', 'bande dessinée'],
      ['заглавие', 'titre'], ['превод', 'traduction'], ['език', 'langue'], ['дума', 'mot']
    ]
  },
  {
    id: 'unit-21',
    title: 'Vacances et souvenirs',
    description: 'Préparer un voyage et parler de ses souvenirs',
    icon: '🏖️',
    color: '#0891b2',
    words: [
      ['ваканция', 'vacances'], ['пътуване', 'voyage'], ['хотел', 'hôtel'], ['плаж', 'plage'],
      ['море', 'mer'], ['планина', 'montagne'], ['езеро', 'lac'], ['река', 'rivière'],
      ['гора', 'forêt'], ['поход', 'randonnée'], ['камера', 'caméra'], ['снимка', 'photo'],
      ['сувенир', 'souvenir'], ['карта', 'carte'], ['гид', 'guide'], ['екскурзия', 'excursion'],
      ['почивка', 'repos'], ['басейн', 'piscine'], ['залез', 'coucher de soleil'], ['мъгла', 'brouillard'],
      ['лед', 'glace'], ['буря', 'tempête'], ['температура', 'température'], ['багаж', 'bagage']
    ]
  },
  {
    id: 'unit-22',
    title: 'Technologie et Internet',
    description: 'Parler des appareils, des applications et du numérique',
    icon: '💻',
    color: '#475569',
    words: [
      ['компютър', 'ordinateur'], ['лаптоп', 'portable'], ['телефон', 'téléphone'], ['екран', 'écran'],
      ['клавиатура', 'clavier'], ['мишка', 'souris'], ['принтер', 'imprimante'], ['интернет', 'Internet'],
      ['сайт', 'site'], ['имейл', 'e-mail'], ['съобщение', 'message'], ['файл', 'fichier'],
      ['папка', 'dossier'], ['софтуер', 'logiciel'], ['хардуер', 'matériel'], ['батерия', 'batterie'],
      ['зарядно', 'chargeur'], ['кабел', 'câble'], ['мрежа', 'réseau'], ['парола', 'mot de passe'],
      ['потребител', 'utilisateur'], ['програма', 'programme'], ['сървър', 'serveur'], ['данни', 'données']
    ]
  }
]

const feminineFrench = new Set(`
  banitsa|tarte|pâtisserie|soupe|salade|farine|crème|pomme|orange|banane|fraise|framboise|pastèque|poire|pêche|prune|cerise|figue|tomate|concombre|carotte|pomme de terre|viande|crevette|charcuterie|saucisse|boisson|eau|bière|rakia|limonade|portion|addition|gare|carte|direction|essence|valise|douane|attente|annonce|information|sortie|entrée|réception|chambre|clé|serviette|douche|salle de bain|climatisation|réservation|facture|taxe|réduction|promotion|caisse|marchandise|quantité|étiquette|note|devise|clinique|pharmacie|vitamine|douleur|température|toux|grippe|allergie|injection|ordonnance|santé|santé publique|médecine|dose|marche|équipe|victoire|force|endurance|souplesse|alimentation|médaille|compétition|musique|chanson|guitare|trompette|flûte|salle|scène|mélodie|danse|répétition|actrice|page|bibliothèque|lecture|bande dessinée|traduction|langue|plage|mer|montagne|rivière|forêt|randonnée|caméra|photo|excursion|piscine|glace|tempête|souris|imprimante|batterie|stotinka
`.trim().split('|'))
const pluralFrench = new Set(['œufs', 'fruits', 'légumes', 'vacances', 'données', 'places', 'rollers'])
const singularFrench = new Set(['petit pois', 'sac à dos', 'souris'])

function frenchArticle(value, partitive = false) {
  const normalized = value.toLowerCase()
  if (normalized === 'internet') return value
  if (!singularFrench.has(normalized) && (pluralFrench.has(normalized) || /[sxz]$/.test(normalized))) {
    return `des ${value}`
  }
  if (/^[aeiouyàâäéèêëîïôöùûü]/i.test(value)) return partitive ? `de l’${value}` : `l’${value}`
  if (partitive) return `${feminineFrench.has(normalized) ? 'de la' : 'du'} ${value}`
  return `${feminineFrench.has(normalized) ? 'la' : 'le'} ${value}`
}

const phraseTemplates = [
  { words: ['Това', 'е'], french: value => `Voici ${frenchArticle(value)}.` },
  { words: ['Обичам'], french: value => `J’aime ${frenchArticle(value)}.` },
  { words: ['Искам'], french: value => `Je veux ${frenchArticle(value)}.` },
  { words: ['Търся'], french: value => `Je cherche ${frenchArticle(value)}.` },
  { words: ['Аз', 'имам'], french: value => `J’ai ${frenchArticle(value, true)}.` }
]

const usedAnswers = new Set(['Искам вода', 'Искам хляб'])
const usedMatchGroups = new Set()
const usedChoiceSignatures = new Set()
const curriculumUnits = []
const curriculumLessons = []

function normalizeSignature(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function choiceSignatures(words) {
  const signatures = []
  const makeSignature = (word, translate) => {
    const [bulgarian, french] = word
    const options = [
      bulgarian,
      ...words.filter(item => item[0] !== bulgarian).slice(0, 3).map(item => item[0])
    ]
    const prompt = translate ? `Traduis : « ${french} »` : `Comment dit-on « ${french} » ?`
    return `choice:${normalizeSignature(prompt)}:${normalizeSignature(options.join('|'))}`
  }
  for (const word of words.slice(0, 4)) signatures.push(makeSignature(word, false))
  signatures.push(makeSignature(words[5], true))
  return signatures
}

function selectLessonWords(words, lessonIndex, unitIndex) {
  const start = (lessonIndex * 2) % words.length
  const baseWords = Array.from({ length: 12 }, (_, index) => words[(start + index) % words.length])

  for (let attempt = 0; attempt < 100; attempt++) {
    const offset = (lessonIndex + unitIndex + attempt) % 12
    const step = [1, 5, 7, 11][attempt % 4]
    const candidate = Array.from({ length: 12 }, (_, index) =>
      baseWords[(offset + index * step) % 12]
    )
    const matchSignatures = [candidate.slice(4, 8), candidate.slice(8, 12)].map(group =>
      group.map(([bulgarian]) => bulgarian).sort().join('|')
    )
    const choices = choiceSignatures(candidate)
    if (matchSignatures[0] === matchSignatures[1]) continue
    if (matchSignatures.some(signature => usedMatchGroups.has(signature))) continue
    if (new Set(choices).size !== choices.length) continue
    if (choices.some(signature => usedChoiceSignatures.has(signature))) continue

    matchSignatures.forEach(signature => usedMatchGroups.add(signature))
    choices.forEach(signature => usedChoiceSignatures.add(signature))
    return candidate
  }
  throw new Error(`Unable to create unique exercises for lesson ${lessonIndex + 1}`)
}

function createPhrases(words, lessonIndex, unitIndex) {
  const phrases = []
  for (let phraseIndex = 0; phraseIndex < 3; phraseIndex++) {
    let created = null
    for (let templateOffset = 0; templateOffset < phraseTemplates.length && !created; templateOffset++) {
      const template = phraseTemplates[(lessonIndex + unitIndex + phraseIndex + templateOffset) % phraseTemplates.length]
      for (let wordOffset = 0; wordOffset < words.length; wordOffset++) {
        const wordIndex = (lessonIndex * 2 + phraseIndex * 5 + wordOffset + unitIndex) % words.length
        const [bulgarian, french] = words[wordIndex]
        const phraseWords = [...template.words, bulgarian]
        const answer = phraseWords.join(' ')
        const translated = template.french(french)
        if (usedAnswers.has(answer) || phrases.some(phrase => phrase.french === translated)) continue
        usedAnswers.add(answer)
        created = { words: phraseWords, french: translated }
        break
      }
    }
    if (!created) throw new Error(`Unable to create a unique phrase for lesson ${lessonIndex + 1}`)
    phrases.push(created)
  }
  return phrases
}

for (const [unitIndex, definition] of unitDefinitions.entries()) {
  const { words, ...meta } = definition
  const lessonCount = unitIndex === unitDefinitions.length - 1 ? 8 : 12
  const lessonIds = []

  for (let lessonIndex = 0; lessonIndex < lessonCount; lessonIndex++) {
    const start = (lessonIndex * 2) % words.length
    const lessonWords = selectLessonWords(words, lessonIndex, unitIndex)
    const phrases = createPhrases(lessonWords, lessonIndex, unitIndex)
    const focus = words[start][1]
    const lesson = makeLesson({
      ...meta,
      id: `${meta.id}-lesson-${lessonIndex + 1}`,
      title: `${meta.title} — ${focus}`,
      description: `Vocabulaire et phrases autour de ${focus.toLowerCase()}.`,
      words: lessonWords,
      phrases,
      listenPhrases: phrases.slice(0, 2)
    })
    curriculumLessons.push(lesson)
    lessonIds.push(lesson.id)
  }

  curriculumUnits.push({ ...meta, lessons: lessonIds })
}

export { curriculumUnits, curriculumLessons }
