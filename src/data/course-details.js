const detail = (paragraph, examples, warning) => ({
  paragraph,
  examples: examples.map(([bulgarian, french]) => ({ bulgarian, french })),
  warning
})

export const courseDetails = {
  alphabet: [
    detail('L’alphabet compte 30 lettres et la lecture est généralement régulière. Les noms des lettres françaises ne doivent pas servir de modèle phonétique.', [['А', 'a'], ['Б', 'b']], 'Ne lisez pas le cyrillique avec les noms des lettres latines.'),
    detail('Ъ, Ь et Й ont des rôles propres : voyelle brève, adoucissement de consonne et son de « y ». Leur présence change la prononciation du mot.', [['мляко', 'lait'], ['йога', 'yoga']], 'Ne supprimez pas ces lettres en écrivant ou en prononçant.'),
    detail('L’accent tonique et le rythme font partie de la prononciation. L’écoute permet de distinguer les formes et de corriger votre propre production.', [['книга', 'livre'], ['книги', 'livres']], 'Ne vous contentez pas de lire silencieusement.'),
    detail('Certaines consonnes se combinent pour former un son particulier. Reconnaître ces blocs facilite la lecture de mots longs.', [['цигулка', 'violon'], ['щастие', 'bonheur']], 'Ne découpez pas arbitrairement un groupe consonantique.'),
    detail('L’orthographe bulgare est proche de la prononciation. Les articles et les finales modifient la forme écrite sans changer la racine.', [['книгата', 'le livre'], ['хлябът', 'le pain']], 'Vérifiez les finales avant de prononcer un mot inconnu.'),
    detail('La répétition espacée associe vue, oreille et voix. Trois expressions courtes suffisent pour une séance efficace.', [['Здравейте', 'Bonjour'], ['Довиждане', 'Au revoir']], 'Évitez les longues sessions sans rappel ultérieur.'),
    detail('Ю et Я représentent souvent les sons de « you » et « ya ». Leur réalisation dépend de la position dans le mot.', [['юг', 'sud'], ['ягода', 'fraise']], 'Ne prononcez pas ces lettres comme de simples « u » et « a ».'),
    detail('Lisez d’abord la phrase entière pour saisir son rythme, puis décomposez les mots difficiles. Cette méthode évite de perdre le sens.', [['Добро утро!', 'Bonjour !'], ['Аз съм Анна.', 'Je m’appelle Anna.']], 'Ne vous arrêtez pas lettre par lettre.'),
    detail('Les erreurs fréquentes viennent souvent de la confusion entre Ъ et А ou de l’oubli de Ь. La comparaison avec l’audio corrige ces habitudes.', [['мляко', 'lait'], ['хлябът', 'le pain']], 'Réécoutez le mot après avoir repéré votre erreur.'),
    detail('Une routine lecture-écoute-répétition consolide la reconnaissance et la prononciation. Notez les expressions qui restent difficiles.', [['Благодаря', 'Merci'], ['Моля', 'De rien / s’il vous plaît']], 'Mesurez vos progrès avec quelques expressions bien choisies.')
  ],
  'nouns-articles': [
    detail('Le bulgare distingue masculin, féminin et neutre. Le genre influence le nom, l’adjectif, le possessif et l’article.', [['хляб', 'pain (masculin)'], ['книга', 'livre (féminin)']], 'Ne déduisez pas le genre bulgare du genre français.'),
    detail('L’article défini est généralement un suffixe dont la forme dépend du genre et de la terminaison. Il se place après le nom.', [['хлябът', 'le pain'], ['млякото', 'le lait']], 'N’ajoutez pas un article devant le nom comme en français.'),
    detail('Le pluriel suit plusieurs modèles selon le genre et la terminaison. Il est plus fiable de l’apprendre avec le nom.', [['книги', 'livres'], ['деца', 'enfants']], 'N’appliquez pas une règle unique à tous les noms.'),
    detail('Les neutres se terminent souvent par -о ou -е, mais des exceptions existent. L’adjectif et l’article confirment le genre.', [['мляко', 'lait (neutre)'], ['дете', 'enfant (neutre)']], 'Ne vous fiez pas uniquement à la dernière lettre.'),
    detail('Au pluriel défini, l’article prend généralement la forme -те et l’adjectif s’accorde avec le nom.', [['книгите', 'les livres'], ['добрите книги', 'les bons livres']], 'N’utilisez pas la forme singulière de l’adjectif.'),
    detail('Les erreurs viennent souvent d’une traduction mot à mot de l’article français. Observez le groupe nominal complet dans la phrase.', [['добрата новина', 'la bonne nouvelle'], ['млякото', 'le lait']], 'Ne transposez pas automatiquement la position de l’article.'),
    detail('Le possessif s’accorde avec le nom possédé : моят, моята et моето changent selon son genre.', [['моята книга', 'mon livre'], ['моето мляко', 'mon lait']], 'Le genre du possessif suit celui du nom possédé.'),
    detail('Au pluriel défini, le nom et l’adjectif peuvent tous deux changer de terminaison. Lisez le groupe entier.', [['хубавите ябълки', 'les belles pommes'], ['новите деца', 'les enfants nouveaux']], 'N’oubliez pas l’accord de l’adjectif au pluriel.'),
    detail('La phrase fournit des indices sur le genre : article, adjectif et prédicat. Le contexte vaut parfois mieux que la terminaison seule.', [['книгата е интересна.', 'Le livre est intéressant.'], ['млякото е студено.', 'Le lait est froid.']], 'Ne basez pas votre choix sur un seul indice.'),
    detail('Това е + nom permet de désigner un objet sans article indéfini systématique. Le contexte précise l’interprétation.', [['Това е книга.', 'C’est un livre.'], ['Това е мляко.', 'C’est du lait.']], 'N’ajoutez pas un/une partout en bulgare.')
  ],
  'present-tense': [
    detail('Au présent, la terminaison indique la personne. Le pronom sujet peut être omis lorsque le contexte est clair.', [['аз съм', 'je suis'], ['те са', 'ils/elles sont']], 'Ne supposez pas que le pronom est toujours obligatoire.'),
    detail('Beaucoup de verbes en -ам suivent un modèle régulier, mais des exceptions existent. Comparez plusieurs personnes.', [['аз работя', 'je travaille'], ['ти работиш', 'tu travailles']], 'Ne généralisez pas le modèle à tous les verbes.'),
    detail('Вие prend la forme de la deuxième personne du pluriel, que l’on s’adresse à une ou plusieurs personnes.', [['Вие сте', 'vous êtes'], ['Вие имате', 'vous avez']], 'N’utilisez pas la forme de ти avec Вие.'),
    detail('Les pronoms sujets sont utiles pour insister ou lever une ambiguïté. Ils peuvent être omis si la terminaison suffit.', [['ние сме', 'nous sommes'], ['те говорят', 'ils/elles parlent']], 'N’ajoutez pas le pronom sans intention d’insister.'),
    detail('Les verbes irréguliers doivent être appris avec leurs formes principales. Être, avoir et aller sont essentiels.', [['аз имам', 'j’ai'], ['аз отивам', 'je vais']], 'Ne conjuguez pas un irrégulier comme un verbe en -ам.'),
    detail('La négation place не avant le verbe. La particule ли peut marquer une question oui/non après le verbe.', [['Аз не работя.', 'Je ne travaille pas.'], ['Ти имаш ли книга?', 'Tu as un livre ?']], 'Vérifiez la position de не et de ли.'),
    detail('Отивам, идвам et ходя distinguent aller, venir et mouvement à pied. Leurs sens ne sont pas interchangeables dans tous les contextes.', [['аз отивам', 'je vais'], ['ти идваш', 'tu viens']], 'Ne les traduisez pas tous simplement par « aller ».'),
    detail('Les verbes réflexifs utilisent се avant la forme conjuguée. La routine quotidienne facilite leur mémorisation.', [['аз се събуждам', 'je me réveille'], ['той се облича', 'il s’habille']], 'Ne placez pas се après le verbe.'),
    detail('Винаги, често, понякога et никога indiquent la fréquence et se placent généralement avant le verbe.', [['Аз винаги чета.', 'Je lis toujours.'], ['Той често работи.', 'Il travaille souvent.']], 'Ne les placez pas automatiquement en fin de phrase.'),
    detail('Pour raconter une routine, combinez un moment, un verbe et une action. Utilisez des verbes déjà maîtrisés.', [['Станвам рано.', 'Je me lève tôt.'], ['Вечерта чета.', 'Le soir, je lis.']], 'Ne construisez pas de phrases trop complexes au début.')
  ],
  'sentence-structure': [
    detail('L’ordre de base est sujet + verbe + complément. Le bulgare n’a pas d’article indéfini équivalent systématique à un ou une.', [['Аз обичам мляко.', 'J’aime le lait.'], ['Той чете книга.', 'Il lit un livre.']], 'N’ajoutez pas un ou une dans chaque phrase.'),
    detail('Pour nier, placez не avant le verbe conjugué. La négation ne concerne pas chaque mot isolément.', [['Аз не разбирам.', 'Je ne comprends pas.'], ['Той не говори.', 'Il ne parle pas.']], 'Ne placez pas не après le verbe.'),
    detail('Les pronoms interrogatifs ouvrent la question. L’ordre du verbe et du sujet reste généralement stable.', [['Как си?', 'Comment vas-tu ?'], ['Къде е гарата?', 'Où est la gare ?']], 'N’inversez pas automatiquement le sujet et le verbe.'),
    detail('Les pronoms objets courts peuvent précéder le verbe. Leur forme dépend du genre et de la fonction dans la phrase.', [['Той го чете.', 'Il le lit.'], ['Тя ми помага.', 'Elle m’aide.']], 'Ne choisissez pas la forme du pronom au hasard.'),
    detail('La particule ли forme une question oui/non après le verbe. L’intonation accompagne cette structure.', [['Той идва ли?', 'Il vient ?'], ['Вие говорите ли?', 'Vous parlez ?']], 'Ne créez pas une question en inversant comme en français.'),
    detail('Les erreurs de construction viennent souvent d’une négation mal placée ou d’un sujet doublé inutilement. Simplifiez d’abord la phrase.', [['Аз не разбирам.', 'Je ne comprends pas.'], ['Той чете книга.', 'Il lit un livre.']], 'Vérifiez sujet, verbe et négation avant les compléments.'),
    detail('Les possessifs s’accordent avec le nom possédé. Le genre de la personne qui possède n’intervient pas directement.', [['Това е моята книга.', 'C’est mon livre.'], ['Това е нашият дом.', 'C’est notre maison.']], 'Choisissez le possessif selon le nom possédé.'),
    detail('По- forme souvent le comparatif et най- le superlatif. От peut introduire l’élément comparé.', [['Този филм е по-интересен.', 'Ce film est plus intéressant.'], ['Той е най-добър.', 'Il est le meilleur.']], 'Ne traduisez pas la comparaison mot à mot.'),
    detail('Кога, защо et с кого introduisent respectivement le temps, la raison et la compagnie. Le pronom interrogatif ouvre la question.', [['Кога тръгваш?', 'Quand pars-tu ?'], ['Защо учиш булгарски?', 'Pourquoi apprends-tu le bulgare ?']], 'Gardez le verbe conjugué après le pronom interrogatif.'),
    detail('Un message simple peut combiner salutation, question et réponse. Cette structure facilite les échanges quotidiens.', [['Здравей!', 'Salut !'], ['Добре съм, благодаря!', 'Je vais bien, merci !']], 'Ne chargez pas un message avec trop d’éléments au début.')
  ],
  'cases-prepositions': [
    detail('Les cases marquent les fonctions syntaxiques : sujet, objet ou possession. Les pronoms changent donc de forme.', [['аз', 'je (sujet)'], ['мен', 'me (objet)']], 'N’utilisez pas la forme de sujet comme forme d’objet.'),
    detail('Les prépositions doivent être apprises avec le nom ou le groupe nominal. La traduction mot à mot est souvent trompeuse.', [['с приятел', 'avec un ami'], ['към гарата', 'vers la gare']], 'Ne choisissez pas la préposition sans exemple.'),
    detail('La préposition dépend de l’idée de lieu ou de direction. В, на et към ne sont pas interchangeables.', [['в София', 'à Sofia'], ['към гарата', 'vers la gare']], 'Ne confondez pas situation et mouvement.'),
    detail('Les noms peuvent changer de forme selon la préposition et la case. Apprenez le groupe complet.', [['в града', 'dans la ville'], ['от града', 'de la ville']], 'Ne laissez pas automatiquement le nom à sa forme de base.'),
    detail('Les prépositions de temps comme от, до et през s’utilisent avec des périodes ou des moments précis.', [['от понеделник', 'depuis lundi'], ['през лятото', 'pendant l’été']], 'Ne traduisez pas ces prépositions littéralement.'),
    detail('Le choix d’une préposition dépend du contexte et du verbe. Les exemples sont la meilleure référence.', [['с приятел', 'avec un ami'], ['на гарата', 'à la gare']], 'Ne généralisez pas une règle à partir d’un seul mot.'),
    detail('Avec les noms communs, la préposition peut modifier la forme du nom. Observez les variantes avec град.', [['в града', 'dans la ville'], ['към града', 'vers la ville']], 'N’ignorez pas la forme flexionnée du nom.'),
    detail('Certains verbes appellent une préposition particulière : помагам на, чакам за et говоря с.', [['помагам на приятел', 'j’aide un ami'], ['чакам за автобус', 'j’attends un bus']], 'Apprenez le verbe avec sa préposition.'),
    detail('Les pronoms peuvent avoir des formes complètes ou courtes selon la construction. Le contexte guide le choix.', [['Тя видя мен.', 'Elle m’a vu.'], ['Той ми даде книга.', 'Il m’a donné un livre.']], 'Ne mélangez pas les formes de pronoms dans une même phrase.'),
    detail('Pour se déplacer, distinguez destination, lieu et origine. Les prépositions correspondent à ces relations.', [['Отивам към гарата.', 'Je vais vers la gare.'], ['Тръгвам от гарата.', 'Je pars de la gare.']], 'Ne confondez pas destination et point de départ.')
  ],
  'past-future': [
    detail('Le passé peut être synthétique ou composé avec un auxiliaire et un participe. Le choix dépend du verbe et du sens.', [['Аз четох.', 'J’ai lu.'], ['Той е чел.', 'Il a lu.']], 'Ne traduisez pas une forme composée mot à mot.'),
    detail('Le futur utilise souvent ще suivi de la forme au présent du verbe.', [['Аз ще чета.', 'Je lirai.'], ['Ти ще отидеш.', 'Tu iras.']], 'N’utilisez pas l’infinitif après ще.'),
    detail('Les marqueurs de temps comme вчера et утре guident le choix du temps verbal. Observez-les avant le verbe.', [['Вчера четох.', 'Hier, j’ai lu.'], ['Утре ще чета.', 'Demain, je lirai.']], 'Ne choisissez pas un temps sans indice temporel.'),
    detail('Les verbes de mouvement ont des formes de passé distinctes. Отидох exprime une action accomplie, отивах une action en cours ou habituelle.', [['Аз отидох.', 'Je suis allé.'], ['Аз отивах.', 'J’allais.']], 'Ne traduisez pas toutes les formes par le même temps français.'),
    detail('ще + présent sert à exprimer une intention ou une prédiction. Le contexte précise l’échéance.', [['Аз ще уча булгарски.', 'J’apprendrai le bulgare.'], ['Ние ще отидем.', 'Nous irons.']], 'Suivez ще par une forme verbale, pas par un nom.'),
    detail('Dans les formes composées, repérez d’abord l’auxiliaire съм/е puis le participe. Cette analyse évite les traductions approximatives.', [['Той е чел.', 'Il a lu.'], ['Аз ще чета.', 'Je lirai.']], 'Ne confondez pas auxiliaire et verbe principal.'),
    detail('Les verbes réguliers changent de terminaison selon la personne au passé. Apprenez les formes avec les pronoms.', [['Аз работих.', 'J’ai travaillé.'], ['Ние работихме.', 'Nous avons travaillé.']], 'N’utilisez pas une terminaison unique pour toutes les personnes.'),
    detail('Les formes composées avec съм ou е utilisent un participe qui s’accorde avec le sujet.', [['Аз съм чел.', 'J’ai lu.'], ['Тя е отишла.', 'Elle est allée.']], 'Vérifiez l’accord du participe.'),
    detail('Le futur sert aussi à exprimer des projets et des prédictions. Les marqueurs de temps rendent le sens précis.', [['Аз ще ям по-късно.', 'Je mangerai plus tard.'], ['Ти ще успееш.', 'Tu réussiras.']], 'N’omettez pas le marqueur temporel si le sens en dépend.'),
    detail('Pour raconter un week-end, alternez les temps avec des marqueurs comme в събота et в неделя.', [['В събота отидох на планината.', 'Samedi, je suis allé à la montagne.'], ['В неделя ще чета.', 'Dimanche, je lirai.']], 'Structurez votre récit avec des repères temporels.')
  ],
  'adjectives-agreement': [
    detail('L’adjectif bulgare s’accorde avec le nom en genre et en nombre. La terminaison change selon le nom décrit.', [['добър ден', 'bonne journée'], ['добра новина', 'bonne nouvelle']], 'Ne laissez pas l’adjectif au masculin par défaut.'),
    detail('Quand le nom est défini, l’adjectif peut prendre lui aussi une forme définie. Les deux éléments s’accordent.', [['добрата новина', 'la bonne nouvelle'], ['доброто дете', 'le bon enfant']], 'Accordez tout le groupe nominal.'),
    detail('По- forme souvent le comparatif et se colle à l’adjectif. La forme change aussi selon le genre.', [['по-бърз', 'plus rapide'], ['по-скъпо', 'plus cher']], 'Ne séparez pas le préfixe de l’adjectif.'),
    detail('Avec un nom défini, l’adjectif peut porter une terminaison définie assortie. Observez le groupe complet.', [['добрият ден', 'la bonne journée'], ['доброто утро', 'le bon matin']], 'N’utilisez pas la forme indéfinie par habitude.'),
    detail('По- marque le comparatif et най- le superlatif. Ces préfixes changent le sens de la description.', [['по-бърз', 'plus rapide'], ['най-бърз', 'le plus rapide']], 'Ne confondez pas comparatif et superlatif.'),
    detail('Les erreurs d’accord viennent souvent d’un mauvais genre, nombre ou degré de définition. Vérifiez le nom dans la phrase.', [['добро утро', 'bonjour'], ['добър ден', 'bonne journée']], 'Ne choisissez pas la terminaison isolément.'),
    detail('Avec un nombre, l’adjectif s’accorde avec le nom qui suit, pas avec le nombre lui-même.', [['една добра книга', 'un bon livre'], ['три добри филма', 'trois bons films']], 'N’accordez pas l’adjectif avec le nombre.'),
    detail('Certains adverbes décrivent la manière d’une action. Leur sens n’est pas toujours une traduction littérale de l’adjectif.', [['бързо', 'rapidement'], ['лесно', 'facilement']], 'Apprenez l’adverbe avec un verbe.'),
    detail('Pour donner une opinion, utilisez е + adjectif avec le nom décrit. L’adjectif s’accorde avec ce nom.', [['Филмът е интересен.', 'Le film est intéressant.'], ['Храната е вкусна.', 'La nourriture est délicieuse.']], 'Ne laissez pas l’adjectif sans accord avec le sujet.'),
    detail('Pour décrire une journée, combinez moment, météo et ressenti. Chaque adjectif suit son propre sujet.', [['Денят е топъл.', 'La journée est chaude.'], ['Аз съм уморен.', 'Je suis fatigué.']], 'Ne propagez pas un accord d’un sujet à l’autre.')
  ],
  'numbers-time': [
    detail('Les nombres s’accordent avec le nom qui les accompagne. Les groupes nombre + nom sont plus fiables que les mots isolés.', [['едно дете', 'un enfant'], ['две деца', 'deux enfants']], 'Ne négligez pas l’accord du nom.'),
    detail('L’heure s’exprime avec е et les nombres. И половина sert à dire la demi-heure.', [['Е два часа.', 'Il est deux heures.'], ['Е три и половина.', 'Il est trois heures et demie.']], 'Ne traduisez pas chaque élément isolément.'),
    detail('Les jours et moments de la journée sont fréquents dans les phrases temporelles. Apprenez-les avec des exemples concrets.', [['Понеделник', 'lundi'], ['вечер', 'le soir']], 'Ne mémorisez pas les jours sans contexte.'),
    detail('Les nombres de 11 à 20 sont souvent composés. Apprenez-les par groupes dans des prix, des heures ou des dates.', [['единайсет', 'onze'], ['двадесет', 'vingt']], 'Ne les apprenez pas comme une liste isolée.'),
    detail('Les dates et heures utilisent des expressions complètes. Днес et Утре facilitent la formulation.', [['Днес е понеделник.', 'Nous sommes lundi.'], ['Е два часа.', 'Il est deux heures.']], 'Ne fragmentez pas l’expression temporelle.'),
    detail('Les erreurs viennent souvent d’un mauvais accord ou d’une traduction mot à mot. Vérifiez le groupe complet.', [['две деца', 'deux enfants'], ['три книги', 'trois livres']], 'Ne traduisez pas chaque mot séparément.'),
    detail('Pour demander un prix, utilisez Колко струва? puis précisiez la quantité si nécessaire.', [['Колко струва?', 'Combien ça coûte ?'], ['Това струва два лева.', 'Cela coûte deux leva.']], 'Mémorisez la question complète.'),
    detail('Les dates peuvent être formulées avec Днес, Утре ou на + numéro du jour. Choisissez l’expression naturelle.', [['Утре е вторник.', 'Demain, mardi.'], ['На първи май', 'le 1er mai']], 'Ne combinez pas les structures sans nécessité.'),
    detail('И ajoute des minutes et без en soustrait. И половина indique la demi-heure.', [['Е пет и десет.', 'Il est cinq heures dix.'], ['Е седем без четвърт.', 'Il est sept heures moins le quart.']], 'Ne confondez pas addition et soustraction.'),
    detail('Pour organiser un rendez-vous, combinez jour, heure et lieu. Cette structure rend l’invitation claire.', [['Срещаме се в десет.', 'Nous nous retrouvons à dix heures.'], ['На гарата съм.', 'Je suis à la gare.']], 'N’omettez pas un élément essentiel du rendez-vous.')
  ]
}
