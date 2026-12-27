// Additional exercises to reach 12 per lesson (6 existing + 6 new)
export const extraExercises = {
  alphabet: [
    { type: 'choice', prompt: 'Quelle lettre = "ch" ?', options: ['Ш', 'Щ', 'Ч', 'Ж'], correct: 2, explanation: 'Ч = "tch".' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Ж', options: ['Ж', 'З', 'Й', 'Ш'], correct: 0, explanation: 'Ж = "j".' },
    { type: 'match', prompt: 'Associez les sons', left: [{ text: 'Щ', pair: 1 }, { text: 'Ъ', pair: 2 }, { text: 'Ь', pair: 3 }], right: [{ text: 'chtcha', pair: 1 }, { text: 'er dur', pair: 2 }, { text: 'er mou', pair: 3 }], explanation: 'Щ=chtcha' },
    { type: 'order', prompt: '"А, Б, В"', words: ['А', ',', 'Б', ',', 'В'], traps: ['Г', 'Д'], answer: 'А , Б , В', explanation: 'Premières lettres.' },
    { type: 'choice', prompt: 'Dernière lettre ?', options: ['Я', 'Ю', 'Э', 'Ъ'], correct: 0, explanation: 'Я = dernière.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Ц', options: ['Ц', 'Ч', 'Ш', 'Щ'], correct: 0, explanation: 'Ц = "ts".' }
  ],
  greetings: [
    { type: 'choice', prompt: '"Bonne nuit" ?', options: ['Лека нощ', 'Добро утро', 'Добър вечер', 'Здравейте'], correct: 0, explanation: 'Лека нощ.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Добър вечер', options: ['Bonsoir', 'Bonjour', 'Bonne nuit', 'Au revoir'], correct: 0, explanation: 'Добър вечер = Bonsoir.' },
    { type: 'match', prompt: 'Associez', left: [{ text: 'Добро утро', pair: 1 }, { text: 'Добър вечер', pair: 2 }, { text: 'Лека нощ', pair: 3 }], right: [{ text: 'Bonne nuit', pair: 3 }, { text: 'Matin', pair: 1 }, { text: 'Soir', pair: 2 }], explanation: 'Утро=matin' },
    { type: 'order', prompt: '"Bonne nuit !"', words: ['Лека', 'нощ', '!'], traps: ['добър', 'вечер'], answer: 'Лека нощ !', explanation: 'Лека нощ.' },
    { type: 'choice', prompt: '"De rien" ?', options: ['Моля', 'Благодаря', 'Да', 'Не'], correct: 0, explanation: 'Моля.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Извинете', options: ['Excusez-moi', 'Merci', 'Bonjour', 'Au revoir'], correct: 0, explanation: 'Извинете.' }
  ],
  numbers: [
    { type: 'choice', prompt: '"six" ?', options: ['Шест', 'Седем', 'Осем', 'Девет'], correct: 0, explanation: 'Шест = 6.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Седем', options: ['7', '6', '8', '9'], correct: 0, explanation: 'Седем = 7.' },
    { type: 'match', prompt: 'Associez 7-9', left: [{ text: 'Седем', pair: 7 }, { text: 'Осем', pair: 8 }, { text: 'Девет', pair: 9 }], right: [{ text: '9', pair: 9 }, { text: '7', pair: 7 }, { text: '8', pair: 8 }], explanation: 'Седем=7' },
    { type: 'order', prompt: '"J\'ai cinq ans"', words: ['Имам', 'пет', 'години'], traps: ['три', 'шест'], answer: 'Имам пет години', explanation: 'Имам пет години.' },
    { type: 'choice', prompt: '"onze" ?', options: ['Единайсет', 'Дванайсет', 'Тринайсет', 'Четиринайсет'], correct: 0, explanation: 'Единайсет = 11.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Дванайсет', options: ['12', '11', '13', '14'], correct: 0, explanation: 'Дванайсет = 12.' }
  ],
  family: [
    { type: 'choice', prompt: '"grand-père" ?', options: ['Дядо', 'Баба', 'Баща', 'Майка'], correct: 0, explanation: 'Дядо.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Дъщеря', options: ['Fille', 'Fils', 'Sœur', 'Frère'], correct: 0, explanation: 'Дъщеря = fille.' },
    { type: 'match', prompt: 'Associez', left: [{ text: 'Баба', pair: 1 }, { text: 'Дядо', pair: 2 }, { text: 'Син', pair: 3 }], right: [{ text: 'Fils', pair: 3 }, { text: 'Grand-mère', pair: 1 }, { text: 'Grand-père', pair: 2 }], explanation: 'Баба=grand-mère' },
    { type: 'order', prompt: '"C\'est mon frère"', words: ['Това', 'е', 'моят', 'брат'], traps: ['сестра', 'майка'], answer: 'Това е моят брат', explanation: 'Това е моят брат.' },
    { type: 'choice', prompt: '"famille" ?', options: ['Семејство', 'Приятели', 'Колеги', 'Съсед'], correct: 0, explanation: 'Семејство.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Син', options: ['Fils', 'Fille', 'Frère', 'Père'], correct: 0, explanation: 'Син = fils.' }
  ],
  verbs: [
    { type: 'choice', prompt: '"je peux" ?', options: ['Мога', 'Искам', 'Обичам', 'Трябва'], correct: 0, explanation: 'Мога.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Искам', options: ['Je veux', 'J\'aime', 'Je dois', 'Je peux'], correct: 0, explanation: 'Искам = je veux.' },
    { type: 'match', prompt: 'Associez', left: [{ text: 'Мога', pair: 1 }, { text: 'Искам', pair: 2 }, { text: 'Обичам', pair: 3 }], right: [{ text: 'J\'aime', pair: 3 }, { text: 'Je peux', pair: 1 }, { text: 'Je veux', pair: 2 }], explanation: 'Мога=je peux' },
    { type: 'order', prompt: '"Je veux du pain"', words: ['Искам', 'хляб'], traps: ['вода', 'мляко'], answer: 'Искам хляб', explanation: 'Искам хляб.' },
    { type: 'choice', prompt: '"je dois" ?', options: ['Трябва', 'Мога', 'Искам', 'Знам'], correct: 0, explanation: 'Трябва.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Обичам', options: ['J\'aime', 'Je veux', 'Je peux', 'Je sais'], correct: 0, explanation: 'Обичам = j\'aime.' }
  ],
  body: [
    { type: 'choice', prompt: '"oreille" ?', options: ['Ухо', 'Нос', 'Уста', 'Коса'], correct: 0, explanation: 'Ухо.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Нос', options: ['Nez', 'Oreille', 'Bouche', 'Dent'], correct: 0, explanation: 'Нос = nez.' },
    { type: 'match', prompt: 'Associez la tête', left: [{ text: 'Ухо', pair: 1 }, { text: 'Нос', pair: 2 }, { text: 'Уста', pair: 3 }], right: [{ text: 'Bouche', pair: 3 }, { text: 'Nez', pair: 2 }, { text: 'Oreille', pair: 1 }], explanation: 'Ухо=oreille' },
    { type: 'order', prompt: '"J\'ai mal à la gorge"', words: ['Боли', 'ме', 'гърлото'], traps: ['ухо', 'нос'], answer: 'Боли ме гърлото', explanation: 'Боли ме гърлото.' },
    { type: 'choice', prompt: '"dent" ?', options: ['Зъб', 'Език', 'Брада', 'Коса'], correct: 0, explanation: 'Зъб.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Коса', options: ['Cheveux', 'Barbe', 'Sourcils', 'Cils'], correct: 0, explanation: 'Коса = cheveux.' }
  ],
  emotions: [
    { type: 'choice', prompt: '"fatigué" ?', options: ['Уморен', 'Щастлив', 'Тъжен', 'Ядосан'], correct: 0, explanation: 'Уморен.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Ядосан', options: ['En colère', 'Heureux', 'Triste', 'Fatigué'], correct: 0, explanation: 'Ядосан.' },
    { type: 'match', prompt: 'Associez', left: [{ text: 'Ядосан', pair: 1 }, { text: 'Уплашен', pair: 2 }, { text: 'Изненадан', pair: 3 }], right: [{ text: 'Surpris', pair: 3 }, { text: 'En colère', pair: 1 }, { text: 'Effrayé', pair: 2 }], explanation: 'Ядосан=en colère' },
    { type: 'order', prompt: '"Je suis fatigué"', words: ['Аз', 'съм', 'уморен'], traps: ['щастлив', 'тъжен'], answer: 'Аз съм уморен', explanation: 'Аз съм уморен.' },
    { type: 'choice', prompt: '"effrayé" ?', options: ['Уплашен', 'Ядосан', 'Уморен', 'Тъжен'], correct: 0, explanation: 'Уплашен.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Изненадан', options: ['Surpris', 'Heureux', 'En colère', 'Triste'], correct: 0, explanation: 'Изненадан = surpris.' }
  ],
  food: [
    { type: 'choice', prompt: '"lait" ?', options: ['Мляко', 'Вода', 'Сок', 'Кафе'], correct: 0, explanation: 'Мляко.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Кафе', options: ['Café', 'Thé', 'Lait', 'Eau'], correct: 0, explanation: 'Кафе = café.' },
    { type: 'match', prompt: 'Associez boissons', left: [{ text: 'Вода', pair: 1 }, { text: 'Мляко', pair: 2 }, { text: 'Кафе', pair: 3 }], right: [{ text: 'Café', pair: 3 }, { text: 'Eau', pair: 1 }, { text: 'Lait', pair: 2 }], explanation: 'Вода=eau' },
    { type: 'order', prompt: '"Je veux de l\'eau"', words: ['Искам', 'вода'], traps: ['хляб', 'сирене'], answer: 'Искам вода', explanation: 'Искам вода.' },
    { type: 'choice', prompt: '"sucre" ?', options: ['Захар', 'Сол', 'Пипер', 'Масло'], correct: 0, explanation: 'Захар.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Сол', options: ['Sel', 'Sucre', 'Poivre', 'Beurre'], correct: 0, explanation: 'Сол = sel.' }
  ],
  colors: [
    { type: 'choice', prompt: '"jaune" ?', options: ['Жълто', 'Черно', 'Сиво', 'Кафяво'], correct: 0, explanation: 'Жълто.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Черно', options: ['Noir', 'Blanc', 'Gris', 'Brun'], correct: 0, explanation: 'Черно = noir.' },
    { type: 'match', prompt: 'Associez neutres', left: [{ text: 'Черно', pair: 1 }, { text: 'Бяло', pair: 2 }, { text: 'Сиво', pair: 3 }], right: [{ text: 'Gris', pair: 3 }, { text: 'Noir', pair: 1 }, { text: 'Blanc', pair: 2 }], explanation: 'Черно=noir' },
    { type: 'order', prompt: '"La neige est blanche"', words: ['Снегът', 'е', 'бял'], traps: ['черно', 'синьо'], answer: 'Снегът е бял', explanation: 'Снегът е бял.' },
    { type: 'choice', prompt: '"brun" ?', options: ['Кафяво', 'Оранжево', 'Лилаво', 'Розово'], correct: 0, explanation: 'Кафяво.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Оранжево', options: ['Orange', 'Rose', 'Violet', 'Brun'], correct: 0, explanation: 'Оранжево = orange.' }
  ],
  travel: [
    { type: 'choice', prompt: '"passage piéton" ?', options: ['Пешеходна пътека', 'Шосе', 'Улица', 'Площад'], correct: 0, explanation: 'Пешеходна пътека.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Паспорт', options: ['Passeport', 'Billet', 'Bagage', 'Visa'], correct: 0, explanation: 'Паспорт.' },
    { type: 'match', prompt: 'Associez documents', left: [{ text: 'Билет', pair: 1 }, { text: 'Паспорт', pair: 2 }, { text: 'Багаж', pair: 3 }], right: [{ text: 'Bagage', pair: 3 }, { text: 'Billet', pair: 1 }, { text: 'Passeport', pair: 2 }], explanation: 'Билет=billet' },
    { type: 'order', prompt: '"Je cherche la gare"', words: ['Търся', 'гарата'], traps: ['летището', 'хотела'], answer: 'Търся гарата', explanation: 'Търся гарата.' },
    { type: 'choice', prompt: '"gauche" ?', options: ['Ляво', 'Дясно', 'Право', 'Напред'], correct: 0, explanation: 'Ляво.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Хотел', options: ['Hôtel', 'Restaurant', 'Magasin', 'Gare'], correct: 0, explanation: 'Хотел.' }
  ],
  time: [
    { type: 'choice', prompt: '"vendredi" ?', options: ['Петък', 'Събота', 'Неделя', 'Понеделник'], correct: 0, explanation: 'Петък.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Събота', options: ['Samedi', 'Dimanche', 'Lundi', 'Vendredi'], correct: 0, explanation: 'Събота = samedi.' },
    { type: 'match', prompt: 'Associez week-end', left: [{ text: 'Събота', pair: 1 }, { text: 'Неделя', pair: 2 }, { text: 'Понеделник', pair: 3 }], right: [{ text: 'Lundi', pair: 3 }, { text: 'Samedi', pair: 1 }, { text: 'Dimanche', pair: 2 }], explanation: 'Събота=samedi' },
    { type: 'order', prompt: '"Je suis libre dimanche"', words: ['Аз', 'съм', 'свободен', 'в', 'неделя'], traps: ['събота', 'понеделник'], answer: 'Аз съм свободен в неделя', explanation: 'Аз съм свободен в неделя.' },
    { type: 'choice', prompt: '"semaine" ?', options: ['Седмица', 'Месец', 'Година', 'Ден'], correct: 0, explanation: 'Седмица.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Месец', options: ['Mois', 'Semaine', 'Année', 'Jour'], correct: 0, explanation: 'Месец = mois.' }
  ],
  prices: [
    { type: 'choice', prompt: '"moins cher" ?', options: ['По-евтино', 'По-скъпо', 'По-бързо', 'По-късно'], correct: 0, explanation: 'По-евтино.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Това е скъпо', options: ['C\'est cher', 'C\'est bon marché', 'C\'est grand', 'C\'est petit'], correct: 0, explanation: 'Това е скъпо.' },
    { type: 'match', prompt: 'Associez prix', left: [{ text: 'Скъпо', pair: 1 }, { text: 'Евтино', pair: 2 }, { text: 'Безплатно', pair: 3 }], right: [{ text: 'Gratuit', pair: 3 }, { text: 'Cher', pair: 1 }, { text: 'Bon marché', pair: 2 }], explanation: 'Скъпо=cher' },
    { type: 'order', prompt: '"C\'est trop cher"', words: ['Това', 'е', 'твърде', 'скъпо'], traps: ['евтино', 'безплатно'], answer: 'Това е твърде скъпо', explanation: 'Това е твърде скъпо.' },
    { type: 'choice', prompt: '"gratuit" ?', options: ['Безплатно', 'Скъпо', 'Евтино', 'Скоро'], correct: 0, explanation: 'Безплатно.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Колко струва?', options: ['Combien ça coûte ?', 'Où est-ce ?', 'Quand ?', 'Comment ?'], correct: 0, explanation: 'Колко струва?.' }
  ],
  routine: [
    { type: 'choice', prompt: '"se coucher" ?', options: ['Лягам', 'Станвам', 'Мия', 'Обличам'], correct: 0, explanation: 'Лягам.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Мия зъбите', options: ['Je me brosse les dents', 'Je me lave les mains', 'Je me brosse les cheveux', 'Je me lave le visage'], correct: 0, explanation: 'Мия зъбите.' },
    { type: 'match', prompt: 'Associez routines', left: [{ text: 'Станвам', pair: 1 }, { text: 'Мия', pair: 2 }, { text: 'Обличам', pair: 3 }], right: [{ text: 'S\'habiller', pair: 3 }, { text: 'Se laver', pair: 2 }, { text: 'Se lever', pair: 1 }], explanation: 'Станвам=se lever' },
    { type: 'order', prompt: '"Je me lave le visage"', words: ['Мия', 'си', 'лицето'], traps: ['зъбите', 'ръцете'], answer: 'Мия си лицето', explanation: 'Мия си лицето.' },
    { type: 'choice', prompt: '"petit-déjeuner" ?', options: ['Закуска', 'Обяд', 'Вечеря', 'Следобедна закуска'], correct: 0, explanation: 'Закуска.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Обяд', options: ['Déjeuner', 'Dîner', 'Petit-déjeuner', 'Goûter'], correct: 0, explanation: 'Обяд = déjeuner.' }
  ],
  directions: [
    { type: 'choice', prompt: '"tout droit" ?', options: ['Напред', 'Назад', 'Наляво', 'Надясно'], correct: 0, explanation: 'Напред.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Надясно', options: ['À droite', 'À gauche', 'Tout droit', 'En arrière'], correct: 0, explanation: 'Надясно.' },
    { type: 'match', prompt: 'Associez directions', left: [{ text: 'Наляво', pair: 1 }, { text: 'Надясно', pair: 2 }, { text: 'Напред', pair: 3 }], right: [{ text: 'Tout droit', pair: 3 }, { text: 'À gauche', pair: 1 }, { text: 'À droite', pair: 2 }], explanation: 'Наляво=gauche' },
    { type: 'order', prompt: '"Tournez à gauche"', words: ['Завийте', 'наляво'], traps: ['надясно', 'напред'], answer: 'Збийте наляво', explanation: 'Збийте наляво.' },
    { type: 'choice', prompt: '"là-bas" ?', options: ['Там', 'Тук', 'Нагоре', 'Надолу'], correct: 0, explanation: 'Там.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Право', options: ['Droit (devant)', 'Gauche', 'Droite', 'Arrière'], correct: 0, explanation: 'Право.' }
  ],
  work: [
    { type: 'choice', prompt: '"collègue" ?', options: ['Колега', 'Шеф', 'Служител', 'Бизнес'], correct: 0, explanation: 'Колега.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Аз работя', options: ['Je travaille', 'Je suis en réunion', 'Je suis en pause', 'Je finis'], correct: 0, explanation: 'Аз работя.' },
    { type: 'match', prompt: 'Associez bureau', left: [{ text: 'Работа', pair: 1 }, { text: 'Среща', pair: 2 }, { text: 'Заплата', pair: 3 }], right: [{ text: 'Salaire', pair: 3 }, { text: 'Travail', pair: 1 }, { text: 'Réunion', pair: 2 }], explanation: 'Работа=travail' },
    { type: 'order', prompt: '"J\'ai une réunion"', words: ['Имам', 'среща'], traps: ['работа', 'заплата'], answer: 'Имам среща', explanation: 'Имам среща.' },
    { type: 'choice', prompt: '"salaire" ?', options: ['Заплата', 'Работа', 'Среща', 'Почивка'], correct: 0, explanation: 'Заплата.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Аз съм шеф', options: ['Je suis chef', 'Je suis collègue', 'Je suis employé', 'Je suis client'], correct: 0, explanation: 'Аз съм шеф.' }
  ],
  health: [
    { type: 'choice', prompt: '"en bonne santé" ?', options: ['Здрав', 'Болен', 'Уморен', 'Слаб'], correct: 0, explanation: 'Здрав.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Аптека', options: ['Pharmacie', 'Hôpital', 'Médecin', 'Clinique'], correct: 0, explanation: 'Аптека.' },
    { type: 'match', prompt: 'Associez santé', left: [{ text: 'Здрав', pair: 1 }, { text: 'Болница', pair: 2 }, { text: 'Аптека', pair: 3 }], right: [{ text: 'Pharmacie', pair: 3 }, { text: 'En bonne santé', pair: 1 }, { text: 'Hôpital', pair: 2 }], explanation: 'Здрав=en bonne santé' },
    { type: 'order', prompt: '"Je vais à la pharmacie"', words: ['Отивам', 'в', 'аптеката'], traps: ['болницата', 'лекаря'], answer: 'Отивам в аптеката', explanation: 'Отивам в аптеката.' },
    { type: 'choice', prompt: '"médicament" ?', options: ['Лекарство', 'Витамин', 'Храна', 'Вода'], correct: 0, explanation: 'Лекарство.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Имам главоболие', options: ['J\'ai mal à la tête', 'J\'ai de la fièvre', 'J\'ai mal au ventre', 'Je suis fatigué'], correct: 0, explanation: 'Имам главоболие.' }
  ],
  tech: [
    { type: 'choice', prompt: '"écran" ?', options: ['Екран', 'Клавиатура', 'Мишка', 'Принтер'], correct: 0, explanation: 'Екран.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Имейл', options: ['Email', 'Mot de passe', 'Site', 'Réseau'], correct: 0, explanation: 'Имейл = email.' },
    { type: 'match', prompt: 'Associez matériel', left: [{ text: 'Екран', pair: 1 }, { text: 'Клавиатура', pair: 2 }, { text: 'Мишка', pair: 3 }], right: [{ text: 'Souris', pair: 3 }, { text: 'Écran', pair: 1 }, { text: 'Clavier', pair: 2 }], explanation: 'Екран=écran' },
    { type: 'order', prompt: '"J\'ai un téléphone"', words: ['Имам', 'телефон'], traps: ['компютър', 'таблет'], answer: 'Имам телефон', explanation: 'Имам телефон.' },
    { type: 'choice', prompt: '"internet" ?', options: ['Интернет', 'Мрежа', 'Сайт', 'имейл'], correct: 0, explanation: 'Интернет.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Парола', options: ['Mot de passe', 'Nom d\'utilisateur', 'Email', 'Site'], correct: 0, explanation: 'Парола.' }
  ],
  school: [
    { type: 'choice', prompt: '"professeur" ?', options: ['Учител', 'Ученик', 'Студент', 'Директор'], correct: 0, explanation: 'Учител.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Университет', options: ['Université', 'École', 'Collège', 'Lycée'], correct: 0, explanation: 'Университет.' },
    { type: 'match', prompt: 'Associez éducation', left: [{ text: 'Училище', pair: 1 }, { text: 'Университет', pair: 2 }, { text: 'Ученик', pair: 3 }], right: [{ text: 'Élève', pair: 3 }, { text: 'École', pair: 1 }, { text: 'Université', pair: 2 }], explanation: 'Училище=école' },
    { type: 'order', prompt: '"J\'étudie à l\'université"', words: ['Уча', 'в', 'университета'], traps: ['училището', 'класа'], answer: 'Уча в университета', explanation: 'Уча в университета.' },
    { type: 'choice', prompt: '"leçon" ?', options: ['Урок', 'Училище', 'Клас', 'Изпит'], correct: 0, explanation: 'Урок.' },
    { type: 'listen', prompt: 'Écoutez', audioText: 'Изпит', options: ['Examen', 'Leçon', 'Devoir', 'Note'], correct: 0, explanation: 'Изпит.' }
  ]
}
