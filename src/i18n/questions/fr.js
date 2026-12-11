// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel routeur alimente le routage de Fastify ?",
    "options": [
      "find-my-way, un routeur à arbre radix optimisé pour une correspondance rapide",
      "Express Router, monté comme middleware",
      "Un balayage linéaire d'un tableau d'expressions régulières",
      "Le routeur HTTP intégré de Node.js"
    ],
    "correctIndex": 0,
    "explanation": "Fastify achemine les requêtes avec find-my-way, un routeur à arbre radix très optimisé. Les segments statiques, paramétriques et génériques sont appariés depuis l'arbre plutôt que par balayage de regexes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Dans quel ordre Fastify apparie-t-il les routes statiques, paramétriques et génériques ?",
    "options": [
      "Générique d'abord, puis paramétrique, puis statique",
      "Les routes statiques sont toujours vérifiées avant les routes paramétriques et génériques",
      "Paramétrique d'abord, puis statique, puis générique",
      "L'ordre d'enregistrement décide de tout"
    ],
    "correctIndex": 1,
    "explanation": "Les segments statiques l'emportent sur les paramétriques, et les deux l'emportent sur les génériques. Cela permet à un chemin concret comme /users/me de coexister avec /users/:id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Quelle est la différence entre le raccourci fastify.get() et fastify.route() ?",
    "options": [
      "Le raccourci ne prend en charge que les requêtes GET",
      "route() ignore les schémas et les hooks",
      "Le raccourci est un raccourci pour une méthode et un chemin ; route() prend un objet d'options complet avec method, url, schema, hooks et handler",
      "route() ne peut pas être utilisé dans les plugins"
    ],
    "correctIndex": 2,
    "explanation": "fastify.get(path, [options,] handler) est un raccourci ; fastify.route(options) accepte la déclaration complète, notamment les tableaux de méthodes, les schémas, les hooks par route et les contraintes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Comment un segment de route paramétrique apparaît-il dans le handler ?",
    "options": [
      "reply.params contient les valeurs capturées",
      "request.query contient les paramètres du chemin",
      "Les paramètres ne sont disponibles que via l'analyse de request.raw.url",
      "request.params contient les valeurs capturées par nom"
    ],
    "correctIndex": 3,
    "explanation": "Un segment comme :userId est capturé et exposé sous request.params.userId. Les valeurs arrivent sous forme de chaînes, sauf si la validation les convertit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Que capture un segment générique comme /files/* ?",
    "options": [
      "Le reste du chemin, y compris les barres obliques, lorsqu'il est apparié",
      "Exactement un segment du chemin",
      "Rien ; il ne correspond qu'au chemin racine",
      "Uniquement les fichiers avec une extension"
    ],
    "correctIndex": 0,
    "explanation": "Une étoile finale capture le reste du chemin, y compris les séparateurs, et la valeur est exposée via request.params['*']. Préférez des plugins dédiés aux fichiers statiques pour servir des fichiers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que fait exposeHeadRoute sur une route GET ?",
    "options": [
      "Il masque la route de la documentation",
      "Il crée une route HEAD sœur qui exécute le même handler sans corps",
      "Il expose les routes dans la réponse HEADERS",
      "Il désactive la gestion automatique de HEAD partout"
    ],
    "correctIndex": 1,
    "explanation": "Avec exposeHeadRoute (ou exposeHeadRoutes au niveau serveur), Fastify enregistre un jumeau HEAD de la route GET. Définissez d'abord un handler HEAD personnalisé si vous avez besoin d'un comportement différent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Comment préfixer chaque route d'un plugin avec /v1 ?",
    "options": [
      "En appelant fastify.setPrefix('/v1')",
      "En nommant le fichier v1-routes.js",
      "En passant { prefix: '/v1' } comme options à register()",
      "En définissant un en-tête basePath"
    ],
    "correctIndex": 2,
    "explanation": "Passer une option prefix à register() la prépose à toutes les routes déclarées dans ce périmètre de plugin, y compris les enregistrements imbriqués.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'aucune route ne correspond à une requête entrante ?",
    "options": [
      "La requête reste bloquée jusqu'à un délai d'expiration",
      "La route paramétrique la plus proche la prend en charge",
      "Une exception non interceptée fait planter le processus",
      "Fastify renvoie la réponse 404 par défaut gérée par le handler not-found"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes sans correspondance vont au handler not-found, qui envoie par défaut une erreur JSON 404. Vous pouvez le personnaliser par périmètre avec setNotFoundHandler().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Que contrôle l'option serveur ignoreTrailingSlash ?",
    "options": [
      "Si /path et /path/ sont traités comme la même route",
      "Si les barres obliques finales sont retirées des corps de réponse",
      "Si les journaux incluent un saut de ligne final",
      "Si le serveur ignore les requêtes après une barre oblique"
    ],
    "correctIndex": 0,
    "explanation": "ignoreTrailingSlash fait traiter par le routeur une barre oblique finale comme facultative, de sorte que /path et /path/ correspondent. C'est une option de fabrique serveur passée à Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Qu'accepte la valeur method de l'option de la méthode route() ?",
    "options": [
      "Uniquement une seule chaîne en majuscules",
      "Une chaîne ou un tableau de méthodes HTTP pour le même handler",
      "Une expression régulière",
      "Uniquement les méthodes enregistrées avec addHttpMethod"
    ],
    "correctIndex": 1,
    "explanation": "L'option method peut être une méthode ou un tableau comme ['GET', 'POST'] servi par le même handler. Les méthodes non standard nécessitent fastify.addHttpMethod().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Quel raccourci enregistre un handler pour chaque méthode HTTP prise en charge ?",
    "options": [
      "fastify.any(path, handler)",
      "fastify.use(path, handler)",
      "fastify.all(path, handler)",
      "fastify.catchAll(path, handler)"
    ],
    "correctIndex": 2,
    "explanation": "fastify.all() est un raccourci qui lie le handler à toutes les méthodes prises en charge. Préférez des méthodes explicites lorsque les méthodes doivent se comporter différemment.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quelles propriétés l'objet request de Fastify expose-t-il directement ?",
    "options": [
      "statusCode, send et header",
      "listen, register et decorate",
      "schema, compile et validate",
      "params, query, body, headers, raw, log et id"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers lisent les données analysées depuis request.params, request.query, request.body et request.headers, plus request.raw pour l'objet Node et request.log pour la journalisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quelle est la différence entre reply.code() et reply.status() ?",
    "options": [
      "Ce sont des alias qui définissent tous deux le code de statut HTTP",
      "code() définit le corps ; status() définit le code",
      "status() ne fonctionne que dans les handlers async",
      "code() ne peut être appelé qu'une fois, status() deux fois"
    ],
    "correctIndex": 0,
    "explanation": "code() et status() sont des alias équivalents pour définir le code de statut de la réponse avant l'envoi. Les deux prennent en charge le chaînage, par exemple reply.code(201).send(payload).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un handler async renvoie simplement un objet ?",
    "options": [
      "Fastify lance une erreur parce que reply.send() n'a jamais été appelé",
      "Fastify envoie la valeur résolue comme charge utile de la réponse",
      "La valeur est journalisée et la socket reste ouverte",
      "Fastify attend un callback qui ne vient jamais"
    ],
    "correctIndex": 1,
    "explanation": "Pour les handlers async ou les promesses renvoyées, Fastify résout la promesse et envoie sa valeur automatiquement. Renvoyer undefined n'est pas une charge utile valide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que se passe-t-il si un handler async renvoie une valeur et appelle aussi reply.send() avec une autre valeur ?",
    "options": [
      "La valeur de reply.send() l'emporte toujours",
      "Fastify lance une erreur d'envoi en double",
      "La première valeur a priorité, la seconde est ignorée et un avertissement est journalisé",
      "Les deux charges utiles sont concaténées"
    ],
    "correctIndex": 2,
    "explanation": "Mélanger les styles fait que la valeur renvoyée l'emporte et que la charge utile de reply.send() est ignorée avec un journal d'avertissement. Choisissez un seul style par handler, ou renvoyez/attendez reply pour envoyer dans un handler async.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Pourquoi la documentation déconseille-t-elle les fonctions fléchées pour les handlers de route ?",
    "options": [
      "Les fonctions fléchées ne peuvent pas être async",
      "Elles ne peuvent pas accepter request et reply",
      "Elles sont plus lentes dans find-my-way",
      "Elles cassent la liaison de this, puisque Fastify lie le handler à l'instance"
    ],
    "correctIndex": 3,
    "explanation": "Fastify lie this dans un handler à l'instance Fastify. Les fonctions fléchées capturent plutôt this lexical, de sorte que l'accès à l'instance via this échoue silencieusement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que fait reply.header(name, value) ?",
    "options": [
      "Il définit un en-tête de réponse et renvoie reply pour le chaînage",
      "Il définit un en-tête de requête pour les hooks en aval",
      "Il valide un en-tête par rapport au schéma",
      "Il lit un en-tête envoyé par le client"
    ],
    "correctIndex": 0,
    "explanation": "reply.header() définit un en-tête de réponse et renvoie l'objet reply, de sorte que les appels se chaînent jusqu'à .send(). Utilisez reply.getHeader() pour lire une valeur déjà définie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quelle méthode reply émet une redirection, et à quel statut par défaut ?",
    "options": [
      "reply.forward(url), par défaut 301",
      "reply.redirect(url), par défaut 302",
      "reply.send(url) avec le code 200",
      "reply.rewrite(url), par défaut 307"
    ],
    "correctIndex": 1,
    "explanation": "reply.redirect() envoie une réponse de redirection, avec 302 Found par défaut sauf si un code de statut est fourni. Elle définit l'en-tête Location pour vous.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Qu'est-ce que request.log ?",
    "options": [
      "L'instance pino globale partagée par chaque route",
      "Un flux de fichier pour les corps de requête",
      "Un logger enfant lié à la requête en cours, y compris son id",
      "Le logger du ServerResponse de Node.js"
    ],
    "correctIndex": 2,
    "explanation": "Chaque requête reçoit un logger enfant avec le contexte de la requête, comme l'id de requête. Journaliser via request.log corrèle donc les lignes émises pendant une requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "request-reply"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quelles parties d'une requête un schéma de route peut-il valider ?",
    "options": [
      "Uniquement le corps de la requête",
      "Uniquement querystring et params",
      "Uniquement les cookies et les certificats TLS",
      "body, querystring, params, headers et la sérialisation de la réponse"
    ],
    "correctIndex": 3,
    "explanation": "L'option schema prend en charge body, querystring (ou query), params et headers pour la validation, plus les schémas de réponse indexés par code de statut pour la sérialisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quel est le résultat par défaut lorsque la validation d'une requête échoue ?",
    "options": [
      "Fastify répond 400 avec une erreur de validation avant l'exécution du handler",
      "Fastify le journalise et appelle quand même le handler",
      "Fastify répond 500 avec une trace de pile",
      "Fastify supprime silencieusement les champs invalides"
    ],
    "correctIndex": 0,
    "explanation": "La validation s'exécute avant le handler ; en cas d'échec, Fastify envoie une erreur 400 Bad Request décrivant le problème et saute le handler, sauf si attachValidation est utilisé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel validateur et quel sérialiseur Fastify utilise-t-il par défaut ?",
    "options": [
      "Zod pour la validation et JSON.stringify pour la sortie",
      "Ajv pour la validation et fast-json-stringify pour la sérialisation des réponses",
      "Yup pour la validation et des modèles écrits à la main pour la sortie",
      "Joi à la fois pour la validation et la sérialisation"
    ],
    "correctIndex": 1,
    "explanation": "Fastify compile les schémas JSON avec Ajv v8 pour la validation et fast-json-stringify pour les corps de réponse. Les schémas sont compilés en fonctions rapides à l'enregistrement de la route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quels comportements Ajv Fastify active-t-il par défaut ?",
    "options": [
      "allErrors: true et types stricts uniquement",
      "Aucune coercition et aucun défaut jamais",
      "coerceTypes: 'array', useDefaults: true et allErrors: false",
      "removeAdditional: 'all' sur chaque schéma"
    ],
    "correctIndex": 2,
    "explanation": "La configuration de base convertit les valeurs de requête en tableau, applique les défauts du schéma avec useDefaults et garde allErrors à false pour éviter un déni de service via d'énormes listes d'erreurs. Remplacez via ajv.customOptions.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quelle est la limite de taille par défaut du corps JSON ?",
    "options": [
      "100 KB",
      "10 MB",
      "Illimitée sauf si un schéma indique le contraire",
      "1048576 octets (1 MiB), configurable via bodyLimit"
    ],
    "correctIndex": 3,
    "explanation": "Le bodyLimit par défaut est de 1048576 octets. Les corps plus volumineux reçoivent une erreur 413 du parseur JSON, sauf si vous augmentez la limite au niveau serveur ou route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quand Fastify applique-t-il la validation du schéma du corps ?",
    "options": [
      "Uniquement pour les corps application/json, sauf si le schéma du corps utilise un contenu indexé par type de contenu",
      "Pour chaque type de contenu, toujours",
      "Jamais pour les requêtes POST",
      "Uniquement après l'exécution du handler"
    ],
    "correctIndex": 0,
    "explanation": "La validation simple du corps s'applique à application/json. Avec une propriété content, vous pouvez associer chaque type de contenu à son propre schéma, et les types non listés ne sont pas validés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que fait un schéma de réponse aux propriétés d'objet supplémentaires renvoyées par un handler ?",
    "options": [
      "Il les envoie quand même, inchangées",
      "fast-json-stringify ne sérialise que les propriétés du schéma et supprime les autres",
      "Il lance une erreur à l'enregistrement",
      "Il déplace les supplémentaires dans un en-tête"
    ],
    "correctIndex": 1,
    "explanation": "La sérialisation de la réponse utilise fast-json-stringify par rapport au schéma, de sorte que les propriétés non déclarées sont omises. Cela accélère la sortie et empêche les fuites accidentelles de données, comme les hachages de mots de passe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Comment un seul schéma de réponse peut-il couvrir de nombreux codes de statut de succès ?",
    "options": [
      "Lister chaque code de 200 à 299",
      "Utiliser une expression régulière comme clé",
      "Utiliser une clé '2xx', ou 'default' comme solution de repli pour les codes non appariés",
      "Les schémas ne peuvent pas être réutilisés entre codes"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas de réponse sont indexés par code de statut ; les clés de plage comme '2xx' et le repli 'default' permettent à une seule forme de servir de nombreux codes, tandis que des codes spécifiques les remplacent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Comment enregistrer un schéma partagé réutilisable sur l'instance ?",
    "options": [
      "fastify.setSchema(schema)",
      "En l'exportant depuis un fichier de route",
      "Via un POST vers /schemas",
      "fastify.addSchema(schema) avec un $id stable"
    ],
    "correctIndex": 3,
    "explanation": "addSchema() stocke un schéma sous son $id pour réutilisation via $ref dans les schémas de route. L'appel est encapsulé, de sorte que les schémas sont visibles dans le périmètre courant et ses descendants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "À quoi { $ref: 'commonSchema#' } fait-il référence après addSchema() ?",
    "options": [
      "Au schéma partagé dont le $id est commonSchema",
      "À une URL récupérée en HTTP à l'exécution",
      "Au handler de route le plus proche",
      "À un fragment dans le corps de la requête"
    ],
    "correctIndex": 0,
    "explanation": "Référencer un schéma partagé par son $id suivi de '#' se résout vers le schéma enregistré avec addSchema(). Associez-le à un fragment comme '#/properties/name' pour réutiliser un sous-schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Quelles méthodes récupèrent les schémas partagés enregistrés avec addSchema() ?",
    "options": [
      "Uniquement getSchema() sur l'instance racine",
      "getSchema($id) et getSchemas(), limités au contexte d'encapsulation courant",
      "La lecture directe de fastify.schemas",
      "Les schémas ne peuvent pas être récupérés une fois ajoutés"
    ],
    "correctIndex": 1,
    "explanation": "getSchema() et getSchemas() renvoient les schémas visibles dans le périmètre appelant, y compris les hérités. Un contexte enfant voit les schémas du parent plus ses propres ajouts.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que change attachValidation: true sur une route ?",
    "options": [
      "La validation est complètement désactivée",
      "Les erreurs sont envoyées deux fois",
      "Les erreurs de validation sont attachées comme request.validationError au lieu d'interrompre le handler",
      "Le handler reçoit les erreurs Ajv brutes comme argument de reply.send()"
    ],
    "correctIndex": 2,
    "explanation": "Avec attachValidation, le handler s'exécute toujours et peut inspecter request.validationError, qui porte le message formaté, le résultat brut de validation, le contexte et le statusCode 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Comment personnaliser globalement les messages d'erreur de validation ?",
    "options": [
      "En lançant une erreur dans le handler",
      "En modifiant le code source d'Ajv",
      "Avec un hook preHandler qui réécrit les messages",
      "Avec schemaErrorFormatter, via les options de fabrique ou setSchemaErrorFormatter()"
    ],
    "correctIndex": 3,
    "explanation": "schemaErrorFormatter reçoit les erreurs Ajv et le nom de la variable de données (body, querystring, params, headers) et renvoie une Error dont le message est envoyé au client par Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Que peut contenir un schéma querystring ?",
    "options": [
      "Un schéma d'objet complet, ou simplement l'objet properties listant les paramètres",
      "Uniquement un motif de chaîne pour l'URL entière",
      "Uniquement des noms de champs requis",
      "Rien ; les querystrings ne peuvent pas être validées"
    ],
    "correctIndex": 0,
    "explanation": "Vous pouvez fournir un schéma JSON complet (type object avec properties) ou la forme abrégée listant directement les schémas des paramètres. La coercition Ajv peut convertir des valeurs comme '2' en nombres.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Comment les noms d'en-tête sont-ils traités dans un schéma headers ?",
    "options": [
      "Sensible à la casse, exactement comme écrits",
      "Fastify normalise les noms d'en-tête du schéma en minuscules, à l'instar des noms d'en-tête en minuscules de Node",
      "Les schémas headers sont ignorés",
      "Seul l'en-tête Host peut être validé"
    ],
    "correctIndex": 1,
    "explanation": "Node passe les noms d'en-tête entrants en minuscules, et Fastify passe les noms du schéma en minuscules avant compilation, de sorte que 'X-Api-Key' dans un schéma correspond à la requête. Les motifs regex doivent cibler les noms en minuscules.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un plugin Fastify, au minimum ?",
    "options": [
      "Une classe qui étend le serveur HTTP",
      "Un processus npm séparé",
      "Une fonction recevant (instance, options, done) ou une fonction async recevant (instance, options)",
      "Un fichier JSON décrivant des routes"
    ],
    "correctIndex": 2,
    "explanation": "Un plugin est une fonction que Fastify appelle avec une instance encapsulée et les options passées à register(). Les plugins callback appellent done() ; les plugins async renvoient simplement une promesse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Dans quel ordre les plugins enregistrés se chargent-ils ?",
    "options": [
      "Dans l'ordre inverse de déclaration",
      "Aléatoirement par le chargeur de démarrage",
      "Par ordre alphabétique du nom du plugin",
      "Dans l'ordre de déclaration ; le plugin suivant ne se charge qu'après la fin du précédent"
    ],
    "correctIndex": 3,
    "explanation": "Avvio exécute les plugins séquentiellement dans l'ordre d'enregistrement, en attendant les plugins async. Cette garantie permet à un connecteur de base de données enregistré en premier d'être utilisé par les plugins de route enregistrés ensuite.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Quand le chargement des plugins démarre-t-il réellement ?",
    "options": [
      "Lorsque listen(), inject() ou ready() est appelé (ou attendu)",
      "Immédiatement au premier appel register()",
      "À la sortie du processus",
      "Uniquement à l'arrivée de la première requête"
    ],
    "correctIndex": 0,
    "explanation": "register() met les plugins en file ; le chargement commence lorsque vous appelez listen(), inject() ou ready(). Attendre l'instance thenable déclenche aussi le démarrage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que change le fait d'envelopper un plugin avec fastify-plugin ?",
    "options": [
      "Il fait exécuter le plugin deux fois",
      "Il brise l'encapsulation pour que ses décorations et hooks s'appliquent au périmètre parent",
      "Il désactive la prise en charge async",
      "Il impose un préfixe de route"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin définit skip-override pour que les décorations fuient dans le contexte parent, et peut déclarer une plage de versions Fastify prise en charge. Utilisez-le pour les utilitaires que tout le monde doit voir.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Où les valeurs de configuration spécifiques à une route peuvent-elles être attachées et lues ?",
    "options": [
      "Uniquement dans un fichier de configuration global",
      "Via request.headers",
      "options.config sur la route, lu via reply.routeOptions.config dans le handler",
      "Dans l'objet de réponse du schéma"
    ],
    "correctIndex": 2,
    "explanation": "Passer config dans les options de route stocke des données arbitraires par route, lisibles dans les handlers via reply.routeOptions.config. C'est un emplacement pratique pour les indicateurs de fonctionnalité par route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que font les contraintes de route version et host ?",
    "options": [
      "Elles valident le corps de la requête",
      "Elles limitent la taille de la charge utile",
      "Elles chiffrent les réponses",
      "Elles permettent à plusieurs handlers de partager un chemin, appariés par l'en-tête Accept-Version (semver) ou l'en-tête Host"
    ],
    "correctIndex": 3,
    "explanation": "Les contraintes find-my-way peuvent distinguer les handlers sur le même chemin à l'aide de la contrainte version (en-tête Accept-Version) ou de la contrainte host (chaîne exacte ou RegExp).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Pourquoi éviter les paramètres de route par expression régulière sur les chemins critiques ?",
    "options": [
      "La correspondance regex est relativement coûteuse et peut nuire au débit du routeur",
      "Ils ne sont pas pris en charge dans find-my-way",
      "Ils imposent des handlers de style callback",
      "Ils désactivent la validation par schéma"
    ],
    "correctIndex": 0,
    "explanation": "Les routes paramétriques avec une regex comme :id(^\\d+$) fonctionnent, mais la documentation prévient qu'elles sont coûteuses. Préférez des paramètres simples plus une validation lorsque c'est possible.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que fait l'option serveur exposeHeadRoutes (pluriel) ?",
    "options": [
      "Elle masque les routes HEAD du routeur",
      "Elle applique la génération du jumeau HEAD à chaque route GET par défaut",
      "Elle ajoute une route /head",
      "Elle désactive les routes GET"
    ],
    "correctIndex": 1,
    "explanation": "exposeHeadRoutes est le défaut à l'échelle de l'instance ; exposeHeadRoute sur une seule route le remplace. Les routes sont enregistrées au démarrage, après quoi le routeur est effectivement gelé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Comment un périmètre de plugin peut-il définir sa propre réponse 404 ?",
    "options": [
      "En lançant une erreur dans un hook preHandler sur chaque route",
      "Avec uniquement une route générique",
      "Avec setNotFoundHandler() dans ce contexte encapsulé",
      "Les réponses 404 ne peuvent pas être personnalisées"
    ],
    "correctIndex": 2,
    "explanation": "setNotFoundHandler() est encapsulé : les contextes peuvent installer leur propre handler not-found pour les chemins non appariés sous leur préfixe, avec repli sur les ancêtres sinon.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Que change l'option logLevel au niveau de la route ?",
    "options": [
      "Le niveau du logger global pour tout le processus",
      "Uniquement les journaux d'erreur",
      "Rien ; elle est lue directement par pino",
      "Le niveau de journal utilisé pour les journaux de requête de cette route (et les équivalents au niveau plugin)"
    ],
    "correctIndex": 3,
    "explanation": "Un logLevel de route ou de plugin règle la verbosité de ses requêtes sans changer fastify.log globalement. Les niveaux invalides échouent à l'enregistrement avec FST_ERR_ROUTE_LOG_LEVEL_INVALID.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Comment déclare-t-on des paramètres de route facultatifs, par exemple /posts/:id ?",
    "options": [
      "Ajouter un point d'interrogation final : /posts/:id?",
      "L'envelopper entre crochets : /posts/[id]",
      "Le marquer comme facultatif dans le schéma",
      "Il ne peut pas être facultatif"
    ],
    "correctIndex": 0,
    "explanation": "Un ? final sur le nom du paramètre le rend facultatif, de sorte que /posts et /posts/1 correspondent et que la valeur est undefined lorsqu'il est absent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quelles options de fabrique serveur règlent le comportement des sockets ?",
    "options": [
      "Uniquement l'option port",
      "connectionTimeout et keepAliveTimeout, passées à Fastify()",
      "Les options de socket doivent être définies via les routes",
      "Il n'y a pas de telles options"
    ],
    "correctIndex": 1,
    "explanation": "Les options de fabrique comme connectionTimeout et keepAliveTimeout contrôlent les sockets du serveur HTTP sous-jacent. Elles se trouvent aux côtés de logger, bodyLimit et des options du routeur sur Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que fait caseSensitivity: false dans les options du routeur ?",
    "options": [
      "Il rend les noms d'en-tête insensibles à la casse",
      "Il passe tous les corps de réponse en minuscules",
      "Il rend la correspondance des routes insensible à la casse pour que /Users corresponde à /users",
      "Il désactive la validation par schéma"
    ],
    "correctIndex": 2,
    "explanation": "L'option caseSensitivity du routeur contrôle la correspondance des chemins. Elle vaut true par défaut ; la mettre à false plie la casse lors de la correspondance des segments statiques.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Comment ajouter la gestion d'une méthode HTTP non standard comme QUERY ?",
    "options": [
      "route() accepte déjà n'importe quelle chaîne",
      "Send l'envoie quand même",
      "Les méthodes sont fixes et ne peuvent pas être étendues",
      "L'enregistrer avec fastify.addHttpMethod() avant de déclarer des routes l'utilisant"
    ],
    "correctIndex": 3,
    "explanation": "Fastify prend en charge un ensemble fixe de méthodes par défaut ; les verbes personnalisés sont activés avec addHttpMethod(). La prise en charge de QUERY dans les versions récentes nécessite toujours un en-tête Content-Type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un handler renvoie undefined depuis une fonction async ?",
    "options": [
      "undefined ne peut pas être renvoyé comme charge utile ; Fastify le traite comme un cas d'erreur",
      "Fastify envoie un corps 200 vide",
      "Il envoie null",
      "Il réexécute le handler"
    ],
    "correctIndex": 0,
    "explanation": "La résolution de promesse traite undefined spécialement : un handler async doit renvoyer une valeur ou utiliser reply.send(). Renvoyer undefined déclenche la gestion de Fastify pour les charges utiles manquantes au lieu d'un envoi normal.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Que fait await reply dans un handler async qui envoie plus tard ?",
    "options": [
      "Rien ; c'est un no-op partout",
      "Il indique à Fastify d'attendre la réponse envoyée de l'extérieur au lieu d'envoyer automatiquement la valeur résolue",
      "Il ferme la connexion",
      "Il force une redirection"
    ],
    "correctIndex": 1,
    "explanation": "Lorsqu'une API callback appellera reply.send() en dehors de la chaîne de promesses, await (ou return) reply empêche Fastify d'envoyer d'abord la valeur résolue du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Étant donné fastify.get('/users/:id', (req, reply) => reply.send({ id: req.params.id })) et GET /users/42, qu'est-ce qui est envoyé ?",
    "options": [
      "{ \"id\": 42 } comme nombre",
      "{ \"id\": undefined }",
      "{ \"id\": \"42\" } comme chaîne",
      "Une réponse 404"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres du chemin sont capturés comme des chaînes. Sans schéma params activant la coercition, req.params.id reste '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Un schéma querystring déclare excitement de type integer. GET /?excitement=3 exécute le handler. Qu'est-ce que request.query.excitement ?",
    "options": [
      "La chaîne '3'",
      "undefined, parce que les valeurs de requête restent des chaînes",
      "Un tableau ['3']",
      "Le nombre 3, converti par Ajv"
    ],
    "correctIndex": 3,
    "explanation": "Les options Ajv par défaut de Fastify convertissent les valeurs vers les types du schéma, de sorte que le querystring '3' devient le nombre 3 avant l'exécution du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Un schéma de corps POST requiert 'name'. Le client envoie {}. Que se passe-t-il ?",
    "options": [
      "Fastify répond 400 avec un message comme body should have required property 'name', et le handler ne s'exécute jamais",
      "Le handler s'exécute avec un corps vide",
      "Fastify répond 500",
      "Fastify insère un nom vide par défaut"
    ],
    "correctIndex": 0,
    "explanation": "L'échec de validation court-circuite avec le statut 400 et le code d'erreur FST_ERR_VALIDATION, sauf si attachValidation est défini. Le handler est entièrement sauté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Un schéma de réponse 200 ne liste que id et name, mais le handler renvoie { id: 1, name: 'Ada', passwordHash: 'x' }. Qu'est-ce que le client reçoit ?",
    "options": [
      "Les trois propriétés",
      "{ \"id\": 1, \"name\": \"Ada\" } uniquement ; passwordHash est supprimé par fast-json-stringify",
      "Une erreur de sérialisation 500",
      "passwordHash renommé pour la sécurité"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas de réponse mettent les propriétés en liste blanche pendant la sérialisation. Les champs supplémentaires n'atteignent jamais le réseau, et c'est pourquoi les schémas de réponse servent aussi d'outil de prévention des fuites.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Un handler async fait : return reply.send({ a: 1 }) et la promesse se résout aussi vers reply. Un collègue ajoute un simple return { b: 2 } après reply.send(). Qu'est-ce qui est envoyé ?",
    "options": [
      "{ b: 2 }, le dernier return l'emporte",
      "Les deux objets fusionnés",
      "{ a: 1 } ; la valeur renvoyée a priorité et un avertissement est journalisé sur l'envoi ignoré",
      "Une erreur est lancée"
    ],
    "correctIndex": 2,
    "explanation": "Lorsque une valeur renvoyée et reply.send() se disputent, Fastify envoie la valeur renvoyée en priorité et avertit. Ne mélangez jamais les deux styles dans un même handler async.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Un handler async programme setImmediate(() => reply.send({ ok: true })) et ne renvoie rien. Quel correctif rend l'envoi différé fiable ?",
    "options": [
      "Appeler aussi reply.send() de façon synchrone",
      "Définir un délai de socket plus long",
      "Envelopper reply.send dans un try/catch",
      "await reply (ou return reply) dans le handler"
    ],
    "correctIndex": 3,
    "explanation": "La promesse se résout immédiatement, de sorte que Fastify enverrait automatiquement la valeur résolue (undefined). Attendre ou renvoyer reply indique à Fastify d'attendre l'envoi externe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Deux plugins de route enregistrant GET /user sont enregistrés avec les préfixes /v1 et /v2. Que se passe-t-il au démarrage et à GET /v2/user ?",
    "options": [
      "Aucun conflit : /v1/user et /v2/user sont distincts, et chacun sert son propre handler",
      "Le démarrage échoue avec une erreur de route en double",
      "Seul le premier plugin se charge",
      "Les deux préfixes servent le handler /v1"
    ],
    "correctIndex": 0,
    "explanation": "Les préfixes sont appliqués à la compilation des routes, de sorte que des chemins internes identiques sous des préfixes différents ne se percutent pas et que les performances ne sont pas affectées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "La route /example/* gère GET /example/a/b/c.txt. Qu'est-ce que req.params['*'] ?",
    "options": [
      "'a'",
      "'a/b/c.txt'",
      "'c.txt'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le générique capture tout le reste du chemin, y compris les barres obliques, exposé sous la clé '*' de request.params.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "La route /example/posts/:id? gère GET /example/posts. Qu'est-ce que req.params.id ?",
    "options": [
      "Une chaîne vide",
      "La chaîne 'posts'",
      "undefined ; le paramètre est facultatif avec la syntaxe ? final",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "À la fois /example/posts et /example/posts/1 correspondent ; lorsque le segment est absent, le paramètre facultatif vaut undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "La route /files/:file(^\\d+).png gère GET /files/12345.png et GET /files/report.png. Que se passe-t-il ?",
    "options": [
      "Les deux correspondent ; la regex est ignorée",
      "Les deux donnent un 404",
      "La seconde correspond avec le fichier 'report'",
      "La première correspond avec le fichier '12345' ; la seconde ne correspond pas à cette route"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres regex limitent la correspondance au motif, de sorte qu'un nom non numérique retombe sur un 404 (ou une autre route). La documentation prévient que les routes regex coûtent en performances.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Une route GET utilise exposeHeadRoute: true. Que renvoie une requête HEAD vers le même chemin ?",
    "options": [
      "Les en-têtes tels que produits par le handler GET, sans corps de réponse",
      "404, parce que HEAD n'est pas enregistré",
      "Le corps complet comme GET",
      "Une redirection vers la route GET"
    ],
    "correctIndex": 0,
    "explanation": "La route HEAD sœur exécute le même handler, mais Node supprime le corps des réponses HEAD et ne renvoie que les en-têtes comme content-length.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Le serveur est créé avec ignoreTrailingSlash: true et une route /hello existe. Que se passe-t-il sur GET /hello/ ?",
    "options": [
      "404",
      "Il correspond à /hello et le handler s'exécute",
      "Il redirige avec 301",
      "Le démarrage lance une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Avec ignoreTrailingSlash, le routeur traite la barre oblique finale comme facultative, de sorte que les deux orthographes atteignent le même handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Seule une route à contrainte de version (constraints: { version: '1.2.0' }) existe pour GET /. Une requête arrive sans en-tête Accept-Version. Que se passe-t-il ?",
    "options": [
      "Le handler versionné s'exécute quand même",
      "Une erreur de validation 400",
      "404, parce qu'une route versionnée exige l'en-tête Accept-Version ; les routes versionnées sont préférées lorsqu'il est présent",
      "La requête est routée vers le handler d'erreur par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les contraintes de version correspondent sur l'en-tête Accept-Version (semver). Sans lui, un chemin uniquement versionné renvoie 404 ; avec '1.2.x', le handler 1.2.0 le satisfait.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Une route a constraints: { host: /.*\\.fastify\\.example/ }. Une requête avec Host: app.fastify.example arrive. Que se passe-t-il ?",
    "options": [
      "Aucune correspondance ; les contraintes host n'acceptent que des chaînes exactes",
      "Le démarrage échoue parce que les contraintes exigent des chaînes",
      "Il ne correspond qu'en HTTPS",
      "Il correspond et le handler s'exécute"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs de contrainte host peuvent être des chaînes ou des RegExp. La regexp correspond à tout sous-domaine de fastify.example, de sorte que la requête atteint le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Un schéma querystring déclare ids de type array avec la valeur par défaut []. GET /?ids=1&ids=2 exécute le handler. Qu'est-ce que request.query.ids ?",
    "options": [
      "['1', '2']",
      "La chaîne '1&ids=2'",
      "[1, 2] comme nombres",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de requête répétées deviennent des tableaux, et le réglage coerceTypes: 'array' de Fastify façonne les valeurs uniques vers des tableaux selon le schéma. Les éléments restent des chaînes sans type items.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Une propriété du schéma querystring, excitement, a le type integer et la valeur par défaut 5. GET / exécute le handler. Qu'est-ce que request.query.excitement ?",
    "options": [
      "undefined",
      "5, parce que useDefaults remplit les propriétés manquantes avant le handler",
      "'5' comme chaîne",
      "Le handler lance une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Fastify active useDefaults d'Ajv, de sorte que les défauts déclarés sont appliqués pendant la validation et visibles dans le handler. C'est pourquoi l'affichage de request.query montre la valeur par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Un schéma headers requiert 'x-foo'. Une requête arrive sans cet en-tête. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute ; les en-têtes sont informatifs",
      "Fastify répond automatiquement 401",
      "Fastify répond 400 avant le handler",
      "L'en-tête est créé automatiquement vide"
    ],
    "correctIndex": 2,
    "explanation": "Les échecs de validation des en-têtes produisent la même réponse de validation 400 que les échecs du corps. Le message au client nomme la propriété d'en-tête requise manquante.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Un schéma de corps utilise content: { 'application/json': { schema: {...} } } et un parseur YAML est enregistré, mais aucune entrée YAML n'existe. Une requête YAML avec un corps invalide arrive. Que se passe-t-il ?",
    "options": [
      "Elle est validée par rapport au schéma JSON et rejetée",
      "Le démarrage échoue",
      "Elle est rejetée avec 415",
      "Elle est analysée mais NON validée, parce qu'aucune entrée du content-map ne correspond à application/yaml"
    ],
    "correctIndex": 3,
    "explanation": "La validation par content-map est une correspondance exacte sur l'essence MIME. Les types acceptés par un parseur mais absents du map sautent la validation, un piège documenté lors de l'ajout de parseurs personnalisés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Après fastify.addSchema({ $id: 'commonSchema', type: 'object', properties: { hello: { type: 'string' } } }), une route utilise body: { $ref: 'commonSchema#' }. Un POST avec { hello: 5 } arrive. Que se passe-t-il ?",
    "options": [
      "Erreur de validation 400 : hello doit être une chaîne",
      "Le handler s'exécute ; $ref est ignoré",
      "Erreur de sérialisation 500",
      "Le démarrage lance FST_ERR_SCH_MISSING_ID"
    ],
    "correctIndex": 0,
    "explanation": "Le $ref se résout vers le schéma partagé, de sorte qu'Ajv valide hello comme une chaîne et rejette le nombre 5 avec un 400 avant l'exécution du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "La racine ajoute le schéma $id 'one' ; un plugin enfant ajoute $id 'two' et un petit-enfant ajoute $id 'three'. Que renvoie getSchemas() dans la route du petit-enfant ?",
    "options": [
      "Uniquement 'three'",
      "'one', 'two' et 'three' (son propre périmètre plus les schémas hérités)",
      "Un objet vide",
      "Uniquement 'one'"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() est encapsulé et cumulatif le long de l'arbre des périmètres : le contexte le plus profond voit chaque schéma d'ancêtre plus le sien.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Une route définit attachValidation: true et le corps est invalide. Dans le handler, request.validationError.validationContext vaut quoi ?",
    "options": [
      "'handler'",
      "'schema'",
      "'body'",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "validationContext nomme la partie de la requête en échec ('body', 'params', 'querystring' ou 'headers'), et validation contient le résultat Ajv brut à côté du message formaté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "schemaErrorFormatter renvoie new Error('bad input') pour les erreurs du corps. Un corps invalide arrive. Qu'est-ce que le client voit ?",
    "options": [
      "Le message Ajv par défaut",
      "500 avec 'bad input'",
      "Un corps vide",
      "400 avec le message 'bad input'"
    ],
    "correctIndex": 3,
    "explanation": "La sortie du formatter devient le message d'erreur dans la charge utile de validation 400 standard, en gardant intacts les champs statusCode et error.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Les routes /en et /it partagent un handler qui envoie reply.routeOptions.config.output, avec config { output: 'hello' } et { output: 'ciao' }. GET /it renvoie quoi ?",
    "options": [
      "'ciao'",
      "'hello'",
      "undefined",
      "Une erreur 500"
    ],
    "correctIndex": 0,
    "explanation": "Les objets de configuration par route voyagent avec la route appariée, de sorte que le handler partagé affiche la valeur de configuration propre à la route appariée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Un plugin enregistré avec le préfixe /api définit un handler not-found personnalisé envoyant { error: 'api missing' }. GET /api/nope renvoie quoi, et qu'en est-il de GET /nope ?",
    "options": [
      "Les deux utilisent le handler personnalisé",
      "/api/nope utilise le handler personnalisé ; /nope retombe sur le 404 racine par défaut",
      "Les deux utilisent le 404 par défaut",
      "/api/nope donne un 404 au démarrage"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers not-found sont encapsulés par périmètre et préfixe : le contexte API gère ses chemins non appariés, tandis que les chemins hors de ce contexte utilisent le défaut hérité.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Une route est enregistrée avec logLevel: 'warn'. Pendant une requête vers elle, le handler appelle req.log.info('hi'). Que voit-on dans les journaux ?",
    "options": [
      "La ligne info, comme d'habitude",
      "Tout le processus cesse de journaliser",
      "Rien pour cet appel info ; le niveau de la route le filtre, tandis que warn et au-dessus journalisent toujours",
      "Le démarrage échoue avec FST_ERR_ROUTE_LOG_LEVEL_INVALID"
    ],
    "correctIndex": 2,
    "explanation": "Le logLevel de route et de plugin règle uniquement les journaux de requête de ce périmètre, en remplaçant le niveau par défaut à cet endroit sans changer le niveau global de fastify.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Fastify({ exposeHeadRoutes: false }) a une seule route GET /hello et aucune route HEAD. Que renvoie HEAD /hello ?",
    "options": [
      "200 avec les en-têtes et aucun corps",
      "Le corps GET",
      "405 uniquement",
      "404, parce qu'aucune sœur HEAD n'a été générée"
    ],
    "correctIndex": 3,
    "explanation": "Avec exposeHeadRoutes désactivé et aucune route HEAD explicite, find-my-way n'a aucun handler HEAD pour le chemin, de sorte que la requête retombe sur le handler not-found.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Le serveur utilise caseSensitivity: false et définit GET /hello. GET /HELLO arrive. Que se passe-t-il ?",
    "options": [
      "Il correspond à /hello",
      "404",
      "Redirection 301 vers la minuscule",
      "Le démarrage lance une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Le pliage de casse du routeur apparie les segments statiques sans tenir compte de la casse, de sorte que /HELLO atteint le handler /hello. Les params gardent leur casse d'origine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "fastify.addHttpMethod('PROPFIND') s'exécute avant la déclaration des routes, puis une route PROPFIND avec un schéma de corps est enregistrée. Qu'est-ce qui est vrai ?",
    "options": [
      "addHttpMethod doit s'exécuter après listen()",
      "PROPFIND devient une méthode appariable, et la validation du corps s'y applique comme pour POST/PUT/PATCH",
      "Les méthodes personnalisées deviennent silencieusement GET",
      "Les schémas sont rejetés pour les méthodes personnalisées"
    ],
    "correctIndex": 1,
    "explanation": "Enregistrer la méthode d'avance permet à find-my-way de la router ; la documentation liste PROPFIND parmi les méthodes dont les corps sont validés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "fastify.post('/name::verb', handler) est enregistré. Quelle URL y correspond ?",
    "options": [
      "/postgres/verb",
      "/nameverb",
      "/name:verb",
      "/name::verb (deux points envoyés)"
    ],
    "correctIndex": 2,
    "explanation": "Un double deux-points s'échappe en un seul deux-points littéral dans le chemin, de sorte que /name::verb correspond à l'URL /name:verb.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "La route /download/:file reçoit GET /download/..%2fsecret.txt. Qu'est-ce que req.params.file, et pourquoi est-ce important ?",
    "options": [
      "'..%2fsecret.txt' inchangé ; sûr pour path.join",
      "'' vide",
      "Un 400 est levé automatiquement",
      "'../secret.txt' après décodage pourcent ; le joindre à un répertoire peut s'échapper de la racine, alors validez le confinement"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way décode en pourcent les paramètres avant que les handlers ne les voient, transformant %2f en '/'. Les params sont une entrée non fiable : ne les joignez jamais avec path.join sans assainissement ; préférez @fastify/static.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "La route /example/near/:lat-:lng/radius/:r gère /example/near/15N-30E/radius/20. Quels sont les params ?",
    "options": [
      "lat '15N', lng '30E', r '20'",
      "lat '15N-30E', lng undefined, r '20'",
      "lat '15N', lng '30E-radius', r undefined",
      "Toutes les valeurs numériques"
    ],
    "correctIndex": 0,
    "explanation": "Plusieurs paramètres dans un même segment se séparent sur le caractère séparateur littéral (ici '-'), et chaque capture nommée arrive dans request.params comme une chaîne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Un handler async lance new Error('boom') sans handler d'erreur personnalisé. Qu'est-ce que le client reçoit ?",
    "options": [
      "Une connexion bloquée",
      "Une erreur JSON 500 via le handler d'erreur par défaut (message masqué dans les charges utiles de type production)",
      "200 avec un corps vide",
      "Le processus se termine"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs lancées sont routées vers le handler d'erreur ; le handler par défaut mappe les erreurs inconnues en 500 et journalise les détails côté serveur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Un handler exécute reply.code(201).send({ id: 7 }). Quel statut et quel corps le client reçoit-il ?",
    "options": [
      "200 avec { id: 7 }",
      "201 avec un corps vide",
      "201 avec { id: 7 }",
      "204 remplaçant la charge utile"
    ],
    "correctIndex": 2,
    "explanation": "code() (alias de status()) définit le statut, et send() sérialise l'objet en JSON. Le chaînage fonctionne parce que code() renvoie reply.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Un handler envoie reply.header('x-powered-by', 'fastify').send({ ok: true }). Qu'est-ce que le client peut observer ?",
    "options": [
      "Uniquement le corps JSON",
      "Un en-tête de requête à la requête suivante",
      "Une erreur de validation",
      "Un en-tête de réponse x-powered-by: fastify plus le corps JSON"
    ],
    "correctIndex": 3,
    "explanation": "reply.header() définit les en-têtes de réponse avant send. Fastify gère lui-même content-type et content-length lorsque vous envoyez un objet.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Un handler affiche req.query pour GET /search?q=fastify&tag=a&tag=b (sans schéma). Qu'affiche-t-il ?",
    "options": [
      "{ q: 'fastify', tag: ['a', 'b'] }",
      "{ q: 'fastify', tag: 'a' }",
      "{ q: 'fastify', tag: 'a&tag=b' }",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Sans schéma, l'analyse de la requête suit la sémantique querystring de Node : les clés répétées se regroupent en tableaux et toutes les valeurs restent des chaînes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "schemas-and-validation"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Une route définit bodyLimit: 16 et reçoit un corps JSON de 100 octets. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute avec un corps tronqué",
      "Le parseur JSON le rejette avec 413 Payload Too Large avant le handler",
      "Fastify le lit quand même",
      "Le démarrage lance une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le bodyLimit au niveau route plafonne l'entrée du parseur ; le dépasser produit une erreur 413 du parseur de type de contenu. Le défaut serveur est de 1048576 octets.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Les schémas de réponse définissent '2xx' avec les propriétés { value } et 201 avec { id }. Un handler répond 201 { id: 1, value: 'v' }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ value: 'v' } depuis le schéma 2xx",
      "Les deux propriétés",
      "{ id: 1 } depuis le schéma 201 spécifique",
      "Une erreur de sérialisation"
    ],
    "correctIndex": 2,
    "explanation": "Les clés de code de statut spécifiques l'emportent sur les clés de plage comme '2xx'. Seul le contrat 201 est sérialisé, de sorte que value est supprimée même si elle satisfait la forme de la plage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Le schéma de réponse a default: { properties: { error: { type: 'boolean', default: true } } }. Un handler envoie le code 418 avec { teapot: true }. Qu'est-ce que le client voit ?",
    "options": [
      "{ teapot: true }",
      "418 avec un corps vide",
      "500",
      "Une charge utile en forme d'erreur selon le schéma par défaut (champ error appliqué)"
    ],
    "correctIndex": 3,
    "explanation": "Le schéma de réponse 'default' attrape les codes sans entrée spécifique, en appliquant son contrat (y compris les défauts) aux réponses d'erreur aussi.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "error-handling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "setSerializerCompiler est remplacé par data => JSON.stringify(data). Un handler renvoie { id: 1, secret: 's' } sous un schéma de réponse ne listant que id. Qu'est-ce qui est envoyé maintenant ?",
    "options": [
      "{ \"id\": 1, \"secret\": \"s\" } parce que le sérialiseur personnalisé ignore la liste blanche du schéma",
      "Toujours uniquement { id: 1 }",
      "Rien ; les compilateurs personnalisés cassent l'envoi",
      "Une erreur au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "Remplacer le compilateur de sérialiseur échange fast-json-stringify contre votre fonction globalement (ou par route), de sorte que la suppression basée sur le schéma ne se produit plus. C'est un compromis délibéré et fuyant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Vous installez un validatorCompiler basé sur Joi. Selon la documentation, en cas d'échec de validation, la fonction renvoyée doit faire quoi ?",
    "options": [
      "Lancer l'erreur Joi",
      "Renvoyer { error } (et { value } en cas de succès), ne jamais lancer, pour que les hooks async ne plantent pas sur des rejets non gérés",
      "Appeler elle-même reply.send()",
      "Renvoyer false"
    ],
    "correctIndex": 1,
    "explanation": "Les validateurs personnalisés synchrones suivent la convention { value, error } dans un try/catch. Lancer une erreur depuis ceux-ci, combiné à des hooks preValidation async, provoque des rejets non gérés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "async-handlers"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "fastify.route({ method: ['GET', 'POST'], url: '/items', handler }) est enregistré. Quelles requêtes atteignent le handler ?",
    "options": [
      "Uniquement GET",
      "Toutes les méthodes comme fastify.all()",
      "GET et POST ; DELETE retombe sur not-found",
      "Uniquement POST"
    ],
    "correctIndex": 2,
    "explanation": "Un method en tableau lie le même handler à chaque verbe listé. Les verbes non listés ne correspondent pas à cette route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "fastify.all('/ping', handler) est enregistré, puis PATCH /ping arrive. Que se passe-t-il ?",
    "options": [
      "404",
      "405 Method Not Allowed",
      "Seul OPTIONS reçoit une réponse automatique",
      "Le handler s'exécute ; all() couvre chaque méthode prise en charge, y compris PATCH"
    ],
    "correctIndex": 3,
    "explanation": "all() enregistre le handler pour l'ensemble complet des méthodes prises en charge, de sorte que PATCH l'atteint tout comme GET ou POST.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "fastify.get('/', { handler }, handler2) est appelé, en spécifiant le handler deux fois. Que se passe-t-il ?",
    "options": [
      "Fastify lance une erreur de handler en double à l'enregistrement",
      "handler2 l'emporte silencieusement",
      "Les deux handlers s'exécutent en séquence",
      "Le serveur ne démarre pas avec une erreur de routage seulement à la première requête"
    ],
    "correctIndex": 0,
    "explanation": "Fournir un handler à la fois dans l'objet d'options et dans le troisième argument du raccourci est rejeté immédiatement avec une erreur de handler en double.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Un plugin fait fastify.decorate('answer', 42). Un handler de route écrit comme une fonction fléchée tente de lire this.answer. Quel est le résultat ?",
    "options": [
      "42, parce que this est l'instance",
      "undefined/erreur, parce que les fonctions fléchées gardent this lexical au lieu de la liaison à l'instance",
      "La valeur du décorateur depuis le périmètre parent",
      "Le démarrage réussit toujours et journalise une fois"
    ],
    "correctIndex": 1,
    "explanation": "Fastify lie this à l'instance pour les handlers fonctions ; les fléchées ignorent cette liaison. Préférez les paramètres ou des handlers fonctions lorsque vous utilisez this.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Le plugin A (enregistré en premier) décore fastify.mongo. Le plugin B (enregistré ensuite, non encapsulé) utilise fastify.mongo dans ses routes. Le plugin C a été enregistré avant A et tente aussi fastify.mongo. Qu'est-ce qui diffère ?",
    "options": [
      "B et C fonctionnent tous deux à l'identique",
      "Aucun ne fonctionne sans fastify-plugin",
      "B fonctionne parce que les plugins se chargent séquentiellement dans l'ordre ; C échoue parce que A ne s'est pas encore chargé lorsque C s'exécute",
      "C fonctionne, B échoue"
    ],
    "correctIndex": 2,
    "explanation": "Le chargement séquentiel dans l'ordre d'enregistrement est ce qui fait de register(dbPlugin) puis register(routesUsingDb) le motif canonique. Les plugins antérieurs ne peuvent pas voir les décorations ultérieures.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Après await fastify.register(plugin), le code décore l'instance parente avec 'late'. Le plugin s'est déjà chargé. Où 'late' est-il visible ?",
    "options": [
      "Dans le périmètre du plugin aussi, parce que les objets sont partagés",
      "Nulle part ; decorate lance une erreur après await",
      "Uniquement dans les routes enregistrées ensuite dans le plugin",
      "Uniquement dans les périmètres parent/frères après ce point ; le contexte encapsulé du plugin chargé ne l'obtient pas rétroactivement"
    ],
    "correctIndex": 3,
    "explanation": "Attendre register finalise l'encapsulation : les mutations ultérieures du parent ne se reflètent pas dans le contexte du plugin déjà chargé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Un plugin avec le préfixe '/api' et l'option de route prefixTrailingSlash: 'no-slash' enregistre GET /. Quelle URL correspond ?",
    "options": [
      "/api sans barre oblique finale",
      "/api/ uniquement",
      "À la fois /api et /api/",
      "Aucune"
    ],
    "correctIndex": 0,
    "explanation": "prefixTrailingSlash: 'no-slash' enregistre uniquement le préfixe nu pour la route '/', en remplaçant le comportement par défaut 'both' qui correspond à /api et /api/.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Un schéma de requête est écrit en forme abrégée : querystring: { properties: { name: { type: 'string' } } } contre la forme complète avec required. GET /?name=ada passe. Qu'est-ce qui est vrai ?",
    "options": [
      "La forme abrégée est invalide et lance une erreur au démarrage",
      "Les deux formes se compilent ; l'abrégée liste simplement les schémas des paramètres sous properties",
      "Seule la forme complète autorise la coercition de type",
      "required ne fonctionne qu'en forme abrégée"
    ],
    "correctIndex": 1,
    "explanation": "Fastify accepte les schémas querystring/params abrégés qui listent les paramètres au niveau supérieur ou sous properties ; la forme complète d'objet-schéma ajoute required et d'autres mots-clés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Un schéma params déclare id: { type: 'integer' }. GET /users/42 atteint le handler. Qu'est-ce que req.params.id ?",
    "options": [
      "'42'",
      "undefined",
      "42 (nombre), converti pendant la validation",
      "Un tableau ['42']"
    ],
    "correctIndex": 2,
    "explanation": "La coercition Ajv convertit la chaîne '42' en l'entier 42 parce que le schéma le déclare, à l'image de l'exemple documenté sur params. Sans schéma, elle reste une chaîne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "fastify.register(plugin, (parent) => parent.settings) est utilisé, où un plugin antérieur enveloppé avec fastify-plugin a décoré settings = { hello: 'world' }. Quelles options le plugin reçoit-il ?",
    "options": [
      "{} objet vide",
      "Toute l'instance Fastify",
      "Le chargement du plugin échoue",
      "{ hello: 'world' }, évalué depuis l'instance parente au moment de l'enregistrement"
    ],
    "correctIndex": 3,
    "explanation": "register accepte une fonction d'options recevant la dernière instance externe, permettant à un plugin de consommer les décorations des plugins précédents selon l'ordre d'enregistrement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel est le bon ordre du cycle de vie d'une requête dans Fastify ?",
    "options": [
      "Routing, onRequest, preParsing, Parsing, preValidation, Validation, preHandler, handler, preSerialization, onSend, onResponse",
      "onRequest, Routing, Validation, preParsing, handler, onSend",
      "preHandler, preParsing, onRequest, handler, onResponse, onSend",
      "Routing, preHandler, Validation, preValidation, handler, onRequest"
    ],
    "correctIndex": 0,
    "explanation": "Après le routage et le logger d'instance, les hooks s'exécutent dans l'ordre onRequest, preParsing, parsing, preValidation, validation par schéma, preHandler, le handler, preSerialization, onSend, et enfin onResponse après l'envoi de la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Qu'est-ce que request.body dans un hook onRequest ?",
    "options": [
      "Le corps JSON analysé",
      "Toujours undefined, parce que l'analyse n'a pas encore eu lieu",
      "Un Buffer brut de la charge utile",
      "L'objet querystring"
    ],
    "correctIndex": 1,
    "explanation": "onRequest s'exécute avant preParsing et l'analyse, de sorte que request.body y vaut undefined. Lisez plutôt les en-têtes ou les flux bruts ; le corps analysé existe à partir de preValidation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que peut renvoyer un hook preParsing ou passer à son callback ?",
    "options": [
      "Un corps objet simple",
      "Un objet reply",
      "Un flux de charge utile de remplacement, qui doit être un flux",
      "undefined pour sauter l'analyse"
    ],
    "correctIndex": 2,
    "explanation": "preParsing reçoit le flux de charge utile et peut le remplacer par un autre flux (par exemple un décompresseur). La documentation conseille de définir receivedEncodedLength pour que les contrôles content-length restent corrects.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Où se situe la validation par schéma par rapport au hook preValidation ?",
    "options": [
      "La validation s'exécute avant preValidation",
      "La validation et preValidation sont la même phase",
      "preValidation ne s'exécute que lorsque la validation échoue",
      "preValidation s'exécute avant la phase Validation, de sorte qu'il peut muter le corps pour satisfaire le schéma"
    ],
    "correctIndex": 3,
    "explanation": "Le schéma du cycle de vie place preValidation avant Validation. C'est pourquoi un hook preValidation peut enrichir request.body (par exemple en injectant une clé générée) et faire passer la validation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Pourquoi preHandler est-il l'endroit documenté pour l'authentification au niveau route qui a besoin d'une entrée validée ?",
    "options": [
      "Il s'exécute après la validation, de sorte que les handlers et les hooks ultérieurs peuvent faire confiance aux formes de params, query et body",
      "Il s'exécute avant l'analyse, de sorte que les corps sont peu coûteux",
      "C'est le seul hook qui peut envoyer des réponses",
      "Il remplace le handler d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "preHandler s'exécute après la validation par schéma, en faisant un endroit sûr pour des contrôles d'authentification dépendant d'une entrée bien formée. preValidation convient aux besoins plus précoces comme l'injection de champs avant validation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quand le hook preSerialization est-il sauté ?",
    "options": [
      "Jamais ; il s'exécute toujours",
      "Lorsque la charge utile est une chaîne, un Buffer, un flux ou null",
      "Uniquement dans les handlers async",
      "Uniquement pour les réponses d'erreur"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization transforme les charges utiles objets avant sérialisation. Les charges utiles chaîne, Buffer, flux et null le contournent parce qu'elles sont envoyées largement telles quelles.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quels types de charge utile un hook onSend peut-il substituer ?",
    "options": [
      "Uniquement des objets simples",
      "N'importe quelle fonction",
      "String, Buffer, stream, ReadableStream, Response ou null",
      "Uniquement des objets et des tableaux"
    ],
    "correctIndex": 2,
    "explanation": "onSend voit la charge utile sérialisée et peut la remplacer par une chaîne, un Buffer, un flux ou null pour envoyer un corps vide. Renvoyer null omet l'en-tête content-length, contrairement à une chaîne vide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Que peut encore faire un hook onResponse après l'envoi de la réponse ?",
    "options": [
      "Envoyer une seconde réponse",
      "Redémarrer le handler",
      "Changer le code de statut",
      "Émettre des métriques ou des journaux ; il ne peut plus envoyer de données au client"
    ],
    "correctIndex": 3,
    "explanation": "onResponse se déclenche après la fin de la réponse sortante, de sorte qu'il convient aux statistiques et aux rapports externes. La réponse du socket est terminée ; reply.send() à cet endroit est trop tardif.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quand le hook onError s'exécute-t-il, et que doit-il éviter ?",
    "options": [
      "Avant le handler d'erreur personnalisé ; il sert à journaliser, ne doit pas modifier l'erreur, et appeler reply.send() y lance une erreur",
      "Après la réponse de setErrorHandler ; il peut réécrire la réponse",
      "Uniquement au démarrage du serveur",
      "Il remplace entièrement setErrorHandler"
    ],
    "correctIndex": 0,
    "explanation": "onError observe les erreurs avant que setErrorHandler ne les formate. La documentation prévient de ne pas l'utiliser pour changer l'erreur et note que reply.send() dedans lance une exception.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai du hook onTimeout ?",
    "options": [
      "Vous pouvez toujours envoyer une réponse dedans",
      "Il se déclenche lorsqu'une requête expire et que le socket a raccroché, de sorte qu'aucune donnée ne peut être envoyée au client",
      "Il remplace connectionTimeout",
      "Il s'exécute avant onRequest"
    ],
    "correctIndex": 1,
    "explanation": "onTimeout est un hook de surveillance pour les délais au niveau socket (connectionTimeout). Au moment où il s'exécute, la connexion a disparu, de sorte qu'il ne peut pas sauver la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Que signale le hook onRequestAbort, avec quelle réserve ?",
    "options": [
      "Une requête terminée ; toujours fiable",
      "Un arrêt du serveur ; toujours fiable",
      "Le client a fermé la connexion avant la fin du traitement ; la détection n'est pas totalement fiable",
      "Un échec de validation"
    ],
    "correctIndex": 2,
    "explanation": "onRequestAbort signale des déconnexions client probables en plein traitement. Fastify documente que la détection des abandons client est imparfaite, alors considérez-la comme un indice de nettoyage, pas une garantie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "À quelle position les hooks au niveau route s'exécutent-ils dans leur catégorie ?",
    "options": [
      "Toujours en premier",
      "Entremêlés au hasard",
      "Ils remplacent les hooks partagés",
      "Toujours en dernier, après les hooks partagés (instance/plugin) du même type"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks déclarés sur les options de route sont ajoutés après les hooks partagés pour cette phase. Un preHandler au niveau route s'exécute donc après les hooks preHandler globaux et encapsulés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Comment l'encapsulation affecte-t-elle les hooks ?",
    "options": [
      "Tous les hooks sauf onClose sont encapsulés ; un hook s'applique à son contexte et à ses descendants, et les hooks parents héritent vers le bas",
      "Les hooks ne sont jamais encapsulés",
      "Les hooks parents ne s'exécutent jamais dans les contextes enfants",
      "Les hooks ne s'appliquent qu'à l'instance racine"
    ],
    "correctIndex": 0,
    "explanation": "addHook() dans un périmètre de plugin affecte les routes de ce périmètre et des périmètres imbriqués. onClose est l'exception : il est global, les hooks des plugins enfants s'exécutant avant les parents.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quel ensemble constitue les hooks applicatifs (et non de requête) ?",
    "options": [
      "onRequest, preHandler, onSend",
      "onReady, onListen, onClose, preClose, onRoute, onRegister",
      "preSerialization, onError, onTimeout",
      "preParsing, onResponse, onRequestAbort"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks applicatifs se déclenchent autour du démarrage, du routage et de l'arrêt plutôt que des requêtes individuelles : onReady, onListen, onClose, preClose, onRoute et onRegister.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Quelle restriction s'applique dans les hooks onReady ?",
    "options": [
      "Ils ne peuvent pas être async",
      "Ils s'exécutent après la première requête",
      "Ils s'exécutent en série avant l'écoute et ne peuvent pas changer les routes ni ajouter de nouveaux hooks",
      "Ils reçoivent request et reply"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks onReady se terminent en série avant que le serveur accepte des connexions et ne doivent pas muter le routage. Réchauffer un cache à cet endroit est l'usage canonique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quand le hook onListen ne s'exécute-t-il PAS ?",
    "options": [
      "Pendant un listen() normal",
      "Uniquement dans les plugins",
      "Il s'exécute toujours au démarrage",
      "Lorsque le serveur est démarré via inject() ou ready() plutôt que listen()"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks onListen se déclenchent lorsque la socket commence à écouter. inject() et ready() n'ouvrent jamais cette socket, de sorte que les hooks sont sautés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Dans quel état le serveur se trouve-t-il lorsque les hooks onClose s'exécutent pendant close() ?",
    "options": [
      "Déjà arrêté d'écouter, requêtes en cours drainées, connexions fermées ; sûr de libérer les pools de base de données",
      "Acceptant toujours de nouvelles requêtes",
      "Pas encore démarré",
      "En attente de la première requête"
    ],
    "correctIndex": 0,
    "explanation": "close() arrête l'écoute et draine les connexions avant l'exécution des hooks onClose (plugins enfants d'abord). Cela fait d'onClose l'endroit sûr pour fermer pools et fichiers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "En quoi preClose diffère-t-il d'onClose ?",
    "options": [
      "preClose est identique mais plus tôt dans l'ordre d'enregistrement",
      "preClose s'exécute alors que le serveur ne s'est pas entièrement arrêté et que le travail en cours continue ; il sert à terminer des états comme les WebSockets ouverts qui bloqueraient close",
      "preClose ne s'exécute que sur les erreurs",
      "preClose remplace close()"
    ],
    "correctIndex": 1,
    "explanation": "preClose se déclenche alors que le serveur se ferme mais est encore actif (les nouvelles requêtes peuvent recevoir 503). Les plugins l'utilisent pour terminer de force sockets ou flux SSE afin que server.close() puisse se terminer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown",
      "websockets"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Que reçoit un hook onRoute ?",
    "options": [
      "request et reply",
      "Uniquement l'instance Fastify",
      "Un objet routeOptions avec method, url (y compris le préfixe), routePath (sans le préfixe), schema, et plus ; il peut muter les options comme l'ajout de hooks preSerialization",
      "Un callback done pour du travail async"
    ],
    "correctIndex": 2,
    "explanation": "onRoute est synchrone et encapsulé, se déclenchant à l'enregistrement de chaque route. Les auteurs de plugins l'utilisent pour introspecter ou augmenter les options de route, par exemple en ajoutant un hook de sérialisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quand onRegister se déclenche-t-il, et quand ne se déclenche-t-il pas ?",
    "options": [
      "Après le chargement de tous les plugins ; toujours",
      "À chaque requête",
      "Uniquement à close()",
      "Avant l'exécution du code d'un nouveau contexte d'encapsulation ; il n'est pas appelé pour les plugins enveloppés avec fastify-plugin parce qu'aucun nouveau contexte ne se forme"
    ],
    "correctIndex": 3,
    "explanation": "onRegister observe les nouveaux contextes (instance et options) pour que les plugins puissent préparer un état scopé, par exemple découper un tableau partagé par contexte. fastify-plugin le saute puisque l'encapsulation est contournée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Comment répondre tôt à une requête depuis un hook ?",
    "options": [
      "Appeler reply.send() et arrêter la chaîne (omettre done pour les callbacks ; pour les hooks async envoyer avant de renvoyer, ou renvoyer reply pour les envois différés)",
      "Lancer une erreur silencieuse spéciale",
      "Définir un en-tête et continuer",
      "Appeler manuellement le handler"
    ],
    "correctIndex": 0,
    "explanation": "Répondre depuis un hook termine le cycle de vie : les hooks callback répondent sans appeler done, les hooks async doivent envoyer avant de se résoudre, et les envois différés doivent renvoyer reply pour éviter une double exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Que voyons-nous si un hook mélange un callback done avec async/renvoi d'une promesse ?",
    "options": [
      "Rien ; les deux sont honorés",
      "La chaîne de hooks peut exécuter les handlers deux fois en raison d'une double invocation",
      "Le hook est ignoré",
      "Le démarrage échoue"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks async n'ont pas de paramètre done. Invoquer done quand même (ou renvoyer une promesse depuis un hook de style callback) perturbe le cycle de vie et peut exécuter le reste de la chaîne deux fois.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Comment un hook doit-il faire échouer une requête avec un code de statut choisi ?",
    "options": [
      "Renvoyer un nombre de statut",
      "Appeler reply.code(n) et continuer normalement",
      "Lancer (async) ou passer l'erreur à done() ; appeler d'abord reply.code(n) pour un code personnalisé",
      "Journaliser et renvoyer null"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs de hooks circulent automatiquement vers le handler d'erreur. Définir reply.code(400) avant done(new Error(...)) fait utiliser 400 par le handler d'erreur au lieu du 500 par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quel est le motif documenté pour qu'un hook passe des données traitées (comme l'utilisateur authentifié) aux handlers ?",
    "options": [
      "Muter request.body",
      "Le stocker dans un en-tête de réponse",
      "Le renvoyer depuis le hook",
      "Attacher une nouvelle propriété personnalisée comme request.authenticatedUser dans un hook, en gardant les propriétés centrales intactes (et la déclarer dans l'augmentation de module TypeScript)"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks injectent couramment de nouvelles propriétés sur l'objet request pour les handlers en aval. La documentation déconseille de muter les propriétés centrales et montre l'augmentation d'interface TypeScript correspondante.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "typescript"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Comment Fastify modélise-t-il les contextes de plugin via l'encapsulation ?",
    "options": [
      "register() crée un contexte enfant héritant de son parent (un DAG) ; les décorations circulent uniquement vers les descendants",
      "Chaque plugin partage une seule instance globale",
      "Les plugins s'exécutent dans des processus isolés",
      "L'encapsulation n'affecte que les routes, pas les décorations"
    ],
    "correctIndex": 0,
    "explanation": "Chaque register() crée une instance enfant encapsulée qui hérite des décorations, hooks et schémas des ancêtres. Les changements dans un enfant ne fuient jamais vers les parents ou les frères.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Si un plugin décore fastify.cache dans son périmètre, quel code peut accéder à fastify.cache ?",
    "options": [
      "L'instance parente et tous les frères",
      "Uniquement le contexte de ce plugin et ses descendants",
      "Chaque route de l'application",
      "Personne ; les décorations sont privées à la fonction plugin"
    ],
    "correctIndex": 1,
    "explanation": "Les décorations sont visibles vers le bas à travers l'arbre d'encapsulation. Les parents et les frères ne peuvent pas voir les décorations d'un enfant, sauf si le plugin utilise fastify-plugin pour briser l'encapsulation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Un parent décore un tableau ; un plugin enfant y pousse des éléments. Qu'observe le parent ?",
    "options": [
      "Une copie isolée ; les push sont invisibles",
      "Une erreur de démarrage",
      "La même référence de tableau ; les mutations sont visibles par le parent sauf si le contexte le découpe/copie (par exemple dans onRegister)",
      "Seules les chaînes sont partagées"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage partage les références d'objets entre contextes. La documentation montre un hook onRegister découpant le tableau par contexte pour obtenir une véritable isolation par contexte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelles métadonnées fastify-plugin peut-il porter (nom, dépendances, plage de versions), et pourquoi ?",
    "options": [
      "Rien ; il ne définit que skip-override",
      "Des préfixes de route pour ses routes",
      "Une chaîne de connexion à une base de données",
      "Un nom de plugin plus des dépendances déclarées et une plage de versions Fastify prise en charge, validés au chargement"
    ],
    "correctIndex": 3,
    "explanation": "Envelopper avec fastify-plugin permet à un plugin de déclarer son nom, les noms dont il dépend et les plages semver Fastify compatibles. Des dépendances manquantes échouent rapidement au démarrage plutôt qu'à la première requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Quel est l'équivalent manuel (déconseillé) de fastify-plugin ?",
    "options": [
      "plugin[Symbol.for('skip-override')] = true avant l'export",
      "fastify.skipEncapsulation = true",
      "Envelopper les routes dans un plugin",
      "Définir fp = true sur les options"
    ],
    "correctIndex": 0,
    "explanation": "Définir Symbol.for('skip-override') sur la fonction plugin indique à Fastify de sauter la création d'un nouveau contexte. La documentation recommande fastify-plugin parce qu'il gère aussi la compatibilité de versions et les évolutions futures.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Comment les dépendances de plugin sont-elles déclarées et appliquées ?",
    "options": [
      "Uniquement via l'ordre des require()",
      "Un plugin enveloppé avec fastify-plugin liste des noms de dépendances ; le chargement échoue si un plugin nommé n'a pas été enregistré",
      "Les dépendances ne sont que de la documentation",
      "Via les schémas de route"
    ],
    "correctIndex": 1,
    "explanation": "Les plugins nommés forment un graphe de dépendances : un plugin dépendant de 'db' doit se charger après un plugin enregistré avec ce nom, sinon le démarrage échoue au lieu d'échouer obscurément plus tard.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel est l'objectif principal de fastify.decorate() ?",
    "options": [
      "Ajouter des routes",
      "Formater la sortie JSON",
      "Attacher des valeurs ou services réutilisables (comme un client de base de données) aux instances encapsulées pour les partager entre handlers et plugins",
      "Remplacer la validation par schéma"
    ],
    "correctIndex": 2,
    "explanation": "decorate() transforme des services et utilitaires en propriétés d'instance disponibles partout où elles sont nécessaires dans le périmètre, en évitant les require répétés ou les singletons globaux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque decorate() réutilise un nom de propriété existant dans le même périmètre ?",
    "options": [
      "Il écrase silencieusement",
      "Il masque uniquement dans les enfants",
      "Il enregistre plutôt une route",
      "Fastify lance FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 3,
    "explanation": "Les décorations en double sont des erreurs, protégeant contre les collisions accidentelles entre plugins. Vérifiez d'abord avec hasDecorator() si l'idempotence compte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Que rapportent hasDecorator(name) et getDecorator(name) ?",
    "options": [
      "Si une décoration existe (y compris les héritées) et sa valeur courante dans ce contexte",
      "Uniquement les décorations du périmètre propre",
      "Les schémas de route",
      "Le nombre de hooks"
    ],
    "correctIndex": 0,
    "explanation": "hasDecorator reflète la vue encapsulée : les décorations héritées comptent comme présentes. getDecorator renvoie la valeur visible depuis le contexte appelant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Que ajoute decorateReply(), et où est-il utilisable ?",
    "options": [
      "Une nouvelle méthode HTTP",
      "Une méthode/propriété sur chaque objet reply dans le périmètre du décorateur (et ses descendants)",
      "Un en-tête de requête",
      "Un helper global sur Object.prototype"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply étend le prototype reply pour le périmètre, par exemple reply.ok(payload) envoyant une enveloppe standard. L'encapsulation limite la visibilité comme pour les autres décorations.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Que ajoute decorateRequest(), et quel est un usage typique ?",
    "options": [
      "Un helper reply",
      "Des options de socket",
      "Des propriétés sur les objets request dans le périmètre, par exemple un champ user rempli par un hook preHandler d'authentification",
      "Un compilateur de schéma"
    ],
    "correctIndex": 2,
    "explanation": "decorateRequest pré-déclare des propriétés de requête pour que les handlers puissent compter sur leur existence (généralement définies par des hooks). Les décorateurs request et reply obéissent tous deux à l'encapsulation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Comment se comporte une décoration basée sur un getter ?",
    "options": [
      "Elle est évaluée une fois au moment de decorate",
      "Elle ne peut jamais être lue",
      "Elle se transforme en route",
      "Le getter s'exécute à chaque accès avec l'instance comme this, de sorte qu'il reflète l'état décoré courant plutôt qu'une capture obsolète"
    ],
    "correctIndex": 3,
    "explanation": "Passer { getter() { ... } } définit une propriété dont le getter calcule à l'accès, lié à l'instance. Les dépendances entre décorations s'expriment couramment ainsi.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Pourquoi encapsuler un décorateur reply dans un plugin plutôt que décorer à la racine ?",
    "options": [
      "Les décorations racine sont visibles partout ; le périmètre limite le helper (et son nom) aux routes qui doivent l'utiliser et évite les collisions",
      "Les décorateurs reply ne peuvent pas être utilisés à la racine",
      "L'encapsulation rend les réponses plus rapides",
      "Les décorations reply racine cassent inject()"
    ],
    "correctIndex": 0,
    "explanation": "Scoper les décorations reply/request garde les API de plugin locales. Un helper nommé reply.sendData enregistré largement risque d'entrer en collision avec les attentes des plugins frères.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel logger Fastify utilise-t-il lorsque logger: true est passé ?",
    "options": [
      "console.log avec impression formatée",
      "Une instance pino intégrée émettant des lignes de journal JSON structurées",
      "Winston par défaut",
      "util.debuglog de Node"
    ],
    "correctIndex": 1,
    "explanation": "Fastify embarque pino comme logger ; logger: true en active un au niveau par défaut. Passez un objet d'options pour configurer niveau, sérialiseurs, masquage ou transports.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Où le logger enfant par requête est-il créé, et quelle liaison porte-t-il ?",
    "options": [
      "Dans onResponse, lié au code de statut",
      "Dans le handler, uniquement si l'utilisateur l'appelle",
      "Pendant la phase Instance Logger du cycle de vie, lié avec l'id de requête (et le niveau/sérialiseurs de la route)",
      "Au démarrage, partagé par toutes les requêtes"
    ],
    "correctIndex": 2,
    "explanation": "Fastify crée request.log comme un enfant pino tôt dans le cycle de vie avec la liaison d'id de requête, de sorte que chaque ligne de journal dans les hooks et handlers se corrèle à cette requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Comment les ids de requête peuvent-ils être contrôlés depuis la fabrique ?",
    "options": [
      "Ils ne le peuvent pas ; les ids sont uniquement des UUID aléatoires",
      "En décorant request.id",
      "Via un schéma de route",
      "requestIdHeader nomme un en-tête entrant à réutiliser comme id, et genReqId(request) peut générer des ids personnalisés"
    ],
    "correctIndex": 3,
    "explanation": "requestIdHeader (par exemple 'request-id') adopte un id fourni par le client, tandis que genReqId permet de créer des ids (compteurs, ids de traçage) de façon déterministe. Les deux apparaissent dans les journaux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Que supprime disableRequestLogging: true ?",
    "options": [
      "Les lignes de journal automatiques de requête entrante/terminée, tandis que les appels manuels req.log fonctionnent toujours",
      "Toute la sortie de journal, y compris les erreurs",
      "Uniquement les journaux d'erreur",
      "Le logger entièrement"
    ],
    "correctIndex": 0,
    "explanation": "disableRequestLogging désactive les lignes intégrées par requête de Fastify (utile à fort trafic ou lorsque onResponse fait des métriques personnalisées). Les journaux applicatifs via req.log continuent normalement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Comment garder les en-têtes d'autorisation hors des journaux ?",
    "options": [
      "En définissant logLevel: 'silent'",
      "Avec les chemins redact de pino dans les options du logger, par exemple redact: ['req.headers.authorization']",
      "En supprimant les en-têtes dans un schéma",
      "Le masquage est impossible"
    ],
    "correctIndex": 1,
    "explanation": "Les options du logger acceptent les chemins redact de pino ; la sortie du sérialiseur affiche alors '[Redacted]'. Masquez tokens et secrets avant de sérialiser les objets de requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Que personnalisent les sérialiseurs pino dans la journalisation Fastify ?",
    "options": [
      "Les codes de statut HTTP",
      "La correspondance des routes",
      "Comment des objets comme req, res et err sont rendus dans chaque ligne de journal",
      "La compilation des schémas"
    ],
    "correctIndex": 2,
    "explanation": "Les sérialiseurs façonnent les champs req/res/err que Fastify journalise par défaut. Des sérialiseurs personnalisés peuvent rogner les en-têtes ou n'inclure que les champs choisis pour contrôler volume et sensibilité.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Comment imprimer les journaux en format lisible en développement avec Fastify ?",
    "options": [
      "C'est intégré aux défauts de production",
      "Définir NODE_ENV=pretty",
      "Utiliser console.log au lieu de req.log",
      "Passer des options de transport pino comme logger: { transport: { target: 'pino-pretty' } } uniquement en développement"
    ],
    "correctIndex": 3,
    "explanation": "Le logger de Fastify étant pino, ses options circulent, y compris les transports. Les transports formatés coûtent en débit, de sorte que la production envoie du JSON brut à un collecteur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quels parseurs de corps Fastify fournit-il par défaut ?",
    "options": [
      "application/json et text/plain nativement ; les autres types nécessitent un parseur personnalisé ou renvoient 415",
      "JSON, XML, YAML et les corps de formulaire tous intégrés",
      "Uniquement JSON",
      "Aucun parseur ; les handlers lisent request.raw"
    ],
    "correctIndex": 0,
    "explanation": "Le cœur de Fastify analyse application/json (optimisé) et text/plain (chaîne). Tout le reste, comme XML ou les corps de formulaire, nécessite addContentTypeParser ou un plugin, sinon les requêtes échouent avec 415.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Comment un parseur de type de contenu personnalisé est-il enregistré ?",
    "options": [
      "fastify.setBodyParser(type, fn)",
      "fastify.addContentTypeParser(type, [options], parserFn) où parserFn est callback ou async (req, payload)",
      "En décorant request.body",
      "Uniquement via une clé de contenu d'un schéma de route"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser relie un type de contenu à une fonction parseur. Des options comme parseAs ('string' | 'buffer') et bodyLimit contrôlent comment la charge utile atteint votre fonction.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Quand un parseur personnalisé doit-il utiliser parseAs: 'buffer' ?",
    "options": [
      "Pour les corps JSON",
      "Jamais ; les buffers ne sont pas pris en charge",
      "Lorsque le handler a besoin des octets bruts, par exemple les téléversements binaires, les signatures ou les charges utiles octet-stream",
      "Uniquement pour text/plain"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' remet à votre parseur un Buffer de la charge utile complète pour les sommes de contrôle, la décompression ou les formats binaires. parseAs: 'string' convient aux formats texte que vous décodez ensuite vous-même.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Que fait respecter l'option bodyLimit sur addContentTypeParser (ou une route/un serveur) ?",
    "options": [
      "La taille de la réponse",
      "La longueur du querystring",
      "La rétention des journaux",
      "Le maximum d'octets de charge utile que le parseur acceptera ; les corps plus volumineux sont rejetés (413)"
    ],
    "correctIndex": 3,
    "explanation": "Chaque parseur reçoit un plafond en octets (par défaut le bodyLimit du serveur). Les flux de remplacement preParsing sont aussi contrôlés par rapport à lui via la comptabilité receivedEncodedLength.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Que se passe-t-il si vous faites addContentTypeParser pour un type déjà enregistré comme application/json ?",
    "options": [
      "Il lance une erreur ; retirez d'abord le parseur existant avec removeContentTypeParser() si vous devez vraiment le remplacer",
      "Il remplace silencieusement le parseur",
      "Les schémas cessent de fonctionner",
      "La route doit aussi le déclarer"
    ],
    "correctIndex": 0,
    "explanation": "L'enregistrement d'un parseur en double lève FST_ERR_CTP_ALREADY_PRESENT. Remplacer un parseur intégré signifie le retirer explicitement, puis ajouter le vôtre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Que change trustProxy: true sur Fastify() ?",
    "options": [
      "Active HTTPS automatiquement",
      "Rend request.ip (et protocol) attentifs aux en-têtes X-Forwarded-* des proxies",
      "Fait confiance à tous les certificats",
      "Désactive la validation des en-têtes"
    ],
    "correctIndex": 1,
    "explanation": "Derrière un proxy, trustProxy fait dériver request.ip des en-têtes de transfert plutôt que de l'adresse du socket. Activez-le uniquement lorsqu'un proxy de confiance définit ces en-têtes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Pour un POST valide, des hooks poussent des étiquettes dans un tableau : onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse. Dans quel ordre le tableau se termine-t-il ?",
    "options": [
      "preParsing, onRequest, preHandler, preValidation, handler, onSend, preSerialization, onResponse",
      "onRequest, preHandler, preValidation, preParsing, handler, onResponse, onSend, preSerialization",
      "onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse",
      "handler d'abord, les hooks ensuite"
    ],
    "correctIndex": 2,
    "explanation": "C'est l'ordre du cycle de vie avec la validation par schéma (aucune étiquette de hook) entre preValidation et preHandler. onResponse s'exécute en dernier, après l'envoi de la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Un POST a un corps invalide (champ requis manquant). Quels handlers/hooks s'exécutent avant la réponse 400 ?",
    "options": [
      "handler et preHandler s'exécutent, puis la validation à l'intérieur du handler",
      "Rien ne s'exécute ; la validation est en premier",
      "Seul onResponse s'exécute",
      "onRequest, preParsing et preValidation s'exécutent ; la validation échoue, donc preHandler et le handler ne s'exécutent jamais"
    ],
    "correctIndex": 3,
    "explanation": "La validation se situe entre preValidation et preHandler dans le cycle de vie. Un échec court-circuite vers le gestionnaire d'erreurs avec un 400 avant l'exécution de preHandler ou du handler utilisateur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Un hook callback onRequest appelle reply.code(401).send({ error: 'no' }) et n'appelle jamais done(). Que devient-il des hooks restants et du handler ?",
    "options": [
      "La chaîne s'arrête ; le 401 est la réponse et parsing/preHandler/handler ne s'exécutent jamais",
      "Ils s'exécutent quand même et reply.send lève une erreur",
      "Fastify attend indéfiniment",
      "Le handler s'exécute avec un corps vide"
    ],
    "correctIndex": 0,
    "explanation": "Répondre depuis un hook callback sans invoquer done() arrête le cycle de vie. Les gardes d'authentification dans onRequest utilisent exactement ce motif pour rejeter tôt, avant le parsing.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Un preHandler async programme setTimeout(() => reply.send({ from: 'hook' }), 10) et ne retourne rien. Qu'est-ce qui ne va pas, et quel est le correctif ?",
    "options": [
      "Rien ; les envois différés fonctionnent toujours",
      "L'exécution continue dans le handler et peut double-envoyer (FST_ERR_REP_ALREADY_SENT) ; correctif : retourner reply depuis le hook",
      "Le hook doit devenir une route",
      "Définir reply.code avant le timeout"
    ],
    "correctIndex": 1,
    "explanation": "Le hook async se résout immédiatement, donc le cycle de vie continue. Retourner reply signale à Fastify d'attendre un envoi qui a lieu hors de la chaîne de promesses.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Un schéma de corps exige importantKey. Un hook preValidation définit request.body = { ...request.body, importantKey: 'generated' }. Le client a omis importantKey. Que se passe-t-il ?",
    "options": [
      "400, car la validation s'est déjà exécutée",
      "500, car les corps sont immuables",
      "La validation réussit, car preValidation s'exécute avant la phase de validation",
      "Le hook lève FST_ERR_HOOK_INVALID_HANDLER"
    ],
    "correctIndex": 2,
    "explanation": "preValidation peut légalement enrichir le corps parsé avant qu'Ajv ne le vérifie. Faire le même enrichissement dans preHandler serait trop tard : la validation aurait déjà échoué avec un 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Un hook preParsing décompresse du gzip : return zlib.createGunzip() alimenté par le flux payload, et définit receivedEncodedLength. Qu'est-ce que le parseur JSON reçoit ensuite ?",
    "options": [
      "Les octets compressés inchangés",
      "Un objet construit par le hook",
      "Rien ; retourner un flux saute le parsing et renvoie 415",
      "Le flux décompressé, que le parseur de type de contenu consomme comme corps"
    ],
    "correctIndex": 3,
    "explanation": "preParsing remplace le flux payload avant le parsing. La décompression, le déchiffrement et les transformations de flux similaires ont leur place ici, avec receivedEncodedLength maintenu en synchronisation pour les contrôles de taille.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Un hook async preSerialization retourne { wrapped: payload }. Le handler envoie { id: 1 } sans schéma de réponse. Quel JSON le client reçoit-il ?",
    "options": [
      "{ wrapped: { id: 1 } }",
      "{ id: 1 }",
      "Une erreur, les hooks ne peuvent pas modifier les payloads",
      "{ wrapped: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization peut remplacer le payload avant la sérialisation. L'enveloppe d'emballage et la suppression de champs se font ici, à condition qu'un schéma de réponse (s'il y en a un) soit d'accord avec la nouvelle forme.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Le même hook preSerialization d'emballage existe, mais un handler fait reply.send('plain text'). Qu'est-ce que le client reçoit ?",
    "options": [
      "{ wrapped: 'plain text' }",
      "'plain text' inchangé ; preSerialization n'est pas appelé pour les payloads chaîne",
      "Une erreur 500",
      "Toujours du JSON entre guillemets '\"plain text\"'"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization est ignoré pour les chaînes, les Buffers, les flux et null. Utilisez plutôt onSend lorsque vous devez transformer des payloads chaîne déjà sérialisés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Un hook onSend retourne payload.replace('cat', 'dog') pour une réponse texte 'the cat sat'. Quel corps est envoyé ?",
    "options": [
      "'the cat sat' inchangé",
      "Une erreur : onSend ne peut pas retourner de chaînes",
      "'the dog sat'",
      "La forme d'objet JSON"
    ],
    "correctIndex": 2,
    "explanation": "onSend reçoit la chaîne sérialisée pour les payloads texte et peut retourner une chaîne de remplacement. Cela fait d'onSend la bonne phase pour les transformations de texte de dernière minute et les marqueurs de compression.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Un hook onSend définit reply.code(304) et retourne null comme nouveau payload. Qu'observe le client ?",
    "options": [
      "304 avec le corps d'origine",
      "200 avec le texte 'null'",
      "Une erreur de hook",
      "304 avec un corps vide et aucun en-tête content-length défini à partir du payload"
    ],
    "correctIndex": 3,
    "explanation": "Retourner null efface le payload ; Fastify omet alors content-length (contrairement au retour de '' qui définit content-length: 0). Combiné au code 304, c'est le motif de réponse conditionnelle documenté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Un hook onResponse tente reply.send({ late: true }) pour ajouter des métriques au corps. Que se passe-t-il ?",
    "options": [
      "Rien n'est envoyé ; la réponse est déjà partie, donc les envois ultérieurs sont ignorés/lèvent des erreurs already-sent",
      "Le corps gagne un champ late",
      "Le client reçoit une seconde réponse",
      "Fastify met en tampon jusqu'à la fin d'onResponse"
    ],
    "correctIndex": 0,
    "explanation": "onResponse s'exécute après l'envoi ; il sert aux effets de bord tels que l'émission de métriques. Modifier la réponse à cet endroit est impossible par conception.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Il existe à la fois un hook onError (journalisation uniquement) et un setErrorHandler personnalisé. Un handler lève une erreur codée 400. Qu'est-ce qui s'exécute, dans quel ordre ?",
    "options": [
      "setErrorHandler d'abord, puis onError",
      "onError journalise d'abord, puis setErrorHandler produit la réponse",
      "Seul onError s'exécute",
      "Ni l'un ni l'autre ; le handler par défaut gagne toujours"
    ],
    "correctIndex": 1,
    "explanation": "onError est un hook d'observabilité exécuté avant le gestionnaire d'erreurs (personnalisé). Comme il ne doit ni envoyer ni muter, le gestionnaire d'erreurs reste seul responsable de la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Un hook onError appelle reply.send({ handled: true }) dans l'intention de répondre lui-même à l'erreur. Que fait Fastify ?",
    "options": [
      "Il envoie { handled: true } et saute le gestionnaire d'erreurs",
      "Il journalise un avertissement et continue",
      "Il lève une exception ; onError n'est pas fait pour envoyer des réponses (utilisez plutôt setErrorHandler)",
      "Il convertit l'envoi en réponse d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "La documentation indique qu'appeler reply.send dans onError lève une erreur. Le formatage des erreurs appartient à setErrorHandler (ou à un errorHandler de route), onError étant réservé à la journalisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Un preHandler fait reply.code(403) ; done(new Error('forbidden zone')). Quel statut le client reçoit-il ?",
    "options": [
      "500, le statut par défaut pour les erreurs levées",
      "401 automatiquement",
      "200 avec un corps vide",
      "403, car reply.code défini avant done(error) est utilisé par la gestion d'erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Passer une erreur à done la route via la gestion d'erreurs de reply, en honorant un statut précédemment défini avec reply.code(). Pour les hooks async, lever l'erreur après avoir défini le code obtient le même résultat.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Un preHandler global pousse 'global', et les options de route définissent preHandler qui pousse 'route'. Pour cette route, quel ordre observe-t-on ?",
    "options": [
      "global, route (les hooks au niveau route s'exécutent en dernier dans leur catégorie)",
      "route, global",
      "Seule route s'exécute",
      "L'ordre se fait selon le moment d'enregistrement des deux"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks au niveau route sont toujours exécutés en dernier dans leur catégorie, après les hooks partagés d'instance/plugin. La journalisation globale onRequest précède donc les gardes spécifiques à la route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Un preHandler d'authentification est ajouté dans un plugin enregistré avec le préfixe /admin. Une route racine /public n'a pas ce hook dans sa portée. Que se passe-t-il sur les requêtes à chacune ?",
    "options": [
      "Les deux sont protégées",
      "Seules les routes /admin exécutent le hook d'authentification ; /public n'est pas affectée car les hooks sont encapsulés",
      "Aucune n'exécute le hook",
      "/public l'exécute car les hooks sont globaux"
    ],
    "correctIndex": 1,
    "explanation": "addHook dans un contexte encapsulé s'applique aux routes de ce contexte (et à ses descendants). Les routes sœurs/racine hors du contexte n'héritent pas de la garde.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Il existe un hook racine onRequest de journalisation, et des routes vivent dans un plugin enfant. Les routes enfants déclenchent-elles le hook racine ?",
    "options": [
      "Non ; les contextes enfants n'exécutent que leurs propres hooks",
      "Uniquement si le plugin est enveloppé par fp",
      "Oui ; les hooks parents sont hérités dans les contextes descendants",
      "Uniquement pour onClose"
    ],
    "correctIndex": 2,
    "explanation": "L'encapsulation hérite vers le bas : les hooks enregistrés dans un ancêtre s'appliquent aux routes descendantes, sauf si les contextes sont délibérément isolés. L'inverse (les hooks enfants affectant les parents) n'arrive jamais.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Un plugin db et la racine enregistrent tous deux des hooks onClose qui poussent des étiquettes. Au close(), dans quel ordre s'exécutent-ils ?",
    "options": [
      "racine, puis le plugin db",
      "L'ordre d'enregistrement dans toute l'application",
      "Seul le hook racine s'exécute",
      "Le plugin db (enfant) d'abord, puis la racine ; les hooks onClose des plugins enfants s'exécutent avant les parents"
    ],
    "correctIndex": 3,
    "explanation": "onClose est l'exception non encapsulée avec un ordre inverse des contextes : les enfants nettoient avant les parents, donc le pool db se ferme avant le démontage au niveau racine qui pourrait encore y faire référence.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Des connexions WebSocket ouvertes maintiendraient server.close() en attente. Quel hook sert à les terminer pendant l'arrêt ?",
    "options": [
      "preClose, en fermant explicitement les connexions WebSocket actives pour que close() puisse se terminer",
      "onResponse",
      "onReady",
      "preSerialization"
    ],
    "correctIndex": 0,
    "explanation": "preClose s'exécute pendant la fermeture en cours, avant l'arrêt complet du serveur. Le motif documenté itère les sockets actifs et les ferme (par ex. code 1001) pour que la fermeture HTTP puisse se terminer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown",
      "websockets"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Un hook onRoute ajoute un wrapper preSerialization à routeOptions.preSerialization pour chaque route dans la portée. Quel est l'effet ?",
    "options": [
      "Il lève une erreur ; les options de route sont en lecture seule",
      "Chaque route enregistrée ensuite dans la portée reçoit le hook preSerialization supplémentaire (les hooks existants sont conservés via spread)",
      "Seules les routes enregistrées avant le hook changent",
      "Il remplace tous les handlers de route"
    ],
    "correctIndex": 1,
    "explanation": "onRoute reçoit l'objet d'options sur le point d'être enregistré et peut le muter. Étaler tout tableau preSerialization existant et y ajouter le vôtre superpose le comportement sans écraser les hooks au niveau route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "La racine décore data = []. Un hook onRegister fait instance.data = instance.data.slice() pour chaque nouveau contexte. Un enfant pousse 'hello'. Que contient le tableau de la racine après le démarrage ?",
    "options": [
      "['hello']",
      "['hello', 'world']",
      "[] ; chaque contexte a reçu sa propre copie découpée, donc les pushes de l'enfant n'atteignent pas le tableau parent",
      "Une erreur au démarrage"
    ],
    "correctIndex": 2,
    "explanation": "Sans le slice, les contextes partagent une seule référence de tableau et les pushes fuient vers le haut. Tranchez dans onRegister pour rompre la référence par contexte, le contournement d'encapsulation documenté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Dans un plugin, fastify.decorate('secret', 1) s'exécute. Un handler racine lit ensuite fastify.secret. Quel est le résultat ?",
    "options": [
      "1",
      "Une erreur au démarrage",
      "L'instance racine lève FST_ERR_DEC_NOT_FOUND à la lecture",
      "undefined ; la décoration est encapsulée dans la portée du plugin et ses descendants"
    ],
    "correctIndex": 3,
    "explanation": "Les lectures de propriétés simples retournent undefined pour les décorations qui n'existent que dans les portées enfants. Seuls les plugins enveloppés par fp (non encapsulés) exposent leurs décorations aux parents.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Le plugin A décore fastify.shared = 'a' (sans fp). Le handler du plugin B, frère, lit fastify.shared. Que se passe-t-il ?",
    "options": [
      "undefined ; les contextes frères sont isolés des décorations les uns des autres",
      "'a', car les frères partagent le prototype parent",
      "Le démarrage échoue avec une erreur de dépendance",
      "'a' après le chargement de A en premier"
    ],
    "correctIndex": 0,
    "explanation": "Les contextes frères héritent de leur parent commun, pas les uns des autres. Le partage entre plugins exige une décoration d'un ancêtre partagé ou fastify-plugin, pas l'ordre de chargement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Un plugin connecteur db enveloppé avec fastify-plugin décore fastify.db. Un plugin de routes enregistré ensuite utilise fastify.db. Que se passe-t-il ?",
    "options": [
      "undefined, car l'encapsulation masque toujours les décorations",
      "Cela fonctionne ; fp brise l'encapsulation donc db est visible dans le parent et dans les contextes frères ultérieurs",
      "Le démarrage échoue car les plugins fp ne peuvent pas décorer",
      "Cela ne fonctionne que si les routes s'enregistrent en premier"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin définit skip-override, donc ses décorations atterrissent sur l'instance parente où les plugins et routes chargés ensuite les lisent. L'ordre de chargement compte toujours.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Deux plugins de portée racine appellent tous deux fastify.decorate('config', ...) pendant le chargement (tous deux enveloppés par fp). Que se passe-t-il au démarrage ?",
    "options": [
      "Le second gagne silencieusement",
      "Les routes voient un tableau des deux valeurs",
      "Le démarrage échoue avec FST_ERR_DEC_ALREADY_PRESENT pour 'config'",
      "Rien avant la première requête"
    ],
    "correctIndex": 2,
    "explanation": "Décorer le même nom deux fois dans une même portée est une erreur dure signalée pendant le chargement des plugins (callback ready/listen ou rejet awaité). Elle détecte tôt les collisions d'espace de noms.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Un parent décore 'settings'. Dans un plugin enfant, fastify.hasDecorator('settings') s'exécute. Que retourne-t-il, et que retourne le parent pour une décoration propre à l'enfant ?",
    "options": [
      "Enfant : false ; parent pour une décoration enfant-seulement : true",
      "Les deux true toujours",
      "Les deux false",
      "Enfant : true (hérité) ; parent pour une décoration enfant-seulement : false"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator respecte l'héritage d'encapsulation : les descendants voient les décorations des ancêtres, mais les ancêtres ne voient jamais celles propres aux descendants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "decorateReply('ok', function (data) { return this.code(200).send({ data }) }) s'exécute à la racine. Un handler appelle reply.ok(5). Qu'est-ce qui est envoyé ?",
    "options": [
      "200 avec { data: 5 }",
      "Une erreur : reply.ok n'est pas une fonction",
      "201 avec 5",
      "Un corps undefined"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply attache la fonction aux objets reply dans la portée, avec this lié à la reply. reply.ok(5) se comporte donc comme reply.code(200).send({ data: 5 }).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "decorateRequest('user', null) s'exécute à la racine. Un preHandler d'authentification définit request.user = { id: 9 }. Le handler lit req.user.id. Qu'obtient-il ?",
    "options": [
      "null ; la décoration de requête est en lecture seule",
      "9 ; pré-déclarer la propriété permet aux hooks de la remplir pour les handlers dans la portée",
      "Une erreur à l'affectation",
      "undefined toujours"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest pré-déclare la propriété (souvent avec une valeur par défaut null) pour que les handlers et TypeScript sachent qu'elle existe, tandis que les hooks remplissent la vraie valeur par requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "fastify.decorate('answer', { getter() { return this.base + 1 } }) s'exécute, puis fastify.decorate('base', 41). Un handler lit fastify.answer. Qu'obtient-il ?",
    "options": [
      "Le démarrage lève une erreur car base n'existait pas au moment de decorate",
      "undefined pour toujours",
      "42 ; le getter s'évalue paresseusement à l'accès avec this comme instance",
      "41"
    ],
    "correctIndex": 2,
    "explanation": "Les décorations getter diffèrent l'évaluation au moment de l'accès, en liant this à l'instance. C'est pourquoi des décorations dépendantes peuvent être déclarées avant que leurs dépendances existent comme valeurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Un handler appelle req.log.info({ userId: 9 }, 'login'). Avec le logger activé, qu'est-ce qui apparaît dans la ligne de journal structurée ?",
    "options": [
      "Juste le texte 'login'",
      "Seulement le userId, aucun message",
      "Rien ; req.log n'a pas info",
      "Une ligne JSON contenant userId: 9, le message 'login', la liaison d'identifiant de requête et le niveau info"
    ],
    "correctIndex": 3,
    "explanation": "pino fusionne l'argument objet comme champs structurés à côté de msg, level, time et des liaisons du logger enfant (reqId). C'est cette structure que les pipelines de journaux indexent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "genReqId: () => 'test-1' et une requête arrive. Quel identifiant portent ses lignes de journal ?",
    "options": [
      "'test-1' pour chaque requête générée",
      "Un UUID aléatoire",
      "Le port distant du socket",
      "Aucun identifiant n'est lié"
    ],
    "correctIndex": 0,
    "explanation": "genReqId remplace la génération d'identifiants, donc des identifiants déterministes (pratiques dans les tests) apparaissent dans les liaisons de request.log et la corrélation de réponse. Sans cette option, Fastify génère lui-même les identifiants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Avec disableRequestLogging: true, un handler journalise req.log.warn('careful') et se termine normalement. Quelles lignes automatiques manquent ?",
    "options": [
      "Toutes les lignes, y compris le warn",
      "Les lignes de requête entrante et de complétion ; le warn manuel journalise toujours",
      "Seules les lignes d'erreur",
      "Aucune ; l'option ne fait rien"
    ],
    "correctIndex": 1,
    "explanation": "L'option désactive uniquement la journalisation intégrée par requête de Fastify. Les journaux manuels via request.log ou fastify.log sont une sortie applicative et continuent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Les options du logger incluent redact: ['req.headers.authorization']. Une requête avec Authorization: Bearer abc est journalisée. Qu'est-ce qui s'affiche pour cet en-tête ?",
    "options": [
      "'Bearer abc'",
      "L'en-tête est supprimé de la requête",
      "'[Redacted]'",
      "Le démarrage échoue si le chemin est faux"
    ],
    "correctIndex": 2,
    "explanation": "La rédaction pino censure les chemins listés dans les objets sérialisés, en remplaçant les valeurs par '[Redacted]'. Elle protège les identifiants tout en gardant une forme de journal utile.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Un sérialiseur req personnalisé ne retourne que { method: req.method, url: req.url }. Que contiennent les lignes de journal de requête par défaut pour req ?",
    "options": [
      "L'objet de requête Node brut complet",
      "Aucun champ req du tout",
      "Une erreur au démarrage",
      "Seulement method et url, selon le sérialiseur personnalisé"
    ],
    "correctIndex": 3,
    "explanation": "Les sérialiseurs décident comment req/res/err sont rendus. Les élaguer réduit le volume de journaux et évite de fuir des en-têtes, au prix d'un contexte de débogage que vous avez choisi d'abandonner.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Un plugin est enregistré avec logSerializers: { user: (v) => 'user:' + v.name }. Les routes à l'intérieur journalisent req.log.info({ user: { name: 'Ada' } }). Qu'est-ce qui est rendu pour user là-bas contre à la racine ?",
    "options": [
      "Les routes du plugin rendent 'user:Ada' ; les routes racine gardent le rendu par défaut",
      "Les deux utilisent le sérialiseur par défaut",
      "Les routes racine utilisent aussi le sérialiseur du plugin",
      "Le démarrage échoue"
    ],
    "correctIndex": 0,
    "explanation": "logSerializers sur register()/options de route limite les remplacements de sérialiseur à ce contexte et ses descendants, à l'image de la portée de logLevel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "encapsulation"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => YAML.parse(body)) est enregistré et un corps YAML 'name: ada' est envoyé en POST. Qu'est-ce que req.body ?",
    "options": [
      "La chaîne brute 'name: ada'",
      "{ name: 'ada' }, la valeur de retour du parseur",
      "undefined",
      "Une erreur 415"
    ],
    "correctIndex": 1,
    "explanation": "Les parseurs async retournent la valeur parsée qui devient request.body. Mélanger le style callback (done(err, value)) et le style async dans un seul parseur est une erreur courante.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Aucun parseur XML n'est enregistré. Un POST avec Content-Type: application/xml arrive. Quelle réponse est envoyée ?",
    "options": [
      "200 avec un corps vide",
      "400 erreur de validation",
      "415 Unsupported Media Type (FST_ERR_CTP_UNSUPPORTED_MEDIA_TYPE)",
      "Le handler s'exécute avec body undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les types de contenu inconnus sont rejetés par la couche de parseurs avant la validation ou les hooks au-delà de preParsing. Enregistrez un parseur (ou un plugin) pour XML pour l'accepter.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Un POST avec Content-Type: text/plain et corps 'hello' atteint un handler (sans parseurs personnalisés). Qu'est-ce que req.body ?",
    "options": [
      "{ hello: true }",
      "Un Buffer",
      "undefined",
      "La chaîne 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "text/plain est parsé nativement en corps chaîne. Les schémas de validation pour les corps texte décrivent une chaîne lorsqu'ils correspondent via le map de contenu ou un schéma chaîne simple.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Un POST envoie Content-Type: application/json avec content-length 0. Qu'est-ce que req.body dans le handler ?",
    "options": [
      "Un objet vide {} ; Fastify traite les corps JSON vides comme {}",
      "Une erreur de parsing 400 est levée",
      "undefined",
      "La chaîne ''"
    ],
    "correctIndex": 0,
    "explanation": "Le parseur JSON traite spécialement les payloads vides en {} pour que les handlers puissent déstructurer en sécurité. Un corps uniquement en espaces, en revanche, est du JSON invalide et provoque une erreur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Le code appelle addContentTypeParser('application/json', ...) sans d'abord retirer le parseur intégré. Que se passe-t-il, et quelle est la séquence de remplacement prise en charge ?",
    "options": [
      "Il remplace silencieusement",
      "Il lève FST_ERR_CTP_ALREADY_PRESENT ; faites d'abord removeContentTypeParser('application/json'), puis ajoutez le vôtre",
      "Le démarrage réussit mais le parsing JSON est désactivé",
      "Le schéma doit s'y inscrire"
    ],
    "correctIndex": 1,
    "explanation": "Les parseurs intégrés sont enregistrés comme les autres, donc les doublons lèvent une erreur. Le retrait puis l'ajout explicites sont le moyen documenté d'échanger le comportement de parsing JSON (par ex. des revivers personnalisés).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Un parseur pour application/octet-stream utilise parseAs: 'buffer'. Un payload de 4 octets arrive. Dans la fonction parseur, à quoi ressemble l'argument payload ?",
    "options": [
      "Une chaîne des octets",
      "Un objet parsé comme JSON",
      "Un Buffer de longueur 4 que le parseur peut inspecter ou retourner comme corps",
      "Un morceau de flux lisible"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' matérialise le payload entier comme un Buffer avant de le remettre au parseur. Il convient aux formats binaires et aux contrôles de signature où les flux compliqueraient le comptage de longueur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Un hook preParsing retourne un flux transformé mais ne met jamais à jour receivedEncodedLength, et le client a envoyé content-length 100 tandis que le nouveau flux donne 60 octets. Quel est le risque documenté ?",
    "options": [
      "Rien ; les longueurs sont ignorées après preParsing",
      "Le handler reçoit le flux d'origine",
      "Le démarrage échoue",
      "La comptabilisation de taille/longueur du parseur ne correspond plus aux attentes de content-length ; la documentation dit d'attacher et de mettre à jour receivedEncodedLength sur le flux retourné"
    ],
    "correctIndex": 3,
    "explanation": "Fastify utilise receivedEncodedLength pour rapprocher les octets du flux de la longueur de contenu déclarée pour les contrôles bodyLimit. Les flux de remplacement doivent porter et mettre à jour cette propriété par morceau.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "trustProxy: true est défini, et une requête arrive avec X-Forwarded-For: 1.2.3.4, 5.6.7.8 via un proxy de confiance. Qu'est-ce que req.ip ?",
    "options": [
      "1.2.3.4 (le client d'origine dans la chaîne de redirection)",
      "5.6.7.8 (le dernier saut)",
      "Toujours l'adresse distante du socket",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Avec trustProxy, Fastify lit la chaîne de redirection et rapporte l'IP du client. L'activer sans proxy de confiance permet aux clients d'usurper leur ip avec des en-têtes fabriqués.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "rewriteUrl: (req, url) => url.replace(/^\\/api/, '') est configuré, et GET /api/users arrive pour la route /users. Que se passe-t-il ?",
    "options": [
      "404 ; rewriteUrl ne s'applique qu'aux journaux",
      "Le routage utilise l'url réécrite, donc /users correspond",
      "Le handler voit req.url réécrite mais le routage utilise l'originale",
      "Le démarrage lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl transforme l'URL avant la correspondance de route (un moyen courant de retirer un préfixe de passerelle). Elle s'exécute tôt par requête, avant que find-my-way ne consulte l'arbre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Les customOptions ajv de la fabrique définissent coerceTypes: false. Un corps JSON { count: '5' } rencontre le schéma count: { type: 'integer' }. Que se passe-t-il ?",
    "options": [
      "Le handler reçoit count comme le nombre 5",
      "Le handler reçoit '5' et la validation réussit",
      "400 erreur de validation ; sans coercition la chaîne n'est pas un entier",
      "Le démarrage lève une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Désactiver la coercition supprime les conversions indulgentes de Fastify. Les nombres de querystring en sont la victime habituelle : '5' reste une chaîne et échoue aux schémas entiers sauf si items/types sont ajustés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Fastify est créé avec logger: { level: 'silent' }. Un handler appelle req.log.error('boom') et une erreur non gérée survient. Qu'est-ce qui est journalisé ?",
    "options": [
      "Tout au niveau error",
      "Seule la ligne d'erreur",
      "Le démarrage échoue",
      "Rien ; silent supprime toute la sortie du logger Fastify, y compris les erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Le niveau pino 'silent' désactive entièrement le logger. Livrer en production avec silent vous aveugle aux erreurs non gérées ; réservez-le aux tests ou à un routage de journaux délibéré ailleurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Un plugin enregistré lève une erreur pendant le chargement. Personne n'a appelé after() ni ready() avec un callback ; le code appelle simplement listen(). Où l'erreur de démarrage refait-elle surface ?",
    "options": [
      "Dans le callback listen/rejet awaité ; la documentation des plugins recommande de gérer les erreurs dans after/ready ou le callback listen",
      "Elle est avalée ; listen réussit",
      "À la première requête seulement",
      "Elle crashe silencieusement à la sortie"
    ],
    "correctIndex": 0,
    "explanation": "Avvio canalise les erreurs de chargement vers la prochaine frontière after/ready/listen. Si vous n'attendez que listen(), le rejet porte l'erreur du plugin ; ready(err => ...) est l'endroit explicite pour l'inspecter.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Un setErrorHandler global envoie { handledBy: 'global' }. Une route définit errorHandler qui envoie { handledBy: 'route' }. Les deux lèvent une Error simple. Qu'est-ce que chaque client voit ?",
    "options": [
      "Les deux voient 'global'",
      "La route spéciale voit 'route' ; les autres voient 'global'",
      "Les deux voient 'route'",
      "Les deux voient le payload 500 par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Un errorHandler au niveau route remplace à la fois le défaut et setErrorHandler dans la portée de cette route. Les routes sœurs continuent d'utiliser le handler global encapsulé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Une route définit handlerTimeout: 50 et son handler dort 200 ms sans se terminer. Que se passe-t-il à ~50 ms ?",
    "options": [
      "Rien ; le timer journalise seulement",
      "Le handler est tué et le socket pend",
      "request.signal avorte et une erreur 503 est envoyée via le gestionnaire d'erreurs (timer annulé à la complétion ou au hijack)",
      "Fastify redémarre le handler"
    ],
    "correctIndex": 2,
    "explanation": "handlerTimeout borne tout le cycle de vie par route (défaut serveur remplaçable). À l'expiration, Fastify avorte le signal de requête de façon coopérative et route une erreur 503, plutôt que de tuer de force le code utilisateur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "lifecycle-hooks",
      "configuration",
      "error-handling"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Un plugin enfant définit son propre setErrorHandler qui envoie { scope: 'child' } ; le handler racine envoie { scope: 'root' }. Une route enfant et une route racine lèvent toutes deux une erreur. Qu'est-ce que chaque client voit ?",
    "options": [
      "Les deux 'child'",
      "Les deux 'root'",
      "Les deux le défaut Fastify",
      "La route enfant voit 'child' ; la route racine voit 'root' (les gestionnaires d'erreurs sont encapsulés avec héritage)"
    ],
    "correctIndex": 3,
    "explanation": "setErrorHandler est encapsulé : le handler le plus proche dans la chaîne de contexte de la route gagne. Les portées enfants remplacent pour leurs routes tandis que les parents gardent leur propre formatage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quels sont les paramètres génériques de FastifyInstance, dans l'ordre ?",
    "options": [
      "RawServer, RawRequest, RawReply, Logger, TypeProvider",
      "Logger, TypeProvider, RawServer, RawRequest, RawReply",
      "RawRequest, RawReply, RawServer, TypeProvider, Logger",
      "Seuls RawServer et Logger existent"
    ],
    "correctIndex": 0,
    "explanation": "FastifyInstance est paramétré par les types bruts de serveur/requête/reply, le type de logger et le fournisseur de types. La plupart du code ne fournit que ceux qu'il personnalise et laisse les valeurs par défaut remplir le reste.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quel travail fait un Type Provider Fastify ?",
    "options": [
      "Il compile TypeScript en JavaScript",
      "Il définit comment les génériques de route dérivent les params, querystring, body, headers et payloads de reply typés à partir des options de route",
      "Il fournit la socket du serveur HTTP",
      "Il gère l'ordre de chargement des plugins"
    ],
    "correctIndex": 1,
    "explanation": "Les fournisseurs de types se branchent dans les génériques validateur/sérialiseur pour que les entrées des handlers et les payloads de reply soient typés à partir des schémas ou des bibliothèques de fabrique de schémas, au lieu d'être réécrits à la main partout.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Quels champs composent l'interface de base RouteGeneric ?",
    "options": [
      "Method, Url et Path seulement",
      "Schema, Handler et Hooks",
      "Params, Querystring, Body, Headers et Reply",
      "Logger, Server et Instance"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric porte les formes avec lesquelles Fastify type les handlers : Params, Querystring, Body, Headers et le map de payloads Reply. Les fournir par route donne des objets requête et reply entièrement typés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Comment typer une application Fastify servant une requête/reply brute personnalisée (par exemple des types de compat HTTP/2) ?",
    "options": [
      "En définissant les types dans package.json",
      "Via les schémas de route",
      "TypeScript ne peut pas personnaliser les types bruts",
      "Via les génériques FastifyInstance/Fastify() pour RawServer, RawRequest et RawReply"
    ],
    "correctIndex": 3,
    "explanation": "La fabrique Fastify() et les génériques FastifyInstance acceptent des remplacements de types bruts Node. C'est aussi ainsi que les applications http2 récupèrent des surfaces request/reply correctement typées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Comment ajouter une propriété personnalisée correctement typée à chaque FastifyRequest ?",
    "options": [
      "Augmenter le module : declare module 'fastify' { interface FastifyRequest { user?: User } }",
      "Caster req en any dans chaque handler",
      "L'ajouter au schéma de route",
      "Utiliser decorateRequest sans types (les types suivent automatiquement)"
    ],
    "correctIndex": 0,
    "explanation": "La fusion d'interfaces via declare module 'fastify' étend FastifyRequest (et de même FastifyInstance/FastifyReply) pour que les propriétés décorées ou injectées par hook soient typées dans toute l'application.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quels types décrivent les fonctions de plugin en TypeScript ?",
    "options": [
      "Seulement Function",
      "FastifyPluginAsync et FastifyPluginCallback, génériques sur le serveur et les options",
      "RouteGeneric couvre aussi les plugins",
      "Les plugins ne peuvent pas être typés"
    ],
    "correctIndex": 1,
    "explanation": "FastifyPluginAsync<Server, Options> type les plugins async et FastifyPluginCallback la forme done-callback, de sorte que l'instance et les opts sont vérifiés dans le code du plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Que permet RouteShorthandOptions<Server, Request, Reply, RouteGeneric, ...> ?",
    "options": [
      "Il n'est que pour un usage interne",
      "Il remplace FastifyInstance",
      "Typer les objets d'options de route (schémas inclus) de façon autonome, par ex. exporter des définitions de routes typées réutilisables",
      "Il enregistre les routes automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Exporter les options comme RouteShorthandOptions donne aux objets schéma/hook le même typage contextuel que les routes en ligne, en attrapant les incohérences avant l'enregistrement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Comment fonctionne la vérification des payloads de reply.send() avec des fournisseurs de types pilotés par schéma ?",
    "options": [
      "Les vérifications TypeScript sont désactivées pour send()",
      "Seule la validation à l'exécution vérifie les payloads",
      "Les fournisseurs ne typent que les requêtes, jamais les replies",
      "Le générique Reply (issu du fournisseur/schéma) type les arguments de send(), donc des formes de payload fausses font échouer la compilation"
    ],
    "correctIndex": 3,
    "explanation": "Avec des fournisseurs comme JSON-Schema-to-TS ou Zod, le schéma de réponse forme le générique Reply. reply.code(201).send({ id: 'x' }) peut être une erreur de compilation quand 201 attend un id numérique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Sans aucun générique, comment les paramètres de handler sont-ils typés par défaut ?",
    "options": [
      "Lâchement (valeurs par défaut RouteGeneric), donc vous devez préciser les génériques là où des types requête/reply précis comptent",
      "Entièrement inférés des schémas automatiquement",
      "C'est une erreur de compilation dans toutes les applications",
      "Comme any dans tous les cas"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs par défaut gardent les applications non typées compilables, mais l'accès typé query/body exige des RouteGenerics explicites ou un fournisseur de types piloté par schéma. Le guide TypeScript explique comment brancher ces génériques par route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Que requiert @fastify/type-provider-json-schema-to-ts des schémas pour que l'inférence fonctionne, et que produit-il ?",
    "options": [
      "Rien ; les schémas lâches infèrent des types littéraux",
      "Des schémas déclarés comme const pour que les types littéraux survivent ; il infère les types de requête et de réponse depuis les JSON Schemas",
      "Il génère des schémas à partir des types (l'inverse)",
      "Il ne remplace Ajv qu'à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "Dériver les types TS de JSON Schemas as-const à la compilation élimine les interfaces réécrites à la main en miroir. Les schémas restent des entrées Ajv/fast-json-stringify à l'exécution, donc documentation et types ne peuvent pas diverger silencieusement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript",
      "schemas-and-validation"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue l'approche du fournisseur de types Zod par rapport au schéma-vers-TS ?",
    "options": [
      "Ils sont identiques",
      "Les fournisseurs Zod ne fonctionnent qu'avec inject()",
      "Les schémas Zod servent de source unique à la fois pour la validation/sérialisation à l'exécution (via des remplacements de compilateurs) et pour les types TypeScript inférés",
      "Zod supprime le besoin de schémas"
    ],
    "correctIndex": 2,
    "explanation": "Un fournisseur adossé à zod construit les compilateurs validateur et sérialiseur à partir des schémas zod et en infère les types génériques via z.infer, réduisant trois artefacts (schéma, types, façonnage de sortie) en une seule définition.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Comment attacher un fournisseur de types à une chaîne d'instance Fastify existante en v5 ?",
    "options": [
      "fastify.setTypeProvider(Provider)",
      "En exportant la variable d'environnement FASTIFY_TYPE_PROVIDER",
      "Les fournisseurs ne s'attachent qu'au démarrage du processus via CLI",
      "fastify.withTypeProvider<Provider>() retourne l'instance typée avec ce fournisseur pour les routes suivantes"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider échange le générique TypeProvider de l'instance, après quoi l'enregistrement de routes utilise les règles d'inférence du fournisseur. C'est le moyen v5 de rattacher un sous-arbre d'application à un fournisseur piloté par schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Comment @fastify/websocket transforme-t-il une route en point d'accès WebSocket ?",
    "options": [
      "Enregistrez le plugin et déclarez la route avec websocket: true ; son handler reçoit (socket, req) au lieu de (request, reply)",
      "Toute route GET se met à niveau automatiquement",
      "Les WebSockets exigent un serveur HTTP séparé",
      "Les clients utilisent reply.send() pour se mettre à niveau"
    ],
    "correctIndex": 0,
    "explanation": "L'option de route websocket:true intercepte les mises à niveau pour ce chemin et appelle le handler avec la socket connectée et la requête Fastify. Le traitement HTTP classique reste disponible sur les autres routes.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que représente l'argument socket dans un handler websocket ?",
    "options": [
      "L'objet reply HTTP",
      "La connexion WebSocket ws : on('message'), send(), ping(), close() et les événements de connexion",
      "Un décorateur de requête Fastify",
      "La seule socket TCP brute"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers reçoivent un WebSocket de la bibliothèque ws. Les messages entrants arrivent comme des données chaîne/Buffer avec un drapeau isBinary, et vous répondez avec socket.send() directement sur la connexion.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quelles options au niveau plugin @fastify/websocket expose-t-il pour la politique de connexion ?",
    "options": [
      "Seulement un prefix",
      "Seulement des réglages TLS",
      "Les options du serveur ws passent à travers (par exemple maxPayload, verifyClient, handleProtocols) en plus des options du plugin comme prefix",
      "Il n'y a aucune option"
    ],
    "correctIndex": 2,
    "explanation": "Le plugin transmet les options pertinentes du serveur ws tout en ajoutant celles propres à Fastify comme la gestion du préfixe de route. verifyClient est le hook pour rejeter les handshakes avant l'exécution du handler de route.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Comment détecte-t-on typiquement les connexions WebSocket mortes côté serveur ?",
    "options": [
      "Automatiquement par Fastify",
      "Via la validation de schéma",
      "Via les hooks onResponse",
      "Manuellement : socket.ping() périodique avec vérifications pong/timeout, car ws ne récolte pas pour vous les pairs silencieusement morts"
    ],
    "correctIndex": 3,
    "explanation": "Les applications pingent à intervalle et terminent les sockets qui manquent les pongs (ou s'en remettent aux proxies). Laissées seules, les connexions semi-ouvertes persistent jusqu'à ce que les écritures échouent.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Que fait app.inject() différemment d'une vraie requête HTTP ?",
    "options": [
      "Il dispatche une requête simulée à travers tout le cycle de vie Fastify en processus via light-my-request, sans écouter sur une socket",
      "Il ouvre une connexion TCP vers un port en écoute",
      "Il saute les hooks et la validation",
      "Il ne fonctionne qu'après listen()"
    ],
    "correctIndex": 0,
    "explanation": "inject() exécute routage, parsing, hooks, validation, handlers et sérialisation sans E/S réseau, ce qui le rend rapide et hermétique pour les tests tout en exerçant le vrai pipeline.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quelle étape de démarrage inject() effectue-t-il implicitement pour vous ?",
    "options": [
      "Aucune ; les plugins doivent déjà être chargés",
      "Il déclenche le chargement des plugins (ready) pour que les routes et plugins enregistrés soient actifs avant le dispatch",
      "Il appelle listen(0)",
      "Il démarre un processus enfant"
    ],
    "correctIndex": 1,
    "explanation": "Le chargement des plugins commence sur listen(), inject() ou ready() ; inject attend le démarrage en interne. await app.ready() explicitement reste utile pour remonter tôt les erreurs de démarrage dans la préparation des tests.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quelles options inject() façonnent une requête simulée ?",
    "options": [
      "Seulement url",
      "Seulement une socket brute",
      "method, url, payload (objet sérialisé en JSON), headers et querystring",
      "port et host sont requis"
    ],
    "correctIndex": 2,
    "explanation": "inject accepte la forme de requête familière : method/url, payload auto-sérialisé selon le type de contenu, headers et un objet querystring. La réponse expose statusCode, headers, payload/body et json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Quel est le motif de teardown recommandé pour les tests basés sur inject() ?",
    "options": [
      "process.exit() après chaque test",
      "Laisser les instances ouvertes ; le GC s'en occupe",
      "Appeler listen() sur un port aléatoire pour le nettoyage",
      "await app.close() dans le teardown (par ex. t.teardown) pour que le nettoyage onClose des plugins s'exécute et que les handles soient libérés"
    ],
    "correctIndex": 3,
    "explanation": "Fermer l'instance exécute les hooks onClose (fermeture des pools, timers, sockets ouverts par un plugin). Le motif de teardown du test runner Node empêche les suites de fuir des handles entre fichiers.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins",
      "graceful-shutdown"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Dans les conteneurs, pourquoi listen() doit-il généralement préciser host '0.0.0.0' ?",
    "options": [
      "Le défaut lie loopback/localhost, injoignable depuis l'extérieur de l'espace de noms réseau du conteneur ; 0.0.0.0 lie toutes les interfaces IPv4",
      "Fastify refuse les hôtes conteneur sinon",
      "Docker exige HTTPS",
      "0.0.0.0 désactive la journalisation"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started avertit que les exemples écoutent sur localhost par défaut. Pour Docker ou une MV, vous devez lier 0.0.0.0 (ou ::) ou la publication de ports ne mappe rien d'atteignable.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Comment le port listen() doit-il être sourcé pour les applications Fastify déployées ?",
    "options": [
      "Coder 3000 en dur",
      "Lire la variable d'environnement PORT fournie par la plateforme (avec replis local) et la parser comme nombre",
      "Toujours utiliser le port 80",
      "Laisser Fastify choisir parmi les schémas"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes PaaS/conteneurs injectent PORT. Lire process.env.PORT avec un défaut local sensé garde le même artefact exécutable en local et déployé sans reconstructions.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Que donne le module cluster de Node à un déploiement Fastify, et que ne donne-t-il pas ?",
    "options": [
      "Des réplicas synchronisés automatiquement en mémoire",
      "Une interface d'équilibreur de charge intégrée",
      "Plusieurs processus partageant un seul port d'écoute sur les CPUs ; chaque worker reste un espace mémoire distinct nécessitant un état externe/partagé pour les sessions",
      "Un heap partagé au niveau des threads"
    ],
    "correctIndex": 2,
    "explanation": "Cluster fork des workers qui partagent le handle d'écoute, répartissant les boucles d'événements liées au CPU. L'état en mémoire reste par processus, donc les sessions/caches doivent être externalisés ou traités en sticky.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quelle est la posture habituelle de Fastify pour les plateformes serverless ?",
    "options": [
      "Appeler listen() par invocation sur un port fixe",
      "Le serverless est interdit par la documentation",
      "Chaque invocation doit ré-enregistrer tous les plugins sur un nouveau serveur",
      "Construire l'instance une fois (plugins/routes chargés) et adapter les événements de la plateforme à un dispatch type inject(), en réutilisant l'instance chaude"
    ],
    "correctIndex": 3,
    "explanation": "Le guide serverless se concentre sur l'évitement de listen(), le maintien d'une instance démarrée pour réutilisation entre invocations, et le pont des événements vers inject. Les démarrages à froid paient le boot des plugins, gardez donc les enregistrements légers.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "testing-inject"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Derrière un proxy inverse terminant TLS, quelle est la forme de déploiement typique de Fastify ?",
    "options": [
      "Le proxy termine TLS et transmet du HTTP simple en interne ; l'application définit trustProxy pour que ip/protocol lisent correctement X-Forwarded-*",
      "Fastify termine TLS avec les certificats utilisateur partout",
      "Le proxy et l'application partagent un port en alternance",
      "Les proxies ne sont pas pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "Terminer TLS au bord et exécuter du HTTP simple à l'intérieur est la topologie standard. trustProxy restaure alors l'ip/protocol du client depuis les en-têtes de redirection au lieu du saut du proxy.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quelle est la séquence standard d'arrêt gracieux pour un processus Fastify ?",
    "options": [
      "process.exit() sur SIGTERM immédiatement",
      "Attraper SIGTERM/SIGINT, await fastify.close() (vidage, nettoyage onClose), puis sortir",
      "Tuer les workers puis fermer la base de données",
      "Laisser l'orchestrateur envoyer SIGKILL après un délai de grâce toujours"
    ],
    "correctIndex": 1,
    "explanation": "close() cesse d'accepter des connexions, termine les requêtes en cours, puis exécute les hooks onClose (les plugins enfants d'abord). Ne sortir qu'après sa résolution évite les requêtes abandonnées et les pools à moitié fermés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que fait l'option serveur forceCloseConnections pendant close() ?",
    "options": [
      "Rien ; les connexions persistent toujours",
      "Force TLS",
      "Contrôle si close termine de force les connexions (par ex. les sockets keep-alive inactifs) au lieu d'attendre leur vidange naturelle",
      "Désactive le keep-alive globalement"
    ],
    "correctIndex": 2,
    "explanation": "Sans elle, les sockets keep-alive inactifs peuvent retarder close. Avec une fermeture forcée (toute l'application ou inactifs seulement selon le réglage), l'arrêt se termine promptement ; les requêtes en cours peuvent être coupées, combinez donc avec soin avec les délais de grâce de l'orchestrateur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que fait return503OnClosing: true pendant la fermeture du serveur ?",
    "options": [
      "Désactive complètement l'erreur 503",
      "Fait pendre close()",
      "N'affecte que les WebSockets",
      "Retourne 503 pour les nouvelles requêtes au lieu de les accepter pendant la fenêtre preClose"
    ],
    "correctIndex": 3,
    "explanation": "Pendant l'arrêt, le serveur peut rejeter le travail frais avec 503 pendant que les requêtes en cours se terminent. Il se compose avec le vidage de l'équilibreur de charge pour que les clients réessaient ailleurs au lieu de heurter un socket mourant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quelle forme a la réponse d'erreur JSON par défaut ?",
    "options": [
      "{ statusCode, error, message } dérivé du statusCode/code/message de l'erreur",
      "Une trace de pile en texte simple",
      "Une page d'erreur HTML",
      "Un corps vide toujours"
    ],
    "correctIndex": 0,
    "explanation": "Le handler par défaut construit cette enveloppe JSON à partir des champs de l'erreur, avec statusCode à 500 par défaut quand il est absent. Les handlers personnalisés préservent généralement l'enveloppe en changeant les messages.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Comment les fabriques d'erreurs intégrées de Fastify sont-elles exposées ?",
    "options": [
      "Elles ne sont pas exposées ; seules des chaînes existent",
      "Via fastify.errorCodes, des entrées qui créent des erreurs portant un code et des valeurs statusCode par défaut",
      "Via les schémas de route",
      "Via process.binding('errors')"
    ],
    "correctIndex": 1,
    "explanation": "Les fabriques FST_ERR_* sur Fastify.errorCodes construisent des erreurs du framework avec des codes stables. Faire correspondre error.code dans setErrorHandler est la façon dont les applications traitent spécialement les échecs de validation, de parsing et de routage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un gestionnaire d'erreurs personnalisé doit éviter de renvoyer pour les erreurs 5xx inattendues ?",
    "options": [
      "Le code de statut",
      "L'identifiant de requête",
      "Les messages internes et traces de pile qui fuient des détails d'implémentation ; journalisez-les côté serveur et envoyez un message générique",
      "Content-Type"
    ],
    "correctIndex": 2,
    "explanation": "Le comportement par défaut protège déjà l'exposition des détails 5xx ; les handlers personnalisés doivent garder cette posture : détail complet dans les journaux via req.log, enveloppe générique aux clients.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quels champs supplémentaires une erreur de validation porte-t-elle pour les gestionnaires d'erreurs personnalisés ?",
    "options": [
      "Seulement un message générique",
      "L'objet schéma",
      "L'IP du client",
      "validation (résultat brut) et validationContext (body/params/querystring/headers), plus code FST_ERR_VALIDATION et statusCode 400"
    ],
    "correctIndex": 3,
    "explanation": "Ces champs permettent à setErrorHandler de brancher sur err.validation pour produire des réponses 400 localisées ou restructurées (par exemple via ajv-i18n) au lieu de parser les messages en chaînes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Comment fast-json-stringify résout-il les références de schémas externes ?",
    "options": [
      "Les schémas partagés enregistrés avec addSchema ($id) sont résolus à la compilation, fragments inclus comme '#/properties/name'",
      "Il les récupère en HTTP par requête",
      "Les références externes ne sont pas prises en charge",
      "Il les lit depuis les en-têtes de requête"
    ],
    "correctIndex": 0,
    "explanation": "Validateur et sérialiseur consomment tous deux le registre de schémas partagés de l'instance à la compilation des routes. C'est pourquoi les fragments enregistrés via addSchema peuvent être réutilisés en sécurité dans les schémas de réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Que reçoit et retourne la fonction serializerCompiler ?",
    "options": [
      "Elle reçoit request/reply et retourne un code de statut",
      "Elle reçoit ({ schema, method, url, httpStatus, contentType }) et retourne une fonction sérialisant les données en chaîne",
      "Elle retourne un schéma",
      "Elle n'est appelée qu'au démarrage pour la journalisation"
    ],
    "correctIndex": 1,
    "explanation": "setSerializerCompiler remplace fast-json-stringify par instance ou par route. Le compilateur est invoqué à l'enregistrement avec le contexte de route et doit retourner la fonction sérialiseur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Comment un même code de statut peut-il avoir des schémas de réponse différents par type de média ?",
    "options": [
      "Impossible ; un schéma par code",
      "Enregistrer des routes en double par type",
      "Imbriquer un map de contenu clé par type de contenu (par ex. application/json contre application/vnd.v1+json) sous le schéma de statut",
      "Encoder le type dans le $id du schéma seulement"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas de réponse prennent en charge la discrimination de contenu, y compris le catch-all '*/*'. Le sérialiseur sélectionné suit le type de contenu de réponse que la route/reply produit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Pourquoi la documentation de validation déconseille-t-elle les schémas Ajv $async qui touchent des bases de données pendant la validation ?",
    "options": [
      "Les schémas async ne sont pas du tout pris en charge",
      "Les bases de données ne peuvent pas être atteintes depuis Fastify",
      "La validation async saute le formatage d'erreurs",
      "Accéder à une base de données dans la validation risque un déni de service et appartient à des hooks comme preHandler après la validation initiale"
    ],
    "correctIndex": 3,
    "explanation": "La validation $async s'exécute pendant la phase de validation pour chaque requête ; des recherches non bornées là sont un amplificateur DoS facile. La documentation oriente le travail async vers des hooks de type preHandler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Pourquoi les définitions de schémas doivent-elles être traitées comme du code applicatif, jamais comme une entrée utilisateur ?",
    "options": [
      "Ajv et fast-json-stringify compilent les schémas avec new Function(), donc un schéma fourni par l'utilisateur est effectivement une exécution de code",
      "Les schémas sont du JSON seulement",
      "Les schémas sont stockés dans des cookies",
      "La validation met en cache les schémas utilisateur"
    ],
    "correctIndex": 0,
    "explanation": "Les validateurs/sérialiseurs compilés sont des fonctions générées. Accepter du JSON de schéma des clients laisserait les attaquants introduire du code exécutable dans le processus.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quel piège de coercition la documentation de validation signale-t-elle pour les primitifs nullable ?",
    "options": [
      "nullable n'est pas pris en charge",
      "Utiliser anyOf [{type:'null'},{type:'number'}] peut transformer 0/false en null parce que les branches s'évaluent dans l'ordre ; préférez { type: 'number', nullable: true }",
      "La coercition ne s'applique jamais à anyOf",
      "Les nombres ne peuvent pas être nullable"
    ],
    "correctIndex": 1,
    "explanation": "Avec coerceTypes activé, Ajv essaie d'abord la branche null et réussit pour les entrées falsy. Le mot-clé nullable exprime l'intention sans surprises d'ordre de branche.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Comment le this d'un schemaErrorFormatter est-il lié lorsqu'il est défini via setSchemaErrorFormatter avec une fonction ?",
    "options": [
      "À l'objet global",
      "À la requête",
      "À l'instance Fastify, pour que les formatters puissent utiliser this.log",
      "À l'instance Ajv"
    ],
    "correctIndex": 2,
    "explanation": "Le setter limité à l'instance lie this à l'instance serveur (les fonctions fléchées dans les options de fabrique ferment simplement sur vos variables). Les formatters journalisent couramment les erreurs brutes là.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Dans le cycle de vie de reply, qu'ont en commun send(errorInstance) et lever une erreur ?",
    "options": [
      "Les deux sérialisent l'objet Error comme un corps 200",
      "Les deux crashent le processus",
      "Les deux sautent la journalisation",
      "Les deux transitent par le hook onError vers le gestionnaire d'erreurs, qui formate la réponse"
    ],
    "correctIndex": 3,
    "explanation": "Qu'elles soient levées par throw, rejet, done(err) ou reply.send(error), les erreurs convergent vers onError puis setErrorHandler. Les handlers formatent ; les hooks/loggers observent ; le socket ne reçoit jamais le JSON Error brut par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Que change reply.hijack() dans le cycle de vie ?",
    "options": [
      "Il empêche les hooks/handler suivants d'envoyer automatiquement la réponse et vous remet le contrôle de la réponse (par ex. écrire dans reply.raw) ; les hooks onResponse s'exécutent toujours quand reply.raw est utilisé",
      "Il met la socket à niveau en TLS",
      "Il détourne d'autres routes",
      "Il désactive la journalisation"
    ],
    "correctIndex": 0,
    "explanation": "Le hijacking est l'échappatoire pour des réponses entièrement manuelles (proxies, flux bruts). Fastify saute ses étapes d'envoi restantes, mais les observateurs onResponse se déclenchent toujours pour l'usage de reply.raw.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Qu'est-ce que request.signal ?",
    "options": [
      "Un signal WebSocket",
      "Un AbortSignal pour la requête qui se déclenche à la déconnexion du client (et à l'expiration de handlerTimeout), pour une annulation coopérative",
      "Un handle de compilateur de schémas",
      "Le signal content-length de la réponse"
    ],
    "correctIndex": 1,
    "explanation": "Passer request.signal à des appels fetch/DB vous permet d'arrêter le travail quand le client part. handlerTimeout avorte le même signal quand une route dépasse son budget.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "À quoi servent les événements de traçage diagnostics-channel de Fastify ?",
    "options": [
      "À remplacer complètement les hooks pour le code utilisateur",
      "À la compilation de schémas",
      "Aux intégrations d'observabilité (traceurs/métriques) s'abonnant aux canaux début/fin/async/erreur du handler de requête avec des payloads { request, reply, route }",
      "À la résolution de dépendances de plugins"
    ],
    "correctIndex": 2,
    "explanation": "Les publications node:diagnostics_channel (tracing:fastify.request.handler:*) alimentent les paquets APM/tracing sans patcher les hooks. Ce sont une surface d'instrumentation, pas un flux de contrôle applicatif.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "logging"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Pourquoi Fastify recommande-t-il des tests basés sur inject() plutôt que de démarrer un vrai serveur par test ?",
    "options": [
      "Les vrais serveurs ne peuvent pas être testés",
      "inject saute le chargement des plugins",
      "Les vrais serveurs contournent la validation",
      "inject exerce tout le cycle de vie en processus sans ports/sockets, rendant les tests rapides et parallélisables sans risque ; n'utilisez le vrai listen que pour les préoccupations au niveau socket comme les upgrades"
    ],
    "correctIndex": 3,
    "explanation": "Le guide de test construit des applications et injecte des requêtes, en affirmant sur statusCode/payload/json. Réservez listen() aux upgrades WebSocket, TLS ou comportements de proxy qui exigent une socket.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Que pouvez-vous affirmer sur un objet réponse inject() ?",
    "options": [
      "statusCode, headers, chaîne payload/body et json() parsé (plus les buffers bruts le cas échéant)",
      "Seulement statusCode",
      "Le temps de fonctionnement du serveur",
      "L'ordre de chargement des plugins"
    ],
    "correctIndex": 0,
    "explanation": "Les objets réponse light-my-request reflètent l'essentiel d'une réponse HTTP. Le parsing res.json() est le raccourci d'assertion standard dans les exemples de tests de Fastify lui-même.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Comment Fastify traite-t-il différemment les erreurs levées dans les hooks contre celles des handlers ?",
    "options": [
      "Les erreurs de hook crashent ; les erreurs de handler sont formatées",
      "Aucune ne crashe par elle-même : les deux sont routées via onError vers le gestionnaire d'erreurs (statut depuis reply.code si pré-défini, sinon error.statusCode ou 500)",
      "Les erreurs de hook sont avalées",
      "Seules les erreurs de handler atteignent setErrorHandler"
    ],
    "correctIndex": 1,
    "explanation": "Le cycle de vie canalise les erreurs de chaque phase vers le même chemin de traitement ; les branches 4xx/5xx du diagramme signifient la même chose dans onRequest que dans le handler. Cette uniformité rend les gardes basées sur hooks sûres.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quelle est la règle de portée encapsulée pour addSchema et getSchema ?",
    "options": [
      "Les schémas sont des singletons globaux",
      "Les schémas n'existent qu'à la racine",
      "Les deux suivent l'encapsulation : un enfant hérite des schémas de ses ancêtres et ses propres ajouts sont invisibles pour les parents/frères",
      "getSchema ignore les portées chez les enfants"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas partagés participent à l'arbre de contextes comme les décorations. Enregistrez les schémas communs à la racine (ou brisez l'encapsulation avec fp) quand les frères doivent les partager.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quand un schéma de réponse est-il compilé, et pourquoi cela compte-t-il pour le débit ?",
    "options": [
      "Par requête, recompilé à chaque fois",
      "Seulement dans les builds de production",
      "Jamais ; JSON.stringify s'exécute toujours",
      "À l'enregistrement de la route ; les requêtes réutilisent la fonction fast-json-stringify compilée, d'où viennent la vitesse et les garanties de filtrage"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas se compilent une fois quand les routes s'enregistrent (comme les validateurs Ajv). La précompilation est à la fois l'histoire de performance et la raison pour laquelle les schémas doivent être du code applicatif statique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quel est l'ordre de chargement de plugins recommandé dans une application Fastify ?",
    "options": [
      "Plugins de l'écosystème, puis vos plugins, puis décorations, puis hooks, puis enregistrement de routes/services par portée",
      "Routes d'abord, puis plugins, puis hooks",
      "Alphabétique par dossier",
      "Un seul plugin par application"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started prescrit cet ordre par contexte d'encapsulation pour que chaque couche ultérieure puisse s'appuyer sur les décorations et hooks des précédentes, et pour que les sous-services répètent le motif indépendamment.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Que démontre l'exemple du hook onRegister avec instance.data.slice() ?",
    "options": [
      "Comment enregistrer les routes plus vite",
      "Comment donner à chaque nouveau contexte sa propre copie d'une décoration mutable héritée au lieu de partager la référence",
      "Comment désactiver l'encapsulation",
      "Comment préfixer les routes"
    ],
    "correctIndex": 1,
    "explanation": "En tranchant pendant onRegister, chaque contexte possède un tableau distinct. C'est le correctif canonique pour la fuite de référence partagée où les pushes enfants apparaîtraient sinon dans le parent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "fastify.get<{ Querystring: { name: string } }>('/hi', (req, reply) => reply.send({ hi: req.query.name })). Que conclut TypeScript sur req.query.name, et qu'est-ce qui casse si le handler essaie req.query.age ?",
    "options": [
      "name est any ; age va bien",
      "name est unknown ; vous devez caster",
      "name est string ; req.query.age est une erreur de compilation car age n'est pas dans le générique",
      "Les deux sont des erreurs à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric.Querystring forme req.query pour le handler. Accéder à des champs non déclarés échoue au contrôle de types, ce qui est le but de préciser les génériques.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Un handler écrit en TS lit req.body.title sans aucun générique ni fournisseur. Quel est le correctif propre ?",
    "options": [
      "Ajouter // @ts-ignore de façon permanente",
      "Caster req en any dans chaque handler",
      "Déplacer le code en JavaScript",
      "Préciser le générique de route, par ex. fastify.post<{ Body: { title: string } }>(...), ou adopter un fournisseur de types piloté par schéma"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques par défaut n'inventent pas de forme de corps. Déclarer Body dans RouteGeneric (ou le dériver via un fournisseur depuis le schéma) fait de req.body.title un accès chaîne vérifié.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "declare module 'fastify' { interface FastifyInstance { db: Db } } est ajouté, et un plugin décore fastify.db. Dans un handler, fastify.db se compile en quoi ?",
    "options": [
      "Db, via l'interface FastifyInstance augmentée",
      "any",
      "unknown nécessitant un cast",
      "Une erreur de compilation dans les handlers (this seulement)"
    ],
    "correctIndex": 0,
    "explanation": "L'augmentation de module fusionne la déclaration dans les interfaces du framework dans toute l'application. Avec le plugin décorant à l'exécution dans la bonne portée, les handlers obtiennent un fastify.db typé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "const app = Fastify().withTypeProvider<ZodTypeProvider>(); puis app.post('/x', { schema: zodSchema }, handler). Que change le fournisseur pour handler ?",
    "options": [
      "Rien jusqu'à l'exécution",
      "Les types requête/reply du handler sont inférés du schéma zod pour les routes suivantes sur cette chaîne d'instance",
      "Toutes les routes deviennent non typées",
      "L'instance cesse d'accepter des plugins"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider re-paramètre l'instance pour que l'inférence du fournisseur zod s'applique aux enregistrements de routes suivants. Les requêtes valident/sérialisent toujours via les compilateurs du fournisseur à l'exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Avec le fournisseur JSON-Schema-to-TS, un objet schéma est déclaré sans as const et passé en ligne. Quel problème d'inférence survient ?",
    "options": [
      "Aucun ; l'inférence n'est pas affectée",
      "Le démarrage échoue",
      "Les types littéraux s'élargissent (par ex. les chaînes type: 'object' s'élargissent), affaiblissant ou cassant les types inférés ; le motif documenté déclare les schémas comme const",
      "TypeScript supprime les schémas"
    ],
    "correctIndex": 2,
    "explanation": "Dériver les types depuis les valeurs exige la préservation des littéraux, d'où as const. Sans elle, le fournisseur voit des types chaîne/objet élargis et les génériques résultants sont bien moins précis.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Un plugin est typé const plugin: FastifyPluginAsync<{ prefix?: string }> = async (parts, opts) => { ... }. Qu'est-ce que opts dans le plugin ?",
    "options": [
      "any",
      "La FastifyInstance",
      "Non typé sauf cast",
      "{ prefix?: string }, avec l'instance typée par le défaut du générique Server sauf remplacement"
    ],
    "correctIndex": 3,
    "explanation": "Le second générique de FastifyPluginAsync est la forme des options, donc opts.prefix est vérifié. Des options à l'enregistrement qui ne correspondent pas font échouer la compilation à l'appel register.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Avec un fournisseur piloté par schéma, le schéma de réponse 201 est { id: number }. Le code fait reply.code(201).send({ id: '7' }). Que se passe-t-il ?",
    "options": [
      "TypeScript signale une erreur de compilation car send() attend { id: number } pour 201",
      "Il compile ; l'exécution transforme '7' en 7",
      "L'exécution retourne 400",
      "Le nombre est envoyé comme chaîne quand même"
    ],
    "correctIndex": 0,
    "explanation": "Les génériques Reply dérivés du fournisseur typent les payloads send() par code de statut. L'incohérence est attrapée à la compilation, avant qu'Ajv/fast-json-stringify ne voient jamais la requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "fastify.get('/ws', { websocket: true }, (socket, req) => { socket.send('hi') }). Un client ws se connecte. Dans quel ordre/noms les arguments du handler arrivent-ils ?",
    "options": [
      "(req, reply) comme d'habitude",
      "(socket, req) : la connexion ws en premier, la requête Fastify en second",
      "(reply, socket)",
      "Seulement un objet stats"
    ],
    "correctIndex": 1,
    "explanation": "Les routes websocket inversent la signature du handler pour cette route : socket en premier (connexion ws), requête Fastify en second (params/headers/contexte auth). socket.send('hi') met en file la trame de salutation.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Le plugin est enregistré, mais la route omet websocket: true et retourne { ok: true }. Un client ws tente de se connecter à ce chemin. Que se passe-t-il ?",
    "options": [
      "Il se met à niveau et le handler reçoit une socket",
      "Fastify détecte automatiquement les en-têtes d'upgrade et s'adapte",
      "Pas d'upgrade : la route est une route HTTP classique, donc le handshake d'upgrade échoue (le client échoue au lieu de se connecter)",
      "Un 101 est retourné par le routeur"
    ],
    "correctIndex": 2,
    "explanation": "Seules les routes marquées websocket: true participent aux upgrades. Sans le drapeau, la requête est traitée comme du HTTP ordinaire et le handshake du client ws ne peut pas se terminer.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Un handler websocket fait socket.on('message', (data) => socket.send('echo:' + data.toString())). Le client envoie 'ping'. Qu'est-ce que le client reçoit ?",
    "options": [
      "Rien ; l'écho a besoin d'une route",
      "'ping' inchangé",
      "Une trame 400",
      "'echo:ping'"
    ],
    "correctIndex": 3,
    "explanation": "Les événements message livrent le payload (chaîne pour les trames texte dans la gestion de ce plugin ; Buffer quand binaire). La réponse send() du handler arrive comme le message suivant sur la même socket.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Une application avec des connexions WebSocket ouvertes appelle await fastify.close() sans nettoyage preClose. Que prédit-on ?",
    "options": [
      "Close peut pendre en attente de ces connexions ; un hook preClose fermant les sockets actifs est le correctif documenté",
      "Close se résout instantanément",
      "Fastify tue les clients silencieusement",
      "Les connexions se mettent à niveau en SSE"
    ],
    "correctIndex": 0,
    "explanation": "Les sockets longue durée bloquent l'achèvement de server.close(). L'exemple preClose de la documentation Hooks termine les WebSockets actifs (code de fermeture 1001) précisément pour que l'arrêt puisse se finir.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Sans listen(), un test fait const res = await app.inject({ method: 'GET', url: '/' }); puis res.json(). La route retourne { hello: 'world' }. Que donne res.json() ?",
    "options": [
      "Une chaîne '{\"hello\":\"world\"}'",
      "{ hello: 'world' } parsé, avec res.statusCode 200",
      "undefined",
      "Une erreur car aucun serveur n'écoute"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses au niveau paquet portent statusCode, headers et la chaîne payload ; .json() la parse. inject fonctionne sans socket car il pilote le cycle de vie en processus.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "app.inject({ method: 'POST', url: '/echo', payload: { a: 1 } }) frappe un handler qui retourne req.body. Quelles hypothèses contenu-type/corps tiennent ?",
    "options": [
      "payload est envoyé tel quel et le handler échoue",
      "inject exige payload comme chaîne",
      "Le payload objet est sérialisé en JSON avec un type de contenu application/json (sauf remplacement), donc le handler fait écho à { a: 1 }",
      "inject définit text/plain toujours"
    ],
    "correctIndex": 2,
    "explanation": "inject reflète le comportement d'un vrai client : les payloads objets sont par défaut sérialisés en JSON. C'est pourquoi les tests de validation peuvent affirmer les échecs de schéma purement via inject.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Un test injecte un corps invalide (champ requis 'name' manquant) dans une route POST validée. Qu'observe le test ?",
    "options": [
      "statusCode 200 avec le résultat du handler",
      "statusCode 500",
      "inject lève une erreur au lieu de retourner",
      "statusCode 400 et un message nommant la propriété requise manquante"
    ],
    "correctIndex": 3,
    "explanation": "La validation a lieu dans le même cycle de vie qu'inject pilote, donc les tests affirment l'enveloppe 400 (statusCode/error/message) exactement comme un client réseau la recevrait.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Un fichier de test crée l'application, enregistre des plugins, puis injecte immédiatement sans listen() ni ready(). Qu'est-ce qui fait répondre les routes ?",
    "options": [
      "inject déclenche ready/chargement des plugins en interne avant le dispatch",
      "Rien ; inject retournerait 404 partout",
      "Le test doit quand même appeler listen(0)",
      "Les routes ne répondent qu'après la première vraie requête"
    ],
    "correctIndex": 0,
    "explanation": "Les déclencheurs de démarrage sont listen(), inject() et ready(). inject attend le démarrage, donc une application fraîchement construite répond aux appels inject() dès que les plugins ont fini de charger.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "inject({ url: '/search', querystring: { q: 'a b', page: 2 } }) est utilisé. Quelle query le handler voit-il (sans schéma) ?",
    "options": [
      "q 'a b' cassé sur les espaces ; page 2 (nombre)",
      "q 'a b' (url-encodé sur le fil) et page '2' comme chaîne",
      "Une erreur : l'option querystring exige une chaîne",
      "Une query vide"
    ],
    "correctIndex": 1,
    "explanation": "inject encode l'objet querystring dans l'URL ; côté Fastify, les valeurs de query se parsent en chaînes. La coercition par schéma est ce qui transforme '2' en nombre quand elle est déclarée.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Un hook preHandler d'authentification rejette l'Authorization manquant avec 401. Un test injecte sans l'en-tête, puis avec. Quelles séquences en résultent ?",
    "options": [
      "200 puis 401",
      "Les deux 401 car inject ne peut pas définir d'en-têtes",
      "401 d'abord (le handler ne s'exécute jamais), puis le 200 du handler avec l'en-tête présent",
      "Les deux 200 car les hooks sont sautés dans les tests"
    ],
    "correctIndex": 2,
    "explanation": "inject fait passer les en-têtes par les mêmes hooks qu'une requête socket heurterait. L'appel rejeté court-circuite dans preHandler ; l'appel autorisé atteint le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Code de démarrage du serveur : await fastify.listen({ port: 3000 }).catch(err => { fastify.log.error(err); process.exit(1) }). Le port est pris. Que se passe-t-il ?",
    "options": [
      "Le processus continue sans tête",
      "Fastify réessaie sur un autre port",
      "Les requêtes attendent que le port se libère",
      "L'erreur est journalisée et le processus sort avec un code non nul, signalant l'échec de démarrage aux superviseurs"
    ],
    "correctIndex": 3,
    "explanation": "listen() rejette sur les erreurs de liaison ; échouer vite (log + code de sortie) est le motif de démarrage documenté. Les superviseurs comme Docker/systemd redémarrent ou alertent alors au lieu de servir rien.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Un primaire cluster fork 4 workers, chacun exécutant la même application Fastify écoutant sur le port 3000 via le handle partagé. Des requêtes arrivent. Qu'est-ce qui est vrai ?",
    "options": [
      "L'OS distribue les connexions entre les workers ; chaque worker juge les requêtes indépendamment avec sa propre mémoire",
      "Toutes les requêtes atterrissent sur le primaire",
      "Les workers partagent un heap via cluster",
      "Seul le premier worker sert jamais"
    ],
    "correctIndex": 0,
    "explanation": "Les workers cluster acceptent sur la socket partagée avec un équilibrage OS. Les décorations, caches et stores en mémoire restent par worker, donc la correction ne doit pas dépendre du worker qui répond.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Handler SIGTERM : await fastify.close(); process.exit(0). Une requête en cours est en plein handler quand SIGTERM atterrit. Que lui arrive-t-il ?",
    "options": [
      "Elle est abandonnée instantanément",
      "close() vide les requêtes en cours avant l'exécution des hooks onClose, donc la requête se termine normalement avant la sortie",
      "Elle est réessayée sur un autre worker automatiquement",
      "La socket est détournée"
    ],
    "correctIndex": 1,
    "explanation": "La fermeture gracieuse cesse les nouvelles connexions mais laisse les requêtes actives se terminer ; seulement ensuite les hooks onClose (démontage des pools) s'exécutent et le chemin de sortie du processus se termine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "return503OnClosing: true est défini et close() a commencé (phase preClose). Une toute nouvelle requête arrive. Quelle réponse attendre ?",
    "options": [
      "200 du handler",
      "Un pendouillage jusqu'au redémarrage",
      "503 pendant que le travail existant se vide",
      "Connexion refusée au niveau TCP seulement"
    ],
    "correctIndex": 2,
    "explanation": "Le nouveau travail est rejeté avec 503 pendant la fermeture pour que les clients/équilibreurs puissent réessayer ailleurs, tandis que les requêtes en cours se terminent toujours.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "forceCloseConnections est activé et close() est appelé alors qu'une socket keep-alive inactive traîne. Quel est l'effet visé ?",
    "options": [
      "Close attend indéfiniment la socket inactive",
      "Toutes les requêtes en cours sont avortées instantanément sans exception",
      "Le keep-alive est désactivé pour les futurs démarrages",
      "Les connexions inactives sont fermées promptement pour que l'arrêt ne bloque pas sur les timeouts keep-alive"
    ],
    "correctIndex": 3,
    "explanation": "La fermeture forcée cible les sockets traînantes (inactives) qui tiendraient sinon close() ouvert. La coupler au vidage gracieux distingue les sockets inactives des requêtes toujours en exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Une image exécute Fastify avec listen({ port: 3000 }) (sans host) et Docker publie -p 3000:3000. Depuis l'hôte, curl localhost:3000 obtient connexion refusée alors que les logs montrent l'écoute. Pourquoi ?",
    "options": [
      "La liaison par défaut est loopback dans le conteneur ; le mapping publié atteint l'interface du conteneur, donc l'application doit lier 0.0.0.0",
      "La publication Docker est cassée",
      "Fastify a besoin de root dans les conteneurs",
      "Le port 3000 est réservé"
    ],
    "correctIndex": 0,
    "explanation": "Écouter sur localhost dans un conteneur n'accepte que le trafic loopback propre au conteneur. Lier 0.0.0.0 expose la socket sur l'interface du conteneur vers laquelle la publication de ports Docker transmet.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "const port = Number(process.env.PORT) || 3000; await fastify.listen({ port, host: '0.0.0.0' }). La plateforme définit PORT=8080. Quel port est servi ?",
    "options": [
      "3000 toujours",
      "8080, depuis l'environnement",
      "Un port aléatoire",
      "Le démarrage échoue car PORT est une chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Convertir la chaîne d'environnement avec Number() donne le port assigné par la plateforme ; le repli || 3000 ne s'applique qu'en local. C'est le motif d'écoute twelve-factor standard pour les déploiements Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Un handler lève Object.assign(new Error('nope'), { statusCode: 403 }) avec seulement le gestionnaire d'erreurs par défaut. Qu'est-ce que le client reçoit ?",
    "options": [
      "500 avec 'nope' caché",
      "200 avec l'erreur sérialisée",
      "403 avec message 'nope' dans l'enveloppe d'erreur standard",
      "403 avec un corps vide"
    ],
    "correctIndex": 2,
    "explanation": "Le handler par défaut honore error.statusCode dans la plage 4xx/5xx et utilise error.message pour les erreurs client. Les erreurs inconnues retombent à 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "setErrorHandler vérifie if (error.validation) et répond 422 avec { message: 'validation failed' } ; sinon il appelle reply.send(error). Un client envoie un corps invalide, puis une route lève une Error simple. Quels statuts en résultent ?",
    "options": [
      "400 puis 500",
      "422 pour les deux",
      "Les deux 400",
      "422 pour la validation, et l'erreur simple passe par la gestion send(error) (500 par défaut)"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs de validation sont distinguables via error.validation, donc le handler les remappe en 422 tout en déléguant les autres erreurs. reply.send(error) rentre dans la gestion d'erreurs au lieu de sérialiser l'Error en 200.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Un handler fait return reply.send(new Error('kaput')). Qu'est-ce que le client reçoit réellement ?",
    "options": [
      "Une réponse d'erreur 500 via le gestionnaire d'erreurs, pas un envoi 200 de l'objet Error",
      "200 avec {} (les propriétés d'Error ne sont pas énumérables)",
      "500 texte simple avec trace de pile",
      "La promesse se résout vers le client"
    ],
    "correctIndex": 0,
    "explanation": "Envoyer une instance d'Error est le déclencheur documenté de la gestion d'erreurs : onError observe, puis le gestionnaire d'erreurs formate un 500 (ou le statusCode de l'erreur).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Le setErrorHandler global envoie { by: 'global' } avec le statut depuis error.statusCode || 500. L'errorHandler d'une route envoie toujours 418 { by: 'route' }. La route lève Object.assign(new Error('t'), { statusCode: 403 }). Qu'est-ce qui est envoyé ?",
    "options": [
      "403 { by: 'global' }",
      "418 { by: 'route' } car l'errorHandler de route remplace entièrement pour cette route",
      "500 par défaut",
      "403 { by: 'route' }"
    ],
    "correctIndex": 1,
    "explanation": "Un errorHandler au niveau route remplace le handler encapsulé pour cette route seulement, y compris son mapping de statut. Le statusCode levé n'est consulté que si le handler actif le respecte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Un hook onError incrémente un compteur et journalise ; setErrorHandler envoie { ok: false } avec 500. Un handler lève une erreur deux fois (deux requêtes). Qu'observe-t-on par requête ?",
    "options": [
      "Le compteur s'incrémente après l'écriture de la réponse",
      "Le gestionnaire d'erreurs s'exécute deux fois par requête",
      "Pour chaque requête : onError s'exécute d'abord (compteur/log), puis le handler personnalisé envoie l'enveloppe 500",
      "onError ne s'exécute qu'aux erreurs de démarrage"
    ],
    "correctIndex": 2,
    "explanation": "L'ordre est fixe : onError observe avant le formatage. Les compteurs/logs là reflètent donc chaque erreur exactement une fois par requête en échec.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Un setErrorHandler personnalisé enregistre error.code pour les échecs de validation. Un corps invalide arrive. Quel code est enregistré ?",
    "options": [
      "FST_ERR_CTP_INVALID_MEDIA_TYPE",
      "undefined ; les erreurs de validation n'ont pas de code",
      "ERR_VALIDATION_CUSTOM",
      "FST_ERR_VALIDATION, avec error.statusCode 400 et error.validationContext nommant la partie"
    ],
    "correctIndex": 3,
    "explanation": "La documentation attachValidation confirme que l'Error de validation porte code FST_ERR_VALIDATION, statusCode 400, validation et validationContext. Faire correspondre error.code/validation est le mécanisme de branchement pris en charge.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Un schéma de réponse 200 déclare created: { type: 'string', format: 'date-time' }. Le handler retourne { created: new Date(0) }. Qu'émet fast-json-stringify ?",
    "options": [
      "'1970-01-01T00:00:00.000Z' formaté selon le schéma",
      "L'objet Date brut (JSON invalide)",
      "0",
      "Une erreur de sérialisation au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify comprend les formats de schéma et sérialise les Dates en conséquence quand un format est déclaré. Sans le format, la valeur peut être transformée différemment, c'est pourquoi les schémas fixent le contrat.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Un schéma de réponse pour un tableau déclare items avec properties { id } seulement. Le handler retourne [{ id: 1, secret: 's' }, { id: 2, secret: 't' }]. Qu'est-ce qui est envoyé ?",
    "options": [
      "Les deux objets intacts",
      "[{ id: 1 }, { id: 2 }] avec les secrets retirés par élément",
      "Une erreur de sérialisation 500",
      "Seul le premier élément"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas d'items s'appliquent par élément pendant la sérialisation, donc le filtrage par liste blanche fonctionne récursivement. C'est le bénéfice de déclarer des contrats de réponse imbriqués au lieu de faire confiance aux retours du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Une route définit serializerCompiler: () => (data) => JSON.stringify(data) alors que son schéma 200 ne liste que id. Le handler retourne { id: 1, name: 'Ada' }. Qu'est-ce qui est envoyé pour cette route ?",
    "options": [
      "{ id: 1 } seulement, le schéma est toujours appliqué",
      "Une erreur de compilation à l'enregistrement",
      "{ id: 1, name: 'Ada' } car le sérialiseur personnalisé contourne le filtrage par schéma",
      "Un corps vide"
    ],
    "correctIndex": 2,
    "explanation": "serializerCompiler par route remplace fast-json-stringify pour cette route. Toutes les propriétés que le schéma aurait retirées passent désormais intactes à travers JSON.stringify.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Un schéma de réponse 200 a content: { 'application/json': { schema: { properties: { a } } }, 'application/vnd.v1+json': { schema: { properties: { b } } } }. Le handler fait reply.type('application/vnd.v1+json').send({ a: 1, b: 2 }). Qu'est-ce qui est envoyé ?",
    "options": [
      "{ a: 1 }",
      "a et b tous les deux",
      "Une erreur 406",
      "{ b: 2 } selon le schéma vnd.v1+json"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas de réponse indexés par contenu sélectionnent la sérialisation selon le type de contenu de la réponse. Définir reply.type() au type de média fournisseur choisit le contrat correspondant et retire le reste.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Un hook preSerialization enveloppe le payload en { wrapped: payload }, mais le schéma de réponse 200 déclare { id, name } au niveau supérieur (pas de wrapped). Le handler retourne { id: 1, name: 'Ada' }. Qu'est-ce que le client reçoit ?",
    "options": [
      "Un objet sans id/name (le sérialiseur applique le schéma à la forme enveloppée, en retirant les clés hors schéma)",
      "{ id: 1, name: 'Ada' } inchangé",
      "Une erreur 500",
      "{ wrapped: { id: 1, name: 'Ada' } }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization s'exécute avant la sérialisation, donc le schéma et la forme du hook doivent concorder. L'enveloppement transforme le payload loin du contrat déclaré et le sérialiseur abandonne ce qui ne correspond pas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "serialization",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Un handler async envoie reply.send({ ok: 1 }) puis lève Error('late'). Qu'est-ce que le client obtient, et où va 'late' ?",
    "options": [
      "500 remplaçant le corps",
      "La réponse { ok: 1 } déjà envoyée tient ; l'erreur tardive est journalisée (une réponse déjà envoyée ne peut pas être réécrite)",
      "Les deux payloads concaténés",
      "Le processus crashe"
    ],
    "correctIndex": 1,
    "explanation": "Une fois que reply.send() termine la réponse, le gestionnaire d'erreurs ne peut pas la désenvoyer. Fastify journalise l'erreur post-envoi (et avertit des conditions already-sent) au lieu de corrompre la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Un plugin callback appelle done(new Error('db down')). L'application utilise fastify.ready((err) => { ... }). Qu'observe le callback ready ?",
    "options": [
      "err === null toujours",
      "L'erreur n'apparaît qu'à la première requête",
      "err.message 'db down', pour que le démarrage puisse échouer vite au lieu d'écouter à moitié configuré",
      "ready ne se déclenche jamais sur les erreurs de plugin"
    ],
    "correctIndex": 2,
    "explanation": "Avvio livre les erreurs de chargement de plugins à ready() ; listen() est un ready spécialisé et les remonte de la même façon. Vérifier err là empêche de servir des routes dont les dépendances n'ont jamais chargé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Un plugin décore reply.shout = () => 'hi' dans sa portée encapsulée. Une route racine appelle reply.shout(). Que se passe-t-il ?",
    "options": [
      "'hi' est envoyé",
      "Le démarrage échoue avec FST_ERR_DEC_ALREADY_PRESENT",
      "Le décorateur est hissé à la racine à l'enregistrement",
      "TypeError à l'exécution (reply.shout est undefined hors de la portée), remontant en 500 via le gestionnaire d'erreurs"
    ],
    "correctIndex": 3,
    "explanation": "decorateReply suit l'encapsulation comme toute décoration. Les routes racine ne peuvent pas compter sur des helpers reply de portée enfant ; enveloppez le plugin avec fp ou décorez au niveau ancêtre requis.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation",
      "error-handling"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Avec declare module 'fastify' ajoutant FastifyRequest.user, un hook assigne request.user = { id: 1 } et un handler lit req.user?.id. Avec TS strict, quel est le résultat ?",
    "options": [
      "Compile proprement ; user est typé (optionnel) sur chaque requête",
      "Erreur de compilation : l'augmentation est ignorée",
      "Erreur à l'exécution à l'affectation",
      "Assigner des propriétés non déclarées est silencieusement autorisé"
    ],
    "correctIndex": 0,
    "explanation": "L'augmentation fusionne dans l'interface de requête, donc les assignations de hook et les lectures de handler se vérifient contre le même type User. Le marqueur optionnel (?.) reflète les requêtes où aucun hook ne l'a rempli.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Un handler fait req.log.child({ component: 'auth' }).info('checked'). Que contiennent les lignes émises par cet enfant ?",
    "options": [
      "Aucun champ component",
      "component: 'auth' fusionné dans chaque ligne de l'enfant, plus les liaisons reqId",
      "Un fichier de journal séparé",
      "Seulement le message"
    ],
    "correctIndex": 1,
    "explanation": "pino child() étend les liaisons pour le logger dérivé. Le logger limité à la requête porte déjà reqId, donc les lignes auth restent corrélables tout en gagnant le contexte component.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Un test passe un loggerInstance personnalisé : pino({ level: 'silent' }) à Fastify(). Les journaux de requête et les appels req.log.error du handler produisent quelle sortie pendant le test ?",
    "options": [
      "Du spam console comme d'habitude",
      "Le démarrage échoue car loggerInstance exige logger: true",
      "Aucune sortie de journal ; le logger silent injecté remplace l'instance par défaut de Fastify",
      "Seules les erreurs s'impriment"
    ],
    "correctIndex": 2,
    "explanation": "Fournir loggerInstance substitue votre instance pino (les enfants en dérivent). Le niveau silent est un réglage de test courant pour garder la sortie TAP propre tout en exerçant quand même les chemins de code de journalisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "testing-inject"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Un test a besoin d'un vrai handshake WebSocket (upgrade + trames). inject() ne peut pas le faire. Quelle est la bonne approche ?",
    "options": [
      "inject avec l'en-tête websocket: true",
      "L'option upgrade d'inject",
      "Les routes WebSocket ne peuvent pas être testées par Fastify",
      "await app.listen({ port: 0 }) pour lier un port éphémère, connecter un vrai client ws, puis fermer l'application"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request simule des requêtes HTTP, pas des upgrades de socket. listen() sur port éphémère plus un vrai client ws couvre le chemin d'upgrade, et close() dans le teardown libère le port.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "testing-inject",
      "deployment"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Un schéma headers déclare required: ['X-Api-Key'] avec la propriété 'X-Api-Key'. Un client envoie l'en-tête 'x-api-key: secret'. Que se passe-t-il ?",
    "options": [
      "La validation réussit ; Fastify normalise les noms d'en-tête du schéma en minuscules pour correspondre à Node",
      "400 car la casse diffère",
      "400 car les entrées required ne sont pas normalisées",
      "Le démarrage lève une erreur sur la casse mixte"
    ],
    "correctIndex": 0,
    "explanation": "Les assertions à noms connus (properties, required, dependencies) sont mises en minuscules avant compilation. Seuls les motifs regex comme propertyNames.pattern doivent être écrits contre des noms en minuscules.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Un schéma de corps est { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } } avec les options Ajv par défaut de Fastify. Un POST envoie { name: 'Ada', admin: true }. Qu'est-ce que le handler voit ?",
    "options": [
      "400 car admin n'est pas autorisé",
      "{ name: 'Ada' } avec admin retiré (le removeAdditional par défaut supprime les extras quand additionalProperties est false)",
      "{ name: 'Ada', admin: true } intact",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "La base Ajv de Fastify définit removeAdditional: true, qui s'active exactement quand additionalProperties est false : les extras sont abandonnés au lieu de faire échouer. Définissez removeAdditional: false si vous voulez un rejet strict.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Une propriété de schéma de corps role a pour défaut 'user'. Un POST omet role. Que lit le handler pour req.body.role ?",
    "options": [
      "undefined",
      "400 requis manquant",
      "'user', appliqué par Ajv useDefaults pendant la validation",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "useDefaults est activé dans la config Ajv par défaut de Fastify, donc les défauts déclarés se matérialisent avant preHandler/handler. Le même mécanisme alimente les défauts querystring.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Un schéma params déclare id: { type: 'string', pattern: '^\\d+$' }. GET /users/abc arrive. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute avec id 'abc'",
      "404 car la regex de route l'exclut",
      "500 erreur de sérialisation",
      "400 erreur de validation ; 'abc' viole le motif de chiffres"
    ],
    "correctIndex": 3,
    "explanation": "La route correspond (les params sont des chaînes), puis Ajv applique le motif pendant la validation et court-circuite avec 400. Les params regex au niveau route donneraient plutôt 404 — un choix de conception observable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Les routes GET /users/me (retourne { me: true }) et GET /users/:id (retourne { id }) sont toutes deux enregistrées. GET /users/me arrive. Quel handler s'exécute ?",
    "options": [
      "Le handler statique /users/me, car les segments statiques sont vérifiés avant les paramétriques",
      "Le paramétrique ; le dernier enregistré gagne",
      "Les deux s'exécutent en séquence",
      "Une erreur de route en double au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "find-my-way priorise le statique sur le paramétrique à la même position dans l'arbre, quel que soit l'ordre d'enregistrement, donc le littéral 'me' ne sera jamais capturé comme id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Un plugin avec préfixe '/api' enregistre GET /. Aucun prefixTrailingSlash n'est défini. Quelles requêtes correspondent ?",
    "options": [
      "Seulement /api/",
      "Les deux /api et /api/ (gestion par défaut 'both' pour la route '/' sous un préfixe ne se terminant pas par slash)",
      "Seulement /api",
      "Aucune ; les routes racine ont besoin d'un chemin"
    ],
    "correctIndex": 1,
    "explanation": "Avec un préfixe ne se terminant pas par '/', la route '/' correspond aux deux orthographes par défaut. prefixTrailingSlash ('slash'/'no-slash') réduit ceci quand la distinction compte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Deux handlers versionnés existent pour GET / : la version '1.2.0' retourne { v: '1.2' }, la version '1.0.0' retourne { v: '1.0' }. Une requête envoie Accept-Version: 1.x. Qu'est-ce qui est retourné ?",
    "options": [
      "{ v: '1.0' } (premier enregistré)",
      "404",
      "{ v: '1.2' } ; quand plusieurs versions sont compatibles, Fastify choisit la plus haute",
      "400"
    ],
    "correctIndex": 2,
    "explanation": "Les contraintes de version font correspondre les plages semver à l'en-tête Accept-Version et préfèrent la plus haute version déclarée compatible, donc 1.x se résout vers le handler 1.2.0.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Un plugin enfant (préfixe /api) définit setErrorHandler qui envoie 422 { scope: 'child' } pour les erreurs de validation ; le handler racine envoie 400. Un corps invalide frappe une route POST enfant. Quel statut/corps le client reçoit-il ?",
    "options": [
      "400 du handler racine",
      "Enveloppe 500 par défaut",
      "Le handler s'exécute avec la sémantique attachValidation automatiquement",
      "422 { scope: 'child' } car les gestionnaires d'erreurs sont encapsulés et celui de l'enfant régit ses routes"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs de validation transitent vers le gestionnaire d'erreurs le plus proche dans la chaîne de contexte de la route. Le handler personnalisé de l'enfant formate donc les échecs pour son sous-arbre tandis que les routes racine gardent le 400 par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation",
      "schemas-and-validation"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Quelle option de fabrique fait réessayer au routeur les chemins génériques mal orthographiés en appariant aussi une route sœur paramétrée ?",
    "options": [
      "L'appariement générique dans find-my-way est fixe ; il n'existe aucune option de repli de fabrique",
      "maxParamLength, qui plafonne la longueur des segments capturés pour chaque route",
      "ignoreTrailingSlash seul crée des routes génériques de repli",
      "caseSensitive false rend les génériques paramétriques"
    ],
    "correctIndex": 0,
    "explanation": "Il n'existe pas de tel repli : l'appariement générique, paramétrique et statique sont structurels dans find-my-way. Définissez explicitement la route paramétrée si un repli est nécessaire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que limite l'option de routeur maxParamLength ?",
    "options": [
      "La longueur totale de l'URL",
      "La longueur de tout segment paramétrique capturé ; des correspondances plus longues échouent pour cette route",
      "Uniquement la longueur du querystring",
      "La taille du corps de la réponse"
    ],
    "correctIndex": 1,
    "explanation": "maxParamLength borne un seul paramètre capturé. Un segment plus long que la limite ne correspond simplement pas à cette route paramétrée, ce qui produit souvent un 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "À quoi sert reply.sent ?",
    "options": [
      "Il compte les octets envoyés sur le socket",
      "Il marque la réponse comme envoyée afin que les tentatives d'envoi suivantes soient ignorées ou signalées par un avertissement",
      "Il n'est vrai qu'après onResponse",
      "Il stocke le code de statut HTTP"
    ],
    "correctIndex": 2,
    "explanation": "reply.sent devient vrai dès qu'un payload a été envoyé. Le code peut le tester pour éviter un second envoi, qui déclenche sinon le chemin d'avertissement « déjà envoyé » de Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Que renvoie reply.getHeader(name) ?",
    "options": [
      "Tous les en-têtes de réponse sous forme d'objet",
      "Uniquement les en-têtes positionnés via reply.header()",
      "L'en-tête de la requête portant ce nom",
      "La valeur d'un en-tête de réponse déjà positionné, ou undefined s'il est absent"
    ],
    "correctIndex": 3,
    "explanation": "getHeader lit un en-tête précédemment positionné sur la réponse. Il ne lit pas les en-têtes de la requête ; ceux-ci se lisent depuis request.headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Pourquoi Fastify déconseille-t-il de laisser des saisies utilisateur définir des schémas JSON ?",
    "options": [
      "Les utilisateurs pourraient choisir des schémas plus rapides",
      "Des schémas fournis par l'utilisateur pourraient attaquer le validateur ou divulguer des données, donc les schémas doivent être traités comme du code de confiance",
      "Ajv ne peut pas compiler de schémas dynamiques",
      "Les schémas ne fonctionnent qu'en littéraux"
    ],
    "correctIndex": 1,
    "explanation": "Un schéma contrôle le travail de validation et peut contenir des motifs ou des références à potentiel de déni de service. Traitez les définitions de schémas comme du code d'application, jamais comme des données client.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que fait additionalProperties: false dans un schéma de corps ?",
    "options": [
      "Il supprime les propriétés inconnues avant le handler",
      "Il rejette toute propriété non déclarée dans properties",
      "Il autorise toute propriété supplémentaire",
      "Il applique les valeurs par défaut du schéma aux propriétés supplémentaires"
    ],
    "correctIndex": 1,
    "explanation": "Avec additionalProperties false, Ajv fait échouer la validation lorsque le payload contient des clés non déclarées. Sans cela, les clés supplémentaires traversent normalement le handler inchangées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Que doit contenir un schéma partagé pour être référencé par { $ref: 'mySchema#/definitions/id' } ?",
    "options": [
      "Une URL de route",
      "Uniquement un champ title",
      "Un $id égal à mySchema et un sous-schéma definitions.id pour résoudre le fragment",
      "Le schéma doit être récupéré depuis un CDN"
    ],
    "correctIndex": 2,
    "explanation": "addSchema enregistre le schéma sous son $id, et le fragment après # sélectionne un sous-schéma imbriqué tel que definitions/id. Les deux pièces doivent exister, sinon la compilation échoue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Pourquoi compiler les schémas de réponse à l'avance avec fast-json-stringify ?",
    "options": [
      "Pour renvoyer les traces de pile plus vite",
      "Uniquement pour valider les réponses",
      "Pour laisser les clients choisir le schéma",
      "Les sérialiseurs compilés sont des fonctions rapides qui n'encodent que les champs déclarés, ce qui améliore le débit et évite les fuites"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify génère un sérialiseur spécialisé par schéma au démarrage. Cela supprime l'interprétation de schéma par requête et garantit que les champs non déclarés sont omis.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Quel hook s'exécute juste avant le handler, après la validation ?",
    "options": [
      "preHandler, la dernière étape de hook avant le handler lui-même",
      "onRequest, avant l'analyse",
      "preParsing, avant la lecture du corps",
      "onResponse, après l'envoi"
    ],
    "correctIndex": 0,
    "explanation": "L'ordre du cycle de vie est onRequest, preParsing, preValidation, validation, preHandler, puis le handler. C'est pourquoi preHandler est l'endroit prévu pour les contrôles d'authentification nécessitant une entrée validée et analysée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Quel est l'objectif du hook preValidation ?",
    "options": [
      "Il s'exécute après la sérialisation",
      "Il peut modifier l'entrée analysée avant l'exécution de la validation par schéma",
      "Il remplace le handler",
      "Il journalise uniquement la réponse"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks preValidation reçoivent la requête analysée avant la validation et peuvent muter le corps, la query, les params ou les en-têtes. Les mutations font ensuite face au schéma, de sorte que des champs requis générés peuvent passer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que doit faire un parseur de type de contenu personnalisé face à un charset non pris en charge dans Content-Type ?",
    "options": [
      "L'ignorer silencieusement",
      "Le transmettre au parseur JSON",
      "Le rejeter ou le gérer, car le parseur JSON intégré ne prend en charge que les charsets utf-8",
      "Traiter le corps comme vide"
    ],
    "correctIndex": 2,
    "explanation": "Le parseur JSON intégré refuse les charsets non utf-8 tels que latin1. Un parseur personnalisé doit effectuer son propre décodage pour de tels corps plutôt que de supposer le comportement par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que signifie la règle de l'enfant encapsulé pour les plugins chargés avec register() sans fastify-plugin ?",
    "options": [
      "Ils partagent directement l'objet instance racine",
      "Ils s'exécutent en parallèle par défaut",
      "Ils ne peuvent pas enregistrer de routes",
      "Ils reçoivent une instance enfant chaînée par prototype au parent, de sorte que les décorations restent scopées sauf si l'enfant mute des objets hérités"
    ],
    "correctIndex": 3,
    "explanation": "Chaque register() crée un contexte encapsulé héritant des décorations des ancêtres. Muter un objet hérité est visible vers le haut, mais réassigner une nouvelle décoration ne l'est pas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quand utiliserait-on délibérément fastify-plugin sur un petit plugin utilitaire ?",
    "options": [
      "Quand ses hooks et décorations doivent s'appliquer à toute l'application plutôt que de briser l'encapsulation",
      "Quand on veut un préfixe de route",
      "Quand le plugin doit être asynchrone",
      "Quand les routes doivent être masquées"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin saute l'écrasement qui crée un périmètre enfant, de sorte que l'utilitaire décore directement l'instance parente. C'est prévu pour l'infrastructure partagée telle qu'un connecteur de base de données.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Qu'ajoute decorateReply par rapport à la décoration de l'instance ?",
    "options": [
      "Une méthode sur l'instance Fastify",
      "Une propriété ou fonction disponible sur chaque objet reply dans le périmètre, avec this lié à la réponse",
      "Un helper de schéma de route",
      "Une nouvelle méthode HTTP"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply étend le prototype de reply dans le périmètre, de sorte que les handlers peuvent appeler reply.helper(). À l'intérieur, this est la réponse, ce qui permet des chaînages tels que return this.code(200).send(data).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Quelle option de fabrique positionne le parseur de querystring utilisé pour request.query ?",
    "options": [
      "L'option de fabrique querystringParser",
      "setQueryParser n'est qu'une option de route",
      "Seule la coercition par schéma analyse les querystrings",
      "querystringParser sous forme de nom de chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Fastify() accepte une option de fabrique querystringParser pour remplacer le parseur par défaut. La normalisation des clés en minuscules pour les en-têtes ne s'applique pas ici ; les clés de query conservent leur casse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Comment Fastify décide-t-il du code de statut pour une erreur levée sans statusCode ?",
    "options": [
      "Il utilise toujours 400",
      "Il lit le premier chiffre du message",
      "Il propage le code du socket Node",
      "Il prend 500 par défaut, tandis qu'une propriété error.statusCode ou status l'écrase"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire d'erreurs par défaut utilise error.statusCode (ou status) lorsqu'il est présent et valide, sinon 500. Les messages destinés au client pour les 5xx ne sont pas exposés par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une fonction genReqId personnalisée peut utiliser pour dériver des ids par requête ?",
    "options": [
      "Uniquement un compteur, appelé une fois au démarrage",
      "La requête brute qui lui est passée, par exemple un en-tête x-request-id entrant, afin que les ids puissent s'aligner sur les ids de trace amont",
      "L'objet reply Fastify",
      "Le schéma de la route"
    ],
    "correctIndex": 1,
    "explanation": "genReqId est invoqué par requête avec la requête brute, de sorte que les implémentations peuvent réutiliser un en-tête fourni par le client ou générer un id neuf. La valeur renvoyée devient request.id et apparaît dans les lignes de journal.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Pourquoi préférer inject() à listen() dans les tests unitaires pour la plupart des handlers ?",
    "options": [
      "inject() saute la validation",
      "inject() ouvre un vrai port plus vite",
      "inject() exécute tout le cycle de vie en processus sans sockets, ports ni instabilité réseau",
      "inject() ne peut pas tester les chemins d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "inject utilise light-my-request pour distribuer via le routage, les hooks, la validation et la sérialisation sans écouter. Il est plus rapide et hermétique, bien que les comportements sur socket réel exigent toujours un test avec serveur en écoute.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Qu'advient-il du comportement HTTP ordinaire sur un chemin dont la route utilise websocket: true ?",
    "options": [
      "Un GET HTTP renvoie le payload du handler en JSON",
      "La route devient un point de terminaison WebSocket ; une requête HTTP sans upgrade n'exécute pas le handler (socket, req) comme HTTP",
      "Les deux protocoles partagent la signature du handler",
      "Fastify répond 101 à chaque requête"
    ],
    "correctIndex": 1,
    "explanation": "websocket:true change le contrat du handler en (socket, req) pour les connexions mises à niveau. Les handlers HTTP ordinaires vivent sur des routes séparées sans cette option.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Que permet la fusion d'interface pour FastifyReply en TypeScript ?",
    "options": [
      "Elle remplace la classe reply",
      "Elle ajoute des génériques sans déclaration",
      "Elle ne fonctionne que pour les instances",
      "L'augmentation declare module 'fastify' peut ajouter des propriétés reply personnalisées typées aux côtés de decorateReply"
    ],
    "correctIndex": 3,
    "explanation": "Augmenter FastifyReply (comme FastifyInstance ou FastifyRequest) donne des types à la compilation pour les décorations de reply. À l'exécution, decorateReply ou un plugin reste nécessaire pour installer la valeur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Quel est l'objectif du typage de réponse d'un fournisseur de types dans Fastify ?",
    "options": [
      "Il type les payloads de reply.send() (et les codes de statut) depuis la définition de route afin que les incohérences échouent à la compilation",
      "Il choisit automatiquement le statut HTTP",
      "Il sérialise les réponses à l'exécution",
      "Il remplace entièrement les schémas dans toute application"
    ],
    "correctIndex": 0,
    "explanation": "Les fournisseurs pilotés par schéma dérivent le générique Reply des schémas, de sorte que les arguments de send() sont vérifiés par rapport aux réponses déclarées. La sérialisation à l'exécution suit toujours les schémas eux-mêmes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Pourquoi lier '::' plutôt que '0.0.0.0' dans certains déploiements conteneurisés ?",
    "options": [
      "Fastify préfère les noms IPv6",
      "'::' écoute sur toutes les interfaces y compris IPv6, et sur les hôtes double pile accepte aussi IPv4, alors que 0.0.0.0 est réservé à IPv4",
      "'::' désactive la journalisation",
      "La publication de port exige IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Lier 0.0.0.0 couvre uniquement les interfaces IPv4. Lier :: couvre IPv6 et, sur les systèmes double pile, les connexions IPv4 mappées, ce que les conteneurs attendent souvent.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Quelle est la différence entre la résolution de close() et la sortie effective du processus ?",
    "options": [
      "La terminaison du processus par close() est automatique",
      "Aucune ; close() appelle process.exit",
      "close() termine le nettoyage du serveur et des plugins, mais la sortie du processus reste la responsabilité de l'application (ou du système qui la tue)",
      "close() ne ferme que le journaliseur"
    ],
    "correctIndex": 2,
    "explanation": "fastify.close() cesse d'accepter, draine et exécute les hooks onClose, puis se résout. Les minuteurs, intervalles ou autres handles ouverts par votre code peuvent encore maintenir le processus en vie s'ils ne sont pas nettoyés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Pourquoi l'enregistrement des routes doit-il être terminé avant d'attendre listen() dans du code normal ?",
    "options": [
      "Les routes peuvent être ajoutées mais ne sont jamais appariées ensuite",
      "Listen ne gèle rien",
      "Les plugins se chargent paresseusement à la première requête",
      "Après le démarrage, le routeur est effectivement gelé ; les appels register() tardifs n'ajoutent pas de façon fiable de routes à un serveur en écoute"
    ],
    "correctIndex": 3,
    "explanation": "Le démarrage charge les plugins en attente et compile les routes, après quoi l'arbre radix est en service. Enregistrez tout d'abord, puis écoutez ou injectez, au lieu d'ajouter des routes en cours de vol.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Qu'entraîne le renvoi d'une promesse depuis un hook de style callback (done) ?",
    "options": [
      "Fastify ignore la promesse et attend done, de sorte que les styles mixtes peuvent se bloquer ou se terminer deux fois",
      "Fastify utilise automatiquement la promesse au lieu de done",
      "Le hook est forcé synchrone",
      "done devient optionnel sans avertissement"
    ],
    "correctIndex": 0,
    "explanation": "Un hook doit utiliser un seul style d'achèvement : callback done, async/await, ou renvoi d'une promesse. Les mélanger conduit à une double invocation ou à un hook qui ne signale jamais son achèvement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que fait l'option de routeur ignoreDuplicateSlashes ?",
    "options": [
      "Elle supprime les slashes des corps de réponse",
      "Elle fait échouer le routage de // dans une URL",
      "Elle traite les slashes répétés dans le chemin comme un seul slash lors de l'appariement des routes",
      "Elle n'affecte que l'analyse du querystring"
    ],
    "correctIndex": 2,
    "explanation": "Avec ignoreDuplicateSlashes, //users est apparié comme /users car les séparateurs dupliqués sont réduits lors de l'appariement. C'est une option du routeur find-my-way positionnée à la fabrique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "À quoi sert fastify.printRoutes() ?",
    "options": [
      "Il imprime les corps de requêtes dans le journal",
      "Il démarre l'écoute sur toutes les routes",
      "Il enregistre des routes depuis un fichier",
      "Il imprime l'arbre des routes afin de pouvoir inspecter exactement ce qui a été enregistré, y compris les préfixes et les contraintes"
    ],
    "correctIndex": 3,
    "explanation": "printRoutes affiche l'arbre find-my-way pour déboguer les erreurs de préfixe ou d'enregistrement. C'est une sortie de diagnostic uniquement ; elle ne change pas le comportement de routage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Que permet de fournir l'option de fabrique serverFactory ?",
    "options": [
      "Une fonction personnalisée pour créer le serveur HTTP sous-jacent (par exemple un serveur HTTP/2 ou HTTPS) au lieu de celui par défaut de Node",
      "Une fabrique de handlers de routes",
      "Une fabrique de compilateurs de schémas",
      "Uniquement une fabrique de transport de journaliseur"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory remplace la façon dont Fastify construit son serveur, ce qui permet de brancher des serveurs HTTP/2 ou TLS personnalisés. Fastify attache ensuite son handler de requête au serveur renvoyé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Que limite maxRequestsPerSocket sur le serveur Node sous-jacent ?",
    "options": [
      "Le nombre de routes par plugin",
      "Combien de requêtes sont servies sur un seul socket keep-alive avant sa fermeture et sa réouverture obligatoire",
      "Le maximum de handlers concurrents",
      "La taille du corps de la requête"
    ],
    "correctIndex": 1,
    "explanation": "maxRequestsPerSocket est transmis au serveur HTTP. Plafonner les requêtes par socket borne les connexions keep-alive durables, au prix de nouvelles connexions occasionnelles.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que fait reply.type(contentType) avant send() ?",
    "options": [
      "Il valide le payload par rapport à un schéma",
      "Il positionne un en-tête de requête",
      "Il positionne explicitement l'en-tête de réponse Content-Type et renvoie la reply pour chaînage",
      "Il choisit le sérialiseur selon le code de statut"
    ],
    "correctIndex": 2,
    "explanation": "reply.type positionne Content-Type pour la réponse à venir. Envoyer un objet prend normalement application/json par défaut ; type() écrase cela, par exemple vers text/plain ou un type média fournisseur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quel Content-Type Fastify suppose-t-il lorsqu'un handler envoie une chaîne sans appeler reply.type() ?",
    "options": [
      "application/json",
      "application/octet-stream",
      "text/html",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 3,
    "explanation": "Les chaînes sont envoyées en text/plain (avec charset) sauf indication contraire de type(), tandis que les objets prennent JSON par défaut. Les Buffers prennent application/octet-stream par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "serialization"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Avec trustProxy activé, que reflètent request.hostname et request.protocol ?",
    "options": [
      "Des valeurs dérivées de X-Forwarded-Host et X-Forwarded-Proto lorsqu'elles sont présentes, sinon de la connexion directe",
      "Uniquement l'en-tête Host, les proxys ignorés",
      "Des valeurs définies par le schéma",
      "Toujours l'adresse d'écoute"
    ],
    "correctIndex": 0,
    "explanation": "Derrière un proxy, hostname et protocol lisent les en-têtes de transfert afin que les URL générées utilisent le schéma et l'hôte publics. Sans trustProxy, ils proviennent du socket direct et de l'en-tête Host.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que font removeContentTypeParser et removeAllContentTypeParsers ?",
    "options": [
      "Ils suppriment les routes d'un type de contenu",
      "Ils désenregistrent des parseurs personnalisés ou intégrés (un type média, ou tous), le moyen pris en charge pour remplacer un parseur intégré tel que JSON",
      "Ils désactivent l'analyse du corps globalement",
      "Ils suppriment des schémas"
    ],
    "correctIndex": 1,
    "explanation": "Ajouter un parseur pour un type déjà géré lève une erreur. Retirez d'abord le parseur existant, puis enregistrez votre remplaçant ; removeAllContentTypeParsers vide le registre pour une reconstruction.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Que se passe-t-il si deux appels addSchema() enregistrent le même $id dans un même périmètre ?",
    "options": [
      "Le second écrase silencieusement le premier",
      "Les deux schémas fusionnent",
      "Le démarrage/la compilation échoue car le $id est déjà enregistré dans ce périmètre",
      "Seules les routes utilisant $ref le remarquent plus tard"
    ],
    "correctIndex": 2,
    "explanation": "L'enregistrement d'un $id dupliqué dans le même périmètre d'encapsulation est une erreur, qui empêche une résolution ambiguë de $ref. Utilisez des ids distincts, ou enregistrez le schéma partagé une fois dans un périmètre ancêtre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Un schéma de réponse peut-il décrire un payload chaîne ou tableau nu plutôt qu'un objet ?",
    "options": [
      "Non, les schémas doivent être des objets",
      "Seuls les objets peuvent être envoyés",
      "Les tableaux doivent être enveloppés dans des objets",
      "Oui : le schéma peut déclarer type string, array, number, etc. à la racine, avec items pour les tableaux"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify compile tout type racine. Un schéma tableau ({ type: 'array', items: {...} }) met chaque élément en liste blanche, et un schéma chaîne sérialise les payloads chaînes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Que change le passage de ajv customOptions.allErrors à true ?",
    "options": [
      "Ajv rapporte toutes les erreurs de validation au lieu de s'arrêter à la première, ce que schemaErrorFormatter peut alors utiliser intégralement",
      "La validation est désactivée",
      "Chaque erreur devient un 500",
      "La sérialisation des réponses change"
    ],
    "correctIndex": 0,
    "explanation": "Fastify prend allErrors false par défaut pour borner le travail issu de payloads malveillants. L'activer collecte chaque erreur, utile pour des messages plus riches mais un compromis délibéré face au déni de service.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Dans @fastify/websocket, que contrôle l'option maxPayload transmise à ws ?",
    "options": [
      "La taille du corps de la requête HTTP",
      "Le payload maximum de message/trame accepté sur une connexion WebSocket ; les messages surdimensionnés ferment la connexion",
      "Le nombre de sockets",
      "Uniquement les messages sortants"
    ],
    "correctIndex": 1,
    "explanation": "maxPayload est une sauvegarde du serveur ws transmise par le plugin. La dépasser termine la connexion, protégeant le serveur des trames surdimensionnées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Quelle signature FastifyPluginCallback décrit-elle ?",
    "options": [
      "(req, reply, done) => void",
      "Les routes uniquement, sans instance",
      "Une fonction plugin (instance, options, done) => void en style callback, générique sur les types serveur/options",
      "Une fonction async renvoyant une promesse"
    ],
    "correctIndex": 2,
    "explanation": "FastifyPluginCallback type la forme plugin avec callback done, tandis que FastifyPluginAsync type la forme promesse. Utiliser le type correspondant vérifie l'usage de done et les formes d'options.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Si withTypeProvider est appelé au milieu de l'enregistrement des routes, quelles routes reçoivent le nouveau fournisseur ?",
    "options": [
      "Les routes enregistrées avant l'appel, rétroactivement",
      "Toutes les routes de l'application",
      "Uniquement les routes à l'intérieur des plugins",
      "Les routes enregistrées après l'appel sur cette chaîne d'instance ; les routes antérieures conservent leur typage précédent"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider renvoie une instance nouvellement typée pour les enregistrements suivants. Il ne retype pas les routes déjà enregistrées avec l'ancien fournisseur, donc attachez-le tôt.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Pourquoi séparer les points de terminaison de vivacité et de préparation dans un service Fastify déployé ?",
    "options": [
      "La vivacité répond à bon marché que le processus est debout, tandis que la préparation vérifie en plus les dépendances avant le routage du trafic",
      "Les deux doivent toucher la base de données",
      "La préparation renvoie des corps de réponse",
      "Les orchestrateurs n'utilisent que la préparation"
    ],
    "correctIndex": 0,
    "explanation": "La vivacité ne doit pas dépendre de systèmes en aval, sinon une panne de base de données redémarre des processus sains. La préparation bloque le trafic tant que les dépendances requises par la route ne sont pas joignables.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Quel est l'effet de forceCloseConnections: 'idle' pendant close() ?",
    "options": [
      "Il rejette toutes les nouvelles requêtes avec 503",
      "Il ferme forciblement uniquement les connexions inactives, laissant les requêtes en cours se terminer",
      "Il tue immédiatement les requêtes en cours",
      "Il désactive le keep-alive pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "Le réglage 'idle' cible les sockets keep-alive inactifs qui retarderaient sinon l'arrêt, sans avorter les requêtes déjà en cours de traitement. Un booléen true est plus agressif.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Pourquoi exécuter le pretty-printing de pino en production est-il déconseillé ?",
    "options": [
      "La sortie pretty ne peut pas être analysée par les expéditeurs de journaux",
      "Le mode pretty utilise un transport worker qui ajoute une surcharge et formate pour les humains, pas pour les pipelines d'agrégation",
      "Il désactive entièrement les journaux JSON",
      "Il change les niveaux de journal"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty est une aide au développement : transformer chaque ligne dans un thread worker coûte en débit et casse l'analyse machine. Expédiez des lignes JSON brutes en production et prétty-printez, si besoin, au moment de la consommation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Pourquoi brancher sur error.code dans un gestionnaire d'erreurs personnalisé plutôt que de correspondre au texte du message ?",
    "options": [
      "Les messages sont localisés",
      "Les messages peuvent être longs",
      "Les codes sont toujours numériques",
      "Des codes comme FST_ERR_VALIDATION sont des identifiants stables, tandis que les messages sont du texte humain susceptible de changer"
    ],
    "correctIndex": 3,
    "explanation": "Les erreurs Fastify portent des codes FST_ERR_* stables. Correspondre au code rend les cas particuliers (validation, limites de parseur, routes dupliquées) robustes entre les versions où la formulation peut différer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Quel argument un hook onListen reçoit-il ?",
    "options": [
      "L'adresse sur laquelle le serveur écoute",
      "Chaque route",
      "L'objet requête",
      "Uniquement le numéro de port sous forme d'objet"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks onListen s'exécutent après listen avec l'adresse liée. Les tests en inject seul n'écoutent jamais, donc onListen ne s'y exécute pas, conformément à son objectif orienté socket.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Dans un hook async, à quoi équivaut le fait de lever une erreur ?",
    "options": [
      "Journaliser et continuer",
      "Appeler done(error) : la requête échoue dans le gestionnaire d'erreurs et les hooks/handler ultérieurs sont sautés",
      "Envoyer automatiquement un 200",
      "Réessayer le hook"
    ],
    "correctIndex": 1,
    "explanation": "Un hook async rejeté est traité comme done(error). Fastify le route vers le gestionnaire d'erreurs, donc les hooks async doivent lever délibérément plutôt qu'avaler les erreurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Pourquoi décorer avec une clé Symbol dans certains plugins ?",
    "options": [
      "Les symboles sont plus rapides",
      "Les symboles s'impriment plus joliment",
      "Une décoration nommée par un Symbol ne peut pas entrer en collision avec des décorations nommées par chaîne d'autres plugins dans le même périmètre",
      "Les symboles sautent l'encapsulation"
    ],
    "correctIndex": 2,
    "explanation": "Les noms de chaîne dupliqués lèvent une erreur, donc les bibliothèques utilisent des clés Symbol pour éviter les conflits avec les décorations utilisateur. L'accès utilise le même Symbol exporté avec getDecorator/hasDecorator.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Un périmètre enfant décore 'token' là où le parent a déjà 'token'. Qui voit quelle valeur ?",
    "options": [
      "Le démarrage lève une erreur partout",
      "La valeur du parent est supprimée",
      "Les deux périmètres voient la valeur de l'enfant",
      "L'enfant voit sa propre valeur masquante, tandis que le parent et les frères conservent la valeur du parent"
    ],
    "correctIndex": 3,
    "explanation": "Décorer le même nom dans un périmètre descendant le masque là sans muter l'ancêtre. Les contrôles de doublon s'appliquent par périmètre, donc le masquage dans les enfants est autorisé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que fait le passage d'options https à Fastify() lorsqu'aucun serverFactory n'est donné ?",
    "options": [
      "Fastify crée un serveur HTTPS avec le matériel clé/certificat fourni pour la terminaison TLS en processus",
      "Il valide uniquement les certificats",
      "Il active automatiquement HTTP/2",
      "Il stocke des options pour un proxy"
    ],
    "correctIndex": 0,
    "explanation": "L'option de fabrique https transmet les options TLS à la création du serveur HTTPS de Node. De nombreux déploiements terminent TLS chez un proxy et exécutent du HTTP simple en interne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Après que SIGTERM démarre close(), que doit faire une application si close() ne s'est pas résolu dans le délai de grâce de l'orchestrateur ?",
    "options": [
      "Attendre indéfiniment",
      "Forcer la sortie du processus après des tentatives de nettoyage, car l'orchestrateur enverra de toute façon SIGKILL et un journal ordonné compte",
      "Enregistrer plus de routes",
      "Appeler à nouveau listen()"
    ],
    "correctIndex": 1,
    "explanation": "Les délais de grâce sont finis : si l'arrêt se bloque (par exemple sur des handles fuites), sortir explicitement après un délai évite un SIGKILL incontrôlé. Le délai doit dépasser le temps de drainage normal.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Un fournisseur de types seul change-t-il la validation ou la sérialisation à l'exécution ?",
    "options": [
      "Toujours, il remplace Ajv",
      "Oui pour chaque fournisseur",
      "Non : certains fournisseurs (JSON-Schema-to-TS) ne servent qu'à la compilation, tandis que d'autres installent des compilateurs validateur/sérialiseur dans le cadre de la configuration du fournisseur",
      "Il désactive les schémas"
    ],
    "correctIndex": 2,
    "explanation": "Les fournisseurs diffèrent : schema-to-TS infère uniquement les types et laisse Ajv/fast-json-stringify à l'exécution, tandis que les fournisseurs de style zod installent des compilateurs afin qu'une définition pilote les deux. Vérifiez ce que votre fournisseur câble réellement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "ignoreDuplicateSlashes est activé et GET /users/:id est enregistré. Une requête GET //users//42 arrive. Que se passe-t-il ?",
    "options": [
      "404 car les doubles slashes ne correspondent jamais",
      "Le démarrage échoue",
      "Le handler s'exécute avec params.id '42' après réduction des slashes dupliqués pour l'appariement",
      "Le handler s'exécute avec un id vide"
    ],
    "correctIndex": 2,
    "explanation": "La réduction des slashes dupliqués normalise //users//42 vers la forme à slash unique pour l'appariement. L'id capturé reste la chaîne '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Un handler fait reply.type('text/plain').send('hello'). Sans l'appel type, il enverrait de toute façon une chaîne. Qu'observe le client ?",
    "options": [
      "Content-Type text/plain; charset=utf-8 avec le corps hello",
      "Content-Type application/json",
      "Une erreur 415",
      "Le corps hello sans Content-Type"
    ],
    "correctIndex": 0,
    "explanation": "type() positionne explicitement le Content-Type de la réponse et renvoie la reply. Envoyer ensuite une chaîne l'écrit dans ce type média.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Un handler appelle reply.send({ a: 1 }), vérifie reply.sent (vrai), puis appelle reply.send({ b: 2 }). Que reçoit le client ?",
    "options": [
      "Les deux objets fusionnés",
      "{ a: 1 } uniquement ; le second envoi est ignoré/averti comme déjà envoyé",
      "{ b: 2 } uniquement",
      "Un 500 pour double envoi"
    ],
    "correctIndex": 1,
    "explanation": "Une fois envoyé, les tentatives d'envoi suivantes ne remplacent pas la réponse déjà engagée. reply.sent est le garde à vérifier avant de renvoyer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Un schéma de corps est { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } }. POST { name: 'Ada', admin: true } arrive. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute et voit les deux champs",
      "Le handler s'exécute avec admin retiré",
      "Erreur de validation 400 avant le handler, car admin n'est pas autorisé",
      "Erreur de sérialisation 500"
    ],
    "correctIndex": 2,
    "explanation": "additionalProperties false fait des clés non déclarées un échec de validation, contrairement au passage par défaut. Le handler est sauté et le client reçoit l'enveloppe 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "addSchema enregistre $id 'common' avec definitions: { id: { type: 'string', pattern: '^\\\\d+$' } }. Un corps de route utilise { $ref: 'common#/definitions/id' } pour un champ. POST avec id 'abc' arrive. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute ; les fragments sont ignorés",
      "Le démarrage échoue pour $id manquant",
      "La valeur est coercée en nombre",
      "Erreur de validation 400 car 'abc' viole le motif référencé"
    ],
    "correctIndex": 3,
    "explanation": "Le fragment sélectionne definitions/id dans le schéma common enregistré. Son motif est appliqué par Ajv, donc une chaîne non numérique échoue la validation avant le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Un schéma de réponse 200 est { type: 'array', items: { type: 'object', properties: { id: { type: 'integer' } } } }. Le handler renvoie [{ id: 1, secret: 's' }, { id: 2 }]. Qu'est-ce qui est envoyé ?",
    "options": [
      "[{ id: 1 }, { id: 2 }] avec secret retiré de chaque élément",
      "Tous les champs y compris secret",
      "Une erreur de sérialisation pour tableaux",
      "Uniquement le premier élément"
    ],
    "correctIndex": 0,
    "explanation": "Les schémas racine tableau appliquent le schéma items par élément. fast-json-stringify met id en liste blanche dans chaque objet et supprime secret.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Un schéma de corps exige token. Un hook preValidation positionne request.body.token = 'generated' lorsqu'il manque. Le client POSTe {} sans token. Que se passe-t-il ?",
    "options": [
      "400 avant le hook",
      "Le handler s'exécute et voit token 'generated' ; preValidation s'est exécuté avant la validation qui a satisfait l'exigence",
      "Le handler s'exécute avec token undefined",
      "Le démarrage lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "preValidation s'exécute après l'analyse mais avant la validation par schéma, donc sa mutation est ce que la validation vérifie. Générer là des champs requis est l'usage documenté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Le code appelle removeAllContentTypeParsers() et n'enregistre aucun remplaçant, puis un POST avec Content-Type application/json arrive. Que se passe-t-il ?",
    "options": [
      "L'analyse JSON intégrée fonctionne toujours",
      "Le corps est ignoré et le handler s'exécute",
      "415 Unsupported Media Type car aucun parseur ne correspond au type média",
      "500 plantage de parseur"
    ],
    "correctIndex": 2,
    "explanation": "Retirer tous les parseurs ne laisse aucun handler pour application/json. Fastify répond 415 avant le handler de route car le corps ne peut pas être analysé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Un plugin utilitaire enveloppé avec fastify-plugin décore fastify.utils. Il est enregistré en premier, puis un plugin de routes lit fastify.utils dans son handler. Que se passe-t-il ?",
    "options": [
      "Le plugin de routes lève une erreur de décorateur manquant",
      "Seule la racine voit utils",
      "L'ordre de démarrage le randomise",
      "Le handler lit fastify.utils avec succès car le skip-override expose la décoration aux périmètres ultérieurs"
    ],
    "correctIndex": 3,
    "explanation": "fastify-plugin brise l'encapsulation pour ce plugin, et le chargement séquentiel rend la décoration disponible aux plugins ensuite enregistrés et aux routes racine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "La racine décore token 'root'. Un plugin enfant décore token 'child' et son handler renvoie this.token (handler fonction). Un handler racine renvoie this.token. Que renvoie chacun ?",
    "options": [
      "Enfant 'child', racine 'root' (le périmètre enfant ne masque que lui-même)",
      "Les deux 'child'",
      "Les deux 'root'",
      "Le démarrage échoue pour décoration dupliquée"
    ],
    "correctIndex": 0,
    "explanation": "Décorer le même nom dans un périmètre descendant masque localement la valeur de l'ancêtre. L'instance parente est inchangée, donc les handlers racine voient toujours 'root'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Un plugin décore fastify[SYM] = 7 avec un Symbol exporté et un handler lit fastify.getDecorator(SYM). Qu'est-ce qui est renvoyé ?",
    "options": [
      "undefined ; les symboles ne peuvent pas être des décorations",
      "7, la décoration à clé symbole du périmètre",
      "Une erreur de nom dupliqué au démarrage",
      "Uniquement la chaîne nom de propriété 'Symbol()'"
    ],
    "correctIndex": 1,
    "explanation": "Les clés Symbol sont des noms de décoration de première classe, évitant les collisions avec les clés chaîne. getDecorator avec ce même Symbol récupère la valeur dans le périmètre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "maxParamLength est positionné à 3 et la route /files/:name existe. GET /files/abcdef arrive. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute tronqué à 'abc'",
      "Le handler s'exécute avec name 'abcdef'",
      "404 car le segment capturé dépasse la longueur maximale et la route ne correspond pas",
      "Erreur de validation 400"
    ],
    "correctIndex": 2,
    "explanation": "maxParamLength plafonne la longueur du segment capturé pendant l'appariement. 'abcdef' est trop long pour :name, donc find-my-way ne fait pas correspondre cette route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Un preHandler async fait await check(); si (!ok) throw Object.assign(new Error('denied'), { statusCode: 403 }). Que se passe-t-il en cas d'échec ?",
    "options": [
      "Le handler s'exécute toujours",
      "Le processus plante",
      "La requête se bloque",
      "Lever dans le hook async route vers le gestionnaire d'erreurs avec 403 ; le handler ne s'exécute jamais"
    ],
    "correctIndex": 3,
    "explanation": "Un hook async rejeté équivaut à done(error). Le gestionnaire d'erreurs produit la réponse 403 et les étapes ultérieures du cycle de vie sont sautées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Un setErrorHandler personnalisé répond 422 lorsque error.code === 'FST_ERR_VALIDATION', sinon reply.send(error). Un corps invalide arrive, puis un handler lève une Error simple. Quels statuts en résultent ?",
    "options": [
      "422 pour la validation, 500 pour l'erreur simple",
      "400 pour les deux",
      "422 pour les deux",
      "500 pour la validation, 422 pour l'erreur simple"
    ],
    "correctIndex": 0,
    "explanation": "Les échecs de validation portent le code stable FST_ERR_VALIDATION, donc la branche les attrape spécifiquement. Les erreurs simples retombent sur reply.send(error) et prennent 500 par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Une application de test utilise logger avec un transport pino-pretty. Un handler appelle req.log.info('hi'). À quoi ressemble la sortie du test ?",
    "options": [
      "JSON brut avec pid et hostname",
      "Rien ; le mode pretty fait taire les journaux",
      "Des lignes pretty formatées pour l'humain (level, time, message) plutôt que du JSON brut",
      "Une erreur de démarrage"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty formate les lignes pour la lecture humaine via un transport. C'est pratique dans les terminaux de développement mais ce n'est pas le JSON brut attendu par les pipelines de production.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Un test appelle inject({ url: '/search', querystring: { q: 'a b', page: 2 } }) contre un handler qui renvoie req.query (sans schéma). Que voit le handler ?",
    "options": [
      "{ q: 'a b', page: 2 } avec page comme nombre",
      "{ q: 'a b', page: '2' } comme chaînes, espace encodé dans le transport",
      "{ q: 'a%20b' } brut",
      "Query vide"
    ],
    "correctIndex": 1,
    "explanation": "inject encode l'objet querystring dans l'URL ; sans schéma, le handler l'analyse à nouveau en chaînes. 'a b' survit comme un espace décodé dans la valeur.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "request-reply"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Un plugin websocket transmet maxPayload: 10. Un client envoie un message texte de 100 octets. Qu'advient-il de cette connexion ?",
    "options": [
      "Le message est tronqué à 10 octets et renvoyé en écho",
      "Le serveur le renvoie quand même en écho",
      "Seul l'expéditeur est journalisé",
      "Le message surdimensionné est rejeté et la connexion est fermée par la couche ws"
    ],
    "correctIndex": 3,
    "explanation": "ws applique maxPayload aux trames reçues. Le dépasser ferme la connexion plutôt que de livrer le message surdimensionné au handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "const plugin: FastifyPluginCallback = (instance, opts, done) => { instance.get('/x', handler); done(); }. Le handler lit opts.prefix. Qu'est-ce que opts ici ?",
    "options": [
      "L'objet d'options passé à register() pour ce plugin, typé par le générique du plugin",
      "L'instance Fastify elle-même",
      "Toujours vide",
      "Les options de route pour /x"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre central de FastifyPluginCallback est l'option de plugin fournie à register(). Le typer vérifie à la compilation des accès tels que opts.prefix.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "La route A est enregistrée, puis app.withTypeProvider<JsonSchemaToTsProvider>() est chaînée, puis la route B est enregistrée avec des schémas as-const. Quel typage s'applique ?",
    "options": [
      "B reçoit des types inférés du schéma ; A conserve son typage antérieur (sans fournisseur)",
      "Les deux sont inférés rétroactivement",
      "Aucun ne reçoit de types de fournisseur",
      "A échoue à la compilation"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider change le type d'instance pour les enregistrements suivants uniquement. La route A était déjà typée sous l'ancien fournisseur, tandis que B bénéficie de la nouvelle inférence.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "GET /health/live renvoie 200 inconditionnellement ; GET /health/ready vérifie la base de données et échoue actuellement. Un orchestrateur sonde les deux pendant une panne de base de données. Que se passe-t-il ?",
    "options": [
      "Les deux points de terminaison échouent et le pod redémarre",
      "La vivacité continue de passer afin que le processus ne redémarre pas, tandis que la préparation échoue afin que le trafic soit retenu",
      "La préparation passe depuis le cache",
      "Les sondes sont ignorées"
    ],
    "correctIndex": 2,
    "explanation": "Séparer les contrôles réalise exactement cela : un échec de dépendance supprime la préparation sans tuer un processus sain. Redémarrer ne réparerait pas la base de données.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "forceCloseConnections vaut 'idle'. close() est appelé avec une requête en cours qui se termine et un socket keep-alive inactif ouvert. Qu'est-ce qui se termine ?",
    "options": [
      "Close se bloque sur le socket inactif",
      "La requête en cours est avortée en pleine réponse",
      "Close attend indéfiniment",
      "Le socket inactif est fermé, la requête en cours se termine, et close() se résout ensuite"
    ],
    "correctIndex": 3,
    "explanation": "'idle' cible les sockets sans requête active, qui sont la cause habituelle d'un blocage de close(). Le travail en cours peut se drainer avant la fin de l'arrêt.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Après l'enregistrement des routes de l'application, un développeur appelle console.log(fastify.printRoutes()). Que montrera la sortie ?",
    "options": [
      "Un arbre de routes indenté listant les chemins enregistrés avec préfixes/méthodes",
      "Uniquement la route racine '/'",
      "Des journaux de requêtes",
      "Une chaîne vide"
    ],
    "correctIndex": 0,
    "explanation": "printRoutes affiche l'arbre du routeur afin que les erreurs de préfixe et de contrainte soient visibles d'un coup d'œil. Il reflète ce qui est enregistré au moment de l'appel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "trustProxy: true. Une requête arrive via un proxy avec X-Forwarded-Host: api.example.com et X-Forwarded-Proto: https. Un handler renvoie { host: req.hostname, proto: req.protocol }. Qu'est-ce qui est renvoyé ?",
    "options": [
      "{ host: '127.0.0.1', proto: 'http' }",
      "{ host: 'api.example.com', proto: 'https' } depuis les en-têtes de transfert",
      "{ host: undefined, proto: undefined }",
      "Un 400"
    ],
    "correctIndex": 1,
    "explanation": "Avec trustProxy, hostname/protocol honorent X-Forwarded-Host/Proto. Cela restaure les valeurs publiques que le client a réellement utilisées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Un client POSTe application/json; charset=iso-8859-1 avec un corps JSON vers une route utilisant le parseur intégré. Que se passe-t-il ?",
    "options": [
      "Le corps s'analyse en UTF-8 quand même",
      "Le handler s'exécute avec du mojibake",
      "Erreur 415/parseur avant le handler ; le parseur intégré ne prend en charge que les charsets utf-8",
      "Le démarrage échoue"
    ],
    "correctIndex": 2,
    "explanation": "Le parseur JSON intégré restreint les charsets à utf-8. Du JSON non utf-8 exige un parseur personnalisé qui décode lui-même le charset déclaré.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ajv customOptions positionne allErrors: true et schemaErrorFormatter joint tous les messages avec '; '. Un corps sans 'name' et avec un 'age' du mauvais type arrive. Que voit le client ?",
    "options": [
      "500 avec les deux messages",
      "400 nommant uniquement la première erreur",
      "Un corps 400 vide",
      "400 dont le message contient les deux erreurs de champs jointes par le formateur"
    ],
    "correctIndex": 3,
    "explanation": "allErrors fait collecter à Ajv chaque échec, et le formateur les reçoit tous. Son message renvoyé devient le message du payload 400, donc les deux problèmes sont rapportés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Un schéma de réponse 200 est { type: 'number' }. Le handler renvoie 42. Quel corps le client reçoit-il ?",
    "options": [
      "42 comme corps nombre JSON",
      "Un objet { value: 42 }",
      "Une erreur de sérialisation",
      "Corps vide"
    ],
    "correctIndex": 0,
    "explanation": "Les schémas racine n'ont pas besoin d'être des objets : un schéma number sérialise le nombre nu. fast-json-stringify compile ce type racine comme tout autre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Un hook onListen pousse 'listened' dans un tableau. Un test utilise uniquement await app.inject({ url: '/' }) et n'appelle jamais listen(). Qu'y a-t-il dans le tableau ?",
    "options": [
      "['listened']",
      "[] ; onListen exige un vrai listen() et inject ne le déclenche pas",
      "['ready']",
      "Il lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "onListen se déclenche avec l'adresse liée après listen(). inject démarre plugins et routes sans lier de socket, donc aucun événement listen ne se produit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Un plugin est enregistré mais une route omet websocket: true et son handler renvoie { ok: true }. Un GET HTTP simple vers ce chemin arrive. Que se passe-t-il ?",
    "options": [
      "L'upgrade est forcé",
      "Réponse 501",
      "JSON { ok: true } depuis le handler normal",
      "La signature du handler socket est utilisée"
    ],
    "correctIndex": 2,
    "explanation": "Sans websocket: true, la route est une route HTTP ordinaire. Seules les routes qui optent reçoivent le handler (socket, req) et l'interception d'upgrade.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Une route est écrite fastify.post<{ Body: { title: string } }>('/posts', handler) et dans le handler le code lit req.body.title.toUpperCase(). Qu'en conclut TypeScript ?",
    "options": [
      "title est any",
      "title est unknown",
      "Le handler ne compile pas sans schéma",
      "title est une chaîne, donc toUpperCase() se vérifie par rapport au générique Body déclaré"
    ],
    "correctIndex": 3,
    "explanation": "Le générique Body forme FastifyRequest pour cette route. req.body.title est donc une chaîne à la compilation, indépendamment de tout schéma à l'exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Avec un fournisseur de types adossé à Zod et des compilateurs installés, un schéma de route POST attend { count: number }. Un client envoie { count: 'three' }. Que se passe-t-il à l'exécution ?",
    "options": [
      "Erreur de validation 400 depuis le compilateur validateur du fournisseur avant le handler",
      "Le handler s'exécute avec count comme chaîne",
      "Contrôle uniquement à la compilation, l'exécution passe",
      "Erreur de sérialisation 500"
    ],
    "correctIndex": 0,
    "explanation": "Les fournisseurs Zod câblent des compilateurs à l'exécution, donc une entrée invalide échoue à la validation avant le handler comme avec des schémas Ajv. Cela diffère des fournisseurs réservés à la compilation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Une application conteneurisée écoute avec host '::' sur le port 3000 et publie 3000. Un client IPv4 curl le port publié. Qu'attendre sur un hôte double pile ?",
    "options": [
      "Connexion refusée car :: est réservé à IPv6",
      "Joignable : :: lie toutes les interfaces et accepte les connexions IPv4 mappées sur les systèmes double pile",
      "Fastify rejette les clients IPv4",
      "Redirection vers IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Lier :: écoute sur IPv6 et, là où la double pile est activée, aussi sur les adresses IPv6 mappées IPv4. C'est pourquoi '::' est un choix de liaison conteneur courant.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Handler SIGTERM : setTimeout(() => process.exit(1), 5000).unref(); await fastify.close(). Un drainage normal prend 100 ms. Que se passe-t-il ?",
    "options": [
      "Le processus attend les 5 s complètes puis sort avec 1",
      "Le code de sortie 0 est forcé à 100 ms",
      "Close ne se résout jamais",
      "close() se résout à ~100 ms et le minuteur unref'd ne maintient pas le processus en vie ensuite"
    ],
    "correctIndex": 3,
    "explanation": "Le minuteur n'est qu'un chien de garde pour un close bloqué ; unref signifie qu'il ne peut pas à lui seul maintenir la boucle d'événements ouverte. Un drainage normal se termine et le processus peut sortir rapidement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/echo', headers: { 'content-type': 'text/plain' }, payload: 'hello' }) touche un handler qui renvoie { body: req.body }. Qu'est-ce qui est renvoyé ?",
    "options": [
      "{ body: 'hello' }",
      "{ body: { hello: true } }",
      "{ body: '' }",
      "415 car inject ne peut pas envoyer de texte"
    ],
    "correctIndex": 0,
    "explanation": "Avec un en-tête text/plain explicite et un payload chaîne, le parseur texte intégré fournit la chaîne brute comme corps. inject ne force pas JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Un handler async fait setTimeout(() => reply.send({ late: true }), 20); return reply;. Le client attend. Qu'est-ce qui est envoyé ?",
    "options": [
      "Une réponse vide immédiate",
      "{ late: true } lorsque le minuteur envoie, car renvoyer reply fait attendre Fastify",
      "Une erreur 500 de payload undefined",
      "Rien, jamais"
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer (ou attendre) reply indique à Fastify que la réponse sera envoyée externement, donc il n'envoie pas automatiquement d'abord la valeur résolue. L'envoi différé termine alors la réponse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Un handler fait return reply.code(301).redirect('/new'). Qu'observe le client ?",
    "options": [
      "200 avec le corps /new",
      "301 exécuté deux fois",
      "Statut 301 avec Location: /new et aucun corps significatif",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "redirect positionne Location et envoie la réponse de redirection avec le statut donné. Chaîner code(301) avant conserve la sémantique de redirection permanente.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Un schéma de querystring déclare verbose: { type: 'boolean' }. GET /?verbose=true atteint le handler. Que vaut req.query.verbose ?",
    "options": [
      "La chaîne 'true'",
      "undefined",
      "true booléen, coercé par Ajv depuis la chaîne du querystring",
      "Un tableau [true]"
    ],
    "correctIndex": 2,
    "explanation": "La coercition Ajv par défaut de Fastify convertit 'true' en booléen true pour une propriété de query typée boolean avant l'exécution du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Deux plugins dans le même périmètre appellent tous deux addSchema({ $id: 'user', ... }) avec des formes différentes, puis ready() est attendu. Que se passe-t-il ?",
    "options": [
      "Le second schéma gagne silencieusement",
      "Les routes choisissent la forme la plus récente",
      "Les deux coexistent",
      "Le démarrage/la compilation échoue avec une erreur de $id dupliqué pour ce périmètre"
    ],
    "correctIndex": 3,
    "explanation": "L'unicité du $id par périmètre empêche les références ambiguës. Enregistrez le schéma partagé une fois avec une seule forme au lieu de le réajouter par plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Les schémas de réponse sont { default: { properties: { msg } }, 200: { properties: { id } } }. Un handler répond 200 { id: 1, msg: 'hi' }, et un autre répond 201 { id: 2, msg: 'yo' }. Qu'est-ce qui est envoyé dans chaque cas ?",
    "options": [
      "200 : { id: 1 } ; 201 : { msg: 'yo' } via le schéma par défaut",
      "Les deux envoient tout",
      "Les deux n'envoient rien",
      "200 utilise default, 201 utilise le schéma 200"
    ],
    "correctIndex": 0,
    "explanation": "Le schéma 200 spécifique gagne pour les 200, tandis que les codes non appariés tels que 201 retombent sur default. Chaque réponse est mise en liste blanche par son schéma applicable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Un parseur personnalisé pour application/x-shout analyse le corps chaîne en { shout: body.toUpperCase() }. Un POST avec le corps 'hey' arrive et le handler renvoie req.body. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ shout: 'HEY' } depuis l'objet produit par le parseur",
      "{ shout: 'hey' }",
      "La chaîne brute 'HEY'",
      "415 car le type est personnalisé"
    ],
    "correctIndex": 1,
    "explanation": "Ce qu'un parseur de type de contenu renvoie devient request.body. Ici l'objet du parseur coule vers le handler et est sérialisé en retour en JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "fastify.register(plugin, () => ({ token: fastify.token })) s'exécute après qu'un plugin fastify-plugin a décoré token 'abc'. Quelle valeur de token le plugin reçoit-il ?",
    "options": [
      "undefined, les options sont statiques",
      "Toute l'instance",
      "'abc', évalué depuis le parent au moment de l'enregistrement",
      "Le démarrage échoue"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction d'options de register reçoit l'instance parente courante, donc des décorations de plugins antérieurs peuvent être transmises comme options de plugin dans l'ordre de chargement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "La racine décore items = []. Un plugin enfant (sans fp) pousse 'child' dans this.items pendant le chargement. Un handler racine renvoie plus tard fastify.items. Que contient-il ?",
    "options": [
      "[] inchangé",
      "['child'] muté via le tableau hérité",
      "Undefined",
      "Erreur de doublon au démarrage"
    ],
    "correctIndex": 3,
    "explanation": "L'encapsulation partage les objets hérités par référence : pousser mute le tableau du parent. Réassigner un nouveau tableau dans l'enfant masquerait plutôt localement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "decorateReply('ok', function (data) { return this.code(200).send({ data }) }) est enregistré à la racine. Un handler fait return reply.ok(5) dans une fonction async. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ data: 5 } avec 200, car this est la reply à l'intérieur du décorateur",
      "{ data: undefined }",
      "500 erreur de liaison this",
      "Une redirection"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions decorateReply s'exécutent avec this lié à la reply lorsqu'elles sont appelées comme reply.ok(). Renvoyer son résultat (la reply) depuis un handler async préserve le payload envoyé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "genReqId renvoie 'trace-9'. Un handler appelle req.log.info({ userId: 9 }, 'login'). Quel reqId apparaît sur la ligne de journal ?",
    "options": [
      "Un UUID aléatoire à la place",
      "'trace-9', l'id de requête généré porté par le journaliseur enfant",
      "undefined",
      "La valeur userId"
    ],
    "correctIndex": 1,
    "explanation": "Le journaliseur enfant par requête est lié avec l'id généré. Les lignes de cette requête portent reqId 'trace-9' aux côtés des champs journalisés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "La route /posts/:id? est enregistrée. GET /posts arrive et le handler renvoie { id: req.params.id ?? null }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: 'posts' }",
      "{ id: '' }",
      "{ id: null } car le paramètre optionnel est absent",
      "{ id: 0 }"
    ],
    "correctIndex": 2,
    "explanation": "Le ? final rend :id optionnel, donc /posts correspond avec params.id undefined. Le ?? du handler le transforme en null dans le payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Un handler lève Object.assign(new Error('bad'), { statusCode: 400, validation: [{ instancePath: '/x' }], validationContext: 'body' }). Un gestionnaire d'erreurs personnalisé répond { ctx: error.validationContext, count: error.validation.length }. Qu'est-ce qui est envoyé ?",
    "options": [
      "500 générique",
      "400 avec uniquement l'enveloppe par défaut",
      "Un corps vide",
      "400 avec { ctx: 'body', count: 1 } depuis les champs de validation de l'erreur"
    ],
    "correctIndex": 3,
    "explanation": "Les objets d'erreur atteignant le handler conservent des champs personnalisés tels que validation et validationContext. Le handler peut brancher dessus tandis que reply.send préserve normalement le statut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Un hook onSend fait reply.header('x-on-send', 'yes'); return payload;. Un handler envoie { ok: true } sans schéma de réponse onSend. Qu'observe le client ?",
    "options": [
      "En-tête x-on-send: yes plus le corps JSON",
      "En-tête retiré par Fastify",
      "Un 500 dû à la mutation d'en-tête",
      "Uniquement l'en-tête, aucun corps"
    ],
    "correctIndex": 0,
    "explanation": "onSend s'exécute avant l'écriture du payload, donc les en-têtes positionnés sur la reply là atteignent encore le client. Renvoyer le payload inchangé conserve le corps intact.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "listen({ port: 0 }) est appelé et le démarrage lit ensuite fastify.server.address().port. Quelle valeur est journalisée ?",
    "options": [
      "0 exactement",
      "Le port éphémère attribué par le système (> 0)",
      "3000 par défaut",
      "null car l'adresse est indisponible"
    ],
    "correctIndex": 1,
    "explanation": "Le port 0 demande au système un port éphémère libre. server.address().port révèle ensuite le port réellement lié, utile pour les tests utilisant de vrais sockets.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "const plugin: FastifyPluginAsync<{ prefix?: string }> = async (instance, opts) => { instance.get(opts.prefix ?? '/x', handler) }. register(plugin, {}) est appelé. Quelle route est enregistrée ?",
    "options": [
      "La racine '/'",
      "opts lui-même comme chemin provoque une erreur au démarrage",
      "'/x' car prefix est undefined et le repli s'applique",
      "Aucune route n'est enregistrée"
    ],
    "correctIndex": 2,
    "explanation": "Les génériques du plugin typent opts comme { prefix?: string }, et {} laisse prefix undefined. Le repli ?? enregistre donc /x.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Avec uniquement le fournisseur JSON-Schema-to-TS (sans permutation de compilateur à l'exécution), un handler JS-ignorant-TS envoie un champ non déclaré sous un schéma de réponse listant uniquement id. À l'exécution, qu'est-ce qui est envoyé ?",
    "options": [
      "Une erreur de compilation arrête le serveur",
      "Le champ non déclaré est envoyé car TS a été contourné",
      "Une réponse de validation 400",
      "Uniquement { id } car la sérialisation par schéma retire toujours les champs non déclarés à l'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Ce fournisseur ne sert qu'à la compilation : à l'exécution, Ajv et fast-json-stringify restent utilisés. La vérification de types peut être contournée en JS simple, mais les schémas de réponse continuent de mettre la sortie en liste blanche.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "serialization"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Dans un handler websocket, le code fait socket.on('pong', () => log('alive')); socket.ping(); et le client répond automatiquement pong. Qu'est-ce qui est observé ?",
    "options": [
      "'alive' journalisé à l'arrivée du pong",
      "La connexion se ferme immédiatement",
      "Un 404",
      "Rien car ping est réservé à HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Les clients ws répondent automatiquement aux trames ping par pong. Écouter 'pong' est le contrôle de vivacité standard des connexions semi-ouvertes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Que garantit fastify.after(callback) ?",
    "options": [
      "Il s'exécute immédiatement, avant le chargement de tout plugin",
      "Il s'exécute après la fin du chargement des plugins précédemment enregistrés, en recevant toute erreur de démarrage",
      "Il ferme le serveur",
      "Il enregistre une route"
    ],
    "correctIndex": 1,
    "explanation": "after() met un callback en file dans la séquence de démarrage après les plugins enregistrés plus tôt. C'est l'endroit fiable pour faire remonter les erreurs de chargement ou ajouter des décorations une fois les dépendances prêtes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Que fait reply.callNotFound() dans un handler ?",
    "options": [
      "Il lève manuellement une erreur 404",
      "Il enregistre une route introuvable",
      "Il invoque le handler introuvable du périmètre/préfixe courant comme si aucune route ne correspondait",
      "Il redirige vers /404"
    ],
    "correctIndex": 2,
    "explanation": "callNotFound transmet le contrôle au handler introuvable encapsulé, préservant les réponses 404 spécifiques au périmètre. Ce n'est pas la même chose que lever une erreur avec statusCode 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Que fait reply.removeHeader(name) ?",
    "options": [
      "Supprime un en-tête de requête",
      "Supprime une route du routeur",
      "Supprime un en-tête de la réponse, généralement un positionné par un hook antérieur",
      "Efface tous les en-têtes y compris Content-Type géré par Fastify à l'envoi"
    ],
    "correctIndex": 2,
    "explanation": "removeHeader annule un en-tête de réponse précédemment positionné avant l'envoi. Il existe pour les hooks/plugins qui doivent défaire un en-tête ajouté plus tôt dans le cycle de vie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que change Fastify({ http2: true }) ?",
    "options": [
      "Il crée le serveur avec le serveur de compatibilité HTTP/2 de Node au lieu du serveur HTTP/1.1",
      "Il active globalement les WebSockets",
      "Il active le push HTTP/2 pour chaque route",
      "Il ne change que la documentation"
    ],
    "correctIndex": 0,
    "explanation": "L'option de fabrique http2 permute la création du serveur sous-jacent vers le mode de compatibilité http2.createServer tout en conservant le contrat de handler req/reply. Le TLS pour h2c vs https dépend toujours des options d'accompagnement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Outre true, quelles formes trustProxy peut-il prendre ?",
    "options": [
      "Uniquement un numéro de port",
      "Une liste/fonction décrivant les adresses ou sous-réseaux de proxys de confiance, afin que seuls les en-têtes X-Forwarded-* de ces sauts soient crus",
      "Uniquement une chaîne hostname de l'application",
      "Un préfixe de route"
    ],
    "correctIndex": 1,
    "explanation": "trustProxy peut être restreint à des proxys/sous-réseaux spécifiques, ou à une fonction décidant de la confiance par adresse. Faire confiance inconditionnellement à chaque saut permet aux clients d'usurper les en-têtes transférés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un handler async renvoie un flux lisible ?",
    "options": [
      "Fastify rejette les flux dans les handlers async",
      "Le flux doit d'abord être converti en chaîne",
      "Fastify pipe le flux comme corps de réponse, en diffusant les morceaux au fur et à mesure",
      "Seul le premier morceau est envoyé"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer un flux depuis un handler l'envoie via la gestion de reply, permettant des téléchargements diffusés sans mise en mémoire tampon. Les erreurs après le début de la diffusion ne peuvent pas changer le statut/les en-têtes déjà envoyés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Que se passe-t-il si un setErrorHandler personnalisé lève lui-même une erreur ?",
    "options": [
      "Le processus plante",
      "Fastify réessaie le handler personnalisé",
      "La réponse originale est envoyée inchangée",
      "Fastify retombe sur le gestionnaire d'erreurs par défaut pour l'erreur résultante"
    ],
    "correctIndex": 3,
    "explanation": "Un gestionnaire d'erreurs qui lève ne doit pas boucler ; Fastify escalade vers le handler par défaut. Gardez les handlers personnalisés simples et défensifs pour éviter de masquer l'erreur originale.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Quel piège suit decorateRequest('state', {}) avec une valeur par défaut objet partagé ?",
    "options": [
      "Chaque requête voit les mutations faites par les requêtes antérieures, car le même objet par défaut est partagé sauf remplacement par requête",
      "Les décorations sont gelées",
      "La valeur par défaut est clonée automatiquement par requête",
      "Seule la première requête le voit"
    ],
    "correctIndex": 0,
    "explanation": "decorateRequest installe la valeur donnée sur le prototype/les défauts de requête. Des défauts mutables tels que {} sont partagés entre requêtes, donc les hooks doivent assigner un objet neuf par requête lorsque l'isolement compte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Un plugin typé FastifyPluginAsync<Http2Server, Opts> est enregistré sur une application Fastify HTTP simple. Quel est le résultat TypeScript ?",
    "options": [
      "Il compile ; les serveurs sont interchangeables",
      "Une incohérence à la compilation sur le générique d'instance ; le plugin attend une instance typée HTTP/2",
      "Plantage à l'exécution uniquement",
      "Opts sont ignorés"
    ],
    "correctIndex": 1,
    "explanation": "Les génériques de plugin lient le type d'instance attendu. Enregistrer un plugin typé HTTP/2 sur une application typée HTTP est une erreur de type, qui attrape l'incohérence de serveur avant l'exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Pour un fournisseur adossé à Zod dans le style fastify-type-provider-zod, quelles pièces à l'exécution accompagnent le fournisseur de types ?",
    "options": [
      "Aucune ; types uniquement",
      "Un serveur HTTP séparé",
      "Des compilateurs validateur et sérialiseur construits depuis des schémas Zod, installés aux côtés du fournisseur",
      "Uniquement customOptions d'Ajv"
    ],
    "correctIndex": 2,
    "explanation": "Ce style fournit zodValidatorCompiler et zodSerializerCompiler à positionner sur l'application plus le générique ZodTypeProvider. Ensemble ils valident/sérialisent à l'exécution et infèrent les types à la compilation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Que décide l'option ws handleProtocols transmise par @fastify/websocket ?",
    "options": [
      "Le préfixe de route",
      "Les certificats TLS",
      "Les méthodes HTTP autorisées",
      "Quel sous-protocole WebSocket (depuis Sec-WebSocket-Protocol) est négocié pour la connexion"
    ],
    "correctIndex": 3,
    "explanation": "handleProtocols choisit le sous-protocole négocié pendant le handshake. Les clients doivent proposer un protocole que le serveur accepte, ou la valeur sélectionnée vient de ce callback/fonction.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Comment Fastify peut-il écouter sur un socket de domaine Unix au lieu d'un port TCP ?",
    "options": [
      "Passer une chaîne de chemin à listen() (par exemple listen({ path: '/run/app.sock' }))",
      "Utiliser port 'unix'",
      "Positionner host à 'unix'",
      "Les sockets Unix exigent uniquement serverFactory"
    ],
    "correctIndex": 0,
    "explanation": "listen accepte un chemin pour les sockets IPC/Unix, courants derrière des proxys inverses locaux. L'adresse liée rapportée ensuite est le chemin du socket plutôt que l'hôte/port.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Qu'entraîne l'appel de .json() sur une réponse inject() à payload vide ?",
    "options": [
      "Renvoie null en toute sécurité",
      "Lève une erreur d'analyse JSON car il n'y a aucun texte JSON à analyser",
      "Renvoie {}",
      "Renvoie le code de statut"
    ],
    "correctIndex": 1,
    "explanation": "Le json() de light-my-request analyse la chaîne du payload comme JSON. Les corps vides ou texte simple lèvent une erreur, donc les tests pour réponses 204/vides doivent asserter payload/statusCode à la place.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Avec logger: false, que se passe-t-il lorsqu'un handler appelle req.log.info('x') ?",
    "options": [
      "Il lève une erreur car aucun journaliseur n'existe",
      "Il plante au démarrage",
      "Rien n'est émis ; Fastify fournit une surface de journaliseur no-op afin que le code du handler n'ait pas à brancher",
      "Il écrit en texte sur stdout"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers peuvent journaliser inconditionnellement : avec la journalisation désactivée, le journaliseur enfant jette la sortie. Activer logger dans un environnement donné illumine alors ces appels sans changement de code.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Dans un hook onClose de style callback (instance, done), quand done doit-il être appelé ?",
    "options": [
      "Jamais ; renvoyer suffit",
      "De façon synchrone au début du hook",
      "Uniquement en cas d'erreur",
      "Après la fin du nettoyage async, afin que close() l'attende avant de se résoudre"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks onClose callback signalent l'achèvement avec done après la fin de leur travail async (pool.end(), fermeture de socket), ou done(err) en cas d'échec. Oublier done bloque l'arrêt.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Pourquoi utiliser parseAs: 'buffer' plutôt que 'string' pour un contenu binaire arbitraire ?",
    "options": [
      "Le décodage chaîne peut corrompre des octets invalides dans l'encodage supposé ; un Buffer préserve le payload exactement",
      "Les Buffers sont toujours analysés comme JSON",
      "Les parseurs chaîne ne peuvent pas recevoir de corps",
      "Les Buffers sautent bodyLimit"
    ],
    "correctIndex": 0,
    "explanation": "parseAs 'string' décode avec la sémantique chaîne de Node, avec perte pour des octets arbitraires. Les formats binaires (images, protobuf, archives) doivent arriver comme Buffer et être décodés par du code conscient du format.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Qu'advient-il d'un schéma de corps déclaré sur une route GET ?",
    "options": [
      "Il valide le querystring à la place",
      "Il n'est pas appliqué comme validation de corps car les requêtes GET ne portent pas de corps analysés comme POST/PUT/PATCH",
      "Il force l'envoi d'un corps",
      "Il devient un schéma de réponse"
    ],
    "correctIndex": 1,
    "explanation": "La validation de corps s'applique aux méthodes avec corps. Déclarer body sur GET ne fait pas analyser ni valider un payload GET par Fastify, ce qui ne surprend que si la liste des méthodes est oubliée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Un plugin enfant fait addSchema({ $id: 'childOnly' }). Que peut faire un périmètre de plugin frère avec ce $id ?",
    "options": [
      "Les périmètres frères l'héritent automatiquement",
      "La racine peut toujours le référencer",
      "Il est invisible là ; un $ref frère vers childOnly échoue sauf si un ancêtre l'enregistre",
      "Les frères partagent le périmètre de l'enfant"
    ],
    "correctIndex": 2,
    "explanation": "addSchema est encapsulé : les schémas sont visibles dans le périmètre d'enregistrement et ses descendants, pas les parents ni les frères. Hissez les schémas partagés vers un ancêtre commun pour une réutilisation entre plugins.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Lorsque plusieurs clés de schéma de réponse pourraient s'appliquer, quelle précédence Fastify utilise-t-il ?",
    "options": [
      "L'ordre d'enregistrement des clés",
      "'default' d'abord, puis les plages, puis les codes exacts",
      "Les plages battent toujours les codes exacts",
      "Le code de statut exact d'abord, puis les plages comme '2xx', puis 'default'"
    ],
    "correctIndex": 3,
    "explanation": "La spécificité gagne : un schéma de code exact écrase les schémas de plage, qui écrasent default. Cela permet aux équipes de former largement les cas courants et de traiter spécialement des codes individuels.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Deux handlers contraints par version existent pour un chemin : version '1.2.0' et '1.0.0'. Une requête envoie Accept-Version: 1.x. Quel handler est choisi ?",
    "options": [
      "La version satisfaisante la plus haute, '1.2.0'",
      "Aléatoire entre les correspondances",
      "Le premier enregistré indépendamment de la version",
      "404 car les plages ne sont pas prises en charge"
    ],
    "correctIndex": 0,
    "explanation": "Les contraintes de version apparient les plages semver depuis Accept-Version, en préférant la meilleure version satisfaisante. '1.x' aboutit donc sur le handler 1.2.0 dans cette configuration.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Qu'attend le fait d'attendre la valeur renvoyée par fastify.register(plugin) ?",
    "options": [
      "La première requête HTTP",
      "La fin du chargement du plugin, car le résultat instance/register est thenable dans la séquence de démarrage",
      "La fermeture du serveur",
      "Rien ; register est synchrone"
    ],
    "correctIndex": 1,
    "explanation": "register renvoie l'instance dont le thenable se résout lorsque les plugins en attente sont chargés (ou se rejette en cas d'erreur de démarrage). L'attendre sert à séquencer le code de configuration après les dépendances.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que exposent request.routeOptions et reply.routeOptions dans un handler ?",
    "options": [
      "Le flux brut de la requête",
      "Uniquement les schémas",
      "L'objet d'options de la route appariée (url, method, config, schema, métadonnées du handler) pour la route courante",
      "Les options de fabrique du serveur"
    ],
    "correctIndex": 2,
    "explanation": "routeOptions a remplacé l'ancien accès au contexte et est disponible depuis la requête comme la reply. Les valeurs de config par route se lisent ainsi dans les handlers partagés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Un flux renvoyé par un handler échoue à mi-envoi. Que peut changer le client à la réponse déjà en cours ?",
    "options": [
      "Fastify permute un corps JSON 500",
      "Le statut reste ce qui a déjà été envoyé ; le flux avorte/s'échoue simplement et les en-têtes/statut ne peuvent pas être révisés",
      "Le handler est relancé",
      "Une redirection est ajoutée"
    ],
    "correctIndex": 3,
    "explanation": "Une fois que les morceaux coulent, statut et en-têtes sont engagés. Les échecs en plein flux tronquent le corps et surface comme une erreur de connexion/flux, donc validez avant le début de la diffusion.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Deux appels inject() s'exécutent contre la même instance d'application, et le premier mute un tableau décoré. Que voit le second ?",
    "options": [
      "La mutation, car inject réutilise la même instance et le même état en processus",
      "Une application neuve automatiquement",
      "Uniquement les routes réenregistrées",
      "Une erreur car les instances sont à usage unique"
    ],
    "correctIndex": 0,
    "explanation": "inject distribue en processus sur l'instance existante ; il ne redémarre ni clone l'état. Les tests partageant une instance doivent tenir compte de la mutation entre tests ou construire des applications neuves.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "encapsulation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Pourquoi analyser et valider process.env.PORT au démarrage plutôt que de passer la chaîne brute à listen() ?",
    "options": [
      "listen n'accepte en pratique que des nombres, donc un PORT invalide doit échouer tôt avec une erreur de démarrage claire plutôt que de lier inopinément",
      "Les chaînes fonctionnent toujours",
      "PORT peut être un chemin de route",
      "Fastify lit lui-même PORT"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes injectent PORT comme chaîne ; convertir avec Number() et vérifier la plage fait remonter la mauvaise configuration au démarrage. listen({ port: rawString }) risque des erreurs confuses ou une coercition involontaire.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Pour params, quelles deux formes de schéma Fastify accepte-t-il ?",
    "options": [
      "Uniquement un schéma objet complet",
      "Uniquement une chaîne JSON",
      "Un schéma objet complet, ou un mapping abrégé listant directement le schéma de chaque paramètre",
      "Uniquement properties avec required"
    ],
    "correctIndex": 2,
    "explanation": "Comme querystring, params peut être un JSON Schema complet ou la forme abrégée listant les schémas de paramètres au niveau racine. La forme abrégée bénéficie toujours de la coercition (par exemple un id numérique).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Si une option de route liste preHandler comme un tableau de fonctions, dans quel ordre s'exécutent-elles ?",
    "options": [
      "Ordre inverse",
      "En parallèle",
      "Seule la première s'exécute",
      "Séquentiellement dans l'ordre du tableau, après les preHandlers de contexte/globaux de cette étape"
    ],
    "correctIndex": 3,
    "explanation": "Les tableaux de hooks au niveau route s'exécutent dans l'ordre de déclaration dans leur étape, suivant les hooks ancêtres encapsulés. En forme async, ils sont attendus un par un.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que reçoit un hook onRegister pour chaque nouveau contexte de plugin ?",
    "options": [
      "La nouvelle instance encapsulée et les options passées à son appel register()",
      "Chaque route",
      "Uniquement l'instance racine",
      "La requête HTTP"
    ],
    "correctIndex": 0,
    "explanation": "onRegister se déclenche lorsqu'un contexte enfant est créé et reçoit cette instance plus ses options d'enregistrement. L'exemple de copie par tranche l'utilise pour donner à chaque contexte son propre tableau hérité.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Un hook ajouté dans un périmètre de plugin enfant : quelles routes affecte-t-il ?",
    "options": [
      "Toutes les routes de l'application",
      "Les routes de ce périmètre enfant et de ses descendants",
      "Uniquement les routes enregistrées avant l'ajout du hook, partout",
      "Les routes de plugins frères"
    ],
    "correctIndex": 1,
    "explanation": "addHook est encapsulé comme les décorations et les schémas. Les hooks ancêtres coulent vers le bas, mais les hooks d'un enfant ne coulent ni vers le haut ni latéralement vers les frères.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Quel est le motif sûr avant d'appeler decorate() pour un nom qui peut déjà exister ?",
    "options": [
      "Attraper l'erreur de doublon au démarrage",
      "Supprimer d'abord l'ancienne décoration",
      "Décorer inconditionnellement deux fois",
      "Garder avec hasDecorator(name) afin que la réentrée ne lève pas d'erreur de décoration dupliquée"
    ],
    "correctIndex": 3,
    "explanation": "Décorer en double dans un même périmètre lève une erreur. Vérifier hasDecorator (qui voit aussi les noms hérités) rend possible une configuration de plugin idempotente lorsque les contextes peuvent répéter le travail.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Dans Fastify({ exposeHeadRoutes: true }), quand le handler d'une route HEAD personnalisée est-il préféré au jumeau GET généré ?",
    "options": [
      "Jamais ; le généré gagne toujours",
      "Uniquement pour POST",
      "Lorsqu'enregistré après GET dans un autre plugin",
      "Lorsqu'une route HEAD explicite est définie, elle a la précédence pour les requêtes HEAD"
    ],
    "correctIndex": 3,
    "explanation": "La génération comble les manques ; elle n'écrase pas un handler HEAD explicite. Définissez HEAD explicitement lorsque sa logique (par exemple des contrôles d'existence à bon marché) diffère de GET.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Quels champs apparaissent sur la ligne automatique de journal de requête terminée de Fastify ?",
    "options": [
      "responseTime en millisecondes, reqId, et res avec statusCode",
      "Uniquement un message",
      "Le corps de la requête et les en-têtes par défaut",
      "La trace de pile"
    ],
    "correctIndex": 0,
    "explanation": "La ligne d'achèvement est un objet pino structuré portant reqId, res.statusCode et responseTime. La sérialisation complète de req prend par défaut method/url/hostname/version plutôt que les corps.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Un parseur de type de contenu personnalisé lève une Error simple('cannot parse'). Quel statut le client reçoit-il sous le gestionnaire d'erreurs par défaut ?",
    "options": [
      "400 automatiquement",
      "500, car l'erreur levée n'a pas de statusCode et les erreurs de parseur ne sont pas classées automatiquement en 400",
      "415 toujours",
      "204"
    ],
    "correctIndex": 1,
    "explanation": "Les échecs de parseur passent par le gestionnaire d'erreurs comme les autres erreurs. Pour renvoyer une erreur client, levez une erreur portant statusCode 400 (ou une fabrique d'erreurs Fastify telle que badRequest).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Une propriété de schéma de réponse a format: 'email' et type string. Le handler renvoie 'not-an-email'. La sérialisation valide-t-elle le format ?",
    "options": [
      "Oui, elle renvoie 500",
      "Oui, elle renvoie 400",
      "Non : les formats affectent la validation des requêtes ; la sérialisation de réponse émet la chaîne telle quelle pour les types string",
      "Elle met la chaîne en minuscules"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify utilise les formats principalement pour des sérialisations connues telles que date-time ; il ne revalide pas les chaînes sortantes par rapport à la sémantique de format. La validation de requête est là où 'email' est appliqué.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "La racine enregistre $id 'shared'. Une route de plugin petit-enfant utilise { $ref: 'shared#' }. Que se passe-t-il ?",
    "options": [
      "404 au démarrage",
      "Le petit-enfant ne peut pas voir les ancêtres",
      "Seules les routes racine peuvent l'utiliser",
      "Elle se résout, car les schémas héritent le long de l'arbre d'encapsulation"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas partagés coulent vers le bas : les descendants voient les enregistrements des ancêtres plus les leurs. C'est pourquoi enregistrer les schémas communs à la racine est le motif habituel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Dans un handler websocket, que signifie socket.readyState === 1 (WebSocket.OPEN) ?",
    "options": [
      "Le socket est ouvert et prêt à envoyer/recevoir",
      "Le socket se connecte",
      "Le socket est fermé",
      "Upgrade HTTP en attente"
    ],
    "correctIndex": 0,
    "explanation": "ws utilise les valeurs standard de readyState : CONNECTING 0, OPEN 1, CLOSING 2, CLOSED 3. Vérifier OPEN avant send évite les erreurs sur les sockets en fermeture.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Après const app2 = app.withTypeProvider<Provider>(), que vaut app2 par rapport à app ?",
    "options": [
      "Les mêmes routes réenregistrées",
      "Une vue différemment typée de l'instance pour les enregistrements suivants ; les routes antérieures sont inchangées",
      "Un nouveau serveur HTTP",
      "Une instance fermée"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider permute le générique TypeProvider sur le type d'instance renvoyé. L'instance à l'exécution est la même application, mais TypeScript applique le fournisseur aux routes enregistrées via la nouvelle chaîne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Avec un fournisseur piloté par schéma installé, certaines routes peuvent-elles encore utiliser des RouteGenerics écrits à la main au lieu de schémas ?",
    "options": [
      "Non, les fournisseurs interdisent les génériques",
      "Uniquement en JavaScript",
      "Oui : les génériques explicites restent disponibles par route lorsque des types écrits à la main sont préférables",
      "Uniquement les routes GET"
    ],
    "correctIndex": 2,
    "explanation": "Les fournisseurs fournissent une inférence par défaut, ils ne suppriment pas les génériques explicites. Mélanger des routes inférées du schéma avec des routes typées génériquement à la main est pris en charge.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Derrière un proxy terminant TLS sans trustProxy, que casse-t-on couramment dans les handlers générant des URL absolues ?",
    "options": [
      "Le routage s'arrête",
      "Les corps échouent à la validation",
      "Les plugins ne peuvent pas se charger",
      "req.protocol/hostname reflètent le saut HTTP interne, produisant des URL de mauvais schéma ou mauvais hôte (et d'éventuelles boucles de redirection)"
    ],
    "correctIndex": 3,
    "explanation": "L'application voit du HTTP simple depuis le proxy sauf si trustProxy la fait honorer X-Forwarded-Proto/Host. La génération d'URL et la logique de cookie sécurisé sont les victimes habituelles. ",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Pendant close(), dans quel ordre s'exécutent les hooks onClose encapsulés ?",
    "options": [
      "Contextes enfants d'abord, puis ancêtres (nettoyage des plugins avant la fin de ceux qui les ont fournis)",
      "Racine d'abord, puis enfants",
      "Par ordre alphabétique de nom de plugin",
      "Aléatoirement"
    ],
    "correctIndex": 0,
    "explanation": "Le démontage déroule l'arbre de contextes : les plugins feuilles nettoient les dépendances qu'ils ont ouvertes avant la fermeture de leurs parents. Cet ordre reflète la disponibilité ancêtre-d'abord du démarrage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Un preHandler mute request.body après la validation. Que voit le handler ?",
    "options": [
      "La validation se relance automatiquement",
      "Le corps muté, car la validation est déjà passée sur les données pré-mutation et n'est pas répétée",
      "Toujours le corps original",
      "Une erreur de sérialisation"
    ],
    "correctIndex": 1,
    "explanation": "La validation a lieu une fois, avant preHandler. Les mutations dans preHandler sont des changements de code de confiance et visibles par le handler, sans second passage de schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "La même fonction plugin est enregistrée deux fois avec des préfixes différents. Comment les deux enregistrements se rapportent-ils ?",
    "options": [
      "Le second est ignoré",
      "Ils partagent un seul contexte d'encapsulation",
      "Chacun reçoit son propre contexte encapsulé, des décorations indépendantes et ses propres routes préfixées",
      "Le démarrage échoue pour plugin dupliqué"
    ],
    "correctIndex": 2,
    "explanation": "Chaque appel register() crée un contexte enfant neuf (sauf skip-override). Enregistrer un plugin de routes sous /v1 et /v2 monte donc des copies indépendantes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Que renvoie getDecorator(name) pour un nom décoré uniquement dans un périmètre ancêtre ?",
    "options": [
      "undefined ; les ancêtres sont invisibles",
      "Il lève une erreur",
      "Uniquement les noms décorés dans le périmètre courant",
      "La valeur de décoration héritée, car la recherche remonte la chaîne d'encapsulation"
    ],
    "correctIndex": 3,
    "explanation": "La recherche de décoration suit la chaîne prototype/contexte vers le haut. Un enfant peut lire les décorations du parent, tandis que le parent ne peut pas lire celles réservées à l'enfant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quels arguments une fonction setErrorHandler reçoit-elle ?",
    "options": [
      "(error, request, reply)",
      "Uniquement la chaîne du message",
      "(request, reply)",
      "Uniquement (error, reply)"
    ],
    "correctIndex": 0,
    "explanation": "Le handler reçoit l'erreur plus la requête et la reply courantes, donc il peut brancher sur route/params, journaliser via request.log, et former la réponse avec reply.code/status.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Avec logger activé et disableRequestLogging false, quelles lignes automatiques sont émises par requête ?",
    "options": [
      "Uniquement les erreurs",
      "Une ligne de requête entrante et une ligne de requête terminée avec responseTime/statusCode",
      "Une ligne par hook",
      "Des déversements du corps"
    ],
    "correctIndex": 1,
    "explanation": "La journalisation de requêtes par défaut émet des lignes structurées entrante et terminée. disableRequestLogging supprime exactement ces lignes automatiques, pas les appels explicites req.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "inject() reçoit un payload objet simple et aucun en-tête Content-Type. Que suppose Fastify ?",
    "options": [
      "Chaîne text/plain",
      "Aucun corps n'est envoyé",
      "application/json avec l'objet sérialisé",
      "multipart/form-data"
    ],
    "correctIndex": 2,
    "explanation": "light-my-request sérialise les payloads objets en JSON et positionne application/json lorsqu'aucun type de contenu n'est fourni. Les handlers reçoivent alors l'objet analysé comme req.body.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Dans un handler ws, le code appelle socket.send('x') après la déconnexion du client, sans callback. Que fait ws ?",
    "options": [
      "Met silencieusement en file pour toujours",
      "Met à nouveau la connexion à niveau",
      "Renvoie la reply Fastify",
      "Lève une erreur car le socket n'est pas ouvert"
    ],
    "correctIndex": 3,
    "explanation": "Un send ws sur un socket non ouvert lève une erreur lorsqu'aucun callback n'est fourni pour recevoir l'erreur. Gardez avec readyState ou passez un callback dans les chemins d'envoi de messages.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Un plugin async se rejette pendant le chargement et personne n'attrape ready()/listen(). Où va l'échec ?",
    "options": [
      "L'appel de démarrage attendu (ready/listen/inject) se rejette avec cette erreur",
      "Il est journalisé et le démarrage continue",
      "La première route renvoie 500",
      "Il disparaît"
    ],
    "correctIndex": 0,
    "explanation": "Les promesses de démarrage se rejettent avec l'erreur du plugin, donc attendre listen()/ready() la fait remonter au code de démarrage. Non traitée, le démarrage échoue au boot comme prévu.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Un serializerCompiler personnalisé renvoie (data) => JSON.stringify(data) en ignorant l'argument schéma. Quelle responsabilité passe à cette fonction ?",
    "options": [
      "Elle doit gérer elle-même chaque forme de payload car la sélection/la suppression par schéma ne s'appliquent plus pour ses routes",
      "Rien ; Fastify retire toujours les champs",
      "Elle ne s'exécute que pour les erreurs",
      "Elle désactive le routage"
    ],
    "correctIndex": 1,
    "explanation": "Écraser le compilateur remplace la génération fast-json-stringify. Si la fonction ignore le schéma compilé, Fastify ne peut pas mettre en liste blanche ni sélectionner les formes de réponse pour elle.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Comment typer `this` à l'intérieur d'un handler Fastify de style fonction en TypeScript ?",
    "options": [
      "Annoter this: FastifyInstance sur la fonction handler (les fonctions fléchées ne peuvent pas le recevoir)",
      "this est toujours any",
      "L'inférence de génériques type this automatiquement depuis les schémas",
      "Déclarer un this global"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers fonction sont liés à l'instance à l'exécution ; une annotation explicite du paramètre this donne un type à cette liaison. Les fonctions fléchées ignorent la liaison, donc elles ne peuvent pas l'utiliser.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "async-handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Un plugin avec le préfixe /api positionne un handler introuvable personnalisé envoyant { error: 'api missing' }. Un handler à l'intérieur fait return reply.callNotFound(). Que reçoit le client ?",
    "options": [
      "L'enveloppe 404 racine par défaut",
      "Erreur 500",
      "Un corps 204 vide",
      "{ error: 'api missing' } depuis le handler introuvable scopé"
    ],
    "correctIndex": 3,
    "explanation": "callNotFound invoque le handler introuvable résolu pour le périmètre/préfixe courant. Dans /api, c'est le handler API personnalisé, pas le défaut de la racine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Un hook positionne reply.header('x-debug', '1'). Le handler appelle reply.removeHeader('x-debug').send({ ok: true }). Qu'observe le client ?",
    "options": [
      "x-debug: 1 présent",
      "En-tête et corps tous deux manquants",
      "500",
      "Aucun en-tête x-debug, avec le corps JSON intact"
    ],
    "correctIndex": 3,
    "explanation": "removeHeader annule l'en-tête de réponse avant send. Le payload n'est pas affecté, donc le client reçoit le corps sans l'en-tête de débogage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Fastify({ http2: true }) sert une requête client HTTP/1.1 simple vers une route GET normale. Que se passe-t-il ?",
    "options": [
      "405 car HTTP/1.1 est rejeté",
      "Le plugin doit activer websocket",
      "Une redirection vers HTTP/2 est forcée",
      "Le serveur de compatibilité HTTP/1.1 répond normalement à la requête"
    ],
    "correctIndex": 3,
    "explanation": "L'API de compatibilité HTTP/2 de Node accepte les connexions HTTP/1.1 sur le même serveur (avec h2 sécurisé, via ALPN). Les clients HTTP/1.1 existants continuent de fonctionner.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "trustProxy est restreint au sous-réseau proxy 10.0.0.0/8. Un client direct à 203.0.113.9 envoie X-Forwarded-For: 198.51.100.1 et un handler renvoie req.ip. Qu'est-ce qui est renvoyé ?",
    "options": [
      "198.51.100.1 depuis l'en-tête",
      "L'adresse proxy 10.0.0.0",
      "undefined",
      "203.0.113.9, car l'en-tête transféré du saut direct non fiable n'est pas honoré"
    ],
    "correctIndex": 3,
    "explanation": "Un trustProxy restreint n'honore les en-têtes de transfert que depuis des sauts de confiance. Un X-Forwarded-For usurpé d'un client non fiable ne remplace pas req.ip.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Un handler renvoie Readable.from(['ab', 'cd']). Quel corps le client reçoit-il ?",
    "options": [
      "Uniquement 'ab'",
      "Un tableau JSON [\"ab\", \"cd\"]",
      "500 car les flux exigent reply.send(stream)",
      "Les octets du flux concaténés 'abcd'"
    ],
    "correctIndex": 3,
    "explanation": "Renvoyer un flux pipe ses morceaux comme corps de réponse, ici 'ab' puis 'cd'. Aucune sérialisation JSON n'est appliquée aux payloads flux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Un setErrorHandler personnalisé fait throw new Error('handler broken'). Une route lève ensuite une Error simple('route failed'). Que reçoit finalement le client ?",
    "options": [
      "Un 500 depuis le repli du gestionnaire d'erreurs par défaut",
      "Le corps prévu du handler personnalisé",
      "Une connexion bloquée",
      "200 vide"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le gestionnaire d'erreurs personnalisé lève lui-même une erreur, Fastify escalade vers le handler par défaut, donnant son enveloppe 500 standard plutôt que de boucler ou se bloquer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "decorateRequest('state', {}) est positionné à la racine, et un hook fait request.state.count = (request.state.count ?? 0) + 1 sans remplacer l'objet. Deux appels inject() s'exécutent. Que voit le second handler ?",
    "options": [
      "state.count undefined à nouveau",
      "count 2, car l'objet par défaut partagé a été muté par la première requête",
      "État neuf au démarrage par inject",
      "Une erreur de décoration dupliquée"
    ],
    "correctIndex": 1,
    "explanation": "La valeur par défaut {} est un seul objet partagé, donc les mutations persistent entre requêtes sur la même instance. Assignez request.state = {} par requête lorsque l'isolement est requis.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "testing-inject"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Code TypeScript : const p: FastifyPluginAsync<Http2Server> = async (i) => { i.get('/', h) }; Fastify().register(p). h est un handler normal. Que se passe-t-il ?",
    "options": [
      "S'exécute bien car les génériques sont effacés en any",
      "Les upgrades de socket sont automatiques",
      "Erreur de compilation : le plugin attend une instance typée HTTP/2, pas l'instance HTTP par défaut",
      "Seul listen() échoue"
    ],
    "correctIndex": 2,
    "explanation": "Le générique d'instance du plugin doit correspondre au type de serveur de l'application. L'enregistrer sur un Fastify() HTTP par défaut est une incohérence à la compilation, bien que le handler h lui-même soit ordinaire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "La route B est enregistrée via app.withTypeProvider<Provider>(), puis la référence app originale enregistre la route A avec le même objet schéma. Qu'est-ce qui diffère ?",
    "options": [
      "Rien à l'exécution ; les deux routes servent à l'identique",
      "La route A reçoit l'inférence du fournisseur et B non",
      "La route A échoue au démarrage",
      "A est typée par l'ancien chemin générique/par défaut tandis que B utilise le fournisseur, bien que l'exécution soit la même"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider affecte la chaîne typée qu'il renvoie. Les routes ajoutées via la référence originale conservent le typage antérieur ; le comportement à l'exécution n'est pas affecté par la différence de générique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Un client ws propose les sous-protocoles ['chat', 'v1'] et le handleProtocols du plugin sélectionne 'v1'. Que négocie la connexion client ?",
    "options": [
      "Le sous-protocole 'v1'",
      "'chat' car le premier proposé gagne indépendamment",
      "Aucun sous-protocole, jamais",
      "HTTP 101 sans en-tête de protocole"
    ],
    "correctIndex": 0,
    "explanation": "handleProtocols décide du protocole sélectionné parmi les propositions du client. Ici il renvoie 'v1', donc le handshake se termine avec ce sous-protocole.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Après await fastify.listen({ path: '/tmp/app.sock' }), le démarrage lit fastify.server.address(). Quelle forme a-t-il ?",
    "options": [
      "{ port: 3000, address: '0.0.0.0' }",
      "La chaîne '/tmp/app.sock' (adresse IPC), sans champ port",
      "null jusqu'à la première requête",
      "Un objet avec family 'ws'"
    ],
    "correctIndex": 1,
    "explanation": "Pour les sockets Unix/IPC, l'address() de Node renvoie la chaîne de chemin. Du code attendant address.port obtiendrait undefined, c'est pourquoi les écoutes par chemin exigent un traitement séparé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Un test injecte une route produisant 204 puis appelle res.json() sur la réponse dans try/catch. Qu'est-ce qui est attrapé ?",
    "options": [
      "Rien ; json() renvoie {}",
      "Rien ; json() renvoie null",
      "Une erreur d'analyse JSON depuis le payload vide",
      "Une erreur de routage 404"
    ],
    "correctIndex": 2,
    "explanation": "Un corps 204 est vide, donc JSON.parse('') lève une erreur. Les tests doivent asserter statusCode/payload pour les réponses vides plutôt qu'appeler json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "logger: false. Un handler fait req.log.info('x') et renvoie { ok: true }. Que se passe-t-il ?",
    "options": [
      "Le démarrage échoue car logger est false",
      "Réponse 500",
      "Ligne texte sur stdout",
      "200 { ok: true } sans sortie de journal ni plantage"
    ],
    "correctIndex": 3,
    "explanation": "Le journaliseur no-op accepte les appels silencieusement. Le code du handler n'a pas besoin de branches d'environnement autour de l'usage de req.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Un hook onClose callback fait setTimeout(() => { order.push('cleaned'); done(); }, 20). Le code attend fastify.close() puis pousse 'after'. Quel ordre en résulte ?",
    "options": [
      "['cleaned', 'after']",
      "['after', 'cleaned']",
      "['after'] uniquement",
      "close se rejette"
    ],
    "correctIndex": 0,
    "explanation": "close() attend que les hooks callback appellent done(), donc le nettoyage se termine d'abord. Le code après await close() s'exécute donc ensuite.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Un parseur enregistré avec parseAs: 'buffer' reçoit les octets [0xff, 0x00, 0x41]. Le handler renvoie { len: req.body.length, first: req.body[0] }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ len: 0, first: undefined }",
      "{ len: 3, first: 255 } préservant les octets bruts",
      "{ len: 3, first: '�' } chaîne décodée",
      "415"
    ],
    "correctIndex": 1,
    "explanation": "L'analyse Buffer préserve exactement les octets arbitraires, y compris 0x00 et les octets UTF-8 invalides. Le handler reçoit un Buffer de longueur 3 dont le premier octet est 255.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Une route GET déclare un schéma de corps exigeant 'name'. Une requête GET / arrive sans corps et le handler renvoie { ok: true }. Que se passe-t-il ?",
    "options": [
      "400 le corps doit avoir la propriété requise 'name'",
      "500",
      "Le handler s'exécute et renvoie { ok: true } ; les schémas de corps GET ne sont pas appliqués",
      "Le démarrage lève une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La validation de corps est sautée pour les méthodes sans corps comme GET. Le schéma de corps parasite n'analyse aucun corps ni ne bloque le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Le plugin A (périmètre enfant) fait addSchema({ $id: 'onlyA', type: 'object' }). Le corps de route du plugin frère B utilise { $ref: 'onlyA#' } sans enregistrement ancêtre. Que se passe-t-il au démarrage ?",
    "options": [
      "B le résout via A",
      "Partagé globalement par défaut",
      "La route de B est silencieusement non validée",
      "La compilation du schéma échoue car onlyA n'est pas visible dans le périmètre de B"
    ],
    "correctIndex": 3,
    "explanation": "Les périmètres frères ne peuvent pas voir les schémas les uns des autres. Le $ref de B ne peut pas se résoudre tant qu'un ancêtre commun n'a pas enregistré onlyA.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Schémas de réponse : { default: { properties: { msg } }, 200: { properties: { id } } }. Un handler répond 200 { id: 1, msg: 'a' }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: 1 } uniquement (le 200 exact bat default)",
      "{ msg: 'a' } depuis default",
      "Les deux champs",
      "Vide à cause de default"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de statut exactes surpassent le repli par défaut. Le payload 200 est mis en liste blanche à id par son schéma spécifique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Deux routes partagent un handler lisant (req as any).routeOptions.config.label, avec config { label: 'one' } sur /one et { label: 'two' } sur /two. GET /two via inject renvoie quel label ?",
    "options": [
      "'one'",
      "'two' depuis la config de la route appariée via request.routeOptions",
      "undefined",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions est l'option de la route appariée, que l'on y accède via request ou reply. Le handler partagé renvoie donc le label de la route /two.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Une route définit preHandler: [first, second] où chacun pousse son nom dans un tableau. Un preHandler global pousse 'global' en premier. Quel ordre une requête observe-t-elle ?",
    "options": [
      "second, first, global",
      "global uniquement",
      "['global', 'first', 'second']",
      "Ordre d'achèvement parallèle"
    ],
    "correctIndex": 2,
    "explanation": "Les preHandlers de contexte/globaux s'exécutent avant les tableaux au niveau route, et les entrées du tableau s'exécutent séquentiellement dans l'ordre listé. La séquence observée est donc global, first, second.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "La racine décore data=[]. Un hook onRegister assigne instance.data = instance.data.slice() pour chaque nouveau contexte. Un enfant pousse 'x' dans sa copie. Après le démarrage, root.data vaut quoi ?",
    "options": [
      "['x']",
      "Le démarrage échoue",
      "push lève une erreur",
      "[] ; chaque contexte a reçu sa propre copie tranchée"
    ],
    "correctIndex": 3,
    "explanation": "Réassigner une copie tranchée dans chaque contexte enfant brise la mutation par référence partagée. Le push de l'enfant atterrit dans sa copie tandis que le tableau racine reste vide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "exposeHeadRoutes est vrai (fabrique). Un fastify.head('/item', headHandler) explicite est aussi enregistré aux côtés de GET /item dont le handler lève une erreur s'il s'exécute pour HEAD. HEAD /item arrive. Que se passe-t-il ?",
    "options": [
      "Le handler HEAD explicite s'exécute ; le jumeau généré ne l'écrase pas",
      "Le handler GET s'exécute et lève une erreur",
      "404",
      "Les deux handlers s'exécutent"
    ],
    "correctIndex": 0,
    "explanation": "Les routes HEAD explicites ont la précédence sur les jumeaux GET générés. La génération ne fournit un handler HEAD que là où aucun n'a été défini.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Avec logger activé, un test capture les lignes de journal pour une requête inject(). De quel type est le champ responseTime de la ligne d'achèvement ?",
    "options": [
      "Une chaîne comme '3ms'",
      "Un nombre de millisecondes",
      "Un objet { ms: 3 }",
      "Absent avec inject"
    ],
    "correctIndex": 1,
    "explanation": "Le journal de requête terminée de Fastify porte responseTime comme valeur numérique en millisecondes. Les sérialiseurs peuvent le formater au moment de la consommation, mais le champ brut est un nombre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Un parseur personnalisé pour application/x-bad lève new Error('nope') sans statusCode. Le gestionnaire d'erreurs par défaut est actif. Un POST correspondant arrive. Que reçoit le client ?",
    "options": [
      "400 automatiquement",
      "Le handler s'exécute avec un corps vide",
      "415 automatiquement",
      "500 via le gestionnaire d'erreurs par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Lever une erreur sans statut depuis un parseur atterrit dans le gestionnaire d'erreurs par défaut en 500. Renvoyer un 4xx exige d'attacher statusCode à l'erreur levée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Un schéma de réponse 200 déclare email: { type: 'string', format: 'email' }. Le handler renvoie { email: 'not-an-email' }. Qu'est-ce qui est envoyé ?",
    "options": [
      "Erreur de validation de sérialisation 500",
      "{ email: 'not-an-email' } car la sérialisation de réponse ne valide pas la sémantique de format",
      "400 au client",
      "Le démarrage avait échoué"
    ],
    "correctIndex": 1,
    "explanation": "La sérialisation sortante émet la chaîne sans validation de format. Les contrôles de format s'appliquent à la validation entrante, donc un email invalide-mais-chaîne passe ici.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Un hook onRegister pousse opts.prefix ?? '(none)' dans un tableau. Le code enregistre pluginA avec { prefix: '/a' } puis pluginB sans options, puis attend ready(). Qu'y a-t-il dans le tableau ?",
    "options": [
      "['/a', '(none)'] dans l'ordre d'enregistrement",
      "[] car inject/ready sautent onRegister",
      "['(none)', '/a'] inversé",
      "Il lève une erreur pour préfixe manquant"
    ],
    "correctIndex": 0,
    "explanation": "onRegister se déclenche par contexte encapsulé avec les options de cet enregistrement. A puis B enregistrent donc '/a' suivi du préfixe absent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Le plugin A ajoute un preHandler poussant 'A'. Le plugin frère B enregistre une route sans hook. Une requête touche la route de B. Quels labels sont observés ?",
    "options": [
      "['A'] depuis le frère",
      "[] pour cette étape ; le hook de A est scopé à A et ses descendants",
      "['A', 'A'] deux fois",
      "Le démarrage échoue"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks ne traversent pas les frontières d'encapsulation entre frères. La route de B ne reçoit jamais le preHandler de A.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Un plugin garde sa configuration avec if (!fastify.hasDecorator('cfg')) fastify.decorate('cfg', { mode: 'x' }). La fonction plugin s'exécute dans deux contextes enfants. Que se passe-t-il ?",
    "options": [
      "Le second contexte lève un doublon",
      "cfg est invisible dans les enfants",
      "Les deux contextes finissent avec cfg { mode: 'x' } visible (le garde empêche les erreurs de doublon là où hérité/existant)",
      "Le démarrage échoue"
    ],
    "correctIndex": 2,
    "explanation": "hasDecorator voit les décorations héritées, donc le garde évite de redécorer un nom déjà présent dans la chaîne de périmètre. Chaque contexte peut toujours lire cfg.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Un schéma params est écrit abrégé : params: { id: { type: 'integer' } }. GET /users/42 atteint un handler renvoyant { id: req.params.id }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: '42' }",
      "{ id: undefined }",
      "{ id: 'users' }",
      "{ id: 42 } comme nombre après coercition"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas params abrégés se compilent comme les schémas complets, y compris la coercition Ajv. Le '42' capturé devient l'entier 42 avant le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Logger est activé. Un test capture la ligne automatique de requête entrante pour GET /missing?x=1. Quels champs son objet req inclut-il par défaut ?",
    "options": [
      "Corps { x: 1 } et tous les en-têtes",
      "Résumé de requête du style { method: 'GET', url: '/missing?x=1', hostname: 'localhost', version: ... }",
      "Uniquement statusCode",
      "Trace de pile"
    ],
    "correctIndex": 1,
    "explanation": "Le sérialiseur req par défaut émet method, url, hostname, version et des champs de résumé apparentés, pas les corps ni les en-têtes complets. Cela garde les journaux par défaut compacts et plus sûrs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Un parseur personnalisé lève Object.assign(new Error('bad payload'), { statusCode: 400 }). Un POST correspondant arrive avec le gestionnaire d'erreurs par défaut. Que reçoit le client ?",
    "options": [
      "500 générique",
      "400 avec le message 'bad payload'",
      "Le handler s'exécute avec un corps vide",
      "415 forcé"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs de parseur coulent vers le gestionnaire d'erreurs, qui honore statusCode sur l'erreur levée. Attacher 400 est la façon pour un parseur de produire une erreur client au lieu d'un 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Un schéma de réponse pour user a un profile.properties { name } imbriqué uniquement. Le handler renvoie { profile: { name: 'Ada', secret: 's' } }. Qu'est-ce qui est envoyé ?",
    "options": [
      "Profile avec secret inclus",
      "Profile vide",
      "{ profile: { name: 'Ada' } } avec secret imbriqué retiré",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas s'appliquent récursivement : les schémas d'objet imbriqués mettent leurs propres propriétés en liste blanche. fast-json-stringify supprime donc aussi secret dans profile.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "La racine fait addSchema({ $id: 'common', type: 'object', properties: { id: { type: 'string' } } }). Une route petit-enfant valide son corps avec { $ref: 'common#' }. Un corps valide correspondant arrive. Que se passe-t-il ?",
    "options": [
      "Le démarrage échoue pour $id manquant",
      "Corps sauté de la validation",
      "500",
      "La validation réussit via le schéma racine hérité et le handler s'exécute"
    ],
    "correctIndex": 3,
    "explanation": "Les périmètres descendants héritent des schémas des ancêtres, donc le petit-enfant résout common# vers l'enregistrement racine. Un corps valide passe alors au handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Dans un handler ws : if (socket.readyState === 1) socket.send('x'); Le socket s'est fermé. Que se passe-t-il ?",
    "options": [
      "Rien n'est envoyé et aucune erreur ne survient depuis l'envoi gardé",
      "send met en file jusqu'à la reconnexion",
      "Un 404 est généré",
      "Le processus sort"
    ],
    "correctIndex": 0,
    "explanation": "Garder avec readyState OPEN évite le comportement de ws qui lève une erreur sur envoi fermé. La branche gardée n'envoie simplement pas sur un socket fermé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Un handler fonction est déclaré handler(this: FastifyInstance, req, reply) et lit this.db où FastifyInstance est augmenté avec db: Db et un plugin l'a décoré. Que dit TypeScript et qu'est-ce qui s'exécute ?",
    "options": [
      "Erreur de compilation : this ne peut pas être typé",
      "this.db compile comme Db et vaut à l'exécution la valeur décorée",
      "this est la requête",
      "Db est any sauf cast"
    ],
    "correctIndex": 1,
    "explanation": "L'annotation explicite de this plus l'augmentation de module typent l'accès décoré. À l'exécution, Fastify lie les handlers fonction à l'instance, donc this.db est la décoration du plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Avec un fournisseur piloté par schéma installé, une route utilise fastify.get<{ Querystring: { q: string } }>('/manual', handler) sans schéma de route, et le handler lit req.query.q. Que se passe-t-il ?",
    "options": [
      "Le démarrage rejette le mélange de génériques et de fournisseurs",
      "req.query.q est une erreur de compilation",
      "q est typé string depuis le générique explicite et le handler s'exécute",
      "La route est sautée"
    ],
    "correctIndex": 2,
    "explanation": "Les RouteGenerics explicites fonctionnent toujours aux côtés d'un fournisseur. La query de cette route est typée manuellement comme { q: string } et servie normalement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Derrière un proxy terminant HTTPS (sans trustProxy), un handler renvoie { proto: req.protocol }. Une requête navigateur arrive via le proxy. Qu'est-ce qui est renvoyé ?",
    "options": [
      "'https' depuis X-Forwarded-Proto",
      "'wss'",
      "undefined (lève une erreur)",
      "'http' depuis le saut interne proxy-vers-application"
    ],
    "correctIndex": 3,
    "explanation": "Sans trustProxy, l'application voit le saut HTTP simple depuis le proxy, donc protocol vaut http. Activer trustProxy est ce qui restaure la valeur https transférée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "deployment",
      "request-reply"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "La racine et un plugin enfant enregistrent chacun onClose poussant 'root'/'child'. Le code attend fastify.close(). Quel ordre est observé ?",
    "options": [
      "['child', 'root']",
      "['root', 'child']",
      "[] car close saute les hooks",
      "Alphabétique"
    ],
    "correctIndex": 0,
    "explanation": "L'arrêt déroule l'encapsulation enfant-d'abord, donc le nettoyage de l'enfant s'exécute avant celui de son parent. Les labels apparaissent donc enfant puis racine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "L'enum du schéma de corps autorise uniquement le rôle 'user'. Le client envoie { role: 'user' }, puis un preHandler positionne request.body.role = 'admin'. Le handler renvoie req.body.role. Qu'est-ce qui est envoyé ?",
    "options": [
      "'user' (mutation annulée)",
      "'admin' ; une mutation après validation n'est pas revalidée",
      "400 sur la mutation",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "La validation est déjà passée sur le 'user' du client. Une mutation ultérieure de preHandler est du code d'application de confiance et atteint le handler comme 'admin'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Un plugin compteur décore count = 0 (sans fp) et incrémente fastify.count dans son propre périmètre lorsque sa route s'exécute. Il est enregistré à /a et /b ; chaque route renvoie le count de son périmètre après incrémentation. Que se passe-t-il aux premiers hits de chacun ?",
    "options": [
      "Les deux partagent et renvoient 1 puis 2 dans l'ordre des hits via mutation du parent",
      "Erreur de doublon au démarrage",
      "Chaque périmètre renvoie son propre 1 car chaque enregistrement est un contexte séparé masquant le nom",
      "Les deux renvoient undefined"
    ],
    "correctIndex": 2,
    "explanation": "Réassigner/incrémenter un primitif décoré dans chaque copie encapsulée masque localement plutôt que de muter le primitif parent. Chaque copie préfixée compte donc indépendamment.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "La racine décore fastify.shared = 'from-root'. Dans un handler enfant, le code fait fastify.getDecorator('shared'). Qu'est-ce qui est renvoyé ?",
    "options": [
      "undefined",
      "Erreur de démarrage",
      "Seules les décorations de l'enfant se résolvent",
      "'from-root' via la chaîne d'encapsulation"
    ],
    "correctIndex": 3,
    "explanation": "getDecorator remonte les périmètres hérités, donc le code enfant lit la décoration de l'ancêtre. L'inverse (parent lisant des noms réservés à l'enfant) renvoie undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "setErrorHandler((error, req, reply) => reply.code(500).send({ id: req.params.id, failed: true })). La route /thing/:id lève une erreur dans son handler. GET /thing/7 arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: '7', failed: true } avec 500",
      "{ id: undefined, failed: true }",
      "Enveloppe par défaut uniquement",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Les gestionnaires d'erreurs reçoivent la requête courante, y compris les params appariés. Le handler peut donc renvoyer id '7' dans son payload 500 personnalisé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/len', headers: { 'content-type': 'application/octet-stream' }, payload: Buffer.from([1, 2, 3]) }) touche un handler renvoyant { len: req.body.length }. Qu'est-ce qui est envoyé ?",
    "options": [
      "415 car inject ne peut pas envoyer de buffers",
      "{ len: 3 } avec les octets bruts comme corps",
      "{ len: 0 }",
      "{ len: 11 } depuis le Buffer sérialisé en chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Un payload Buffer avec un en-tête octet-stream atteint la gestion Buffer par défaut comme octets bruts. Le handler voit donc un corps de 3 octets.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Dans un handler de message ws, le code tente socket.send('reply') dans try/catch après la déconnexion du client, en journalisant les erreurs attrapées. Qu'est-ce qui est journalisé ?",
    "options": [
      "Rien ; send réussit silencieusement",
      "Un 404 Fastify",
      "L'envoi lève 'WebSocket is not open' et le catch le journalise",
      "Une trame pong"
    ],
    "correctIndex": 2,
    "explanation": "ws lève une erreur lors d'un envoi sur un socket non ouvert sans callback. Le try/catch observe donc cette erreur au lieu d'un envoi réussi.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Un plugin async lève une erreur pendant le chargement à l'enregistrement. Le code de démarrage fait await fastify.ready() dans try/catch. Que voit le catch ?",
    "options": [
      "Il ne s'exécute jamais ; ready se résout",
      "Un objet réponse 500",
      "L'erreur de la première requête",
      "L'erreur levée par le plugin comme rejet de ready()"
    ],
    "correctIndex": 3,
    "explanation": "ready() se rejette avec les échecs de démarrage, y compris les levées de plugins async. Les blocs catch de démarrage sont là où de tels échecs sont journalisés et transformés en sortie de processus.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Les schémas de réponse définissent uniquement 200: { properties: { id } } (sans default). Le handler répond 201 { id: 1, secret: 's' }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: 1, secret: 's' } car aucun schéma ne correspond à 201, donc Fastify retombe sur la sérialisation JSON simple",
      "{ id: 1 } uniquement via le schéma 200",
      "Erreur de sérialisation 500",
      "Corps vide"
    ],
    "correctIndex": 0,
    "explanation": "Sans schéma de statut correspondant (et sans default), Fastify utilise JSON.stringify sur le payload. La mise en liste blanche par schéma ne s'applique que lorsqu'un schéma de réponse est sélectionné.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Un preHandler lit request.routeOptions.config.audit et le journalise. La route appariée a config: { audit: true } et un hook global journalise aussi audit false. Pour la requête de cette route, que voit le preHandler ?",
    "options": [
      "false depuis la config globale",
      "true depuis l'objet config de la route appariée",
      "undefined car config est réservé à reply",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions.config reflète la route appariée, accessible via request comme via reply. Le preHandler voit donc l'audit: true de cette route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "process.env.PORT vaut 'not-a-number'. Le démarrage fait const port = Number(process.env.PORT); await fastify.listen({ port }). Quel est le résultat ?",
    "options": [
      "Fastify retombe silencieusement sur 3000",
      "Il écoute sur le port 0 au hasard",
      "Le démarrage échoue (port invalide NaN) au lieu de lier un port utilisable",
      "3000 est utilisé depuis la valeur par défaut du schéma"
    ],
    "correctIndex": 2,
    "explanation": "Number('not-a-number') vaut NaN, qui n'est pas un port d'écoute valide, donc le démarrage échoue. Valider PORT au démarrage transforme cela en échec clair de mauvaise configuration.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Le schéma params (abrégé) déclare id integer. GET /users/007 arrive et le handler renvoie { id: req.params.id }. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: '007' }",
      "{ id: '7' } chaîne sans zéros de tête",
      "Échec de motif 404",
      "{ id: 7 } comme nombre"
    ],
    "correctIndex": 3,
    "explanation": "La coercition analyse '007' comme l'entier 7 avant le handler. La sérialisation JSON émet alors le nombre 7, abandonnant les zéros de tête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Un handler ws fait socket.ping('hb') et journalise les données de chaque événement 'pong'. Un client ws standard répond automatiquement pong. Qu'est-ce qui est journalisé ?",
    "options": [
      "'hb' depuis le payload du pong",
      "Rien ; les événements pong ne portent aucune donnée",
      "Un code de statut HTTP",
      "L'IP du client"
    ],
    "correctIndex": 0,
    "explanation": "Les payloads ping ws sont renvoyés en écho dans les trames pong. Journaliser les données du pong montre donc le payload de battement de cœur 'hb' envoyé par le serveur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  }
];
