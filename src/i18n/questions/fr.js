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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Que se passe-t-il si vous enregistrez exactement la même méthode et la même URL deux fois, par exemple deux handlers GET /users ?",
    "options": [
      "Le second handler remplace silencieusement le premier",
      "Les requêtes alternent entre les deux handlers en tourniquet",
      "Fastify lève une erreur de route en doublon au chargement des routes, donc le serveur ne démarre pas",
      "Le premier handler l'emporte et le second est ignoré"
    ],
    "correctIndex": 2,
    "explanation": "find-my-way interdit deux combinaisons identiques méthode+chemin. ready()/listen() rejette avec FST_ERR_DUPLICATED_ROUTE au lieu de deviner, ce qui révèle tôt les erreurs d'enregistrement par copier-coller.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Quelle déclaration de route est rejetée parce qu'un générique doit être le dernier segment ?",
    "options": [
      "GET /files/*/download",
      "GET /files/*",
      "GET /files/:name",
      "GET /files/:name.:ext"
    ],
    "correctIndex": 0,
    "explanation": "Une étoile finale * consomme le reste du chemin, donc rien ne peut la suivre. /files/*/download place un segment littéral après le générique, ce que l'arbre radix ne peut pas représenter.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Comment la chaîne de requête affecte-t-elle l'appariement des routes dans Fastify ?",
    "options": [
      "La chaîne de requête fait partie de la clé d'URL et doit correspondre exactement",
      "Une route est ignorée si elle ne déclare aucun schéma querystring",
      "Les valeurs de requête peuvent choisir entre des routes de même chemin",
      "Seul le chemin participe à l'appariement ; ?a=1 ne change jamais la route sélectionnée"
    ],
    "correctIndex": 3,
    "explanation": "Le routage ne correspond que sur le chemin. Les paramètres de requête sont analysés ensuite dans request.query, donc /search?q=a et /search?q=b atteignent le même handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Que permet l'option serveur rewriteUrl de faire avant le routage ?",
    "options": [
      "Réécrire automatiquement les URL sortantes dans les redirections",
      "Transformer l'URL brute (par exemple retirer un préfixe de plateforme) avant que find-my-way ne l'apparie",
      "Masquer les routes internes dans printRoutes()",
      "Renommer les paramètres de route après l'appariement"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl reçoit l'URL brute et renvoie l'URL utilisée pour l'appariement, utile lorsqu'un proxy ou une plateforme cloud préfixe tous les chemins. Elle s'exécute avant le routage, donc l'appariement voit la valeur réécrite.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Le même chemin peut-il être enregistré pour GET et pour POST avec des handlers différents ?",
    "options": [
      "Non, un chemin ne peut avoir qu'un seul handler, quelle que soit la méthode",
      "Uniquement si les deux sont enregistrés dans des plugins différents",
      "Oui, la méthode fait partie de la clé de route, donc GET /items et POST /items sont des routes distinctes",
      "Uniquement pour GET et HEAD, jamais pour POST"
    ],
    "correctIndex": 2,
    "explanation": "Les routes sont indexées par méthode plus chemin. Des méthodes différentes sur /items coexistent, tandis que répéter la même méthode et le même chemin est le cas de doublon que Fastify rejette.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Pourquoi un générique global doit-il être utilisé avec prudence pour servir des fichiers au lieu d'un plugin statique ?",
    "options": [
      "Un handler générique reçoit le reste brut, donc les séquences de traversée et l'encodage doivent être assainis à la main, contrairement à un plugin dédié aux fichiers statiques",
      "Les génériques ne peuvent pas apparier des chemins contenant des points",
      "L'appariement générique est désactivé en mode production",
      "Les génériques ne correspondent qu'à un segment à la fois"
    ],
    "correctIndex": 0,
    "explanation": "Un handler * reçoit tout ce qui suit le préfixe, y compris les séquences ../ après décodage. Les plugins de fichiers statiques gèrent le confinement à la racine et les cas limites d'encodage qu'un handler générique artisanal manque facilement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Qu'est-ce que l'enregistrement d'une route avec des tableaux de méthodes comme method: ['GET', 'PUT'] crée réellement ?",
    "options": [
      "Une seule route qui ne correspond qu'à la première méthode listée",
      "Une erreur, car method doit être une seule chaîne",
      "Une redirection de la première méthode vers la seconde",
      "Une route logique enregistrée sous chaque méthode listée, partageant les mêmes options et le même handler"
    ],
    "correctIndex": 3,
    "explanation": "route() accepte un tableau de méthodes et enregistre la même déclaration pour chacune. C'est un raccourci pour répéter l'enregistrement, et un doublon dans la liste suit les règles normales de doublon.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Dans /users/:id/posts/:postId, où arrivent les deux valeurs capturées ?",
    "options": [
      "request.query.id et request.query.postId",
      "request.params.id et request.params.postId respectivement",
      "request.body.id et request.body.postId",
      "reply.params.id et reply.params.postId"
    ],
    "correctIndex": 1,
    "explanation": "Chaque segment nommé du chemin est capturé dans request.params sous son nom déclaré, dans l'ordre de déclaration, avant l'exécution du handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Quel est le coût principal d'un paramètre contraint par regex comme /files/:name(^\\\\d+$) par rapport à un simple :name sur une route chaude ?",
    "options": [
      "Les paramètres contraints par regex ne peuvent pas être combinés avec des schémas",
      "Les paramètres regex sont capturés comme des nombres plutôt que des chaînes",
      "find-my-way ne peut pas indexer les routes regex, donc l'appariement retombe sur l'essai de regex et coûte plus cher par requête",
      "Les routes regex ne sont jamais appariées lorsqu'un frère statique existe"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres simples se résolvent directement dans l'arbre radix, tandis qu'une contrainte regex ajoute un test pendant la recherche. Sur des chemins très chauds, ce travail regex par requête s'accumule, d'où la prudence de la documentation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Quelle affirmation sur les barres obliques finales est correcte pour une route enregistrée comme /hello avec les options par défaut ?",
    "options": [
      "GET /hello/ ne correspond à /hello que si ignoreTrailingSlash est activé sur le serveur",
      "GET /hello/ redirige automatiquement vers /hello",
      "Les barres obliques finales sont d'abord retirées de chaque URL entrante",
      "Les deux orthographes correspondent toujours à la même route"
    ],
    "correctIndex": 0,
    "explanation": "Avec les options par défaut, /hello et /hello/ sont des chemins différents, donc l'orthographe avec barre oblique manque la route et atteint le handler not-found. ignoreTrailingSlash: true fait traiter les deux comme équivalents par le routeur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Quelle est la différence entre reply.header(name, value) et reply.addHeader(name, value) ?",
    "options": [
      "header() ajoute alors que addHeader() remplace",
      "Ce sont des alias identiques",
      "header() remplace une valeur d'en-tête existante, tandis qu'addHeader() ajoute une autre valeur pour les en-têtes multivalueurs comme Set-Cookie",
      "addHeader() ne fonctionne qu'avant l'exécution de toute route"
    ],
    "correctIndex": 2,
    "explanation": "header() définit la valeur courante unique, en écrasant les précédentes. addHeader() ajoute, ce qui permet à plusieurs en-têtes Set-Cookie de survivre au lieu de s'écraser mutuellement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Que renvoie reply.getHeaders() ?",
    "options": [
      "Un instantané sous forme d'objet des en-têtes de réponse actuellement définis sur la réponse",
      "Uniquement les en-têtes définis explicitement avec reply.header()",
      "L'objet de réponse Node brut",
      "Les en-têtes de requête normalisés par le proxy"
    ],
    "correctIndex": 0,
    "explanation": "getHeaders() expose les en-têtes actuellement en file sur la réponse avant leur envoi, y compris ceux ajoutés par les hooks. Il n'inclut pas les en-têtes que Fastify n'ajoute qu'à la sérialisation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Quand reply.hasHeader(name) renvoie-t-il false alors que le client recevra bien cet en-tête ?",
    "options": [
      "Après l'appel à send()",
      "Pour tout en-tête défini par un hook",
      "Lorsque l'en-tête n'a été défini que sur la requête",
      "Lorsque l'en-tête sera généré plus tard, comme le content-length calculé pendant send"
    ],
    "correctIndex": 3,
    "explanation": "hasHeader() ne voit que les en-têtes déjà stockés sur la réponse. Les en-têtes que Fastify dérive au moment de l'envoi, comme content-length pour un payload sérialisé, n'y figurent pas auparavant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Quel Content-Type reply.send(buffer) utilise-t-il lorsque reply.type() n'a jamais été appelé ?",
    "options": [
      "application/json",
      "application/octet-stream, sauf si vous définissez un type explicitement",
      "text/plain; charset=utf-8",
      "Aucun en-tête Content-Type n'est envoyé"
    ],
    "correctIndex": 1,
    "explanation": "Les buffers utilisent par défaut application/octet-stream, car Fastify ne peut pas déduire un encodage texte pour des octets arbitraires. Appelez reply.type() explicitement pour des types comme image/png.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Que se passe-t-il automatiquement lorsqu'un handler envoie un objet simple avec reply.send(obj) ?",
    "options": [
      "L'objet est stocké et converti par le client",
      "Fastify rejette les objets et exige d'abord JSON.stringify",
      "L'objet est sérialisé en JSON et le Content-Type est défini à application/json",
      "Les clés de l'objet deviennent des en-têtes de réponse"
    ],
    "correctIndex": 2,
    "explanation": "Les objets simples et les tableaux sont sérialisés en interne avec la sémantique de JSON.stringify et reçoivent un Content-Type application/json, donc les handlers renvoient des données au lieu d'un JSON chaîné à la main.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Un client envoie un en-tête 'X-Custom-Trace: abc'. Comment apparaît-il dans request.headers ?",
    "options": [
      "En minuscules sous request.headers['x-custom-trace'], car Node normalise les noms d'en-têtes entrants",
      "Sous la casse exacte envoyée, 'X-Custom-Trace'",
      "Il est supprimé sauf si un schéma d'en-têtes le déclare",
      "Uniquement dans request.raw.headers avec la casse originale"
    ],
    "correctIndex": 0,
    "explanation": "Node passe les noms d'en-têtes entrants en minuscules avant que Fastify ne les voie. Les schémas d'en-têtes et les recherches doivent donc utiliser des noms en minuscules, comme les clés de request.headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Avec trustProxy activé, quelles informations supplémentaires request.ips fournit-il par rapport à request.ip ?",
    "options": [
      "Chaque nom DNS résolu par le proxy",
      "Les empreintes du certificat TLS de chaque saut",
      "Les temps de réponse propres du proxy",
      "La chaîne ordonnée des adresses client transmises depuis X-Forwarded-For"
    ],
    "correctIndex": 3,
    "explanation": "request.ip est l'adresse client de confiance, tandis que request.ips expose la chaîne complète transmise. Cette chaîne compte pour la journalisation d'audit et pour repérer les entrées falsifiées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Dans un handler, pourquoi la journalisation via request.log se corrèle-t-elle avec la ligne du journal d'accès de cette requête, contrairement à fastify.log ?",
    "options": [
      "Un tampon chaîne de toutes les requêtes reçues",
      "Un logger enfant par requête déjà lié avec l'identifiant/contexte de la requête, donc les journaux du handler se corrèlent avec les journaux d'accès",
      "Le flux stdout brut",
      "La même instance de logger que la racine du serveur, inchangée"
    ],
    "correctIndex": 1,
    "explanation": "Fastify attache à chaque requête un logger enfant portant reqId et le contexte de route. Journaliser via request.log relie donc les messages du handler à la ligne du journal d'accès.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "logging"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Pourquoi appeler reply.redirect('/new', 308) plutôt que de compter sur le statut par défaut pour un déplacement permanent ?",
    "options": [
      "308 est le seul statut de redirection que les navigateurs suivent",
      "Les redirections ne peuvent pas changer de code de statut",
      "308 préserve la méthode de requête et le corps sur la requête redirigée, contrairement au défaut temporaire",
      "308 met automatiquement à niveau HTTP en HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "redirect() utilise par défaut 302. Un 308 est permanent et préserve la méthode, donc un POST redirigé reste un POST avec son corps, contrairement au comportement historique de 301/302.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Qu'est-ce que request.raw, et pourquoi écrire directement dedans pose-t-il problème ?",
    "options": [
      "L'IncomingMessage Node d'origine ; contourner reply.send() saute la sérialisation Fastify, la comptabilité des hooks et la gestion d'erreurs",
      "L'objet de requête validé et converti",
      "Une copie de la requête faite pour la journalisation",
      "Le conteneur du corps analysé"
    ],
    "correctIndex": 0,
    "explanation": "request.raw est la requête Node intacte. La terminer manuellement alors que Fastify tente aussi d'envoyer peut corrompre la réponse ou provoquer un double envoi, donc le contrôle de la réponse appartient à reply.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Pourquoi un hook doit-il utiliser soit le style callback (done), soit async/await, jamais les deux ?",
    "options": [
      "Les hooks async ne peuvent pas lire la requête",
      "Les hooks callback ne peuvent pas modifier la réponse",
      "Fastify ne peut pas savoir quand le hook est terminé si une promesse et un callback sont tous deux en attente, et mélanger les styles est une erreur",
      "Les promesses ne peuvent pas être renvoyées depuis le code de plugin"
    ],
    "correctIndex": 2,
    "explanation": "Chaque style de hook a un seul signal d'achèvement : le callback ou la promesse réglée. En fournir deux laisse à Fastify deux signaux concurrents, donc il rejette le style mixte au lieu de risquer un blocage ou une double continuation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Un handler async passe 200ms dans une boucle CPU synchrone avant son premier await. Que se passe-t-il pour les autres requêtes pendant cette boucle ?",
    "options": [
      "Elles attendent, car Node exécute ce code sur un seul thread et rien ne cède avant la fin de la boucle",
      "Elles sont servies sur d'autres threads automatiquement",
      "Fastify met la boucle en pause pour entrelacer les requêtes",
      "La boucle est rejetée par la boucle d'événements"
    ],
    "correctIndex": 0,
    "explanation": "Déclarer une fonction async ne parallélise pas le travail synchrone. Jusqu'à ce qu'un await suspende, la boucle d'événements monothread est bloquée et chaque autre requête attend derrière la section gourmande en CPU.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Un handler async renvoie un flux lisible qui échoue après l'envoi de plusieurs morceaux. Que peut encore changer Fastify ?",
    "options": [
      "Le code de statut en 500",
      "L'en-tête Content-Type",
      "Il peut redémarrer le handler avec une réponse neuve",
      "Rien de la réponse déjà envoyée ; l'échec ne peut qu'être journalisé et la connexion terminée"
    ],
    "correctIndex": 3,
    "explanation": "Une fois les morceaux écrits, les en-têtes et le statut sont sur le fil. Une erreur de flux ultérieure ne peut pas les réécrire, donc Fastify journalise l'échec et termine la réponse au lieu d'en envoyer une seconde.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Un handler async fait `await db.query(...)` puis `return reply.send({ ok: true })`. Pourquoi le return supplémentaire est-il inoffensif ici ?",
    "options": [
      "return reply.send() est interdit dans les handlers async",
      "Reply est thenable et Fastify reconnaît une réponse déjà envoyée au lieu de sérialiser à nouveau la valeur renvoyée",
      "Il déclenche le handler deux fois",
      "Fastify ignore toujours les réponses renvoyées"
    ],
    "correctIndex": 1,
    "explanation": "Comme la réponse a déjà été envoyée, Fastify voit reply.sent et ne traite pas la valeur résolue comme un nouveau payload. L'await dans le handler est ce qui rend l'envoi différé sûr.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Un handler async envoie une réponse puis lève ensuite une erreur. Qu'observe le client ?",
    "options": [
      "Un 500 remplaçant la première réponse",
      "Les deux réponses concaténées",
      "La première réponse, inchangée, car elle a déjà été envoyée ; l'erreur est journalisée plutôt qu'envoyée comme seconde réponse",
      "La connexion reste bloquée jusqu'au délai d'expiration"
    ],
    "correctIndex": 2,
    "explanation": "Après send(), la réponse figée ne peut pas être remplacée par une réponse d'erreur. Fastify garde la première réponse intacte et fait remonter le throw tardif via la journalisation et les hooks d'erreur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Comment une fonction de plugin async reçoit-elle son instance encapsulée ?",
    "options": [
      "Comme son premier argument, l'instance Fastify pour ce périmètre",
      "Uniquement via la liaison this",
      "Depuis un registre global",
      "Elle doit rappeler la fabrique fastify()"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions de plugin sont appelées avec (instance, options). Utiliser l'argument est fiable dans les fonctions fléchées et async de même, où this est lexical ou undefined plutôt que le périmètre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Dans un hook preHandler async, qu'accomplit `return { user }` ?",
    "options": [
      "Il remplace le corps de la requête",
      "Il envoie cet objet comme réponse",
      "Il stocke la valeur dans request.params",
      "Rien en tant que payload : le hook continue jusqu'au handler, qui doit lire la requête ou une décoration pour ces données"
    ],
    "correctIndex": 3,
    "explanation": "Seuls les handlers produisent des payloads de réponse en renvoyant des valeurs. Un preHandler qui renvoie des données ne les envoie pas ; communiquez via une décoration de requête ou des mutations que le handler peut lire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Deux handlers async concurrents partagent une variable externe `let currentUser` et la définissent avant un await. Quel bug apparaît ?",
    "options": [
      "Fastify sérialise les handlers, donc aucun entrelacement ne se produit",
      "La seconde requête peut écraser currentUser à son point d'await, donc le premier handler reprend en lisant le mauvais utilisateur",
      "Les variables déclarées hors des handlers sont gelées",
      "L'exécution des handlers async est limitée à une seule requête"
    ],
    "correctIndex": 1,
    "explanation": "Les awaits sont des points d'entrelacement : pendant que la requête A attend des E/S, la requête B s'exécute et mute l'état externe partagé. Les données par requête appartiennent à request/reply, pas à des variables mutables au niveau module.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Comment un handler async peut-il arrêter le travail de base de données lorsque le client se déconnecte ?",
    "options": [
      "Appeler reply.close() pour annuler toutes les requêtes",
      "Définir un délai de socket plus court sur la réponse",
      "Passer request.signal à l'appel de requête/fetch pour qu'il avorte lorsque le signal de la requête se déclenche",
      "Lever manuellement une erreur d'annulation uniquement dans un bloc finally"
    ],
    "correctIndex": 2,
    "explanation": "request.signal avorte lorsque le client part. Le transmettre à un pilote ou un fetch compatible AbortSignal permet à l'annulation de se propager au lieu de brûler du travail DB pour un client parti.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Pourquoi placer la libération de connexion dans un bloc finally dans un handler async ?",
    "options": [
      "Finally s'exécute que le travail attendu se résolve ou lève une erreur, donc le nettoyage se fait avant que la gestion d'erreurs de Fastify ne prenne le relais",
      "Les blocs finally s'exécutent avant le corps du handler",
      "Finally ne s'exécute qu'en cas de succès",
      "Finally empêche les erreurs d'atteindre le handler d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "Un rejet attendu saute dans finally tout comme le succès. Libérer la connexion poolée là garantit le nettoyage sur les deux chemins, tandis que l'erreur se propage ensuite à Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Où dans le cycle de vie de la requête la validation par schéma s'exécute-t-elle par rapport aux hooks preHandler ?",
    "options": [
      "Après le handler, comme un contrôle a posteriori",
      "Dans onResponse, après l'envoi",
      "Après l'analyse et avant les hooks preHandler et le handler",
      "Uniquement lorsque le handler appelle manuellement validate()"
    ],
    "correctIndex": 2,
    "explanation": "Fastify analyse le corps, puis valide params, querystring, headers et body, et seulement ensuite exécute preHandler et le handler. Une mauvaise entrée n'atteint donc jamais les hooks applicatifs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Que reçoit le client par défaut lorsqu'une validation de requête échoue ?",
    "options": [
      "Une réponse 400 formatée par la gestion d'erreurs de Fastify, décrivant l'échec de validation",
      "Un 500 avec l'objet d'erreur Ajv brut",
      "Une redirection vers le handler not-found",
      "Un corps 200 vide"
    ],
    "correctIndex": 0,
    "explanation": "Les échecs de validation entrent dans le chemin d'erreur normal avec statusCode 400. La forme par défaut rapporte 'Bad Request' plus un message résumant le premier problème de validation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Un schéma d'en-têtes déclare uniquement 'x-api-key'. La requête porte aussi host, user-agent et accept. Que se passe-t-il par défaut ?",
    "options": [
      "La validation échoue sur les en-têtes non déclarés",
      "Les en-têtes non déclarés sont retirés de request.headers",
      "Fastify rejette tout en-tête absent du schéma",
      "La requête passe ; les en-têtes non déclarés sont autorisés sauf si additionalProperties vaut false"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes HTTP portent toujours de nombreux en-têtes dont la route se moque, donc les schémas d'en-têtes autorisent les extras par défaut. Définissez additionalProperties: false uniquement si vous voulez vraiment les interdire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Un schéma de corps est { type: 'object', properties: { name: { type: 'string' } } } sans liste required. Un POST envoie {}. Que se passe-t-il ?",
    "options": [
      "Il échoue, car chaque propriété déclarée est implicitement requise",
      "Il passe la validation, car name est facultatif lorsqu'il n'est pas listé dans required",
      "Il échoue, car le corps est vide",
      "Fastify injecte name comme une chaîne vide"
    ],
    "correctIndex": 1,
    "explanation": "properties déclare les formes, required déclare la présence. Sans required, une propriété absente est acceptable et seule une propriété présente avec le mauvais type échoue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Que fait une contrainte enum dans un schéma querystring pour ?sort=price, c'est-à-dire déclarer sort avec enum ['name', 'price'] ?",
    "options": [
      "Elle trie les résultats côté serveur",
      "Elle rend sort facultatif",
      "Elle rejette toute valeur de sort hors de l'ensemble listé avec une erreur de validation",
      "Elle convertit sort en la première valeur enum"
    ],
    "correctIndex": 2,
    "explanation": "enum restreint une valeur aux membres listés. GET /?sort=date échoue à la validation avant le handler, tandis que ?sort=price continue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Un champ de corps déclare format: 'date-time' et le client envoie 'not-a-date'. Que se passe-t-il ?",
    "options": [
      "La validation échoue, car l'installation Ajv de Fastify vérifie les formats de chaîne standard",
      "Le format est de la documentation seule et ne vérifie jamais",
      "La valeur est convertie en objet Date",
      "Le champ est silencieusement supprimé"
    ],
    "correctIndex": 0,
    "explanation": "Fastify embarque la vérification de format, donc les mots-clés format sont de vraies contraintes, pas des annotations. Une chaîne date-time mal formée échoue à la validation comme toute autre violation de schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Quand setValidatorCompiler() doit-il être appelé pour affecter la validation d'une route ?",
    "options": [
      "À tout moment ; les routes existantes sont recompilées en direct",
      "Uniquement dans le handler",
      "Après que listen() a commencé à servir",
      "Avant l'enregistrement des routes, car les schémas sont compilés en validateurs au moment de l'enregistrement"
    ],
    "correctIndex": 3,
    "explanation": "Fastify compile le schéma de chaque route avec le compilateur de validation courant lorsque la route est ajoutée. Remplacer le compilateur ensuite ne recompile pas rétroactivement les routes déjà existantes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Un schéma de route lui-même est un JSON Schema mal formé (par exemple type: 'nonsense'). Quand cela remonte-t-il ?",
    "options": [
      "À la première requête correspondant à la route",
      "Au démarrage/à l'enregistrement lorsque Fastify compile le schéma, pas par requête",
      "Jamais ; les schémas sont traités comme des commentaires",
      "Uniquement dans les builds de production"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas sont compilés en amont avec Ajv, donc un schéma invalide échoue vite pendant ready() au lieu d'exploser à la première requête. Cela rend les fautes de schéma bloquantes au déploiement, ce qui est souhaitable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Que signifie additionalProperties: { type: 'string' } dans un schéma de corps ?",
    "options": [
      "Les propriétés supplémentaires sont interdites",
      "Les propriétés supplémentaires sont retirées",
      "Chaque propriété au-delà de celles déclarées doit elle-même être une chaîne, ce qui autorise les corps de type carte",
      "Les propriétés supplémentaires peuvent être n'importe quoi, y compris des objets imbriqués"
    ],
    "correctIndex": 2,
    "explanation": "Un additionalProperties sous forme d'objet est un schéma pour les clés non déclarées : une carte de valeurs chaîne, par exemple. Les valeurs supplémentaires non chaîne échouent alors à la validation, contrairement au booléen false qui interdit les extras d'emblée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Un corps JSON plus grand que le bodyLimit configuré arrive pour une route dont le schéma serait satisfait. Que se passe-t-il en premier ?",
    "options": [
      "L'analyseur le rejette avec un 413 Payload Too Large avant que la validation ne s'exécute",
      "La validation s'exécute et passe, puis le corps est tronqué",
      "Le handler reçoit un corps partiel",
      "Fastify le fait passer en flux par la validation morceau par morceau"
    ],
    "correctIndex": 0,
    "explanation": "L'application de la limite de taille se fait pendant l'analyse, avant la validation par schéma. Les payloads surdimensionnés reçoivent un 413 quelle que soit leur conformité au schéma, ce qui protège la mémoire des corps sans borne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Que renvoie fastify.getSchema('missing') lorsqu'aucun schéma avec ce $id n'est enregistré dans le périmètre ?",
    "options": [
      "Un objet vide {}",
      "Il lève FST_ERR_MISSING_SCHEMA",
      "undefined",
      "Le schéma ajouté le plus récemment"
    ],
    "correctIndex": 2,
    "explanation": "getSchema est une recherche, pas une validation : les identifiants inconnus donnent undefined pour que les appelants puissent tester une fonctionnalité. getSchemas() renvoie en revanche tout le registre visible.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Une route utilise body: { $ref: 'common#' } mais addSchema('common') est appelé après l'enregistrement de la route. Que se passe-t-il au démarrage ?",
    "options": [
      "Le démarrage échoue, car le schéma référencé est inconnu lorsque les routes sont compilées",
      "Fastify diffère la compilation jusqu'à la première requête, moment où le schéma existe",
      "Le $ref est traité comme un schéma d'objet vide littéral",
      "addSchema répare rétroactivement la route"
    ],
    "correctIndex": 0,
    "explanation": "Les schémas de route sont compilés à l'enregistrement, en résolvant les $ref par rapport aux schémas visibles à ce moment. Enregistrez les schémas partagés avant les routes qui les référencent, sinon le démarrage échoue avec une référence non résolue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Un schéma partagé peut-il être référencé depuis un schéma de réponse aussi bien que depuis un schéma de requête ?",
    "options": [
      "Non, les schémas partagés ne fonctionnent que pour la validation de requête",
      "Uniquement s'il est enregistré deux fois, une fois par direction",
      "Les schémas de réponse ne peuvent pas contenir de $ref du tout",
      "Oui : { $ref: 'user#' } dans response sélectionne la même forme pour la validation et la sérialisation de la sortie"
    ],
    "correctIndex": 3,
    "explanation": "Les schémas de réponse sont compilés par le compilateur de sérialisation, qui résout les $ref de la même manière. Une forme utilisateur partagée peut ainsi définir à la fois l'entrée acceptée et la forme de sortie épurée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "serialization"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Dans le schéma partagé 'order', une propriété utilise { $ref: 'customer#/definitions/id' }. Que doit exister pour que cela fonctionne ?",
    "options": [
      "Une route nommée customer",
      "Un schéma $id 'customer' contenant definitions.id, enregistré dans un périmètre visible par 'order'",
      "Un paquet nommé customer dans node_modules",
      "Un analyseur de content-type pour customer"
    ],
    "correctIndex": 1,
    "explanation": "Les références imbriquées se résolvent par $id comme les références de premier niveau. Le pointeur /definitions/id sélectionne ensuite ce sous-schéma dans le document de schéma customer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Que sélectionne { $ref: 'common#/properties/email' } ?",
    "options": [
      "Toute propriété nommée email dans tous les schémas",
      "Le schéma 'common' entier filtré sur email à l'exécution",
      "Le sous-schéma de la propriété email dans le schéma enregistré comme 'common'",
      "Un en-tête de réponse appelé email"
    ],
    "correctIndex": 2,
    "explanation": "Après le $id, le fragment est un pointeur JSON dans ce document de schéma. /properties/email choisit juste le sous-schéma email pour le réutiliser dans un autre schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Un plugin ajoute le $id 'pluginOnly' ; une route enregistrée ensuite sur l'instance racine utilise { $ref: 'pluginOnly#' }. Que se passe-t-il ?",
    "options": [
      "Il échoue : les ajouts encapsulés ne sont visibles qu'à l'intérieur du sous-arbre de ce plugin, pas par le parent",
      "Il fonctionne, car tous les schémas sont globaux une fois ajoutés quelque part",
      "Il ne fonctionne que pour les routes GET",
      "Fastify copie automatiquement le schéma à la racine"
    ],
    "correctIndex": 0,
    "explanation": "addSchema respecte l'encapsulation : les enfants héritent des schémas des ancêtres, mais les ancêtres ne voient jamais les ajouts des descendants. Les routes racine doivent référencer uniquement des schémas enregistrés à la racine (ou dans leur propre périmètre).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Deux appels addSchema dans le même périmètre enregistrent un $id identique ET un contenu identique. Que se passe-t-il ?",
    "options": [
      "Le second est silencieusement ignoré comme doublon",
      "Les deux sont conservés et le $ref devient ambigu",
      "Seul le second appel prend effet",
      "Fastify lève quand même une erreur de schéma en doublon ; l'unicité du $id n'est pas conditionnée par un contenu différent"
    ],
    "correctIndex": 3,
    "explanation": "Le registre est indexé par $id, et Ajv interdit d'ajouter deux fois le même $id dans un registre. Même des schémas octet-pour-octet identiques doivent être enregistrés une fois et réutilisés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Pourquoi enregistrer un schéma 'idParams' une fois et le référencer depuis plusieurs routes plutôt que d'en copier la forme ?",
    "options": [
      "Les schémas copiés sont de toute façon compilés par route, donc le partage n'économise rien",
      "L'enregistrement partagé permet aux routes de plugins différents de réutiliser une définition sans duplication ni dérive",
      "Les routes ne peuvent pas déclarer de schémas params en ligne",
      "Le partage désactive la validation pour les routes suivantes"
    ],
    "correctIndex": 1,
    "explanation": "Une définition enregistrée référencée par $ref est la source unique de vérité : corrigez la forme une fois et chaque route référençante se met à jour, au lieu de traquer des copies en ligne divergentes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Un schéma partagé a definitions: { email: {...} }. Une route peut-elle utiliser directement { $ref: 'email#' } ?",
    "options": [
      "Oui, les definitions sont auto-enregistrées par leur clé",
      "Oui, mais uniquement dans les schémas de réponse",
      "Non : 'email' est un sous-schéma dans un autre document, accessible uniquement via un pointeur comme 'common#/definitions/email'",
      "Uniquement si email a aussi son propre $id"
    ],
    "correctIndex": 2,
    "explanation": "Les clés definitions ne sont pas des $id. Elles deviennent adressables via des pointeurs JSON dans le schéma propriétaire, ou indépendamment si le sous-schéma porte son propre $id et est enregistré.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Que renvoie getSchemas() sur l'instance racine après qu'un plugin enfant a ajouté le $id 'childOnly' ?",
    "options": [
      "Uniquement les schémas visibles à la racine ; l'ajout de l'enfant n'est pas listé",
      "Tous les schémas, y compris celui de l'enfant",
      "Uniquement les schémas ajoutés par des plugins",
      "Ni les schémas du parent ni ceux de l'enfant"
    ],
    "correctIndex": 0,
    "explanation": "getSchemas() rapporte le registre visible depuis le périmètre appelant. Comme l'encapsulation masque les ajouts des enfants vers le haut, la liste racine exclut 'childOnly'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Un schéma de réponse 200 déclare id comme integer, mais le handler renvoie { id: 'abc' }. Que se passe-t-il au lieu de l'envoi d'une valeur convertie ?",
    "options": [
      "La chaîne est convertie automatiquement en nombre",
      "La propriété est supprimée et le client reçoit {}",
      "fast-json-stringify échoue à la sérialisation et Fastify la transforme en réponse d'erreur 500",
      "Le schéma est ignoré pour cette requête"
    ],
    "correctIndex": 2,
    "explanation": "Le sérialiseur compilé vérifie les types pendant l'écriture. Une chaîne là où un entier est déclaré fait lever la sérialisation, et Fastify la fait remonter comme une erreur serveur plutôt que d'émettre un JSON de forme invalide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Un schéma de réponse liste id dans required, mais le handler renvoie un objet sans id. Quel est le résultat ?",
    "options": [
      "La sérialisation échoue avec une erreur, car le sérialiseur compilé impose les propriétés requises",
      "id est sérialisé comme null",
      "Fastify remplit id avec 0",
      "Le schéma cesse de s'appliquer pour ce statut"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify génère du code qui lève lorsqu'une propriété requise manque. Les schémas de réponse sont des contrats : en rompre un est un bug serveur (500), pas quelque chose à masquer par des valeurs par défaut.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Comment un schéma de réponse peut-il délibérément conserver des propriétés non listées dans properties ?",
    "options": [
      "Il ne le peut pas ; les propriétés non listées sont toujours retirées",
      "En retirant le schéma de la route",
      "En marquant la configuration de route passthrough: true",
      "En définissant additionalProperties: true, ce qui désactive le retrait par défaut des extras"
    ],
    "correctIndex": 3,
    "explanation": "La sérialisation par défaut n'émet que les propriétés déclarées, ce qui empêche les secrets de sortir dans les réponses. additionalProperties: true est l'échappatoire explicite lorsque l'objet complet doit passer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Comment une route utilise-t-elle un schéma partagé, enregistré avec addSchema, comme forme de sa réponse 200 ?",
    "options": [
      "En copiant le schéma partagé dans le handler",
      "Avec response: { 200: { $ref: 'user#' } }, résolu par le compilateur de sérialisation comme un $ref de requête",
      "En appelant serialize('user#') dans le handler",
      "Seuls les schémas de requête peuvent utiliser $ref"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas de réponse résolvent les $ref par rapport au même registre partagé. Référencer 'user#' garde une définition unique pour la validation d'entrée et la mise en forme de sortie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Les schémas de réponse définissent uniquement default (properties { ok }) et 200 (properties { id }). Un handler répond 201 { id: 5, ok: true, extra: 1 }. Que reçoit le client ?",
    "options": [
      "Uniquement { id: 5 }, car les 2xx retombent sur 200",
      "Tout, sans filtrage",
      "Uniquement { ok: true }, car le schéma par défaut s'applique aux statuts sans clé exacte",
      "Une erreur de sérialisation, car 201 n'a pas de schéma"
    ],
    "correctIndex": 2,
    "explanation": "Le schéma de réponse par défaut est le repli pour tout statut sans entrée spécifique. À 201, la forme par défaut s'applique, donc seul ok survit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Quelles informations supplémentaires le compilateur de sérialisation par défaut reçoit-il outre le schéma ?",
    "options": [
      "Les options du compilateur décrivant le contexte de sérialisation, comme le statut HTTP et le content type pour cette route",
      "Les en-têtes de requête bruts",
      "L'utilisateur authentifié",
      "Uniquement les données du payload"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions de type setSerializerCompiler sont appelées avec (schema, options) où options identifie le statut/content-type compilé. C'est ainsi que sont sélectionnés les sérialiseurs par statut et par type de média.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Quel effet l'ajout de example: 'Ada' à un schéma de propriété de réponse a-t-il sur la sortie sérialisée ?",
    "options": [
      "L'exemple est envoyé lorsque le handler renvoie undefined",
      "Il change l'ordre des propriétés",
      "Il rend la propriété requise",
      "Aucun sur la sortie : example est une annotation pour la documentation, ignorée par le sérialiseur"
    ],
    "correctIndex": 3,
    "explanation": "Les annotations comme example documentent la forme pour les outils ; fast-json-stringify ne modélise que type, properties, required et les formats. Changer les exemples ne change jamais les octets envoyés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Un handler renvoie { b: 1, a: 2 } et le schéma déclare les propriétés dans l'ordre a, puis b. Dans quel ordre le corps JSON les liste-t-il ?",
    "options": [
      "L'ordre d'insertion du handler : b, a",
      "L'ordre de déclaration du schéma : a, b, car le sérialiseur généré parcourt le schéma",
      "L'ordre alphabétique par le routeur",
      "Un ordre aléatoire par requête"
    ],
    "correctIndex": 1,
    "explanation": "fast-json-stringify génère un sérialiseur depuis le schéma, en émettant les propriétés dans l'ordre du schéma. L'ordre propre des clés de l'objet du handler ne contrôle pas la sortie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Avec exposeHeadRoute, comment la route HEAD auto-générée se rapporte-t-elle au schéma de réponse de la route GET ?",
    "options": [
      "Elle contourne les schémas et exécute un sérialiseur par défaut",
      "Les routes HEAD ne peuvent pas avoir de schémas",
      "Elle réutilise le schéma GET pour calculer des en-têtes comme content-length, puis n'envoie aucun corps",
      "Elle applique le schéma de réponse 404"
    ],
    "correctIndex": 2,
    "explanation": "Le jumeau HEAD partage la déclaration GET, donc la sérialisation s'exécute toujours pour dimensionner le corps hypothétique. Node jette ensuite les octets du corps, laissant des en-têtes identiques à une réponse GET.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "routing"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Quand setSerializerCompiler() doit-il être appelé pour affecter les routes ?",
    "options": [
      "Avant l'enregistrement des routes, car les sérialiseurs sont compilés à l'enregistrement",
      "Dans chaque handler avant reply.send",
      "Après listen(), rétroactivement",
      "Uniquement en mode production"
    ],
    "correctIndex": 0,
    "explanation": "Comme pour la validation, la sérialisation est compilée par route lorsque la route est ajoutée. Installer un compilateur de sérialisation personnalisé ensuite laisse les routes antérieures sur le compilateur précédent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Un hook onRequest rejette une requête sans en-tête d'authentification avec 401, et la même requête porte un JSON mal formé. Quelle erreur l'emporte et pourquoi ?",
    "options": [
      "400, car l'analyse s'exécute toujours en premier",
      "La requête reste bloquée, car le hook n'appelle jamais done",
      "401, car onRequest s'exécute avant l'analyse du corps, donc le corps mal formé n'est jamais analysé",
      "500, car les réponses précoces sont illégales dans onRequest"
    ],
    "correctIndex": 2,
    "explanation": "onRequest est le premier hook, en amont de l'analyse et de la validation. Envoyer le 401 là court-circuite le cycle de vie avant que le corps JSON cassé ne soit jamais touché.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Quand un hook onRoute s'exécute-t-il, et que peut-il changer ?",
    "options": [
      "Au moment de l'enregistrement de la route, où il reçoit les options de la route et peut les muter (par exemple ajouter un hook) avant la compilation de la route",
      "À chaque requête, en remplaçant le handler",
      "Uniquement pendant close(), pour lister les routes",
      "Uniquement pour les routes qui échouent à la validation"
    ],
    "correctIndex": 0,
    "explanation": "onRoute se déclenche une fois par route à l'enregistrement, en recevant routeOptions. Les mutations là (ajouter des hooks, étiqueter la configuration) sont intégrées à la route compilée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Qu'arrive-t-il à un hook onTimeout sur un serveur où aucun délai de requête/handler n'est configuré nulle part ?",
    "options": [
      "Il se déclenche après chaque requête comme signal d'achèvement",
      "Il se déclenche lorsque le handler renvoie undefined",
      "Il remplace onResponse",
      "Il ne se déclenche jamais, car rien n'arme un délai qu'il puisse observer"
    ],
    "correctIndex": 3,
    "explanation": "onTimeout est purement réactif : il rapporte les expirations, il ne les crée pas. Sans délai serveur ni handlerTimeout de route, aucun événement ne l'atteint jamais.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Un hook onSend voit-il aussi les réponses produites par le handler d'erreur ?",
    "options": [
      "Non, onSend ne s'exécute que pour les payloads réussis du handler",
      "Oui : les réponses d'erreur empruntent le même chemin d'envoi, donc onSend peut aussi tamponner des en-têtes sur les erreurs",
      "Uniquement pour les erreurs de validation 400",
      "Uniquement si le handler lève une chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Une fois que le handler d'erreur produit un payload, il est envoyé comme toute autre réponse, en passant par onSend. Les équipes comptent là-dessus pour ajouter aussi des en-têtes de corrélation aux réponses d'erreur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Un preHandler envoie une réponse 429 précoce et le handler ne s'exécute jamais. Quel hook s'exécute encore de façon fiable pour cette requête ?",
    "options": [
      "preSerialization enveloppant le payload du handler",
      "preValidation, après le handler",
      "onResponse, après la fin de la réponse, donc les hooks de journalisation/métriques enregistrent encore la requête",
      "onRoute, par requête"
    ],
    "correctIndex": 2,
    "explanation": "Le court-circuit saute les hooks de requête en aval et le handler, mais le hook d'achèvement de réponse se déclenche toujours. C'est pourquoi la journalisation d'accès appartient à onResponse plutôt qu'après le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "MyAuth est ajouté avec addHook('preHandler', myAuth) deux fois sur la même instance (par exemple via deux chemins de plugins convergents). Combien de fois s'exécute-t-il par requête ?",
    "options": [
      "Deux fois ; les hooks forment une liste, et enregistrer la même fonction deux fois ajoute deux entrées",
      "Une fois ; Fastify déduplique les fonctions identiques",
      "Zéro fois ; les doublons s'annulent",
      "Uniquement pour les routes enregistrées après le second ajout"
    ],
    "correctIndex": 0,
    "explanation": "Le stockage des hooks est une liste ordonnée sans déduplication. La même fonction enregistrée deux fois s'exécute légitimement deux fois, ce qui est aussi le fonctionnement voulu de l'empilement intentionnel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Un hook onReady async rejette. Que se passe-t-il pour le démarrage ?",
    "options": [
      "Il est avalé car onReady est seulement informatif",
      "Seules les requêtes vers des routes enregistrées plus tard échouent",
      "Le serveur écoute quand même et journalise au niveau warn",
      "Le rejet fait échouer ready()/listen() : le démarrage ne se termine pas avec succès"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks onReady sont attendus pendant le chargement. Un rejet avorte la séquence ready comme un échec de chargement de plugin, donc listen() rejette au lieu de servir depuis une application à moitié initialisée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Pourquoi une route peut-elle avoir un délai effectif plus court que le réglage global du serveur ?",
    "options": [
      "Les délais sont globaux et ne peuvent pas varier par route",
      "Les options de route remplacent les valeurs par défaut du serveur, donc un handlerTimeout par route s'applique au handler de cette route",
      "Seul onResponse peut définir des délais",
      "Fastify ignore les délais inférieurs à 1000ms"
    ],
    "correctIndex": 1,
    "explanation": "handlerTimeout est une option de route superposée à la configuration du serveur. Une route de rapport lent peut autoriser plus longtemps tandis qu'une route ping rapide expire vite, onTimeout observant les deux cas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Un preHandler global appelle reply.code(403).send({ error: 'no' }) pour une requête vers une route valide. Qu'arrive-t-il encore à ce payload ?",
    "options": [
      "Il est jeté et remplacé par un 404",
      "Il contourne même entièrement la sérialisation et la gestion d'erreurs",
      "Le handler est sauté, mais le payload précoce passe quand même par la sérialisation/onSend en sortant",
      "Le handler s'exécute quand même et peut l'écraser"
    ],
    "correctIndex": 2,
    "explanation": "Envoyer dans un hook termine la progression du cycle de vie de la requête, mais le payload emprunte toujours le chemin d'envoi normal, donc la sérialisation et les hooks onSend s'appliquent à la réponse précoce.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque du code appelle addHook('whenever', fn) avec un nom que Fastify ne définit pas ?",
    "options": [
      "Fastify lève une erreur de hook invalide à l'enregistrement au lieu d'ignorer silencieusement la faute",
      "Il est stocké et s'exécute après onClose",
      "Il retombe par défaut sur preHandler",
      "Il ne s'exécute qu'en mode développement"
    ],
    "correctIndex": 0,
    "explanation": "Les noms de hooks sont validés par rapport aux hooks de cycle de vie/application connus de Fastify. Un nom inconnu lève immédiatement, transformant une faute en échec de démarrage bruyant au lieu d'un hook silencieusement mort.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Un formulaire navigateur envoie en POST un Content-Type: application/x-www-form-urlencoded à une application Fastify standard sans plugins supplémentaires. Que se passe-t-il ?",
    "options": [
      "Le cœur de Fastify l'analyse automatiquement en objet",
      "Il est analysé comme JSON",
      "Il renvoie 415 Unsupported Media Type, car form-urlencoded nécessite le plugin @fastify/formbody",
      "req.body est l'objet de chaîne de requête brut"
    ],
    "correctIndex": 2,
    "explanation": "Le cœur ne fournit que les analyseurs JSON et text/plain. Les corps de formulaire exigent l'enregistrement de @fastify/formbody ; sans analyseur correspondant, Fastify répond 415.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Dans un handler GET sans corps de requête, qu'est-ce que request.body ?",
    "options": [
      "undefined, car aucun analyseur ne s'est exécuté",
      "Un objet vide {}",
      "Une chaîne vide ''",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "L'analyse du corps n'a lieu que lorsqu'un corps est présent. Les handlers de méthodes sans corps ne doivent pas supposer un objet ; request.body reste undefined sauf si un analyseur l'a rempli.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "addContentTypeParser peut-il être appelé après l'enregistrement des routes (mais avant listen) ?",
    "options": [
      "Non, les analyseurs se figent au premier enregistrement de route",
      "Uniquement dans un plugin",
      "Uniquement avant qu'aucune route n'existe sur l'instance",
      "Oui : la recherche d'analyseur se fait par requête, donc un enregistrement tardif s'applique encore aux types de contenu correspondants"
    ],
    "correctIndex": 3,
    "explanation": "Contrairement à la compilation de schémas, les analyseurs de content-type sont résolus à l'arrivée d'une requête. Enregistrer un analyseur après avoir défini les routes (toujours avant de servir) est donc efficace.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Un plugin enregistre son propre analyseur pour application/json dans son périmètre encapsulé. Que se passe-t-il pour les plugins frères utilisant l'analyseur JSON par défaut ?",
    "options": [
      "Le remplacement remplace l'analyseur globalement",
      "Les frères gardent l'analyseur par défaut hérité ; le remplacement est limité au sous-arbre de ce plugin",
      "L'instance racine perd son analyseur JSON",
      "Fastify lève une erreur car JSON est déjà enregistré quelque part"
    ],
    "correctIndex": 1,
    "explanation": "Les analyseurs de content-type participent à l'encapsulation comme les schémas et les hooks. Un remplacement limité n'affecte que les routes de ce sous-arbre, ce qui permet des variations d'analyse par plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "encapsulation"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Un analyseur personnalisé async renvoie { shout: body.toUpperCase() }. Que devient request.body ?",
    "options": [
      "La chaîne brute, car les analyseurs ne peuvent pas changer de type",
      "Une chaîne JSON sérialisée de cet objet",
      "Exactement la valeur renvoyée, qui devient req.body pour la validation et le handler",
      "Rien ; la valeur renvoyée est jetée"
    ],
    "correctIndex": 2,
    "explanation": "Quelle que soit la valeur à laquelle l'analyseur se résout, elle est assignée à request.body. La validation et les handlers travaillent ensuite avec cette valeur, ce qui permet aux analyseurs de normaliser des formats exotiques en objets simples.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Avec parseAs: 'string', comment les octets sont-ils décodés dans la chaîne du corps ?",
    "options": [
      "Avec le charset de l'en-tête Content-Type, par défaut UTF-8",
      "Toujours en latin1",
      "En UTF-16 quel que soit l'en-tête",
      "Non décodés ; un Buffer est quand même passé"
    ],
    "correctIndex": 0,
    "explanation": "L'analyse en chaîne respecte le charset déclaré (utf-8 par défaut). Les données binaires invalides dans ce charset appartiennent plutôt à un analyseur parseAs: 'buffer'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Un client envoie Content-Type: Application/JSON (casse inhabituelle) avec un corps JSON valide. Que se passe-t-il avec l'analyseur intégré ?",
    "options": [
      "415, car les types de médias sont sensibles à la casse",
      "400 JSON invalide",
      "Le corps est analysé comme text/plain",
      "Il est analysé comme JSON ; l'appariement de type de média traite le type sans tenir compte de la casse"
    ],
    "correctIndex": 3,
    "explanation": "Les types de médias sont des jetons insensibles à la casse, et la recherche d'analyseur de Fastify normalise la casse. 'Application/JSON' se résout vers le même analyseur JSON intégré.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Que reçoit un analyseur personnalisé lorsque parseAs est entièrement omis ?",
    "options": [
      "Un objet JSON analysé",
      "Le flux de payload brut, pour les analyseurs en flux qui consomment eux-mêmes les morceaux",
      "Une chaîne vide",
      "Uniquement l'en-tête Content-Type"
    ],
    "correctIndex": 1,
    "explanation": "Sans parseAs, Fastify remet le flux entrant à l'analyseur au lieu de le mettre en tampon. Les analyseurs en flux (gros téléversements, décompression) l'utilisent pour éviter de garder tout le corps en mémoire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Un POST envoie Content-Type: application/json avec le corps '{oops'. Que produit l'analyseur intégré ?",
    "options": [
      "req.body = { oops: true } par analyse devinée",
      "Un 415 Unsupported Media Type",
      "Une erreur 400 de l'analyseur JSON, avant la validation ou le handler",
      "Un corps objet vide"
    ],
    "correctIndex": 2,
    "explanation": "L'analyseur JSON intégré exécute la sémantique de JSON.parse et convertit les échecs de syntaxe en 400. Un JSON mal formé n'atteint jamais la validation par schéma, encore moins le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Comment une fonction d'analyseur peut-elle servir plusieurs types de médias apparentés en un seul enregistrement ?",
    "options": [
      "En passant un tableau de types de contenu à addContentTypeParser, en enregistrant le même analyseur sous chacun",
      "Elle ne le peut pas ; un appel enregistre exactement un type",
      "Uniquement via une route générique",
      "En enregistrant la route une fois par type"
    ],
    "correctIndex": 0,
    "explanation": "addContentTypeParser accepte une chaîne ou un tableau de types de médias partageant un analyseur et des options. C'est le moyen propre de couvrir une famille comme text/csv et text/tab-separated-values.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Dans register(plugin, { prefix: '/v1', dbUrl: 'postgres://...' }), que devient chaque option ?",
    "options": [
      "Les deux sont ignorées sauf prefix",
      "Les deux deviennent automatiquement des décorations",
      "fastify-plugin consomme prefix pour le routage/l'espace de noms d'encapsulation et transmet l'objet d'options restant à la fonction de plugin",
      "prefix est passé au plugin comme option"
    ],
    "correctIndex": 2,
    "explanation": "register traite prefix spécialement : il met en espace de noms les routes et le contexte du plugin. La fonction de plugin reçoit toujours son objet d'options, dont elle lit sa propre configuration comme dbUrl.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Un plugin de style callback (instance, opts, done) termine son travail async mais oublie d'appeler done(). Que se passe-t-il au démarrage ?",
    "options": [
      "Le démarrage reste bloqué : avvio attend le signal done manquant, donc ready()/listen() ne se résolvent jamais",
      "Fastify appelle done automatiquement après un délai",
      "Le plugin est silencieusement sauté",
      "done est facultatif pour les plugins callback"
    ],
    "correctIndex": 0,
    "explanation": "Avec un paramètre callback explicite, done() est le seul signal d'achèvement. L'oublier bloque la file de chargement pour toujours, ce qui explique la préférence pour les plugins async/await (promesse comme signal).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Le plugin de routes B a besoin d'une décoration db du plugin connecteur A. Quel ordre d'enregistrement est requis ?",
    "options": [
      "N'importe quel ordre ; avvio réordonne par nom de dépendance",
      "B d'abord, car les routes se chargent paresseusement",
      "Ils doivent être fusionnés en un seul plugin",
      "A avant B, car les plugins se chargent séquentiellement et B lit la décoration lorsqu'il se charge"
    ],
    "correctIndex": 3,
    "explanation": "Avvio charge les plugins dans l'ordre d'enregistrement, donc une décoration créée avec fastify-plugin par A n'existe au chargement de B que si A a été enregistré en premier. Les déclarations de dépendances ne peuvent pas réordonner le chargement à votre place.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Un plugin enveloppé avec fastify-plugin déclare dependencies: ['db'], mais aucun plugin nommé db n'a été enregistré. Que se passe-t-il ?",
    "options": [
      "La vérification est seulement documentaire",
      "Le chargement échoue avec une erreur de dépendance manquante au lieu d'exécuter le plugin",
      "Fastify injecte une décoration db vide",
      "Le plugin se charge et db est résolu à la première requête"
    ],
    "correctIndex": 1,
    "explanation": "Les métadonnées fastify-plugin sont imposées par avvio : les dépendances déclarées doivent déjà être chargées, sinon le chargement avorte avec une erreur de dépendance nommant ce qui manque.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Que fait l'option prefix sur register aux routes déclarées dans le plugin ?",
    "options": [
      "Elle renomme le plugin uniquement dans les journaux",
      "Elle doit être répétée sur chaque route",
      "Elle est préposée à chaque chemin de route dans le contexte encapsulé de ce plugin",
      "Elle désactive les routes jusqu'à ready"
    ],
    "correctIndex": 2,
    "explanation": "prefix met en espace de noms toutes les routes enregistrées dans le contexte du plugin : une route de plugin /users sous prefix /v1 sert /v1/users. C'est le mécanisme standard de versionnement/composition.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "routing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Outre les décorations, qu'est-ce que l'enveloppement avec fastify-plugin partage d'autre avec le périmètre parent ?",
    "options": [
      "Les hooks et autres ajouts faits dans le plugin ne sont pas encapsulés ; ils s'appliquent dans le contexte parent",
      "Uniquement le nom du plugin",
      "Rien ; seuls les appels decorate() s'échappent",
      "Uniquement les préfixes de route"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin définit skip-override, donc le plugin s'exécute entièrement dans le contexte parent. Les hooks qu'il ajoute affectent donc les routes parentes et sœurs, pas seulement les siennes — voulu pour les plugins transversaux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Que garantit fastify.after(cb) quant à cb par rapport aux plugins enregistrés avant l'appel à after() ?",
    "options": [
      "cb s'exécute avant le chargement de ces plugins",
      "cb ne s'exécute qu'après le démarrage de listen()",
      "cb est enregistré comme hook de requête",
      "cb s'exécute après le chargement des plugins précédemment enregistrés (et reçoit d'abord toute erreur de chargement)"
    ],
    "correctIndex": 3,
    "explanation": "after() met un callback en file dans la séquence de chargement : tout ce qui est enregistré avant lui est chargé (ou en erreur, transmise comme premier argument de cb) lorsque cb s'exécute.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Un plugin enregistre un sous-plugin dans sa propre fonction. Quand le sous-plugin se charge-t-il par rapport à la fin du parent ?",
    "options": [
      "Après la fermeture de tout le serveur",
      "Dans le cadre de l'arbre de chargement : le parent ne se termine pas tant que ses enregistrements imbriqués ne sont pas réglés",
      "Jamais, l'enregistrement imbriqué est ignoré",
      "Uniquement à la première requête"
    ],
    "correctIndex": 1,
    "explanation": "Avvio construit un arbre de plugins : les enregistrements faits dans une fonction de plugin sont des enfants qui doivent se régler avant que le parent soit considéré comme chargé et que ready() puisse se résoudre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Que définit la méthode manuelle (sans le paquet fastify-plugin) pour briser l'encapsulation sur la fonction de plugin ?",
    "options": [
      "fn.encapsulated = false",
      "Un appel decorate global",
      "fn[Symbol.for('skip-override')] = true, le marqueur vérifié par avvio",
      "options.breakEncapsulation = true dans register"
    ],
    "correctIndex": 2,
    "explanation": "fastify-plugin fonctionne en tamponnant Symbol.for('skip-override') = true sur la fonction pour qu'avvio l'exécute dans le contexte parent ; définir le symbole à la main est l'équivalent manuel que la documentation déconseille.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Une fonction de plugin async (instance, opts) lève une erreur. Comment avvio apprend-il que le chargement a échoué ?",
    "options": [
      "Elle rejette la promesse de chargement, ce qui fait échouer ready()/listen()",
      "Il réessaie le plugin trois fois",
      "Il appelle done(new Error()) pour vous avec un message générique",
      "Rien ; les throws dans les plugins async sont avalés"
    ],
    "correctIndex": 0,
    "explanation": "Pour un plugin renvoyant une promesse, le rejet est le signal d'échec : avvio fait échouer la séquence de chargement et ready()/listen() rejettent avec cette erreur sauf si les callbacks after()/ready la gèrent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Qu'est-ce qui crée un nouveau contexte encapsulé dans Fastify ?",
    "options": [
      "Chaque enregistrement de route",
      "L'appel à listen()",
      "Chaque appel register() (sauf skip-override), qui donne au plugin sa propre instance chaînée par prototype",
      "La création d'un second serveur Fastify"
    ],
    "correctIndex": 2,
    "explanation": "Chaque plugin non-fp s'exécute sur une instance enfant liée par prototype à son parent. Les décorations, hooks, schémas et analyseurs ajoutés là vivent dans ce contexte et ses descendants uniquement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Un plugin enfant lit une décoration définie sur la racine. Comment la recherche fonctionne-t-elle ?",
    "options": [
      "Via la chaîne de prototypes de l'instance : l'instance enfant hérite du contexte parent",
      "En copiant les décorations racine au moment de l'enregistrement",
      "Via une recherche dans un registre global par nom",
      "Elle échoue sauf si la décoration racine est redéclarée"
    ],
    "correctIndex": 0,
    "explanation": "Les instances encapsulées sont créées avec Object.create(parent), donc la recherche de propriété remonte la chaîne des ancêtres. Assigner dans l'enfant masque sans toucher le parent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Un périmètre enfant assigne instance.cache = [] dans un hook onRegister (le motif documenté). Que change cela ?",
    "options": [
      "Cela supprime la décoration parente",
      "Cela rend cache global",
      "Cela enregistre une route",
      "Cela isole par masquage un tableau mutable pour que les push dans l'enfant ne fuient pas vers le parent"
    ],
    "correctIndex": 3,
    "explanation": "Réassigner sur l'instance enfant crée une propriété propre masquant le tableau hérité. Les push vont alors dans la copie de l'enfant, le motif d'isolation onRegister documenté.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Pourquoi pousser dans un tableau de décoration hérité depuis un plugin enfant reste-t-il visible à la racine ?",
    "options": [
      "Parce que les tableaux sont copiés à l'enregistrement",
      "Parce que l'enfant partage le même objet tableau via la chaîne de prototypes, donc la mutation est partagée même si l'assignation masquerait",
      "Parce que push déclenche un événement global",
      "Ce n'est pas le cas ; les push sont invisibles vers le haut"
    ],
    "correctIndex": 1,
    "explanation": "L'héritage partage la référence d'objet : child.items === parent.items jusqu'à ce que quelqu'un assigne. La mutation (push) est visible partout où le même tableau est accessible ; l'assignation masquerait à la place.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Un plugin ajoute un hook avec addHook dans son périmètre. Quelles routes affecte-t-il ?",
    "options": [
      "Toutes les routes de toute l'application",
      "Uniquement les routes enregistrées avant le hook",
      "Uniquement les routes de ce plugin et de ses descendants, jamais les routes parentes ou sœurs",
      "Uniquement les routes racine"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks sont stockés par contexte encapsulé et hérités vers le bas. Un hook ajouté dans un plugin enveloppe donc uniquement les routes de ce sous-arbre, laissant parents et sœurs intacts.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre fastify-plugin (fp) et les plugins ordinaires pour l'encapsulation ?",
    "options": [
      "Les plugins ordinaires sont encapsulés ; les plugins fp s'exécutent dans le contexte parent et partagent tout avec lui",
      "Les plugins fp se chargent plus vite",
      "Les plugins fp ne peuvent pas enregistrer de routes",
      "fp est uniquement pour TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "L'enveloppe fp définit skip-override pour qu'avvio exécute le plugin dans l'instance parente : ses décorations, hooks et analyseurs deviennent visibles dans toute l'application au lieu d'être limités à un contexte enfant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Dans un plugin enfant, lire fastify.someMissingDecoration (jamais décorée nulle part) donne quoi ?",
    "options": [
      "Une erreur utile de type 'did you mean'",
      "L'instance racine elle-même",
      "Un nouvel objet vide créé",
      "undefined, comme toute propriété manquante, sauf si un getter lève une erreur"
    ],
    "correctIndex": 3,
    "explanation": "Les décorations sont des propriétés ordinaires sur les instances chaînées par prototype. Un nom décoré nulle part se lit comme undefined ; Fastify n'invente pas d'erreurs utiles pour les simples lectures d'instance.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Quand un plugin doit-il délibérément utiliser fp pour briser l'encapsulation ?",
    "options": [
      "Pour les plugins de routes qui possèdent leurs routes",
      "Pour un petit utilitaire qui doit décorer des services/hooks partagés pour toute l'application",
      "Pour chaque plugin, par défaut",
      "Jamais ; fp est déprécié"
    ],
    "correctIndex": 1,
    "explanation": "Les utilitaires destinés à être une infrastructure valant pour toute l'application (pools db, décorateurs d'authentification, hooks globaux) appartiennent aux plugins fp. Les plugins de routes/fonctionnalités doivent rester encapsulés pour que leur état ne fuie pas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Un plugin petit-enfant lit une décoration ajoutée par son grand-parent (racine). Que se passe-t-il ?",
    "options": [
      "Elle est invisible au-delà d'un niveau",
      "Seul le handler racine peut la lire",
      "Elle se résout via la chaîne des ancêtres, car chaque contexte hérite de son parent",
      "Elle exige un ré-enregistrement à chaque niveau"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage de prototype est transitif : les instances petit-enfant chaînent vers enfant puis racine, donc les décorations racine se résolvent à toute profondeur sauf si elles sont masquées plus près de la feuille.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Deux plugins frères décorent chacun 'cache' avec leur propre magasin. Que voit le handler de chaque frère ?",
    "options": [
      "La décoration cache de son propre périmètre",
      "Le cache du premier frère",
      "Un cache fusionné",
      "Une erreur au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "Les frères ont des contextes séparés héritant du même parent, donc des décorations de même nom coexistent. Chaque handler lit la décoration depuis sa propre chaîne de périmètre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Un plugin peut-il appeler fastify.decorate('listen', fn) pour masquer ce nom avec son propre helper ?",
    "options": [
      "Oui, les décorations masquent toujours les intégrés",
      "Uniquement sur l'instance racine",
      "Non, 'listen' est déjà occupé par l'API propre de Fastify, donc la décoration échoue bruyamment au lieu de casser l'instance",
      "Uniquement si la valeur est une fonction"
    ],
    "correctIndex": 2,
    "explanation": "Les propriétés de l'API publique de Fastify sont déjà présentes sur l'instance. decorate() vérifie les propriétés existantes et lève une erreur plutôt que de laisser un plugin écraser listen/register/route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "decorateRequest('attempt', fn) où fn est une fonction. Que vaut request.attempt dans un handler ?",
    "options": [
      "La fonction elle-même, stockée telle quelle ; Fastify n'invoque pas les valeurs décorées",
      "La valeur renvoyée par fn, appelée une fois par requête",
      "undefined jusqu'à assignation",
      "Une copie de fn liée à la requête"
    ],
    "correctIndex": 0,
    "explanation": "La décoration stocke la valeur exacte donnée. Une décoration fonction est une propriété de type méthode que les handlers peuvent appeler eux-mêmes ; Fastify ne l'invoque jamais automatiquement par requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Une décoration d'instance basée sur un getter enveloppe une construction de configuration coûteuse. Quand le getter s'exécute-t-il ?",
    "options": [
      "Une fois, au moment de decorate(), et le résultat est mis en cache",
      "Uniquement pendant ready()",
      "Jamais ; les getters sont stockés comme des fonctions simples",
      "À chaque accès à la propriété, donc la mise en cache incombe à l'auteur du getter"
    ],
    "correctIndex": 3,
    "explanation": "Les décorations getter définissent un accesseur, donc chaque lecture ré-exécute le getter. Si la construction de la valeur coûte cher, mettez-la en cache dans le getter vous-même.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Un plugin appelle decorateRequest('tenant', null) dans son périmètre encapsulé. Plus tard, un handler de route racine lit req.tenant. Que se passe-t-il ?",
    "options": [
      "Il lit null dès le départ",
      "La décoration vit sur le prototype de requête du périmètre, donc les requêtes hors de ce périmètre n'ont pas cette propriété (undefined)",
      "Il lève une erreur car la propriété n'a jamais été définie pour le contexte racine",
      "Il lit l'objet tenant du plugin"
    ],
    "correctIndex": 1,
    "explanation": "Les décorations de requête sont limitées comme les décorations d'instance : elles atterrissent sur la chaîne de prototypes de requête de ce contexte. Les requêtes du contexte racine n'ont simplement pas la propriété.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Pourquoi les décorations à clé Symbole n'apparaissent-elles pas dans Object.keys(fastify) ?",
    "options": [
      "Fastify les supprime après ready()",
      "Object.keys ne liste que les clés chaîne définies après listen",
      "Les symboles sont masqués de la sérialisation et de l'énumération par conception JavaScript, ce qui évite les collisions dans les listes de clés",
      "Les symboles exigent d'abord un appel getDecorator correspondant"
    ],
    "correctIndex": 2,
    "explanation": "Object.keys renvoie uniquement les clés chaîne énumérables propres. Les décorations symbole sont toujours de vraies propriétés atteignables par le même symbole, ce qui explique leur usage par les bibliothèques pour un espace de noms à l'épreuve des collisions.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Du code décore fastify.metrics après la résolution de listen(), en espérant qu'un plugin déjà chargé commence à l'utiliser. Qu'est-ce qui cloche ?",
    "options": [
      "Les plugins chargés ont capturé la forme de l'instance au chargement et ne reliront pas spontanément une décoration qu'ils n'ont jamais référencée ; seul le code qui la lit par requête la voit",
      "Rien ; une décoration tardive met rétroactivement à jour les plugins chargés",
      "Décorer après listen lève toujours une erreur",
      "Le contexte est gelé et decorate lève FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 0,
    "explanation": "Les plugins lisent les décorations à leur chargement et lorsque les handlers s'exécutent. Ajouter une décoration ensuite aide les lectures futures par requête, pas le code de plugin qui a déjà capturé l'ancienne forme.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "decorateReply('fail', fn) est enregistré à la racine, et un handler d'erreur personnalisé veut utiliser reply.fail(). Est-ce disponible là ?",
    "options": [
      "Non, les décorations de reply disparaissent dès qu'une erreur survient",
      "Uniquement si fail est aussi décorée sur la requête",
      "Uniquement pour les erreurs 4xx",
      "Oui ; les décorations de reply racine existent sur chaque reply, y compris ceux traités par les handlers d'erreur"
    ],
    "correctIndex": 3,
    "explanation": "Les décorations de reply racine siègent sur le prototype de reply partagé, donc tout objet reply — handler, hook ou handler d'erreur — les porte. Les handlers d'erreur comptent couramment sur de tels helpers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "decorateReply('meta', { trace: true }) (un objet simple, pas une fonction). Que donne reply.meta à un handler ?",
    "options": [
      "Une fonction qui envoie meta",
      "La même valeur objet sur chaque reply, partagée sauf si les handlers réassignent reply.meta",
      "undefined, car les décorations de reply doivent être des fonctions",
      "Une copie neuve par requête"
    ],
    "correctIndex": 1,
    "explanation": "Les décorations de reply n'ont pas besoin d'être des fonctions ; toute valeur est attachée au prototype de reply. Un objet mutable par défaut est donc partagé entre les reply jusqu'à ce qu'un handler assigne le sien.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "fastify.decorate('util', function () { return this.label }) puis plus tard const u = fastify.util ; u(). Dans du code de module en mode strict, que vaut this dans util ?",
    "options": [
      "L'instance fastify, liée automatiquement au moment de la décoration",
      "Le périmètre du plugin",
      "undefined, car extraire une méthode perd la liaison du récepteur selon les règles ordinaires de JavaScript",
      "La requête courante"
    ],
    "correctIndex": 2,
    "explanation": "Décorer stocke la fonction non liée. Appelée comme fastify.util(), this est l'instance, mais les appels détachés la perdent — sémantique de méthode JS standard que Fastify ne contourne pas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Que doit faire un plugin avant decorate('cfg', ...) lorsqu'un autre plugin fp peut déjà avoir ajouté 'cfg' ?",
    "options": [
      "Vérifier d'abord hasDecorator('cfg') et soit réutiliser, soit échouer délibérément, car une décoration en doublon dans un périmètre lève une erreur",
      "Appeler decorate deux fois par sécurité",
      "Envelopper dans try/catch et ignorer toutes les erreurs",
      "La renommer toujours en 'cfg2'"
    ],
    "correctIndex": 0,
    "explanation": "Une décoration en doublon dans le même périmètre est une erreur, donc les plugins coopératifs se protègent avec hasDecorator. Réutiliser-ou-échouer est un contrat délibéré, pas un accident découvert au démarrage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Que contrôle l'option de fabrique keepAliveTimeout ?",
    "options": [
      "Le délai d'exécution du handler",
      "La limite de taille du corps JSON",
      "Combien de temps un socket keep-alive inactif reste ouvert avant que le serveur ne le ferme",
      "Combien de temps les journaux sont tamponnés"
    ],
    "correctIndex": 2,
    "explanation": "keepAliveTimeout est transmis au serveur Node sous-jacent : les connexions keep-alive inactives sont fermées après ce nombre de millisecondes, libérant les sockets que les clients n'utilisent plus.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Que fait connectionTimeout dans les options de fabrique du serveur Fastify ?",
    "options": [
      "Il définit le délai d'inactivité du socket pour les connexions qui n'ont pas envoyé de requête complète",
      "Il limite les redirections",
      "Il définit le délai du pool de base de données",
      "Il est réservé et ignoré"
    ],
    "correctIndex": 0,
    "explanation": "connectionTimeout transmet un délai au serveur Node pour que les sockets bloqués qui ne finissent jamais d'envoyer en-têtes/requêtes soient récoltés au lieu de s'accumuler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Qu'est-ce que fastify.initialConfig ?",
    "options": [
      "Une copie modifiable des options que vous pouvez muter en direct",
      "Uniquement les options du logger",
      "Les routes enregistrées jusqu'ici",
      "La configuration gelée et résolue avec laquelle l'instance a été créée"
    ],
    "correctIndex": 3,
    "explanation": "initialConfig est l'instantané Fastify des options de fabrique effectives après application des valeurs par défaut. C'est une preuve en lecture seule de la construction de l'instance, utile pour les endpoints de diagnostic.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Que nomme l'option de fabrique requestIdHeader ?",
    "options": [
      "Un en-tête de réponse que Fastify retire",
      "L'en-tête dont la valeur, lorsqu'elle est présente sur une requête entrante, est réutilisée comme identifiant de requête au lieu d'en générer un",
      "L'en-tête portant l'IP du client",
      "Utilisé uniquement par inject()"
    ],
    "correctIndex": 1,
    "explanation": "Avec requestIdHeader défini (par exemple 'x-request-id'), un en-tête entrant de ce nom devient request.id et coule dans les journaux. genReqId gouverne toujours la génération lorsque l'en-tête est absent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "logger peut valoir true, false, ou un objet d'options. Que fait la forme objet ?",
    "options": [
      "Elle stocke la configuration pour plus tard",
      "Elle doit être uniquement une instance pino",
      "Elle transmet les options pino (level, transport, serializers…) au logger créé par Fastify",
      "Elle désactive quand même la journalisation"
    ],
    "correctIndex": 2,
    "explanation": "logger: { level: 'debug', transport: ... } est transmis à pino lorsque Fastify construit son logger. true signifie les valeurs par défaut, false le logger no-op, un objet votre configuration pino.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Pourquoi une application passerait-elle serverFactory au lieu de l'option https ?",
    "options": [
      "serverFactory permet de fournir un serveur http/https/http2 Node pré-construit (agents personnalisés, sockets partagés) à Fastify",
      "https ne peut pas être utilisé avec Fastify sinon",
      "serverFactory désactive le routage",
      "Il est uniquement pour les tests"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory est l'échappatoire pour posséder soi-même le socket d'écoute — par exemple partager un serveur entre Fastify et un autre framework, ou appliquer des réglages serveur personnalisés. Fastify décore alors les requêtes sur votre serveur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "trustProxy peut aussi être un nombre. Que signifie trustProxy: 2 ?",
    "options": [
      "Autoriser deux proxys au total, jamais plus",
      "Faire confiance aux proxys sur le port 2",
      "Échantillonner un en-tête transmis sur deux",
      "Faire confiance aux deux sauts de proxy les plus proches lors de la résolution de l'adresse client depuis X-Forwarded-For"
    ],
    "correctIndex": 3,
    "explanation": "trustProxy numérique fait confiance à autant de sauts au plus près du serveur, en parcourant X-Forwarded-For depuis la droite. C'est l'option précise pour les chaînes de proxys de profondeur connue derrière des répartiteurs de charge.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Une route a besoin d'un téléversement de 10MB alors que le bodyLimit par défaut du serveur est 1MB. Quelle est la correction limitée au périmètre ?",
    "options": [
      "Relever bodyLimit globalement pour chaque route",
      "Définir bodyLimit: 10MB (10485760) dans les options de cette route, en remplaçant le défaut de fabrique uniquement là",
      "Désactiver la validation sur la route",
      "Appeler reply.send avec un flux"
    ],
    "correctIndex": 1,
    "explanation": "bodyLimit est à la fois une option de fabrique et une option de route, la route l'emportant. Limiter le relèvement confine l'exposition mémoire au seul endpoint qui en a besoin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "content-type-parsers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Que se passe-t-il si les options https et http2: true sont toutes deux passées à Fastify() ?",
    "options": [
      "Fastify ignore https et sert du h2c en clair",
      "Il lève une erreur, car http2 et https sont mutuellement exclusifs",
      "Il refuse le HTTP/2 en clair sans TLS et sert du HTTP/2 sécurisé avec vos options de certificat",
      "Il démarre deux serveurs"
    ],
    "correctIndex": 2,
    "explanation": "http2: true avec des options https crée un serveur HTTP/2 sécurisé par ces identifiants (h2). Les clients HTTP en clair ne peuvent pas utiliser ce socket, contrairement à la variante h2c http2-sans-TLS.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Que fait forceCloseConnections: 'idle' passé à close() ?",
    "options": [
      "Il ferme les connexions keep-alive inactives pour que close() n'attende pas dessus, tandis que les requêtes en cours se terminent",
      "Il tue tous les sockets immédiatement, y compris les requêtes actives",
      "Il force une déconnexion de la base de données",
      "Il n'affecte qu'inject()"
    ],
    "correctIndex": 0,
    "explanation": "Sans cela, close() peut attendre sur des sockets keep-alive inactifs. La forme 'idle' termine proactivement ces connexions inactives tout en laissant les requêtes déjà en cours se terminer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "graceful-shutdown"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Un hook applicatif onReady lève une erreur pendant le démarrage. Où va cette erreur, puisqu'il n'y a pas de requête ?",
    "options": [
      "Au handler d'erreur HTTP par défaut comme réponse 500",
      "Au errorHandler d'une route",
      "Elle fait échouer ready()/listen(), car les erreurs de hooks applicatifs sont des échecs de démarrage, pas des erreurs de requête",
      "Elle est convertie en 404"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks applicatifs comme onReady s'exécutent hors de tout cycle requête/réponse. Leurs échecs avortent le chargement au lieu de produire des réponses HTTP.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Un handler lève une erreur avec statusCode: 200 attaché. Quel statut le handler d'erreur par défaut envoie-t-il ?",
    "options": [
      "500, car seuls les codes de statut de plage d'erreur (4xx/5xx) sont honorés ; tout le reste retombe sur 500",
      "200, en honorant statusCode littéralement",
      "201, le code de succès suivant",
      "400, le défaut de validation"
    ],
    "correctIndex": 0,
    "explanation": "Fastify ne fait confiance à statusCode que dans la plage d'erreur. Un 200 absurde est jeté au profit de 500 pour ne jamais émettre de codes de succès en cas d'échec.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Un errorHandler au niveau d'une route intercepte-t-il le 404 du framework pour les chemins sans correspondance sur ce même préfixe ?",
    "options": [
      "Oui, toutes les erreurs y compris les ratés de routage",
      "Uniquement si la route lève une erreur",
      "Uniquement pour POST",
      "Non, les routes sans correspondance vont au handler not-found, un chemin séparé des handlers d'erreur de route"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers d'erreur de route enveloppent les hooks et le handler de cette route. Les requêtes sans correspondance de route ne les entrent jamais ; setNotFoundHandler y répond à la place.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Un handler not-found personnalisé lève lui-même une erreur. Que se passe-t-il ensuite ?",
    "options": [
      "Fastify reboucle vers le handler not-found",
      "La nouvelle erreur va au handler d'erreur applicable, comme les autres erreurs du cycle de vie",
      "La connexion est silencieusement abandonnée",
      "Le corps 404 d'origine est envoyé inchangé"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs levées par le handler not-found entrent dans la gestion d'erreurs normale. Le handler d'erreur du périmètre (ou le handler par défaut) formate alors cet échec.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Un objet d'erreur porte headers: { 'www-authenticate': 'Bearer' }. Que fait le handler d'erreur par défaut avec eux ?",
    "options": [
      "Il ignore entièrement les propriétés personnalisées d'erreur",
      "Il les transforme en en-têtes de requête",
      "Il copie error.headers sur la réponse aux côtés du corps d'erreur",
      "Il les envoie comme corps"
    ],
    "correctIndex": 2,
    "explanation": "Le handler d'erreur par défaut applique error.headers à la réponse avant d'envoyer l'erreur JSON. C'est ainsi qu'une erreur 401 peut porter son défi WWW-Authenticate.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Un appel base de données attendu dans un handler async rejette avec une erreur statusCode 503. En quoi est-ce différent d'un throw synchrone ?",
    "options": [
      "Ce n'est pas différent : rejets et throws entrent tous deux dans le même chemin de gestion d'erreurs",
      "Les rejets bloquent la requête",
      "Seuls les throws synchrones atteignent les handlers d'erreur",
      "Les rejets deviennent toujours 400"
    ],
    "correctIndex": 0,
    "explanation": "Async/await unifie les deux : une promesse rejetée est livrée à Fastify exactement comme une erreur levée. Les handlers peuvent utiliser les deux styles de façon interchangeable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Que doit faire un handler d'erreur personnalisé lorsqu'il reçoit une erreur de validation dont il veut le formatage par défaut ?",
    "options": [
      "Lever une Error générique",
      "Retirer d'abord error.validation",
      "Renvoyer l'objet d'erreur comme payload normal",
      "Renvoyer l'erreur d'origine avec reply.send(error), en laissant le formatage par défaut s'appliquer"
    ],
    "correctIndex": 3,
    "explanation": "reply.send(error) rend l'erreur au formatage par défaut de Fastify, en préservant des champs comme les détails de validation. C'est l'échappatoire documentée pour sortir de la gestion personnalisée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "setNotFoundHandler accepte un objet d'options avant le handler. À quoi sert l'option preHandler là-dedans ?",
    "options": [
      "Elle remplace le handler",
      "Elle s'exécute avant le handler not-found, pour que les hooks globaux comme l'auth/la journalisation couvrent aussi les routes sans correspondance dans ce périmètre",
      "Elle valide le corps 404",
      "Elle ne fonctionne que pour HEAD"
    ],
    "correctIndex": 1,
    "explanation": "Les routes sans correspondance contourneraient sinon les hooks de route. setNotFoundHandler({ preHandler, handler }) permet aux hooks du périmètre de s'exécuter aussi pour les 404, gardant journalisation/auth cohérentes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Deux handlers d'erreur limités au périmètre existent (racine et plugin). Une route de plugin lève une erreur. Lequel formate l'erreur ?",
    "options": [
      "Toujours le handler racine",
      "Les deux s'exécutent en séquence",
      "Le handler du périmètre englobant le plus proche : celui du plugin, car la gestion d'erreurs suit l'encapsulation",
      "Le handler par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers d'erreur cascadent comme les autres états encapsulés. Le périmètre le plus proche avec un setErrorHandler l'emporte, donc les plugins peuvent localiser les formes d'erreur pour leur sous-arbre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Un setErrorHandler personnalisé async attend une recherche avant de répondre. Est-ce pris en charge ?",
    "options": [
      "Oui ; les handlers d'erreur peuvent être des fonctions async qui se résolvent après l'envoi, comme les autres handlers",
      "Non, les handlers d'erreur doivent être synchrones",
      "Uniquement s'il appelle aussi done",
      "Uniquement pour les erreurs 5xx"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers d'erreur reçoivent (error, request, reply) et peuvent être async. Fastify les attend comme les handlers, donc les recherches d'enrichissement avant l'envoi sont prises en charge.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Quel format a chaque ligne de journal Fastify avec le logger pino par défaut (non pretty) ?",
    "options": [
      "Du texte libre avec des préfixes de niveau",
      "Des enregistrements XML",
      "Un objet JSON par ligne, analysable par les processeurs de journaux",
      "Écrit uniquement dans un fichier que Fastify fait tourner"
    ],
    "correctIndex": 2,
    "explanation": "Pino émet du NDJSON : un objet JSON autonome par ligne. Ce format est délibéré, pour que les pipelines puissent analyser, filtrer et indexer les champs sans grattage par regex.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Au démarrage (hors requête), comment obtenir un logger portant un contexte permanent ?",
    "options": [
      "fastify.log.child({ component: 'workers' }), un enfant pino du logger du serveur",
      "request.log.channel()",
      "reply.log.bind()",
      "logger.context('workers')"
    ],
    "correctIndex": 0,
    "explanation": "fastify.log est le logger du serveur ; child() dérive des loggers avec des liaisons supplémentaires pour le code d'arrière-plan/démarrage. Les handlers de requêtes utilisent à la place le request.log par requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "logger: { level: 'warn' } est configuré. Un handler appelle req.log.info('boot details'). Qu'apparaît-il ?",
    "options": [
      "La ligne info, car les handlers contournent les niveaux",
      "Une erreur levée à l'appel de journalisation",
      "Uniquement en mode pretty",
      "Rien pour cet appel ; info est sous le seuil warn et est filtré"
    ],
    "correctIndex": 3,
    "explanation": "Les niveaux filtrent à l'émission : les appels sous le niveau configuré sont jetés par pino avant écriture. warn garde warn/error/fatal et jette info/debug/trace.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Qui est responsable de faire tourner ou d'expédier la sortie de journal de Fastify vers des fichiers/agrégateurs ?",
    "options": [
      "Fastify, via une sous-commande de rotation intégrée",
      "L'application/l'opérateur : Fastify écrit dans un flux, et la rotation/l'expédition incombent à la plateforme",
      "Personne ; les journaux s'évaporent à la fermeture de stdout",
      "pino-pretty, automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Fastify/pino écrivent uniquement des lignes dans le flux configuré (stdout par défaut). La rotation de fichiers, la rétention et l'expédition appartiennent à la plateforme de déploiement ou à un agent externe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Que met le sérialiseur 'err' par défaut de pino sur une ligne de journal d'erreur lorsque vous journalisez { err } ?",
    "options": [
      "Uniquement err.message",
      "L'objet Error brut non sérialisable",
      "Les champs type, message et stack de l'erreur",
      "Rien ; err est masqué par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Le sérialiseur err standard de pino développe une Error en { type, message, stack }, ce qui explique pourquoi req.log.error({ err }, 'failed') donne un détail d'échec structuré et recherchable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Complétez l'histoire de corrélation : un service en amont envoie x-request-id 'abc', et l'application définit requestIdHeader: 'x-request-id' avec genReqId inchangé. Quel identifiant les journaux Fastify portent-ils ?",
    "options": [
      "'abc', adopté depuis l'en-tête entrant",
      "Un identifiant numérique fraîchement généré",
      "undefined",
      "'abc' uniquement dans la ligne de journal entrante"
    ],
    "correctIndex": 0,
    "explanation": "requestIdHeader fait adopter à Fastify l'identifiant entrant comme request.id (lorsqu'il est présent), et cet identifiant est lié dans chaque ligne du logger enfant de la requête, traçable de bout en bout.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Un handler a besoin d'un champ structuré ponctuel sur tous les journaux qu'il émet, sans toucher chaque appel. Quelle est la méthode native pino ?",
    "options": [
      "reply.header('log-tenant', t)",
      "fastify.setLogField",
      "Écrire dans process.env.LOG_TENANT",
      "req.log.child({ tenant: t }).info(...) pour les journaux de ce handler, en dérivant du logger de requête"
    ],
    "correctIndex": 3,
    "explanation": "request.log est déjà un enfant pino ; child() ajoute des liaisons à un logger dérivé. Faire circuler cet enfant dans le handler tamponne tenant (ou similaire) sur chaque ligne qu'il émet.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Si logger est activé mais qu'une route définit logLevel: 'silent', qu'est-ce qui est encore journalisé automatiquement pour les requêtes de cette route ?",
    "options": [
      "Tout, les hooks remplacent le niveau de route",
      "Les lignes automatiques entrante/terminée sont supprimées avec les journaux du handler, car le logger de requête hérite du niveau silent",
      "Uniquement les erreurs",
      "Uniquement la ligne terminée"
    ],
    "correctIndex": 1,
    "explanation": "Le logger enfant par requête est créé avec le logLevel de la route, donc les lignes automatiques et les appels req.log le partagent. silent fait taire cette route entièrement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Qu'est-ce qui cloche avec un loggerInstance simple de type console.log sans child() ? ",
    "options": [
      "Rien ; Fastify n'appelle que .info",
      "Fastify l'enveloppera automatiquement",
      "Fastify a besoin d'un logger en forme pino (niveaux plus child()) pour construire les loggers par requête ; une instance incomplète casse la journalisation des requêtes",
      "Il n'échoue qu'en production"
    ],
    "correctIndex": 2,
    "explanation": "Fastify dérive les loggers par requête via logger.child(...), donc un loggerInstance personnalisé doit implémenter la surface pino (méthodes de niveau et child). Un objet simple en forme console échoue dès que les requêtes circulent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Transport pretty réservé aux tests vs JSON en production : quel risque opérationnel le pretty-printing ajoute-t-il en production ?",
    "options": [
      "La sortie pretty défait l'analyse/indexation structurée et coûte du CPU de formatage à chaque ligne à grande échelle",
      "Aucun risque ; c'est purement cosmétique",
      "Le mode pretty ne peut pas émettre d'erreurs",
      "Fastify refuse de démarrer avec un transport en production"
    ],
    "correctIndex": 0,
    "explanation": "Le pretty-printing dépense du CPU à reformater les lignes et détruit le contrat un-objet-JSON-par-ligne que les pipelines de journaux analysent. Gardez-le pour le développement local ; livrez du NDJSON brut en production.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Comment un test inject() peut-il contrôler l'IP cliente qu'un handler voit via request.ip ?",
    "options": [
      "Il ne le peut pas ; l'IP est toujours 127.0.0.1",
      "Uniquement avec un vrai socket listen()",
      "Via l'option inject remoteAddress, que light-my-request utilise comme adresse de socket simulée",
      "En définissant l'en-tête Host"
    ],
    "correctIndex": 2,
    "explanation": "Les options inject incluent remoteAddress, qui devient l'adresse distante du faux socket. Les tests de logique basée sur l'IP (trustProxy, listes d'autorisation) l'utilisent au lieu d'ouvrir de vraies connexions.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "inject() est appelé après que app.close() a exécuté les hooks onClose ayant fermé un pool de base de données. Un handler interroge alors ce pool. Qu'observe le test ?",
    "options": [
      "Les routes se despachent encore, mais le handler échoue sur le pool réellement fermé ; inject ne ressuscite pas les ressources fermées",
      "inject fonctionne normalement car close est ignoré dans les tests",
      "400 du routeur",
      "L'application se rouvre silencieusement"
    ],
    "correctIndex": 0,
    "explanation": "inject contourne l'écoute, pas l'état applicatif. Les ressources fermées par les hooks du cycle de vie restent fermées, donc les tests doivent injecter avant close() ou rouvrir ce qu'il faut aux handlers.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Que n'exerce PAS inject() par comparaison avec un vrai client réseau ?",
    "options": [
      "Le routage et la validation",
      "Les hooks",
      "Les handlers d'erreur",
      "Le vrai cadrage TCP/TLS/HTTP et le comportement de socket, qui restent hors de la requête simulée"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request fabrique une paire requête/réponse en processus. Le comportement au niveau protocole — négociation TLS, cadrage HTTP/2, vraies erreurs de socket — exige encore un serveur en écoute et un vrai client pour être testé.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Un test doit vérifier le routage contraint par l'hôte. Comment définit-il le Host sous inject() ?",
    "options": [
      "Il ne le peut pas ; le routage par hôte exige le DNS",
      "inject({ url, headers: { host: 'api.example.com' } })",
      "Via l'option querystring",
      "En appelant d'abord listen(0)"
    ],
    "correctIndex": 1,
    "explanation": "L'hôte atteint le routeur depuis les en-têtes de requête, et inject permet aux tests de définir n'importe quels en-têtes. Les routes contraintes par l'hôte se testent donc bien sans sockets ni DNS.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "routing"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Dans les tests inject(), qu'expose l'objet de réponse pour des assertions au niveau HTTP ?",
    "options": [
      "Uniquement le corps analysé",
      "Le socket brut",
      "statusCode, headers, payload/body, et des helpers comme .json() et .cookies() pour inspecter la réponse simulée",
      "request.signal"
    ],
    "correctIndex": 2,
    "explanation": "La réponse inject reflète la surface observable d'une vraie réponse HTTP : statut, en-têtes et texte du corps avec analyse json(). Les assertions ciblent le même contrat que voient les clients.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Pourquoi une suite de tests uniquement en inject() peut-elle passer alors que listen() en production échoue sur un hook onListen ?",
    "options": [
      "onListen ne s'exécute jamais sous inject (il n'y a pas de socket d'écoute), donc ses erreurs restent cachées jusqu'à un vrai listen",
      "inject exécute onListen deux fois",
      "Les échecs de listen sont avalés en production",
      "Les tests s'exécutent avec --production"
    ],
    "correctIndex": 0,
    "explanation": "inject déclenche ready() implicitement mais ne lie jamais de port, donc onListen est dormant dans les tests. Le code qui doit échouer bruyamment sur les erreurs de listen a besoin d'au moins un vrai test de fumée listen().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Quelle est la différence entre intégrer '?page=2' dans l'url inject et passer querystring: { page: 2 } ?",
    "options": [
      "La forme option contourne l'analyseur querystring",
      "La forme url est rejetée par inject",
      "Seule la forme option prend en charge les tableaux",
      "Aucune observable : les deux finissent comme la même requête analysée pour le handler"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request fusionne l'option dans l'URL avant le dispatch. Les deux orthographes atteignent request.query à l'identique, donc les tests peuvent utiliser celle qui se lit le mieux.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Un test appelle await app.inject(...) deux fois en parallèle avec Promise.all sur une seule instance d'application. Qu'est-ce qui est partagé entre les deux requêtes simulées ?",
    "options": [
      "Chaque inject reçoit une application neuve",
      "Les décorations, plugins et tout état mutable de l'application sont partagés ; seuls les objets request/reply sont par appel",
      "Rien, inject clone l'instance",
      "Les objets payload sont fusionnés"
    ],
    "correctIndex": 1,
    "explanation": "inject dispatche sur la même instance concurremment. Les objets par requête restent séparés, mais l'état décoré (compteurs, caches) est commun — exactement comme des requêtes réelles concurrentes.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Comment un test affirme-t-il qu'une route a envoyé un en-tête de réponse précis sous inject() ?",
    "options": [
      "Via l'objet request",
      "Les en-têtes ne sont pas exposés par inject",
      "res.headers['x-custom']",
      "res.raw.headers uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les réponses inject exposent les en-têtes en minuscules comme un objet simple, donc res.headers['x-custom'] est le point d'assertion — même forme que lire les en-têtes d'une vraie réponse cliente.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Quel est le démantèlement le plus sûr dans un fichier de test basé sur inject() ?",
    "options": [
      "Appeler app.close() dans afterAll/afterEach une fois les assertions terminées, pour que le nettoyage onClose s'exécute de façon déterministe",
      "Générer les tests d'abord, fermer plus tard à la sortie du processus seulement",
      "Ne jamais fermer ; inject n'exige jamais de démantèlement",
      "close() avant le premier inject"
    ],
    "correctIndex": 0,
    "explanation": "inject n'a besoin d'aucun socket d'écoute, mais les plugins peuvent détenir minuteurs, pools ou fichiers. Un close() déterministe en démantèlement exécute les handlers onClose et empêche les fuites entre fichiers dans le lanceur de tests.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Que permet l'option wildcard: true du plugin @fastify/websocket ?",
    "options": [
      "Les reconnexions automatiques",
      "Le cadrage binaire",
      "La gestion WebSocket sur les routes génériques comme /*",
      "Les certificats clients"
    ],
    "correctIndex": 2,
    "explanation": "Avec wildcard activé, les routes se terminant par * peuvent aussi être des endpoints websocket, donc une route globale unique peut mettre à niveau tout chemin correspondant. Sans cela, les routes génériques restent des routes HTTP ordinaires.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Qu'est-ce qui s'exécute juste avant que @fastify/websocket ne termine les sockets clients pendant fastify.close(), via son option de plugin preClose ?",
    "options": [
      "Le callback preClose du plugin, qui peut notifier les clients ou attendre brièvement avant la démolition des sockets",
      "Chaque handler de route une fois de plus",
      "Un nouvel écouteur HTTP sur le même port",
      "La vérification de santé du répartiteur de charge"
    ],
    "correctIndex": 0,
    "explanation": "Le hook preClose du plugin est la fenêtre gracieuse : les applications peuvent diffuser un avis d'arrêt ou drainer, puis le plugin ferme les sockets clients suivis pour que close() ne bloque pas sur des websockets ouverts.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Un client ws se connecte à une route HTTP ordinaire (sans websocket: true). Qu'observe le client ?",
    "options": [
      "Un message texte normal avec le corps de la réponse",
      "Une mise à niveau réussie vers une réponse HTTP",
      "Rien ; la tentative réussit silencieusement",
      "Un échec de handshake : le serveur répond en HTTP ordinaire au lieu de la mise à niveau 101, ce qui remonte comme une erreur côté client"
    ],
    "correctIndex": 3,
    "explanation": "Seules les routes déclarées websocket: true effectuent la mise à niveau. Toucher une route normale renvoie sa réponse HTTP, qui échoue aux exigences du handshake ws et met le client en erreur.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Dans un handler serveur 'message', quel est le type de l'argument data pour une trame texte avec la bibliothèque ws ?",
    "options": [
      "Toujours une chaîne JavaScript",
      "Un Buffer des octets de la trame, que les handlers décodent typiquement avec toString()",
      "Un objet JSON analysé",
      "Un ArrayBuffer uniquement dans les navigateurs"
    ],
    "correctIndex": 1,
    "explanation": "ws livre les payloads de message comme des données Buffer. Les handlers texte décodent avec data.toString() avant de comparer ou renvoyer en écho, tandis que les handlers binaires travaillent directement sur les octets.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Que envoie socket.close() sans arguments au pair ?",
    "options": [
      "Un paquet TCP RST",
      "Rien tant que le client n'expire pas",
      "Une trame de fermeture avec le code de fermeture normale 1000",
      "Une réponse HTTP 503"
    ],
    "correctIndex": 2,
    "explanation": "Un socket.close() nu effectue le handshake de fermeture standard avec le code 1000 (fermeture normale). Passer un code et une raison personnalise la trame de fermeture vue par le pair.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Un handler suit les sockets dans un Set pour la diffusion. Quel événement est le point de nettoyage pour retirer un socket ?",
    "options": [
      "L'événement 'close' du socket, où l'entrée est supprimée du Set de suivi",
      "'open'",
      "La réception d'un 'message'",
      "'pong'"
    ],
    "correctIndex": 0,
    "explanation": "Les cartes de suivi doivent abandonner les sockets à leur fermeture, sinon les diffusions continuent d'écrire dans des sockets morts. L'événement 'close' est le déclencheur de retrait fiable.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Que se passe-t-il si le handler de route websocket lève une erreur de façon synchrone pendant la configuration d'un socket fraîchement mis à niveau ?",
    "options": [
      "Fastify envoie un 500 JSON via le websocket",
      "Le client reçoit la valeur levée comme message texte",
      "Le socket reste ouvert sans handler",
      "L'erreur est routée vers la gestion d'erreurs websocket du plugin plutôt que de devenir un 500 HTTP (la mise à niveau a déjà eu lieu)"
    ],
    "correctIndex": 3,
    "explanation": "Après la mise à niveau, il n'y a plus de réponse HTTP à remodeler. @fastify/websocket transmet les erreurs du handler à son errorHandler configuré (fermant le socket par défaut) au lieu du chemin d'erreur HTTP.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "error-handling"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Pourquoi vérifier socket.bufferedAmount avant d'envoyer un gros payload de diffusion ?",
    "options": [
      "Il renvoie l'IP du client",
      "Il compte les octets sortants en file, signalant une contre-pression pour que le serveur espace les envois au lieu de tamponner sans borne",
      "Il vaut toujours zéro côté serveurs",
      "Il mesure le RTT"
    ],
    "correctIndex": 1,
    "explanation": "bufferedAmount rapporte les octets acceptés par ws mais pas encore vidés. Sauter ou morceler les envois pendant qu'il croît est la défense de contre-pression standard pour les clients lents.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Une connexion websocket est ouverte via un répartiteur de charge avec deux réplicas Fastify sans partage d'état. Une diffusion depuis le réplica A ne peut pas atteindre un client connecté au réplica B. Quel ingrédient de déploiement manque ?",
    "options": [
      "Un maxPayload plus grand",
      "Le mode binaire",
      "Des sessions collantes ou un canal pub/sub partagé pour que les diffusions se propagent entre réplicas",
      "HTTP/2"
    ],
    "correctIndex": 2,
    "explanation": "Chaque réplica ne possède que ses sockets. Une diffusion inter-réplicas exige soit un routage collant (qui n'aide que l'affinité par client), soit un dorsale pub/sub — les sockets seuls ne se répliquent pas.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "deployment"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Comment un serveur distingue-t-il habituellement un websocket à moitié mort (pair disparu sans trame de fermeture) d'un vivant ?",
    "options": [
      "En pingant et en terminant les sockets qui ne répondent pas par pong dans la fenêtre de battement de cœur",
      "Par le prochain send() qui lève une erreur",
      "En vérifiant readyState chaque seconde",
      "Les sockets à moitié morts sont indistinguables et fuient silencieusement"
    ],
    "correctIndex": 0,
    "explanation": "TCP peut laisser des connexions semi-ouvertes indétectables jusqu'à une écriture. Les battements ping/pong applicatifs avec un délai de terminaison les récoltent de façon fiable.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Avec des génériques explicites fastify.get<{ Params: { id: string }; Reply: { ok: boolean } }>, que fait reply.send({ ok: 'yes' }) à la compilation ?",
    "options": [
      "Rien lié aux types ; Reply est de la documentation",
      "Fastify convertit 'yes' en booléen à l'exécution",
      "C'est une erreur de type : la chaîne ne satisfait pas le type de payload Reply déclaré",
      "Seul l'IDE avertit ; tsc ignore Reply"
    ],
    "correctIndex": 2,
    "explanation": "Le membre Reply de RouteGeneric type le payload de send() lorsque les génériques sont utilisés explicitement. Les incompatibilités échouent à la compilation même si la sérialisation à l'exécution reste pilotée par le schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Les génériques TypeScript ne peuvent pas être fournis partiellement. Pour ne remplacer que le type Logger de FastifyInstance, que devez-vous fournir ?",
    "options": [
      "Tous les arguments génériques précédents aussi, car les paramètres se remplissent positionnellement depuis le premier",
      "Juste { Logger: MyLogger } comme objet d'options",
      "Une seconde liste d'arguments de type",
      "Rien ; les génériques nommés sont pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres de type sont positionnels sans syntaxe d'argument nommé. Fournir le quatrième paramètre signifie épeler Server, Request, Reply, puis votre type Logger — ou aliaser toute l'instanciation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Comment typer une méthode décorée pour que les handlers obtiennent un fastify.metrics() appelable et correctement signé ?",
    "options": [
      "Caster fastify en any dans les handlers",
      "Déclarer une fonction globale metrics",
      "Utiliser // @ts-ignore aux sites d'appel",
      "Augmenter l'interface FastifyInstance avec une signature de méthode, par exemple metrics(): Metrics"
    ],
    "correctIndex": 3,
    "explanation": "La fusion d'interfaces ajoute des membres à FastifyInstance, et une signature de méthode dans l'augmentation type à la fois le site de décoration et chaque appel de handler. C'est la méthode documentée pour typer les API d'instance personnalisées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Un fichier .d.ts contenant uniquement une augmentation declare module 'fastify' { ... } est inclus dans le projet mais n'est importé nulle part. Que se passe-t-il ?",
    "options": [
      "L'augmentation s'applique toujours, importée ou non",
      "Il est ignoré ou en erreur : le fichier doit faire partie de la compilation comme module (ou être référencé), sinon l'augmentation ne fusionne pas",
      "Fastify le charge à l'exécution",
      "Il ne s'applique que dans les tests"
    ],
    "correctIndex": 1,
    "explanation": "L'augmentation de module ne fusionne que lorsque le fichier augmentant est inclus dans le programme. Les fichiers .d.ts orphelins hors compilation sont une cause fréquente de 'ma décoration est any/unknown'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Pour un serveur compatible HTTP/2, quel emplacement générique de FastifyInstance prend Http2ServerRequest/Http2ServerResponse ?",
    "options": [
      "L'emplacement Logger",
      "L'emplacement TypeProvider",
      "L'emplacement Request (troisième générique), avec Http2Server dans l'emplacement Server",
      "Les génériques ne peuvent pas exprimer les types bruts"
    ],
    "correctIndex": 2,
    "explanation": "FastifyInstance<Server, Request, Reply, ...> reflète les types bruts de Node : Server est la classe du serveur, Request/Reply les req/res bruts. Le compat HTTP/2 occupe exactement ces emplacements.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Sans génériques ni fournisseur de types, quel est le type statique de req.body dans un handler ?",
    "options": [
      "unknown, donc l'accès aux propriétés exige un affinage ou des génériques Body explicites",
      "{ [key: string]: any } entièrement inféré depuis le schéma",
      "any depuis le schéma JSON à l'exécution",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "Sans génériques ni fournisseur, il n'y a pas de source de vérité pour la forme du corps, donc Fastify le type prudemment. Déclarer Body dans RouteGeneric (ou un fournisseur de schémas) débloque l'accès typé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Un plugin est typé FastifyPluginAsync<Server, Options> sans Options fourni par l'enregistrant. Que vaut opts dans le plugin ?",
    "options": [
      "string",
      "any, silencieusement",
      "undefined typé",
      "La valeur par défaut du générique Options (un type d'objet vide), donc lire opts.myFlag est une erreur de compilation tant qu'Options n'est pas donné"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques de plugin mettent par défaut Options à un type d'enregistrement vide. Accéder à des options non déclarées échoue à la compilation, ce qui est le but : le code enregistrant fournit le vrai type Options.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Quel effet à l'exécution a le typage d'un handler avec des RouteGenerics explicites ?",
    "options": [
      "Il installe automatiquement une validation",
      "Aucun ; les génériques ne vivent qu'à la compilation, tandis que la validation à l'exécution vient toujours du schéma de la route",
      "Il saute la compilation de schéma",
      "Il change la sérialisation selon la forme générique"
    ],
    "correctIndex": 1,
    "explanation": "Les génériques TypeScript façonnent uniquement la vue de l'éditeur/compilateur. Fastify valide les requêtes avec des schémas Ajv à l'exécution quelle que soit la précision du typage des handlers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "schemas-and-validation"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Qu'apporte à RouteShorthandOptions le membre Headers du RouteGeneric ?",
    "options": [
      "L'analyse des en-têtes à l'exécution",
      "Des réponses 401 automatiques",
      "req.headers typé dans le handler, les en-têtes déclarés étant requis par le type",
      "La sérialisation des en-têtes"
    ],
    "correctIndex": 2,
    "explanation": "Headers dans RouteGeneric coule dans le typage de requête pour cette route. Déclarer { Headers: { 'x-token': string } } fait de req.headers['x-token'] un accès chaîne vérifié.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Pourquoi garder FastifyBaseLogger comme valeur par défaut du générique Logger plutôt que pino.Logger directement ?",
    "options": [
      "L'interface du logger de base Fastify est la surface minimale requise par les instances, donc les loggers personnalisés n'ont qu'à satisfaire ce contrat",
      "pino.Logger ne peut pas être utilisé",
      "BaseLogger désactive la journalisation",
      "Il est plus rapide à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "FastifyBaseLogger décrit ce que le framework appelle réellement sur les loggers. Typer les instances contre ce petit contrat autorise pino ou des loggers compatibles sans coupler les types de l'application aux internes de pino.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "logging"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Une application appelle withTypeProvider<ZodTypeProvider>() mais n'installe jamais les compilateurs validateur/sérialiseur Zod. Qu'est-ce qui est incohérent ?",
    "options": [
      "Rien ; le fournisseur de types installe lui-même les compilateurs",
      "Fastify refuse de démarrer sans compilateurs correspondants",
      "Les types décrivent des formes analysées par Zod tandis que l'exécution valide encore avec les compilateurs JSON-schema par défaut (ou échoue sur les schémas Zod), donc les contrats compilation et exécution divergent",
      "Seul le typage de reply est affecté"
    ],
    "correctIndex": 2,
    "explanation": "withTypeProvider ne reparamètre que les types. Le comportement à l'exécution vient des compilateurs définis séparément ; installer l'un sans l'autre donne des types qui mentent sur ce que les requêtes passent réellement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "withTypeProvider<Provider>() est appelé sur une instance enfant encapsulée dans un plugin. Quelles routes voient le fournisseur ?",
    "options": [
      "Uniquement les routes enregistrées via cette instance enfant (et ses descendants) après l'appel",
      "Toutes les routes dans toute l'application, rétroactivement",
      "Uniquement les routes enregistrées avant l'appel",
      "Aucune route ; les fournisseurs sont réservés à la racine"
    ],
    "correctIndex": 0,
    "explanation": "Le fournisseur est un paramètre de type sur la vue d'instance, et l'encapsulation limite les vues d'instance. Les routes enregistrées via l'enfant obtiennent l'inférence du fournisseur ; les routes enregistrées par le parent gardent la leur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "encapsulation"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Avec un fournisseur de types piloté par schéma, comment les surcharges de reply.send() sont-elles choisies pour différents codes de statut ?",
    "options": [
      "Par le statut runtime seul, les types suivent au hasard",
      "Les types utilisent toujours le schéma 200",
      "reply.send est non typé avec les fournisseurs",
      "Depuis les schémas de réponse par statut : code(201).send vérifie par rapport au type inféré du schéma 201"
    ],
    "correctIndex": 3,
    "explanation": "Les fournisseurs pilotés par schéma dérivent les types de reply par statut depuis la carte des schémas de réponse. Envoyer un payload 201 est donc vérifié par rapport à la forme 201 à la compilation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Une fonction de plugin typée peut-elle être générique sur le fournisseur de types de l'application pour que ses routes infèrent des schémas dans le plugin ?",
    "options": [
      "Non, les plugins ne peuvent pas porter de fournisseurs",
      "Oui : enfiliez les génériques fournisseur (et serveur) dans FastifyPluginAsync pour que la vue d'instance du plugin garde l'inférence de schéma",
      "Uniquement en castant en any",
      "Les fournisseurs ne fonctionnent que dans le fichier racine"
    ],
    "correctIndex": 1,
    "explanation": "Les types de plugin sont génériques sur les mêmes paramètres que les instances. Porter le paramètre TypeProvider dans FastifyPluginAsync préserve l'inférence pilotée par schéma pour les routes enregistrées dans le plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Un schéma Zod transforme l'entrée : z.string().transform(Number). Avec le fournisseur de types Zod, comme req.body est-il typé dans le handler ?",
    "options": [
      "Le type d'entrée, string",
      "z.infer de l'entrée brute toujours",
      "Le type de sortie Zod après transformation, ici number, correspondant à ce que le handler reçoit après analyse",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "Le fournisseur Zod infère depuis la sortie analysée, donc les transformations et valeurs par défaut se reflètent dans les types du handler. Cet alignement est un avantage majeur sur les génériques écrits à la main.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Attacher un fournisseur de types change-t-il ce que contiennent les réponses de test inject() à l'exécution ?",
    "options": [
      "Non ; les fournisseurs vivent au niveau des types et les payloads de test sont intacts",
      "Il ajoute un .json() typé à l'exécution",
      "Il valide les payloads de test par rapport aux schémas",
      "Il change les codes de statut"
    ],
    "correctIndex": 0,
    "explanation": "Les fournisseurs de types ne s'exécutent jamais. Les réponses inject() sont des objets runtime simples ; les fournisseurs ne changent que ce que le compilateur croit des handlers et des replies.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "testing-inject"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Un schéma d'objet Zod utilise .strict(). Un client envoie un champ supplémentaire. Avec les compilateurs Zod installés, que se passe-t-il ?",
    "options": [
      "Le champ supplémentaire est silencieusement retiré par les défauts Ajv",
      "Le champ passe jusqu'au handler",
      "Fastify le fusionne dans querystring",
      "La validation échoue, car les objets strict rejettent les clés inconnues dans la validation runtime Zod"
    ],
    "correctIndex": 3,
    "explanation": "Avec les compilateurs Zod, la sémantique propre du schéma s'exécute : .strict() fait des clés inconnues une erreur de validation. Les défauts JSON-schema comme removeAdditional ne s'appliquent pas aux corps analysés par Zod.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Une instance peut-elle porter deux fournisseurs de types à la fois (Zod pour certaines routes, JsonSchemaToTs pour d'autres) par chaînage ?",
    "options": [
      "Oui, le dernier withTypeProvider l'emporte par route automatiquement",
      "Non : une instance a un seul emplacement TypeProvider ; mélanger signifie des instances/vues séparées ou des génériques explicites par route",
      "Oui, les fournisseurs se composent en une union",
      "Uniquement avec fastify-plugin"
    ],
    "correctIndex": 1,
    "explanation": "TypeProvider est un seul emplacement générique sur le type d'instance, donc une vue a exactement un fournisseur. Les styles mixtes exigent des instances séparées ou des RouteGenerics manuels sur les routes d'exception.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Que doit satisfaire un type pour être passé comme withTypeProvider<Provider>() ?",
    "options": [
      "N'importe quel type d'objet",
      "Un schéma Zod",
      "L'interface TypeProvider de Fastify (signatures des compilateurs validateur/sérialiseur), sinon la compilation échoue",
      "Une fonction de plugin"
    ],
    "correctIndex": 2,
    "explanation": "Le générique est contraint par l'interface TypeProvider. Les types de fournisseurs artisanaux qui manquent les membres compilateurs sont rejetés par tsc à l'appel withTypeProvider.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Avec le fournisseur JSON-Schema-to-TS, un schéma de route est construit une fois comme const partagé et réutilisé. Pourquoi le motif de la documentation insiste-t-il sur as const pour les schémas en ligne ?",
    "options": [
      "Il empêche l'élargissement littéral (par exemple 'id' s'élargissant en string), en préservant les types littéraux dont l'inférence a besoin",
      "as const permet le gel des routes à l'exécution",
      "Il est requis par Ajv",
      "Il accélère la sérialisation"
    ],
    "correctIndex": 0,
    "explanation": "Sans as const, TypeScript élargit les littéraux dans l'objet schéma en string/number, détruisant l'information dont json-schema-to-ts a besoin. Les schémas littéraux readonly infèrent des unions et formes précises.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Dans un conteneur, Node est PID 1 et l'application n'installe aucun handler SIGTERM. L'orchestrateur envoie SIGTERM pour arrêter le conteneur. Que se passe-t-il ?",
    "options": [
      "Node le gère par défaut : une fermeture gracieuse s'exécute automatiquement",
      "Docker intercepte SIGTERM et appelle fastify.close()",
      "PID 1 ignore les signaux pour lesquels il n'a pas de handler, donc l'orchestrateur escalade vers SIGKILL après le délai de grâce sauf si l'application gère SIGTERM (ou qu'un init le transmet)",
      "Le processus sort immédiatement avec 0 en abandonnant les connexions"
    ],
    "correctIndex": 2,
    "explanation": "Le noyau ne livre des signaux à PID 1 que si un handler existe. Les applications Node conteneurisées doivent installer des handlers SIGTERM/SIGINT qui appellent close(), ou tourner sous un init qui transmet les signaux.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Un service Fastify HTTP sans état scale à cinq réplicas derrière un répartiteur de charge. Que doit être vrai pour la correction sans changements de code ?",
    "options": [
      "Les handlers ne doivent pas dépendre d'un état en processus ; l'état partagé appartient à des magasins externes",
      "Les sessions doivent être collantes",
      "Tous les réplicas doivent partager un port",
      "L'affinité de type WebSocket est requise aussi pour le HTTP ordinaire"
    ],
    "correctIndex": 0,
    "explanation": "Le routage tourniquet entre réplicas casse toute hypothèse de session/cache en processus. Les handlers sans état (état dans Redis/DB) scalent librement ; le collage n'est nécessaire que pour les transports intrinsèquement liés à la connexion.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Pendant un déploiement glissant, quand une nouvelle instance doit-elle commencer à recevoir du trafic ?",
    "options": [
      "Immédiatement au démarrage du processus",
      "Après la mort de l'ancienne instance",
      "La disponibilité est sans importance pour Fastify",
      "Uniquement après le passage de la disponibilité (routes câblées, pools chauffés), pour que le répartiteur n'envoie jamais de requêtes à une application à moitié démarrée"
    ],
    "correctIndex": 3,
    "explanation": "La disponibilité verrouille le trafic jusqu'à l'achèvement du travail de démarrage (chargement des plugins, chauffe des pools). Cette séparation d'avec la vivacité est ce qui rend les déploiements glissants sans perte.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Un déploiement doit-il cuire les secrets (URL de base de données, clés API) dans l'image du conteneur ?",
    "options": [
      "Oui ; les images sont privées",
      "Non : injectez les secrets à l'exécution via l'environnement/des magasins de secrets de plateforme pour que les images restent promouvables et les secrets rotatifs",
      "Uniquement si le port est non standard",
      "Fastify lit automatiquement les secrets depuis l'image"
    ],
    "correctIndex": 1,
    "explanation": "Les secrets cuits fuient via les registres d'images et ne peuvent pas tourner sans reconstructions. L'injection à l'exécution permet à une image de se promouvoir entre environnements avec des identifiants différents.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Un déploiement Fastify valide tout son environnement au démarrage et une variable requise manque. Quel est le comportement correct ?",
    "options": [
      "Journaliser un avertissement et continuer avec des valeurs par défaut",
      "Attendre la première requête pour le révéler",
      "Échouer vite avant listen(), car servir avec une mauvaise configuration produit des échecs runtime confus au lieu d'une erreur de déploiement claire",
      "Le lire depuis la requête précédente"
    ],
    "correctIndex": 2,
    "explanation": "Échouer vite à listen() convertit la dérive de configuration en échec de déploiement immédiat et lisible. Continuer avec des valeurs par défaut improvisées diffère le même problème dans le trafic de production.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Comment une vérification de santé de conteneur doit-elle typiquement atteindre une application Fastify ?",
    "options": [
      "Contre le loopback/l'interface propre de l'application dans son espace de noms réseau, par exemple curl localhost:3000/healthz dans le conteneur",
      "Via l'URL publique du répartiteur de charge",
      "Depuis le port transféré sur localhost de l'hôte",
      "Via le nom DNS du service"
    ],
    "correctIndex": 0,
    "explanation": "Les sondes dans le conteneur tournent dans l'espace de noms réseau de l'application, donc le loopback fonctionne même si les ports publiés sont un concept côté hôte. Sonder via le répartiteur teste le répartiteur, pas cette instance.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Module cluster de Node vs plusieurs réplicas de conteneurs : que gagne le cluster dans une machine ?",
    "options": [
      "La terminaison TLS automatique",
      "L'état mémoire partagé entre workers",
      "Le pooling de base de données",
      "Plusieurs processus partageant un port d'écoute unique, utilisant tous les CPU de cet hôte derrière un point d'entrée"
    ],
    "correctIndex": 3,
    "explanation": "Le cluster fourche des workers qui partagent le handle d'écoute, saturant tous les cœurs d'un hôte. Les workers détiennent des tas séparés, donc l'état inter-workers n'est toujours pas partagé.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Quel est le bon ordre preStop/arrêt avec un répartiteur de charge : disponibilité ou SIGTERM d'abord ?",
    "options": [
      "SIGTERM d'abord, disponibilité après close",
      "Faire échouer d'abord la disponibilité pour que le répartiteur draine le nouveau trafic, puis gérer SIGTERM et appeler close()",
      "Ils sont simultanés par définition",
      "Aucun ordre ne compte"
    ],
    "correctIndex": 1,
    "explanation": "L'échec de disponibilité arrête le nouveau trafic au répartiteur pendant que le travail en cours draine. C'est seulement après cette fenêtre que le close() déclenché par SIGTERM démolite le serveur.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Plateformes serverless et Fastify : quelle est la posture habituelle ?",
    "options": [
      "Exécuter listen() et garder le processus vivant entre les invocations",
      "Ouvrir un port par requête",
      "Réutiliser une instance d'application chaude entre les invocations et répondre via un dispatch de style inject, car les runtimes serverless ne donnent pas de socket d'écoute durable",
      "Les workers cluster sont requis"
    ],
    "correctIndex": 2,
    "explanation": "Les runtimes serverless gèlent/dégèlent les processus sans socket persistant. Garder une instance chaude et dispatcher les événements via une gestion de style inject est la forme standard.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Une plateforme définit PORT mais le CMD de l'image code en dur listen({ port: 3000 }). Résultat ?",
    "options": [
      "Les requêtes touchent le port de la plateforme et obtiennent une connexion refusée : les ports codés en dur ignorent le PORT assigné, donc le démarrage doit lire process.env.PORT",
      "La plateforme remplace le code",
      "Fastify fusionne les deux ports",
      "PORT n'est qu'une suggestion pour Docker"
    ],
    "correctIndex": 0,
    "explanation": "Les plateformes assignent un PORT dynamique et y routent le trafic externe. Les ports codés en dur lient une adresse morte, donc le démarrage doit lire PORT depuis l'environnement.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Que doit faire un processus sur SIGINT (Ctrl-C / second signal docker stop) par opposition à SIGTERM pendant l'arrêt Fastify ?",
    "options": [
      "SIGINT doit tuer instantanément, SIGTERM gracieusement seulement",
      "SIGTERM est ignoré par Node par défaut",
      "Les deux doivent déclencher le même handler : await close() une fois, puis exit ; un second signal pendant le drainage escalade vers une sortie forcée",
      "Seul SIGINT exécute les hooks onClose"
    ],
    "correctIndex": 2,
    "explanation": "Le Ctrl-C local produit SIGINT et les orchestrateurs produisent SIGTERM, mais la logique de drainage est identique. Enregistrer un handler pour les deux, avec escalade sur signaux répétés, couvre le dev et la production de même.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "close() est appelé pendant qu'un handler est en plein vol et forceCloseConnections n'est pas activé. Qu'arrive-t-il à cette requête ?",
    "options": [
      "Elle peut se terminer et vider sa réponse avant la résolution de close()",
      "Elle est avortée immédiatement",
      "Elle est réessayée sur un nouveau socket",
      "Fastify attend pour toujours quoi qu'il arrive"
    ],
    "correctIndex": 0,
    "explanation": "La fermeture gracieuse cesse d'accepter de nouvelles connexions mais laisse les handlers en cours se terminer. C'est précisément le comportement que forceCloseConnections échange contre de la vitesse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Pendant la phase de fermeture, que fait return503OnClosing à une requête toute neuve arrivant sur un socket keep-alive existant ?",
    "options": [
      "Il la traite normalement",
      "Il renvoie 404",
      "Il la met en file jusqu'au redémarrage",
      "Il renvoie 503 pour que les clients/retries aillent vers une autre instance au lieu de commencer du travail sur un serveur mourant"
    ],
    "correctIndex": 3,
    "explanation": "Les serveurs en drainage doivent refuser vite le nouveau travail avec un statut réessayable. return503OnClosing applique cela aux arrivées tardives pendant que les requêtes en cours se terminent normalement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Un hook onClose nettoie les minuteurs et les handles de pool, mais le processus ne sort toujours pas après la résolution de close(). Quelle est la cause probable ?",
    "options": [
      "close() a échoué silencieusement",
      "Un autre handle (intervalle, socket, watcher) garde la boucle d'événements vivante, car la résolution de close() n'appelle pas process.exit()",
      "Fastify rouvre l'écouteur",
      "Les minuteurs sont immortels par conception"
    ],
    "correctIndex": 1,
    "explanation": "close() démolit le propre serveur et les hooks de Fastify ; les handles Node arbitraires créés ailleurs épinglent toujours la boucle. L'application doit les nettoyer dans onClose ou sortir explicitement après close.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Quelle est la première chose que close() fait au socket d'écoute avant la fin des hooks ?",
    "options": [
      "Il commence à accepter des connexions supplémentaires pour drainer plus vite",
      "Il détruit immédiatement les sockets en cours",
      "Il cesse d'accepter de nouvelles connexions, pour qu'aucun nouveau travail n'arrive pendant que le travail existant et les hooks de nettoyage se terminent",
      "Il exécute onListen à nouveau"
    ],
    "correctIndex": 2,
    "explanation": "La sémantique de Server.close() arrête d'abord les nouvelles acceptations. Seulement ensuite les requêtes en cours se terminent et le nettoyage applicatif onClose s'exécute, dans cet ordre causal.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Si close() ne s'est pas résolu et qu'un second SIGTERM arrive, quelle est l'escalade standard ?",
    "options": [
      "Sortir immédiatement du processus, en acceptant du travail perdu plutôt que de dépasser le délai de grâce jusqu'à SIGKILL",
      "L'ignorer ; les orchestrateurs n'en envoient jamais deux",
      "Redémarrer close() depuis zéro",
      "Réécouter sur le même port"
    ],
    "correctIndex": 0,
    "explanation": "Un second signal est l'opérateur qui dit d'arrêter d'attendre. Sortir salement vaut mieux que d'être tué par SIGKILL pendant le drainage, sort que le minuteur de grâce garantit sinon.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "En quoi preClose diffère-t-il en timing de onClose pour un hook qui a encore besoin que le serveur n'accepte rien de nouveau mais que les ressources soient pleinement ouvertes ?",
    "options": [
      "preClose s'exécute après la sortie du processus",
      "preClose est uniquement pour les tests",
      "Il n'y a pas de différence de timing",
      "preClose s'exécute avant le début propre de la séquence de fermeture, ce qui en fait l'endroit pour mettre au silence les producteurs pendant que les consommateurs sont encore intacts"
    ],
    "correctIndex": 3,
    "explanation": "preClose se déclenche au début de la séquence d'arrêt, avant la démolition onClose. Les producteurs peuvent être arrêtés là pendant que les ressources que onClose libérera sont encore utilisables.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Un hook onClose lève/rejette une erreur. Qu'arrive-t-il au reste de l'arrêt ?",
    "options": [
      "L'erreur est avalée et close se résout proprement",
      "close() rejette avec cette erreur, révélant l'échec de nettoyage au lieu de le cacher",
      "Le serveur se rouvre",
      "Seul ce hook est réessayé"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks onClose sont attendus pendant close ; un rejet fait échouer close() bruyamment. Se résoudre silencieusement prétendrait un drainage alors qu'un pool ou un fichier est resté ouvert.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Dans un déploiement en cluster Node, quelle partie draine lors de l'arrêt par l'orchestrateur ?",
    "options": [
      "Uniquement le processus primaire ; les workers sont tués sans terminer les requêtes",
      "Le répartiteur de charge ferme les sockets pour eux",
      "Chaque worker reçoit le signal et exécute son propre close(), en drainant ses requêtes en cours avant de sortir",
      "Les workers ne peuvent pas gérer les signaux"
    ],
    "correctIndex": 2,
    "explanation": "Les workers du cluster sont des serveurs indépendants partageant un port. La gestion des signaux doit exister dans le code du worker pour que chacun draine ses connexions avant que le primaire ne démolit le groupe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Appeler await fastify.close() deux fois de suite (par exemple depuis un démantèlement de test et un handler de signal) se comporte comment, dans le cycle de vie documenté ?",
    "options": [
      "Les deux appels terminent la séquence d'arrêt ; le second trouve un serveur déjà fermé et se résout sans réexécuter toute la démolition",
      "Le second appel met le processus en erreur",
      "Il rouvre le serveur",
      "Il bloque pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "close() est idempotent au niveau serveur : une fois fermé, les appels répétés se règlent sans réexécuter la démolition. Les handlers de signaux et les démantèlements de test peuvent tous deux l'appeler en sécurité.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```js\nfastify.get('/users', h1)\nfastify.get('/users', h2)\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "h2 remplace h1 silencieusement",
      "Les requêtes alternent h1/h2",
      "ready() se résout et h1 l'emporte",
      "ready() rejette avec une erreur de route en doublon ; les deux enregistrements ne coexistent jamais"
    ],
    "correctIndex": 3,
    "explanation": "Les enregistrements identiques méthode+chemin sont rejetés au chargement des routes. ready() fait remonter FST_ERR_DUPLICATED_ROUTE au lieu de choisir silencieusement un gagnant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```js\nfastify.route({ method: ['GET', 'POST'], url: '/items', handler })\n```\nUne requête PUT /items arrive. Quel est le résultat ?",
    "options": [
      "Le handler s'exécute aussi pour PUT",
      "404 Not Found, car aucune route PUT n'existe pour ce chemin",
      "405 Method Not Allowed avec une liste d'autorisation, depuis le routeur",
      "Une redirection vers GET /items"
    ],
    "correctIndex": 1,
    "explanation": "Les tableaux de méthodes enregistrent exactement les méthodes listées. PUT n'a pas de route, donc find-my-way rapporte introuvable pour cette combinaison méthode+chemin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```js\nFastify({ rewriteUrl: (req, url) => url.replace(/^\\/api/, '') })\nfastify.get('/users/:id', (req) => ({ id: req.params.id }))\n```\nGET /api/users/42 arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "404, rewriteUrl s'exécute après le routage",
      "L'id littéral 'api'",
      "42 comme id, car le préfixe est retiré avant l'appariement",
      "{ id: 'users' }"
    ],
    "correctIndex": 2,
    "explanation": "rewriteUrl transforme l'URL avant l'appariement par find-my-way. /api/users/42 devient /users/42, donc la route paramétrique capture l'id 42.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```js\nfastify.get('/search', (req) => ({ q: req.query.q }))\n```\nGET /search?q=fastify&r=1 arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ q: 'fastify' }; le routage a apparié /search et la requête a été analysée séparément",
      "404, car la chaîne de requête a changé le chemin",
      "{ q: 'fastify&r=1' }",
      "Une erreur, puisqu'aucun schéma querystring n'existe"
    ],
    "correctIndex": 0,
    "explanation": "Les chaînes de requête ne participent jamais à l'appariement du chemin. Le handler les reçoit analysées dans request.query, et les paramètres supplémentaires y figurent simplement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```js\nfastify.get('/files/:name', h1)\nfastify.get('/files/*', h2)\n```\nGET /files/reports/q1.pdf arrive. Quel handler s'exécute et que capture-t-il ?",
    "options": [
      "h1 avec name 'reports/q1.pdf'",
      "Aucun ; 404",
      "h1 avec name 'reports'",
      "h2 avec params['*'] = 'reports/q1.pdf', car :name ne peut pas franchir les barres obliques"
    ],
    "correctIndex": 3,
    "explanation": "Un paramètre à un seul segment ne peut pas franchir '/'. Le reste à deux segments ne correspond qu'à la route générique, qui capture tout le reste dans params['*'].",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```js\nfastify.get('/codes/:code(^\\\\d+$)', (req) => ({ code: req.params.code, type: typeof req.params.code }))\n```\nGET /codes/007 arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ code: 7, type: 'number' } converti par la route",
      "{ code: '007', type: 'string' }; les params restent des chaînes sans schéma",
      "404, zéros de tête rejetés",
      "Une erreur : les params regex ne peuvent pas être lus"
    ],
    "correctIndex": 1,
    "explanation": "La capture du routeur est textuelle ; la regex ne fait que conditionner l'appariement. La conversion en nombre a lieu plus tard, uniquement si un schéma params déclare integer (Ajv coerceTypes).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```js\nfastify.register(plugin, { prefix: '/v1' })\n// plugin registers GET /users\n```\nGET /v1users arrive. Que se passe-t-il ?",
    "options": [
      "Il correspond à /users avec le préfixe joint",
      "Il redirige vers /v1/users",
      "404 : le préfixe se joint avec une barre oblique, donc le chemin est /v1/users, pas /v1users",
      "Il correspond et retire '/v1'"
    ],
    "correctIndex": 2,
    "explanation": "La jonction du préfixe insère la barre oblique séparatrice. /v1users est un autre segment de chemin et manque entièrement la route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```js\nfastify.get('/hello', { exposeHeadRoute: true }, (req, reply) => reply.send('hello-body'))\n```\nUne requête HEAD /hello est faite. Qu'observe le client ?",
    "options": [
      "Des en-têtes reflétant le GET (y compris content-length) avec un corps vide",
      "Le même corps 'hello-body' en HEAD",
      "404, aucune route HEAD n'existe",
      "405 Method Not Allowed"
    ],
    "correctIndex": 0,
    "explanation": "Le jumeau HEAD auto s'exécute la sérialisation pour calculer les en-têtes, puis Node supprime les octets du corps pour HEAD. Les clients voient des en-têtes de type GET et aucun payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```js\nfastify.get('/hello', handler) // default factory options\n```\nGET /hello/?x=1 arrive. Que se passe-t-il ?",
    "options": [
      "Correspondance, barre oblique finale ignorée par défaut",
      "Correspondance uniquement pour la variante requête",
      "Redirection 301 vers /hello",
      "404 Not Found : les options par défaut traitent /hello/ comme un chemin différent, requête nonobstant"
    ],
    "correctIndex": 3,
    "explanation": "Avec ignoreTrailingSlash désactivé par défaut, /hello/ manque la route /hello. Les chaînes de requête ne secourent pas un chemin non correspondant.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```js\nfastify.get('/thing', (req, reply) => reply.send({ ok: true }))\n```\nUne requête OPTIONS /thing arrive et aucun plugin CORS n'est enregistré. Quel est le résultat ?",
    "options": [
      "200 avec un en-tête allow généré par le routeur",
      "404 Not Found, car aucune route OPTIONS n'existe et rien ne génère de réponses preflight",
      "Le handler GET s'exécute",
      "204 No Content preflight automatique"
    ],
    "correctIndex": 1,
    "explanation": "Le cœur de Fastify ne synthétise pas de réponses OPTIONS ; cela vient de plugins comme @fastify/cors interceptant le preflight. Une méthode+chemin sans correspondance est un simple 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```js\nreply.addHeader('set-cookie', 'a=1')\nreply.addHeader('set-cookie', 'b=2')\nreply.send({ ok: true })\n```\nQuels en-têtes Set-Cookie le client reçoit-il ?",
    "options": [
      "Uniquement b=2, le dernier l'emporte",
      "Un seul en-tête combiné 'a=1, b=2'",
      "Aucun, les cookies exigent reply.cookie()",
      "Deux en-têtes Set-Cookie, a=1 et b=2, car addHeader ajoute des valeurs"
    ],
    "correctIndex": 3,
    "explanation": "addHeader ajoute plutôt que de remplacer, ce qui est exactement ce qu'exigent plusieurs cookies. Le client reçoit deux en-têtes Set-Cookie distincts.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```js\nreply.header('x-mode', 'first')\nreply.header('x-mode', 'second')\nreply.send({ ok: true })\n```\nQue voit le client dans x-mode ?",
    "options": [
      "Les deux valeurs comme tableau",
      "second uniquement, car header() remplace la valeur précédente",
      "first, car le premier en-tête l'emporte",
      "Aucun en-tête x-mode"
    ],
    "correctIndex": 1,
    "explanation": "header() définit une valeur unique, en écrasant toute valeur antérieure pour ce nom. Seule la dernière assignation atteint le client.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```js\nfastify.addHook('onSend', async (req, reply, payload) => {\n  return { seen: reply.getHeaders()['x-build'] }\n})\n// handler: reply.header('x-build', '42').send({}) \n```\nQue contient l'objet renvoyé par le hook ?",
    "options": [
      "seen: undefined, les en-têtes ont disparu à onSend",
      "seen: 42 comme nombre",
      "seen: '42', car getHeaders() expose les en-têtes en file avant l'envoi",
      "Une erreur : getHeaders est réservé aux handlers"
    ],
    "correctIndex": 2,
    "explanation": "onSend s'exécute avant l'envoi des en-têtes au socket, donc getHeaders() rapporte encore les valeurs définies par le handler. Le hook peut les inspecter et même s'y fier.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```js\nfastify.get('/bin', (req, reply) => reply.send(Buffer.from([0x01, 0x02])))\n```\nQuel Content-Type et quel corps le client reçoit-il ?",
    "options": [
      "application/octet-stream avec les deux octets bruts",
      "application/json avec {} ",
      "text/plain avec les octets bruts comme texte",
      "404, les Buffers exigent un flux"
    ],
    "correctIndex": 0,
    "explanation": "Les Buffers utilisent par défaut application/octet-stream et sont envoyés octet pour octet. Aucun sérialiseur ne tourne sur eux sauf si un type/schéma impose le contraire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```js\nfastify.get('/obj', (req, reply) => reply.send({ id: 3 }))\nconst res = await app.inject({ url: '/obj' })\n```\nQue vaut res.headers['content-type'] ?",
    "options": [
      "text/plain; charset=utf-8 (le défaut des chaînes)",
      "Absent tant que reply.type n'est pas appelé",
      "application/octet-stream",
      "application/json; charset=utf-8, défini automatiquement pour les payloads objets"
    ],
    "correctIndex": 3,
    "explanation": "Envoyer un objet simple déclenche une sérialisation JSON avec un content type application/json. Les handlers ne le définissent jamais à la main pour les payloads objets.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```js\nfastify.get('/probe', (req, reply) => {\n  const before = reply.hasHeader('content-length')\n  reply.send({ ok: true })\n  return { before }\n})\n```\n(En supposant que le return n'est atteint que pour inspecter la logique.) Que vaut `before` ?",
    "options": [
      "true, content-length est précalculé pour les objets",
      "false : il n'est calculé et attaché que pendant send(), après la sonde",
      "Il lève une erreur avant send",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "hasHeader() ne voit que les en-têtes déjà en file. content-length est dérivé au moment de la sérialisation dans send(), donc la sonde avant l'envoi rapporte correctement son absence.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```js\nfastify.get('/echo', (req) => ({ trace: req.headers['x-custom-trace'] }))\n```\nUn client envoie l'en-tête 'X-Custom-Trace: t-9'. Sous inject, qu'est-ce qui est renvoyé ?",
    "options": [
      "{ trace: undefined }, la casse de l'en-tête doit correspondre exactement",
      "404, les en-têtes à casse mixte sont supprimés",
      "{ trace: 't-9' }, car les noms d'en-têtes sont normalisés en minuscules",
      "{ trace: 'X-Custom-Trace' }"
    ],
    "correctIndex": 2,
    "explanation": "Node passe les noms d'en-têtes entrants en minuscules avant que Fastify ne construise request.headers. Les handlers et schémas lisent donc la clé en minuscules.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```js\nFastify({ trustProxy: true })\n// handler returns { ip: req.ip, ips: req.ips }\n```\nUne requête arrive via des proxys avec X-Forwarded-For: 203.0.113.7, 198.51.100.2. Qu'est-ce qui est renvoyé ?",
    "options": [
      "ip = '203.0.113.7, 198.51.100.2' comme une seule chaîne",
      "ip = le proxy le plus proche 198.51.100.2, ips de longueur 1",
      "ip = 203.0.113.7 (le client d'origine), ips = ['203.0.113.7', '198.51.100.2']",
      "Les deux undefined sans prise en charge des en-têtes trustProxy"
    ],
    "correctIndex": 0,
    "explanation": "Avec trustProxy, request.ip est la première adresse transmise (d'origine) et request.ips préserve toute la chaîne dans l'ordre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```js\nfastify.post('/old', (req, reply) => reply.redirect('/new', 308))\nfastify.post('/new', (req) => ({ method: req.method, body: req.body }))\n```\nUn POST /old avec un corps JSON est suivi par un client qui honore 308. Qu'observe /new ?",
    "options": [
      "GET sans corps (dégradation de style 307/302)",
      "404 à /new",
      "La boucle de redirection est rejetée par Fastify",
      "POST avec le corps JSON d'origine intact, car 308 préserve méthode et corps"
    ],
    "correctIndex": 3,
    "explanation": "308 préserve la méthode : le client rejoue le POST et son corps à /new. Le 302 par défaut deviendrait historiquement un GET, perdant le payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```js\nfastify.get('/xml', (req, reply) => reply.type('application/xml').send('<user><id>1</id></user>'))\n```\nQuel Content-Type le client reçoit-il ?",
    "options": [
      "application/json, car Fastify force le JSON pour les chaînes",
      "application/xml tel que défini par reply.type() avant send",
      "text/html (l'autre défaut des chaînes)",
      "Aucun content type pour les payloads chaînes"
    ],
    "correctIndex": 1,
    "explanation": "reply.type() définit le content type utilisé par le send() suivant, en remplaçant les valeurs par défaut. Le corps chaîne lui-même passe inchangé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.get('/x', async (req) => {\n  order.push('start')\n  await new Promise(r => setImmediate(r))\n  order.push('end')\n  return { ok: true }\n})\nawait Promise.all([app.inject({ url: '/x' }), app.inject({ url: '/x' })])\nconsole.log(order.join(','))\n```\nQu'est-ce qui s'affiche ?",
    "options": [
      "start,end,start,end (les requêtes tournent strictement une à la fois)",
      "end,end,start,start",
      "start,end uniquement ; la seconde requête est dédupliquée",
      "start,start,end,end : les deux handlers se suspendent à l'await et s'entrelacent"
    ],
    "correctIndex": 3,
    "explanation": "Attendre cède la boucle d'événements, donc le second handler démarre (et se suspend aussi) avant que l'un ou l'autre ne reprenne pour pousser end.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```js\nfastify.get('/slow', async (req, reply) => {\n  const user = await fakeDb.find(1) // resolves after a delay\n  return reply.send({ user })\n})\n```\nQue reçoit le client une fois la recherche résolue ?",
    "options": [
      "Un 200 vide immédiat à l'entrée du handler",
      "{ user } sérialisé une fois, après le délai",
      "Un blocage, car reply.send après un await est illégal",
      "500, les envois après await sont des doubles envois"
    ],
    "correctIndex": 1,
    "explanation": "L'await est le point clé : Fastify attend le règlement du handler async. Son reply.send commet alors exactement une réponse avec l'utilisateur chargé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', async (req, reply, done) => {\n  await audit(req)\n  done()\n})\n```\nQue se passe-t-il avec ce hook mixte async/callback ?",
    "options": [
      "Il fonctionne parfaitement ; les deux signaux sont honorés",
      "done() est ignoré et la promesse seule le pilote, silencieusement",
      "Fastify rejette le style de hook mixte avec une erreur au lieu d'exécuter la requête normalement",
      "Il n'échoue qu'en production"
    ],
    "correctIndex": 2,
    "explanation": "Un hook doit signaler l'achèvement exactement d'une manière. Fournir à la fois une promesse et un callback est rejeté plutôt que de faire concourir les deux signaux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```js\nlet cleaned = false\nfastify.get('/pay', async () => {\n  try { await chargeCard() } finally { cleaned = true }\n})\n// chargeCard() rejects;\n```\nQue reçoit le client, et que vaut cleaned ensuite ?",
    "options": [
      "500 depuis le chemin d'erreur, et cleaned === true car finally s'est exécuté aussi sur le chemin de rejet",
      "200 avec cleaned toujours false (finally uniquement en cas de succès)",
      "Le rejet est avalé par finally",
      "Un blocage jusqu'au délai"
    ],
    "correctIndex": 0,
    "explanation": "finally s'exécute sur le rejet comme sur le succès, donc le nettoyage tourne ; le rejet continue ensuite vers la gestion d'erreurs de Fastify, donnant le 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```js\nconst { Readable } = require('stream')\nfastify.get('/stream', () => {\n  return new Readable({ read() { this.push('ab'); this.destroy(new Error('boom')) } })\n})\n```\nQu'observe le client ?",
    "options": [
      "Une erreur 500 JSON propre remplaçant tout",
      "Un 200 vide sans octets",
      "Fastify réessaie tout le flux",
      "Le corps partiel 'ab' sous le 200 déjà envoyé, puis la connexion se termine pendant que l'erreur de flux est journalisée"
    ],
    "correctIndex": 3,
    "explanation": "Les en-têtes et le premier morceau avaient déjà été vidés sous 200 avant l'échec du flux. Seuls la journalisation et la terminaison restent possibles pour le serveur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```js\nfastify.get('/report', async (req) => {\n  try { return await buildReport(req.signal) } catch (e) { log('stopped'); throw e }\n})\n```\nLe client se déconnecte en plein rapport sur un vrai socket. Que se passe-t-il dans buildReport ?",
    "options": [
      "Il continue jusqu'au bout quoi qu'il arrive",
      "Le signal est déjà avorté, donc le travail conscient du signal s'arrête au lieu de tourner pour un client parti",
      "Rien ne change ; les signaux ne se déclenchent qu'à la fermeture du serveur",
      "Fastify annule automatiquement le handler"
    ],
    "correctIndex": 1,
    "explanation": "request.signal avorte à la déconnexion du client. Le travail qui le reçoit (fetch, pilotes conscients du signal) s'annule promptement au lieu de se terminer pour personne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```js\nlet current\nfastify.get('/me/:id', async (req) => {\n  current = req.params.id\n  await tick()\n  return { id: current }\n})\n```\nLes requêtes /me/1 et /me/2 tournent concurremment à travers tick(). Que peut renvoyer la requête 1 ?",
    "options": [
      "Toujours { id: '1' }",
      "Une erreur du routeur",
      "{ id: '2' } : la requête 2 a écrasé la variable partagée pendant que la requête 1 était suspendue",
      "{ id: undefined } toujours"
    ],
    "correctIndex": 2,
    "explanation": "L'état externe partagé est une course : la requête qui a écrit en dernier avant la reprise de l'autre l'emporte, donc la requête 1 peut lire l'id de la requête 2.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```js\nfastify.decorate('settings', { region: 'eu' })\nfastify.get('/region', function (req, reply) { reply.send({ region: this.settings.region }) })\n```\nQu'est-ce qui est envoyé ?",
    "options": [
      "{ region: 'eu' }, car le this d'un handler fonction est l'instance",
      "500 en lisant this.settings sur undefined",
      "{ region: undefined }",
      "404, les handlers fonction ne sont pas pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers non-fléchés sont invoqués avec l'instance encapsulée comme this. Les décorations sont donc atteignables comme this.settings dans les handlers fonction.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```js\nfastify.get('/once', async (req, reply) => {\n  await reply.send({ done: true })\n  return\n})\n```\nQue reçoit le client ?",
    "options": [
      "{ done: true } deux fois concaténé",
      "Un 200 vide remplaçant l'envoi",
      "Une erreur 500 déjà-envoyé comme réponse",
      "{ done: true } exactement une fois ; attendre la reply thenable et renvoyer undefined n'envoie pas un second payload"
    ],
    "correctIndex": 3,
    "explanation": "Attendre une reply se résout une fois envoyée ; renvoyer undefined ensuite est un no-op pour Fastify, qui voit reply.sent et n'envoie rien de plus.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', async (req) => { return { user: { id: 7 } } })\nfastify.get('/me', (req) => ({ user: req.user ?? null }))\n```\nQu'est-ce qui est envoyé ?",
    "options": [
      "{ user: { id: 7 } } depuis le retour du hook",
      "{ user: null }, car la valeur renvoyée d'un hook n'est pas un payload et rien n'a assigné req.user",
      "401 authentification requise",
      "500 depuis le hook async"
    ],
    "correctIndex": 1,
    "explanation": "Seuls les handlers transforment les retours en payloads. Les hooks communiquent en assignant des propriétés de requête (par exemple req.user = ...) pour les étapes suivantes à lire.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```js\nfastify.get('/items', {\n  schema: { querystring: { type: 'object', properties: { sort: { type: 'string', enum: ['name', 'price'] } } } }\n}, (req) => ({ sort: req.query.sort }))\n```\nGET /items?sort=date arrive. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute avec sort=date",
      "sort est converti en 'name'",
      "404 car la requête a changé le routage",
      "Erreur de validation 400 ; le handler ne s'exécute jamais"
    ],
    "correctIndex": 3,
    "explanation": "enum restreint les valeurs autorisées, et date n'en fait pas partie. La validation échoue avant preHandler/handler avec un 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```js\n// POST /events body schema: { type: 'object', required: ['at'], properties: { at: { type: 'string', format: 'date-time' } } }\n```\nUn client envoie en POST { \"at\": \"next-tuesday\" }. Que se passe-t-il ?",
    "options": [
      "Le handler reçoit la chaîne telle quelle",
      "Erreur de validation 400 : 'at' n'est pas un date-time valide",
      "La vérification de format le convertit en Date",
      "201 créé, les formats sont consultatifs"
    ],
    "correctIndex": 1,
    "explanation": "L'installation Ajv de Fastify impose les formats standard. Une chaîne non date-time échoue à la contrainte de format et renvoie 400 avant le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```js\n// GET /secure headers schema requires x-api-key (property declared, no additionalProperties: false)\n// handler returns { ok: true }\n```\nUne requête avec x-api-key plus host/user-agent/accept arrive. Que se passe-t-il ?",
    "options": [
      "400 pour les en-têtes non déclarés",
      "Les en-têtes non déclarés sont retirés avant le handler",
      "Le handler s'exécute et renvoie { ok: true } ; les en-têtes supplémentaires sont autorisés par défaut",
      "500 depuis le schéma d'en-têtes"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas d'en-têtes autorisent les en-têtes non déclarés sauf si additionalProperties: false est défini, car les vraies requêtes portent toujours des en-têtes standard au-delà de ceux dont une route se soucie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```js\n// POST /maybe body schema: { type: 'object', properties: { note: { type: 'string' } } } (no required)\n// handler returns { note: req.body.note ?? null }\n```\nUn client envoie en POST {}. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ note: null } ; l'objet vide passe car note n'est pas requis",
      "400 note manquant",
      "400 corps vide non autorisé",
      "{ note: '' } injecté par les valeurs par défaut"
    ],
    "correctIndex": 0,
    "explanation": "properties sans required rend les champs facultatifs. Un objet vide est valide et le handler voit note comme undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```js\n// POST /tags body schema: { type: 'object', properties: { name: { type: 'string' } }, additionalProperties: { type: 'string' } }\n```\nUn client envoie en POST { \"name\": \"a\", \"tag\": 42 }. Que se passe-t-il ?",
    "options": [
      "tag passe comme nombre",
      "tag est retiré et le handler s'exécute",
      "name convertit tag en '42'",
      "Erreur de validation 400 : les propriétés supplémentaires doivent être des chaînes, et 42 ne l'est pas"
    ],
    "correctIndex": 3,
    "explanation": "additionalProperties comme schéma valide chaque propriété non déclarée contre lui. tag=42 viole la contrainte chaîne, donc la validation échoue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```js\nfastify.get('/a', { schema: { querystring: qSchema } }, handlerA)\nfastify.setValidatorCompiler(myCompiler)\nfastify.get('/b', { schema: { querystring: qSchema } }, handlerB)\n```\nQuelle route utilise myCompiler ?",
    "options": [
      "Les deux /a et /b, recompilées en direct",
      "Uniquement /b : /a a déjà été compilée avec le compilateur précédent à l'enregistrement",
      "Aucune, setValidatorCompiler est réservé à la racine",
      "Uniquement /a"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas sont compilés lorsque les routes s'enregistrent. Installer un compilateur entre les deux enregistrements n'affecte que les routes compilées ensuite.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```js\nfastify.get('/bad', { schema: { querystring: { type: 'nonsense' } } }, handler)\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "La première requête à /bad renvoie 500",
      "Le schéma est ignoré et les requêtes passent",
      "ready() rejette au démarrage car Ajv ne peut pas compiler le type de schéma bidon",
      "ready() se résout ; type est vérifié paresseusement"
    ],
    "correctIndex": 2,
    "explanation": "Les schémas de route sont compilés pendant le chargement, donc un type de schéma invalide échoue vite à ready(). Les échecs au moment des requêtes sont réservés aux mauvaises données, pas aux mauvais schémas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```js\nFastify({ bodyLimit: 16 })\n// POST /small accepts JSON matching its schema, but the body is 100 bytes\n```\nQuelle réponse le corps surdimensionné (valide selon le schéma) reçoit-il ?",
    "options": [
      "413 Payload Too Large depuis l'analyseur, avant la validation",
      "Le handler s'exécute ; la limite est consultative",
      "Erreur de validation 400 sur la taille",
      "Un corps tronqué atteint le handler"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit est imposé pendant l'analyse, en amont des vérifications de schéma. Même un JSON parfait selon le schéma est rejeté avec 413 quand il dépasse la limite d'octets.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```js\nfastify.post('/checked', { attachValidation: true, schema: { body: { type: 'object', required: ['name'] } } },\n  (req) => ({ err: req.validationError }))\n```\nUn POST valide { \"name\": \"Ada\" } arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ err: 'validation passed' }",
      "400 malgré la validité",
      "{ err: undefined property missing }",
      "{ err: null } ; attachValidation expose null lorsque la validation réussit"
    ],
    "correctIndex": 3,
    "explanation": "Avec attachValidation, une validation réussie laisse validationError à null et le handler s'exécute normalement. Seuls les échecs attachent l'objet d'erreur au lieu de répondre automatiquement 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```js\n// POST /multi body schema requires name:string and age:integer; default Ajv options (allErrors not enabled)\n```\nUn client envoie en POST { \"age\": \"old\" } (name manquant, age de mauvais type). Que contient le message 400 par défaut ?",
    "options": [
      "Les deux problèmes joints dans un seul message",
      "Uniquement le premier problème trouvé (par exemple le name requis manquant), car allErrors est désactivé par défaut",
      "Aucun message, seulement un code",
      "Les deux problèmes comme réponses 400 séparées"
    ],
    "correctIndex": 1,
    "explanation": "Sans allErrors: true, Ajv s'arrête au premier échec et le formateur par défaut de Fastify rapporte celui-là. Rassembler chaque violation exige d'activer allErrors et un formateur qui les joint.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```js\nfastify.get('/probe', (req) => ({ found: fastify.getSchema('nope') !== undefined }))\n```\nSans schéma 'nope' enregistré, que envoie GET /probe ?",
    "options": [
      "500, getSchema lève une erreur sur les ids manquants",
      "Un schéma vide {}",
      "{ found: true } depuis le dernier schéma",
      "{ found: false }, car getSchema renvoie undefined pour les ids inconnus"
    ],
    "correctIndex": 3,
    "explanation": "getSchema est une simple recherche renvoyant undefined lorsqu'absent. Les handlers peuvent l'utiliser pour des vérifications de fonctionnalité sans try/catch.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```js\nfastify.post('/x', { schema: { body: { $ref: 'common#' } } }, handler)\nfastify.addSchema({ $id: 'common', type: 'object' })\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "Il fonctionne ; la compilation est différée à la première requête",
      "ready() rejette : le $ref était irrésoluble lorsque la route a été compilée",
      "addSchema répare rétroactivement la route",
      "ready() se résout et la validation du corps est sautée"
    ],
    "correctIndex": 1,
    "explanation": "Les schémas de route sont compilés à l'enregistrement par rapport aux schémas visibles courants. Enregistrer le schéma partagé ensuite est trop tard pour cette route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'user', type: 'object', properties: { id: { type: 'integer' }, name: { type: 'string' } } })\nfastify.get('/me', { schema: { response: { 200: { $ref: 'user#' } } } },\n  () => ({ id: 1, name: 'Ada', passwordHash: 'x' }))\n```\nQue reçoit le client ?",
    "options": [
      "Tout, y compris passwordHash",
      "Un 500 car le $ref de réponse n'est pas pris en charge",
      "{ id: 1, name: 'Ada' } ; le schéma partagé façonne la sortie et retire le secret",
      "{ name: 'Ada' } uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur de sérialisation résout le $ref partagé, donc la mise en forme de la sortie suit la définition 'user' exactement comme si elle était en ligne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "serialization"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'customer', definitions: { id: { type: 'string', pattern: '^C\\\\d+$' } } })\nfastify.addSchema({ $id: 'order', type: 'object', properties: { customerId: { $ref: 'customer#/definitions/id' } } })\n// POST /orders body: { $ref: 'order#' }\n```\nUn POST envoie { \"customerId\": \"X9\" }. Que se passe-t-il ?",
    "options": [
      "Erreur de validation 400 : customerId doit correspondre à ^C\\\\d+$",
      "Le handler s'exécute ; les definitions ne sont pas imposées",
      "500 au démarrage",
      "customerId est converti en X9"
    ],
    "correctIndex": 0,
    "explanation": "La référence imbriquée tire le sous-schéma definitions.id dans la propriété customerId de order, pattern compris.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'common', type: 'object', properties: { email: { type: 'string', pattern: '^[^@]+@[^@]+$' } } })\n// POST /signup body property email: { $ref: 'common#/properties/email' }\n```\nUn POST envoie { \"email\": \"not-an-email\" }. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute ; le $ref dans properties est documentaire seulement",
      "Le démarrage a échoué à l'enregistrement",
      "email est auto-corrigé",
      "Erreur de validation 400 depuis le sous-schéma email référencé"
    ],
    "correctIndex": 3,
    "explanation": "Le fragment de pointeur JSON sélectionne le sous-schéma email, dont le pattern valide ensuite le champ comme un schéma en ligne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.addSchema({ $id: 'pluginOnly', type: 'object' })\n})\nfastify.post('/root', { schema: { body: { $ref: 'pluginOnly#' } } }, handler)\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "Il fonctionne car les schémas sont globaux une fois ajoutés",
      "Le démarrage échoue : le périmètre racine ne peut pas voir le schéma encapsulé du plugin",
      "ready() se résout et la validation racine l'utilise",
      "La route est silencieusement sautée"
    ],
    "correctIndex": 1,
    "explanation": "L'encapsulation est à sens unique : les enfants héritent des ancêtres, jamais l'inverse. Le $ref de la route racine vers un schéma local au plugin est irrésoluble et le chargement échoue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```js\nconst s = { $id: 'cfg', type: 'object' }\nfastify.addSchema(s)\nfastify.addSchema(s) // identical object, second time\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "Le second appel est un no-op",
      "ready() se résout avec deux copies",
      "ready() rejette avec une erreur de schéma en doublon ; un contenu identique n'exempte pas le $id",
      "Seul un avertissement est journalisé"
    ],
    "correctIndex": 2,
    "explanation": "Le registre est indexé par $id dans un périmètre. Ajv/Fastify rejettent le second enregistrement même lorsque les schémas sont octet-pour-octet identiques.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'idParams', type: 'object', properties: { id: { type: 'integer' } }, required: ['id'] })\n// GET /users/:id and GET /guides/:id both use params: { $ref: 'idParams#' }\n```\nGET /guides/abc arrive. Que se passe-t-il ?",
    "options": [
      "Erreur de validation 400 sur la route guides, depuis le schéma params partagé",
      "Le handler s'exécute avec id='abc'",
      "500 depuis le routeur",
      "id est converti en 0"
    ],
    "correctIndex": 0,
    "explanation": "Les deux routes référencent la même forme params enregistrée, donc la contrainte integer s'applique aussi à /guides/:id. 'abc' échoue à la validation avant le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'common', definitions: { email: { type: 'string', pattern: '^[^@]+@' } } })\nfastify.post('/x', { schema: { body: { $ref: 'email#' } } }, handler)\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "Il fonctionne : les clés definitions deviennent des ids de schéma",
      "La validation du corps est sautée",
      "Tout le schéma common est utilisé",
      "ready() rejette car 'email' n'est pas un $id enregistré ; il n'est accessible que comme common#/definitions/email"
    ],
    "correctIndex": 3,
    "explanation": "Les clés definitions vivent dans un document de schéma et exigent un chemin de pointeur JSON ; traiter la clé comme un $id laisse la référence pendante à la compilation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => { instance.addSchema({ $id: 'childOnly', type: 'object' }) })\nfastify.get('/keys', () => Object.keys(fastify.getSchemas()))\n```\nSans aucun schéma racine ajouté, que envoie GET /keys ?",
    "options": [
      "['childOnly']",
      "[ ] (tableau vide) : le schéma de l'enfant est invisible depuis le périmètre racine",
      "1",
      "Une erreur : getSchemas est réservé à l'enfant"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() rapporte le registre visible de l'appelant. Les ajouts encapsulés de l'enfant n'apparaissent pas dans la liste du parent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```js\nfastify.get('/n', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 'abc' }))\n```\nQue reçoit le client ?",
    "options": [
      "{ id: 'abc' } passé tel quel",
      "{ id: 0 } converti",
      "Erreur 400 de style validation",
      "Erreur 500 : fast-json-stringify lève sur l'incompatibilité de type au lieu de convertir"
    ],
    "correctIndex": 3,
    "explanation": "Le sérialiseur compilé impose les types déclarés pendant l'écriture. Une chaîne pour une propriété integer lève, et Fastify convertit cet échec de sérialisation en 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```js\nfastify.get('/n', { schema: { response: { 200: { type: 'object', required: ['id'], properties: { id: { type: 'integer' }, name: { type: 'string' } } } } } },\n  () => ({ name: 'Ada' }))\n```\nQue se passe-t-il ?",
    "options": [
      "{ name: 'Ada' } envoyé sans id",
      "Erreur de sérialisation 500 : la propriété requise id manque dans le payload",
      "id rempli avec null",
      "400 au client"
    ],
    "correctIndex": 1,
    "explanation": "fast-json-stringify génère du code qui lève lorsqu'une propriété de réponse requise est absente. Les champs de sortie requis manquants sont des erreurs serveur, pas des omissions facultatives.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```js\nfastify.get('/open', { schema: { response: { 200: { type: 'object', additionalProperties: true, properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, nickname: 'ada' }))\n```\nQue reçoit le client ?",
    "options": [
      "Uniquement { id: 1 }",
      "500 : additionalProperties est réservé aux requêtes",
      "{ id: 1, nickname: 'ada' } car additionalProperties: true conserve les champs non listés",
      "{ nickname: 'ada' } uniquement"
    ],
    "correctIndex": 2,
    "explanation": "La sérialisation par défaut retire les propriétés non déclarées, mais un additionalProperties: true explicite y renonce pour ce schéma. Les champs non listés passent alors.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'created', type: 'object', properties: { id: { type: 'integer' } } })\nfastify.post('/make', { schema: { response: { 201: { $ref: 'created#' } } } },\n  (req, reply) => reply.code(201).send({ id: 9, debug: true }))\n```\nQue reçoit le client ?",
    "options": [
      "{ id: 9 } uniquement, façonné par le schéma 201 partagé",
      "{ id: 9, debug: true }",
      "500, le $ref de réponse est invalide",
      "201 avec un corps vide"
    ],
    "correctIndex": 0,
    "explanation": "Le schéma de réponse 201 résout la définition partagée et retire le debug non déclaré. Les schémas $ref par statut se comportent exactement comme les schémas en ligne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```js\n// response schemas: { default: { properties: { ok: { type: 'boolean' } } }, 200: { properties: { id: { type: 'integer' } } } }\nfastify.get('/s', (req, reply) => reply.code(201).send({ id: 5, ok: true }))\n```\nQue reçoit le client à 201 ?",
    "options": [
      "{ id: 5 } via le schéma 200",
      "Les deux champs",
      "Erreur de sérialisation",
      "{ ok: true } via le schéma par défaut, car 201 n'a pas de clé exacte"
    ],
    "correctIndex": 3,
    "explanation": "Sans entrée exacte 201 (et sans clé de plage 2xx), le schéma de réponse par défaut s'applique. Seule sa propriété ok déclarée survit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```js\nfastify.setSerializerCompiler(() => (data) => JSON.stringify(data))\nfastify.get('/leak', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, secret: 's' }))\n```\nQue reçoit le client ?",
    "options": [
      "{ id: 1 } uniquement, le schéma est toujours imposé en aval",
      "{ id: 1, secret: 's' } : le compilateur personnalisé a ignoré le schéma, donc rien ne retire secret",
      "500",
      "Un corps vide"
    ],
    "correctIndex": 1,
    "explanation": "Remplacer le compilateur de sérialisation remplace entièrement la mise en forme. Un compilateur qui fait juste JSON.stringify envoie l'objet complet du handler, secret inclus.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```js\n// 200 schema properties declared in order: a, then b\nfastify.get('/order', { schema: { response: { 200: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' } } } } } },\n  () => ({ b: 1, a: 2 }))\n```\nQuel texte de corps exact est envoyé ?",
    "options": [
      "{\"b\":1,\"a\":2} dans l'ordre d'insertion du handler",
      "Aléatoire par requête",
      "{\"a\":2,\"b\":1} dans l'ordre de déclaration du schéma",
      "Trié en ordre alphabétique inverse"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify émet les propriétés en parcourant le schéma, pas l'objet renvoyé. L'ordre du schéma a,b l'emporte sur l'ordre d'insertion du handler b,a.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```js\nfastify.get('/doc', { exposeHeadRoute: true, schema: { response: { 200: { type: 'object', properties: { title: { type: 'string' } } } } } },\n  () => ({ title: 'Hi' }))\n```\nUne requête HEAD /doc est faite. Quel corps et quel content-length porte-t-elle ?",
    "options": [
      "Corps vide inconditionnellement, mais content-length égal à la longueur du corps GET (taille sérialisée de {\"title\":\"Hi\"})",
      "Corps {\"title\":\"Hi\"} avec sa longueur",
      "404, les jumeaux HEAD ignorent les schémas",
      "content-length 0 toujours pour HEAD"
    ],
    "correctIndex": 0,
    "explanation": "Le jumeau HEAD sérialise via le schéma GET pour calculer les en-têtes, puis supprime les octets. content-length correspond donc à ce que GET aurait envoyé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "routing"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```js\nfastify.get('/first', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, secret: 's' }))\nfastify.setSerializerCompiler(() => (data) => JSON.stringify(data))\nfastify.get('/second', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 2, secret: 's' }))\n```\nQue envoient les deux routes ?",
    "options": [
      "/first fait fuiter secret, /second le retire",
      "Les deux retirent secret",
      "Les deux font fuiter secret",
      "/first envoie { id: 1 } uniquement ; /second fait fuiter secret via le compilateur personnalisé tardif"
    ],
    "correctIndex": 3,
    "explanation": "Les sérialiseurs sont compilés par route à l'enregistrement. /first a capturé le compilateur par défaut ; /second, enregistré après le remplacement, a obtenu le compilateur passe-plat.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```js\nfastify.get('/ex', { schema: { response: { 200: { type: 'object', properties: { name: { type: 'string', example: 'Ada' } } } } } },\n  () => ({}))\n```\nQue reçoit le client ?",
    "options": [
      "{ name: 'Ada' } depuis l'exemple",
      "Un objet vide {} : example est seulement documentaire et ne remplit rien",
      "500 depuis un échec de style required sur name",
      "{ name: '' }"
    ],
    "correctIndex": 1,
    "explanation": "Les annotations comme example n'alimentent jamais le sérialiseur. Avec name absent et non requis, la sortie est simplement un objet vide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```js\nfastify.addHook('onRequest', (req, reply, done) => {\n  if (!req.headers.authorization) reply.code(401).send({ error: 'unauth' })\n  else done()\n})\nfastify.post('/x', handler)\n```\nUn POST /x sans Authorization et avec un corps JSON mal formé arrive. Quel statut est renvoyé ?",
    "options": [
      "400 depuis l'analyse JSON",
      "500 depuis le hook",
      "201 depuis le handler",
      "401 depuis le hook onRequest ; l'analyse n'a jamais lieu"
    ],
    "correctIndex": 3,
    "explanation": "onRequest précède l'analyse, donc le 401 précoce court-circuite avant que le corps mal formé ne soit touché. Le JSON cassé est sans importance.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```js\nfastify.addHook('onRoute', (routeOptions) => {\n  routeOptions.preSerialization = async (req, reply, payload) => ({ wrapped: payload })\n})\nfastify.get('/a', () => ({ id: 1 }))\nfastify.get('/b', () => ({ id: 2 }))\n```\nQue envoient GET /a et GET /b ?",
    "options": [
      "Des objets non enveloppés ; onRoute s'exécute par requête trop tard",
      "{ wrapped: { id: 1 } } et { wrapped: { id: 2 } }, car onRoute a muté les options de chaque route à l'enregistrement",
      "500 sur les deux",
      "{ wrapped: ... } uniquement pour les routes enregistrées avant le hook"
    ],
    "correctIndex": 1,
    "explanation": "onRoute se déclenche à l'enregistrement avec l'objet d'options mutable. Ajouter un hook preSerialization là intègre l'enveloppement dans chaque route définie ensuite.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```js\nlet timeouts = 0\nfastify.addHook('onTimeout', () => { timeouts++ })\nfastify.get('/fast', () => ({ ok: true }))\n```\nAprès un GET /fast normal (aucun délai configuré nulle part), que vaut timeouts ?",
    "options": [
      "1, onTimeout se déclenche par requête",
      "Il lève une erreur à l'enregistrement",
      "0 : sans délai armé, onTimeout ne se déclenche jamais",
      "2 (requête + réponse)"
    ],
    "correctIndex": 2,
    "explanation": "onTimeout est réactif aux délais configurés uniquement. Une requête rapide ordinaire sans délai serveur ni handlerTimeout ne produit aucun événement de délai.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```js\nfastify.addHook('onSend', (req, reply, payload, done) => { reply.header('x-build', '7'); done() })\nfastify.get('/boom', () => { throw Object.assign(new Error('no'), { statusCode: 403 }) })\n```\nQuels en-têtes la réponse d'erreur 403 porte-t-elle ?",
    "options": [
      "x-build: 7, car les réponses d'erreur passent par onSend en sortant",
      "Aucun depuis onSend ; il ne voit que les succès",
      "x-build uniquement sur les 200",
      "Le hook met la réponse en erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les payloads du handler d'erreur empruntent le même chemin d'envoi que les payloads du handler, y compris onSend. Les hooks de tamponnage d'en-tête s'appliquent donc aussi aux erreurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```js\nconst seen = []\nfastify.addHook('onResponse', (req, reply, done) => { seen.push(req.url); done() })\nfastify.addHook('preHandler', (req, reply, done) => { reply.code(429).send({ error: 'slow down' }) })\nfastify.get('/limited', handler)\n```\nAprès GET /limited, que contient seen ?",
    "options": [
      "[] car le handler ne s'est jamais exécuté",
      "Une exception depuis onResponse",
      "['/limited', '/limited'] deux fois",
      "['/limited'] car onResponse se déclenche encore pour la réponse précoce"
    ],
    "correctIndex": 3,
    "explanation": "Les réponses précoces sautent les hooks en aval et le handler, mais les hooks d'achèvement de réponse tournent encore. Journaliser dans onResponse capture donc les requêtes court-circuitées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```js\nlet calls = 0\nconst count = () => { calls++ }\nfastify.addHook('preHandler', count)\nfastify.addHook('preHandler', count)\nfastify.get('/c', () => ({ calls }))\n```\nQue renvoie GET /c ?",
    "options": [
      "{ calls: 1 } dédupliqué",
      "{ calls: 2 } ; la même fonction enregistrée deux fois s'exécute deux fois",
      "{ calls: 0 }",
      "Le démarrage lève duplicate hook"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks forment une liste ordonnée sans déduplication. La même fonction ajoutée deux fois s'exécute deux fois par requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```js\nfastify.addHook('onReady', async () => { throw new Error('warmup failed') })\nawait fastify.listen({ port: 0 })\n```\nQue se passe-t-il ?",
    "options": [
      "Le serveur écoute ; les erreurs onReady sont des avertissements",
      "Seule la première requête échoue",
      "listen() rejette avec 'warmup failed' et le serveur ne commence pas à servir",
      "L'erreur est réessayée jusqu'au succès"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks onReady sont attendus dans le cadre du chargement. Un rejet avorte le démarrage, donc listen() rejette au lieu de servir depuis une application à moitié chauffée.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```js\nconst slow = async () => { await sleep(120); return { done: true } }\nfastify.get('/impatient', { handlerTimeout: 50 }, slow)\nfastify.get('/patient', slow)\n```\nGET /impatient et GET /patient arrivent. Qu'est-ce qui diffère ?",
    "options": [
      "/impatient expire (~50ms, onTimeout se déclenche) tandis que /patient se termine normalement",
      "Les deux expirent à 50ms",
      "Les deux réussissent ; handlerTimeout est ignoré pour les handlers async",
      "/patient expire, /impatient non"
    ],
    "correctIndex": 0,
    "explanation": "handlerTimeout est un remplacement par route superposé aux valeurs par défaut du serveur. Le même handler lent est coupé sur une route et autorisé à finir sur l'autre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', (req, reply, done) => { reply.code(403).send({ error: 'no' }) })\nfastify.addHook('onSend', (req, reply, payload, done) => { reply.header('x-checked', '1'); done() })\nfastify.get('/guarded', handler)\n```\nQue renvoie GET /guarded ?",
    "options": [
      "403 sans x-checked ; onSend est sauté pour les réponses de hook",
      "200 depuis le handler",
      "500 depuis un double envoi",
      "403 avec x-checked: 1, car le payload précoce traverse encore onSend"
    ],
    "correctIndex": 3,
    "explanation": "Envoyer depuis un hook termine la progression du cycle de vie mais pas le chemin d'envoi : la sérialisation et onSend traitent encore la réponse précoce.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```js\nfastify.addHook('whenever', () => {})\nawait fastify.ready()\n```\nQue se passe-t-il ?",
    "options": [
      "ready() se résout ; les hooks inconnus sont stockés pour plus tard",
      "Le démarrage lève une erreur de hook invalide pour le nom inconnu 'whenever'",
      "Il devient silencieusement un preHandler",
      "Il s'exécute à close()"
    ],
    "correctIndex": 1,
    "explanation": "Les noms de hooks sont validés par rapport à l'ensemble connu de Fastify. Une faute comme 'whenever' échoue bruyamment à l'enregistrement au lieu de devenir un hook silencieusement mort.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```js\nfastify.post('/form', (req) => ({ body: req.body }))\n```\nUn POST /form avec Content-Type application/x-www-form-urlencoded et le corps 'a=1' arrive (sans plugin de formulaire). Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute avec le corps { a: '1' }",
      "400 JSON invalide",
      "Le corps arrive comme la chaîne brute 'a=1'",
      "415 Unsupported Media Type ; aucun analyseur n'est enregistré pour ce type"
    ],
    "correctIndex": 3,
    "explanation": "Le cœur n'enregistre par défaut que les analyseurs JSON et text/plain. Form-urlencoded exige @fastify/formbody ; les types sans correspondance reçoivent 415.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```js\nfastify.get('/nobody', (req) => ({ t: typeof req.body }))\n```\nGET /nobody sans corps arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ t: 'object' }",
      "{ t: 'undefined' } ; aucun analyseur ne s'est exécuté pour une requête sans corps",
      "{ t: 'string' }",
      "{ t: 'null' }"
    ],
    "correctIndex": 1,
    "explanation": "Les analyseurs ne tournent que lorsqu'un corps est présent. Pour un GET ordinaire, request.body reste undefined, et typeof rapporte exactement cela.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```js\nfastify.post('/yaml', (req) => ({ v: req.body.v }))\nfastify.addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => ({ v: body.trim() }))\n```\nUn POST /yaml ('application/yaml', corps 'x') arrive avant listen(). Qu'est-ce qui est envoyé ?",
    "options": [
      "415, analyseur enregistré trop tard",
      "500 depuis l'analyseur",
      "{ v: 'x' } ; la recherche d'analyseur est par requête, donc un enregistrement tardif s'applique encore",
      "{ v: undefined }"
    ],
    "correctIndex": 2,
    "explanation": "Contrairement à la compilation de schémas, la résolution d'analyseur se fait par requête. Enregistrer après la route mais avant de servir est efficace.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```js\n// root: default JSON parser. Plugin (prefix /p) removes and replaces application/json with a parser wrapping { wrapped: parsed }.\n// POST /root-echo and POST /p/echo handlers both return req.body\n```\nPOST /p/echo avec {\"a\":1} arrive. Que voit son handler ?",
    "options": [
      "{ wrapped: { a: 1 } } dans le périmètre du plugin, tandis que les routes racine gardent l'analyseur par défaut",
      "{ a: 1 } inchangé, les remplacements ne peuvent pas être limités au périmètre",
      "415 dans le plugin",
      "Les deux routes enveloppées"
    ],
    "correctIndex": 0,
    "explanation": "Les analyseurs de content-type respectent l'encapsulation : l'analyseur de remplacement du plugin ne gouverne que son sous-arbre. Les routes racine continuent avec le défaut hérité.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "encapsulation"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('application/x-pair', { parseAs: 'string' }, async (req, body) => {\n  const [k, v] = body.split(':')\n  return { [k]: v }\n})\nfastify.post('/pair', (req) => req.body)\n```\nUn POST /pair avec le corps 'lang:en' arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "'lang:en' chaîne brute",
      "400, les analyseurs doivent renvoyer des chaînes",
      "415 type personnalisé non pris en charge",
      "{ lang: 'en' }, la valeur renvoyée par l'analyseur devient req.body"
    ],
    "correctIndex": 3,
    "explanation": "Quelle que soit la valeur à laquelle un analyseur async se résout, elle est assignée telle quelle à request.body. La validation et le handler opèrent ensuite sur cet objet.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('text/plain', { parseAs: 'string' }, async (req, body) => ({ body }))\nfastify.post('/echo', (req) => req.body)\n```\nUn POST envoie Content-Type text/plain; charset=iso-8859-1 avec l'octet unique 0xE9. Qu'est-ce qui est renvoyé en écho ?",
    "options": [
      "Le caractère de remplacement d'un décodage UTF-8",
      "é (U+00E9), décodé avec le charset ISO-8859-1 déclaré",
      "Un Buffer",
      "400 charset non pris en charge"
    ],
    "correctIndex": 1,
    "explanation": "Les analyseurs en chaîne décodent avec le paramètre charset (UTF-8 par défaut). 0xE9 vaut é en ISO-8859-1, donc le handler reçoit ce caractère.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```js\nfastify.post('/j', (req) => ({ a: req.body.a }))\n```\nUn POST /j envoie Content-Type 'Application/JSON' avec le corps {\"a\":5}. Qu'est-ce qui est envoyé ?",
    "options": [
      "415 le type de média est sensible à la casse",
      "400 JSON invalide",
      "{ a: 5 } ; l'appariement de type de média est insensible à la casse",
      "La chaîne brute comme corps"
    ],
    "correctIndex": 2,
    "explanation": "Les jetons de type MIME sont insensibles à la casse et Fastify les normalise pendant la recherche d'analyseur. Application/JSON se résout vers l'analyseur JSON intégré.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('application/x-stream', async (req, payload) => {\n  const chunks = []\n  for await (const c of payload) chunks.push(c)\n  return { text: Buffer.concat(chunks).toString().toUpperCase() }\n})\nfastify.post('/up', (req) => req.body)\n```\nSans parseAs, un POST /up envoie 'hey'. Qu'est-ce qui est renvoyé ?",
    "options": [
      "{ text: 'HEY' } ; l'analyseur a reçu le flux brut et l'a consommé",
      "415, parseAs est obligatoire",
      "{ text: 'hey' } en minuscules par Fastify",
      "Une requête bloquée"
    ],
    "correctIndex": 0,
    "explanation": "Omettre parseAs remet le flux entrant à l'analyseur. Les analyseurs en flux lisent eux-mêmes les morceaux et renvoient la valeur normalisée comme req.body.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```js\nfastify.post('/j', handler)\n```\nUn POST /j envoie Content-Type application/json avec le corps '{oops'. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute avec un corps undefined",
      "415 type de média non pris en charge",
      "500 non géré",
      "400 depuis l'analyseur JSON avant validation/handler"
    ],
    "correctIndex": 3,
    "explanation": "L'analyseur JSON intégré convertit les erreurs de syntaxe en réponse 400. Un JSON mal formé n'atteint jamais la validation par schéma ni le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser(['text/csv', 'text/tsv'], { parseAs: 'string' }, async (req, body) => ({ rows: body.trim().split('\\n').length }))\nfastify.post('/rows', (req) => req.body)\n```\nUn POST /rows avec Content-Type text/tsv et deux lignes arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "415 pour text/tsv ; seul text/csv a été enregistré",
      "{ rows: 2 } ; les deux types partagent l'analyseur unique de l'enregistrement tableau",
      "400 depuis l'analyseur JSON",
      "{ rows: 1 }"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser accepte un tableau de types de médias partageant un analyseur. text/tsv s'analyse donc exactement comme text/csv ici.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```js\nfastify.register((instance, opts, done) => { /* async work done, done never called */ })\nconst result = await Promise.race([fastify.ready().then(() => 'ready'), sleep(200).then(() => 'timeout')])\n```\nQue vaut result ?",
    "options": [
      "'ready' : avvio expire automatiquement le done manquant",
      "ready() se résout après un délai par défaut de 1s",
      "Le plugin est sauté et ses routes donnent 404",
      "'timeout' : ready() ne se résout jamais car le plugin callback n'a jamais signalé l'achèvement"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins de style callback ne signalent l'achèvement que via done(). L'oublier bloque la file de chargement indéfiniment ; il n'y a pas de secours par délai automatique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```js\nconst needsDb = fp(async (instance) => { instance.get('/db', () => ({ ok: !!instance.db })) }, { name: 'needsDb', dependencies: ['db'] })\nfastify.register(needsDb)\nawait fastify.ready().catch(e => e.message)\n```\nAucun plugin nommé 'db' n'a été enregistré. Que fait ready() ?",
    "options": [
      "Il se résout ; les dépendances sont consultatives",
      "Il rejette avec une erreur de dépendance manquante nommant 'db'",
      "ready() se résout et instance.db vaut undefined",
      "Fastify auto-enregistre un plugin db vide"
    ],
    "correctIndex": 1,
    "explanation": "Les métadonnées fastify-plugin sont imposées : les dépendances déclarées doivent déjà être enregistrées au chargement du plugin. Celles qui manquent avortent le chargement avec une erreur de dépendance.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => { instance.get('/users', () => ({ list: true })) }, { prefix: '/v1' })\n```\nGET /v1/users et GET /users sont injectés. Que se passe-t-il ?",
    "options": [
      "Les deux 200",
      "Les deux orthographes 200, le préfixe est cosmétique",
      "/v1/users 200, /users 404 : le préfixe met en espace de noms les routes du plugin",
      "GET /users renvoie 301 vers /v1/users"
    ],
    "correctIndex": 2,
    "explanation": "prefix se prépose à chaque route du contexte du plugin. L'orthographe sans préfixe est un autre chemin et manque la route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```js\nconst stamp = fp(async (instance) => { instance.addHook('onRequest', (req, reply, done) => { reply.header('x-stamp', '1'); done() }) })\nfastify.register(stamp)\nfastify.get('/root-route', () => ({ ok: true }))\n```\nLes en-têtes de réponse de GET /root-route incluent-ils x-stamp ?",
    "options": [
      "Oui : les plugins fp tournent dans le contexte parent, donc leurs hooks s'appliquent aux routes racine",
      "Non : les hooks sont toujours limités à leur plugin",
      "x-stamp n'apparaît que sur les routes du plugin, dont il n'y en a aucune",
      "Le hook lève une erreur sur les routes racine"
    ],
    "correctIndex": 0,
    "explanation": "skip-override fait du plugin une partie entière du contexte parent — hooks inclus. C'est le mécanisme voulu pour les plugins transversaux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.register(async (child) => { child.get('/inner', () => ({ where: 'inner' })) })\n})\nawait fastify.ready()\nconst res = await fastify.inject({ url: '/inner' })\n```\nQue contient res après ready() ?",
    "options": [
      "404 ; les routes imbriquées exigent leur propre listen",
      "404 jusqu'à ce que la première requête déclenche un chargement paresseux",
      "/inner n'existe qu'à l'intérieur du préfixe du plugin",
      "{ where: 'inner' } avec 200 : les enregistrements imbriqués se règlent dans l'arbre de chargement avant ready()"
    ],
    "correctIndex": 3,
    "explanation": "Avvio charge l'arbre de plugins en profondeur d'abord : un parent n'est pas terminé tant que les enregistrements faits en lui ne sont pas réglés. ready() garantit donc que /inner existe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.register(async () => { order.push('plugin') })\nfastify.after(() => { order.push('after') })\nfastify.register(async () => { order.push('later') })\nawait fastify.ready()\nconsole.log(order.join(','))\n```\nQu'est-ce qui s'affiche ?",
    "options": [
      "after,plugin,later",
      "plugin,after,later",
      "later,plugin,after",
      "plugin,later,after"
    ],
    "correctIndex": 1,
    "explanation": "after() met son callback en file dans la séquence de chargement, donc il s'exécute après tout ce qui est enregistré avant lui et avant le chargement des enregistrements suivants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```js\nasync function greet(instance, opts) { instance.get('/hello', () => ({ msg: opts.msg })) }\nfastify.register(greet, { prefix: '/en', msg: 'hi' })\nfastify.register(greet, { prefix: '/fr', msg: 'salut' })\nawait fastify.ready()\n```\nGET /en/hello et GET /fr/hello sont injectés. Qu'est-ce qui est envoyé ?",
    "options": [
      "Le démarrage lève duplicate plugin",
      "Seul le second enregistrement l'emporte",
      "Les deux 200 avec leur propre msg (deux instances encapsulées indépendantes)",
      "Les deux renvoient le premier msg hi"
    ],
    "correctIndex": 2,
    "explanation": "Chaque register() crée un contexte encapsulé frais avec ses propres options. La même fonction de plugin sous des préfixes différents se comporte comme deux plugins indépendants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance, opts) => { instance.get('/token', () => ({ token: opts.token })) }, { token: 'abc' })\n```\nGET /token est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ token: 'abc' } depuis l'objet d'options",
      "{ token: undefined } ; opts sont des métadonnées réservées à register",
      "{ token: 'prefix' } depuis les métadonnées register",
      "500 : les objets d'options sont interdits"
    ],
    "correctIndex": 0,
    "explanation": "Les options passées à register() sont livrées comme second argument de la fonction de plugin. Rien n'est décoré automatiquement ; le plugin décide quoi exposer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```js\nfastify.register(async () => { throw new Error('db down') })\nfastify.ready((err) => { console.log('ready err:', err && err.message) })\n```\nQue reçoit le callback ?",
    "options": [
      "err === null et le serveur est marqué ready",
      "Aucun callback ne se déclenche ; ready bloque",
      "L'erreur est levée comme rejet non géré à la place",
      "err avec le message 'db down' : le rejet du plugin async est livré au callback de ready"
    ],
    "correctIndex": 3,
    "explanation": "ready(cb) reçoit tout échec de chargement comme premier argument. Le rejet d'un plugin async y atterrit au lieu de faire planter le processus sans capture.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```js\nfunction manual(instance, opts, done) { instance.decorate('sharedUtil', () => 'u'); done() }\nmanual[Symbol.for('skip-override')] = true\nfastify.register(manual)\nfastify.get('/u', function (req, reply) { reply.send({ v: this.sharedUtil() }) })\n```\nGET /u est injecté. Que se passe-t-il ?",
    "options": [
      "500 : sharedUtil est invisible à la racine sans fastify-plugin",
      "{ v: 'u' } : le marqueur manuel skip-override a exécuté le plugin dans le contexte racine",
      "{ v: undefined } silencieusement",
      "Erreur de décoration en doublon au démarrage"
    ],
    "correctIndex": 1,
    "explanation": "Le tampon Symbol.for('skip-override') est exactement ce que fastify-plugin définit. Avvio le voit et exécute manual() dans le contexte parent, décorations incluses.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```js\nfastify.decorate('env', 'prod')\nfastify.register(async (instance) => {\n  instance.get('/env', () => ({ env: instance.env }))\n})\n```\nGET /env est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ env: undefined }",
      "500 : l'enfant ne peut pas lire les décorations racine",
      "{ env: 'child' }",
      "{ env: 'prod' } hérité via la chaîne de prototypes"
    ],
    "correctIndex": 3,
    "explanation": "Les instances encapsulées héritent de leur parent, donc les lectures remontent jusqu'aux décorations racine. Seules les assignations masquent ; les lectures simples résolvent les valeurs héritées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```js\nfastify.decorate('mode', 'root')\nfastify.register(async (instance) => {\n  instance.decorate('mode', 'child')\n  instance.get('/mode', () => ({ mode: instance.mode }))\n})\nfastify.get('/mode', () => ({ mode: fastify.mode }))\n```\nLes deux routes /mode sont injectées. Qu'est-ce qui est envoyé ?",
    "options": [
      "Route enfant 'root', route racine 'child'",
      "Route plugin 'child', route racine 'root' : la décoration de l'enfant ne masque que dans son périmètre",
      "Les deux 'root'",
      "Les deux 'child'"
    ],
    "correctIndex": 1,
    "explanation": "decorate() dans un enfant crée une propriété propre masquant celle héritée. L'instance parente garde sa valeur d'origine intacte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```js\nfastify.decorate('data', [])\nfastify.register(async (instance) => {\n  instance.decorate('data', []) // own copy in child scope\n  instance.get('/push', () => { instance.data.push('child'); return { root: fastify.data.length } })\n})\n```\nGET /push est injecté. Quelle longueur racine est rapportée ?",
    "options": [
      "1 : les push fuient vers le haut via l'héritage",
      "500 décoration en doublon",
      "0 : l'enfant a masqué data avec son propre tableau, donc son push ne touche pas le tableau racine",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Assigner (ici via decorate) dans l'enfant crée une propriété propre. Muter ce tableau propre laisse le tableau du parent exactement tel quel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```js\nasync function storePlugin(instance, opts) { instance.decorate('cache', opts.name); instance.get('/who', () => ({ cache: instance.cache })) }\nfastify.register(storePlugin, { prefix: '/a', name: 'A' })\nfastify.register(storePlugin, { prefix: '/b', name: 'B' })\n```\nGET /a/who et GET /b/who sont injectés. Qu'est-ce qui est envoyé ?",
    "options": [
      "A puis B : les périmètres frères détiennent des décorations de même nom indépendantes",
      "Les deux A (le premier enregistrement l'emporte)",
      "Les deux B",
      "Erreur de décoration en doublon au démarrage"
    ],
    "correctIndex": 0,
    "explanation": "Les frères sont des contextes séparés, donc le même nom de décoration coexiste. Chaque route lit la décoration depuis sa propre chaîne de périmètre.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```js\nconst hits = []\nfastify.register(async (instance) => {\n  instance.addHook('preHandler', (req, reply, done) => { hits.push('plugin'); done() })\n  instance.get('/inside', () => ({ ok: true }))\n})\nfastify.get('/outside', () => ({ ok: true }))\n```\nAprès GET /inside puis GET /outside, que vaut hits ?",
    "options": [
      "['plugin', 'plugin']",
      "[] : les hooks limités ne s'exécutent jamais",
      "['plugin', 'outside'] comme étiquettes",
      "['plugin'] uniquement : la requête outside ne déclenche pas le hook limité au plugin"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks vivent dans le contexte où ils sont ajoutés et n'héritent que vers le bas. Le hook du plugin enveloppe ses propres routes, jamais les routes parentes ou sœurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```js\nconst util = fp(async (instance) => { instance.decorate('util', () => 'shared') })\nfastify.register(util)\nfastify.register(async (instance) => { instance.get('/sibling', function (req, reply) { reply.send({ v: this.util() }) }) })\n```\nGET /sibling est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "500 : les périmètres frères ne voient jamais les décorations",
      "{ v: 'shared' } : le plugin fp a décoré le contexte parent dont les deux frères héritent",
      "{ v: undefined }",
      "404 : /sibling est encapsulé"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin brise l'encapsulation pour le plugin util, en décorant le parent partagé. Une route sœur peut alors la lire via sa propre chaîne d'héritage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```js\nfastify.decorate('version', 'v3')\nfastify.register(async (a) => { a.register(async (b) => { b.get('/from-grandchild', () => ({ v: b.version })) }) })\n```\nGET /from-grandchild est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ v: undefined } : l'héritage s'arrête à un niveau",
      "500 au démarrage",
      "{ v: 'v3' } : l'héritage de prototype est transitif entre générations",
      "{ v: 'v3' } uniquement après listen"
    ],
    "correctIndex": 2,
    "explanation": "Chaque contexte se lie par prototype à son parent, et le parent au sien. Les décorations racine se résolvent donc à toute profondeur sauf si elles sont masquées plus près de la feuille.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.addSchema({ $id: 'local', type: 'object', properties: { n: { type: 'integer' } } })\n  instance.post('/local-route', { schema: { body: { $ref: 'local#' } } }, (req) => ({ n: req.body.n }))\n})\n```\nPOST /local-route avec { \"n\": 4 } arrive. Que se passe-t-il ?",
    "options": [
      "{ n: 4 } avec 200 : le schéma est visible dans son propre périmètre",
      "Échec de style démarrage 400 : les schémas locaux ne peuvent pas être référencés par $ref",
      "500 au moment de la requête",
      "415 analyseur manquant"
    ],
    "correctIndex": 0,
    "explanation": "Un schéma enregistré dans un périmètre est visible par ce périmètre et ses descendants. La propre route du plugin référencant 'local#' compile et valide normalement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "shared-schemas"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.decorateRequest('tenant', null)\n  instance.get('/t', (req) => ({ t: req.tenant }))\n})\nfastify.get('/root-t', (req) => ({ t: req.tenant ?? 'none' }))\n```\nGET /root-t est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ t: null } depuis la décoration du plugin",
      "500 en lisant req.tenant à la racine",
      "{ t: undefined } sérialisé tel quel",
      "{ t: 'none' } : la décoration de requête n'existe que sur le prototype de requête du périmètre du plugin"
    ],
    "correctIndex": 3,
    "explanation": "decorateRequest dans un plugin encapsulé atterrit sur le prototype de requête de ce contexte. Les requêtes du contexte racine n'ont jamais acquis la propriété, donc le repli ?? se déclenche.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```js\nconst SYM = Symbol('cfg')\nfastify.decorate(SYM, 'root-cfg')\nfastify.register(async (instance) => { instance.get('/sym', () => ({ v: instance.getDecorator(SYM) })) })\n```\nGET /sym est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "500 : getDecorator exige des clés chaîne",
      "{ v: 'root-cfg' } : l'enfant lit la décoration Symbole de l'ancêtre via getDecorator",
      "{ v: undefined } uniquement dans les périmètres enfants",
      "Erreur de collision au démarrage"
    ],
    "correctIndex": 1,
    "explanation": "Les décorations Symbole héritent comme les décorations chaîne, et getDecorator accepte les symboles. Le périmètre petit-enfant résout SYM vers la valeur racine.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```js\ntry { fastify.decorate('listen', () => {}) ; console.log('ok') } catch (e) { console.log('threw') }\n```\nQu'est-ce qui s'affiche ?",
    "options": [
      "ok : les décorations peuvent tout masquer",
      "ok mais listen est remplacé",
      "Rien : le processus sort",
      "threw : 'listen' existe déjà sur l'instance, donc decorate le refuse"
    ],
    "correctIndex": 3,
    "explanation": "L'API propre de Fastify occupe des noms comme listen sur l'instance. decorate() vérifie les propriétés existantes et lève une erreur au lieu d'écraser les méthodes du cœur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```js\nfastify.decorateRequest('attempt', function () { return (this.count = (this.count ?? 0) + 1) })\nfastify.get('/a', (req) => ({ n: req.attempt() }))\n```\nGET /a arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ n: undefined } : les décorations ne sont que des valeurs",
      "{ n: 1 } : la fonction stockée est appelable sur la requête et n'a pas été auto-invoquée",
      "500 : les fonctions de requête exigent un contexte reply",
      "{ n: function } sérialisé"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest stocke la valeur telle quelle. Le handler l'invoque explicitement ; dedans, this est la requête car elle a été appelée comme req.attempt().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```js\nlet calls = 0\nfastify.decorate('seq', { get() { return ++calls } })\nfastify.get('/s', () => ({ a: fastify.seq, b: fastify.seq }))\n```\nGET /s arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ a: 1, b: 1 } mis en cache au moment de la décoration",
      "500 : les getters ne sont pas pris en charge par decorate",
      "{ a: 1, b: 2 } : le getter se réexécute à chaque accès",
      "{ a: undefined, b: undefined }"
    ],
    "correctIndex": 2,
    "explanation": "Les décorations getter définissent une propriété accesseur, donc chaque lecture exécute à nouveau le getter. Fastify ne les mémoïse pas pour vous.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.decorateRequest('user', null)\n  instance.get('/me', (req) => ({ user: req.user }))\n})\nfastify.get('/root-me', (req) => ({ user: req.user ?? 'anon' }))\n```\nGET /root-me arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ user: 'anon' } : la décoration de requête limitée au plugin n'existe pas à la racine",
      "{ user: null } hérité du plugin",
      "500 au démarrage",
      "{ user: undefined } sérialisé tel quel"
    ],
    "correctIndex": 0,
    "explanation": "Les décorations de requête sont limitées au contexte qui les définit. Les requêtes racine n'ont pas de propriété user, donc le repli ?? 'anon' s'applique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```js\nconst SYM = Symbol('hidden')\nfastify.decorate(SYM, 42)\nfastify.get('/keys', () => ({ list: Object.keys(fastify), sym: fastify.getDecorator(SYM) }))\n```\nGET /keys arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "list contient chaque décoration y compris la valeur du symbole, sym 42",
      "sym undefined ; getDecorator rejette les symboles",
      "Le démarrage lève une erreur sur la décoration Symbole",
      "list exclut la clé Symbole (Object.keys est réservé aux chaînes), sym vaut 42"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys n'énumère que les clés chaîne, donc les décorations Symbole n'y apparaissent jamais — pourtant elles restent parfaitement lisibles via le même symbole.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```js\nfastify.decorateReply('fail', function (msg) { return this.code(400).send({ error: msg }) })\nfastify.setErrorHandler((error, req, reply) => reply.fail(error.message))\nfastify.get('/x', () => { throw new Error('bad input') })\n```\nGET /x arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "Forme d'erreur 500 par défaut ; les décorations de reply disparaissent sur les erreurs",
      "400 { error: 'bad input' } via la décoration de reply racine dans le handler d'erreur",
      "{ error: 'bad input' } avec 200",
      "La décoration fail lève une erreur dans la gestion d'erreurs"
    ],
    "correctIndex": 1,
    "explanation": "Les décorations de reply racine vivent sur le prototype de reply partagé, donc les reply du handler d'erreur les portent aussi. Le handler personnalisé peut répondre avec reply.fail().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```js\nfastify.decorateReply('meta', { count: 0 })\nfastify.addHook('preHandler', async (req) => { req.reply.meta.count++ })\nfastify.get('/m', (req, reply) => ({ count: reply.meta.count }))\n```\nDeux requêtes GET /m séquentielles arrivent. Quels sont les comptes ?",
    "options": [
      "1 puis 1 : chaque reply reçoit une copie neuve",
      "0 puis 0 : les hooks ne peuvent pas muter les décorations de reply",
      "1 puis 2 : la valeur par défaut objet est partagée entre les reply jusqu'à réassignation",
      "500 : meta est en lecture seule"
    ],
    "correctIndex": 2,
    "explanation": "Une décoration objet simple est une référence partagée unique sur le prototype de reply. La muter persiste entre les requêtes, contrairement à réassigner reply.meta.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```js\nfastify.decorate('util', function () { return this.label })\nfastify.decorate('label', 'L')\nfastify.get('/u', () => { const u = fastify.util; return { v: u() } })\n```\nGET /u arrive (module en mode strict). Que se passe-t-il ?",
    "options": [
      "500 : l'appel détaché perd this (undefined en mode strict), donc this.label lève une erreur",
      "{ v: 'L' } ; l'extraction préserve la liaison",
      "{ v: undefined }",
      "404 route introuvable"
    ],
    "correctIndex": 0,
    "explanation": "Fastify stocke les décorations non liées. Appelée comme fastify.util(), this serait l'instance, mais le const u extrait appelé nu n'a pas de récepteur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```js\nconst plugin = fp(async (instance) => {\n  if (!instance.hasDecorator('cfg')) instance.decorate('cfg', { mode: 'x' })\n  instance.get('/cfg', () => instance.cfg)\n})\nfastify.register(plugin)\nfastify.register(plugin)\nawait fastify.ready()\n```\nQue se passe-t-il au démarrage et sur GET /cfg ?",
    "options": [
      "ready() rejette une décoration en doublon au second chargement",
      "Seule la première route /cfg existe et donne 500",
      "Le démarrage avertit mais mode est undefined",
      "ready() se résout ; la garde fait réutiliser 'cfg' au second enregistrement, et /cfg envoie { mode: 'x' }"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator protège les plugins coopératifs contre le double enregistrement. Le second chargement trouve cfg présent et saute la redécoration au lieu de lever une erreur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```js\nfastify.decorate('answer', 42)\nfastify.get('/a', function (req, reply) { const a = this.answer; reply.send({ a }) })\n```\nGET /a arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "500 : this est indisponible dans les handlers",
      "{ a: 42 } : le this du handler fonction est l'instance portant la décoration",
      "{ a: undefined }",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers fonction simples sont appelés avec l'instance encapsulée comme this, donc les décorations thématiques sur l'instance sont directement lisibles.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ keepAliveTimeout: 10 })\napp.get('/ping', () => ({ ok: true }))\nawait app.listen({ port: 3000 })\n```\nUn client keep-alive envoie GET /ping, attend 100ms, puis renvoie GET /ping sur le même agent. Qu'arrive-t-il au socket ?",
    "options": [
      "Les deux requêtes réutilisent un socket (10 est ignoré pour les sockets)",
      "Le processus serveur sort après 10ms",
      "La seconde requête bloque",
      "Le socket inactif est fermé après ~10ms ; la seconde requête ouvre une connexion neuve"
    ],
    "correctIndex": 3,
    "explanation": "keepAliveTimeout borne le temps de rétention des sockets keep-alive inactifs. Un écart supérieur à 10ms le dépasse, donc le serveur ferme le socket inactif et le client se reconnecte.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ requestIdHeader: 'x-request-id' })\napp.get('/id', (req) => ({ id: req.id }))\n```\nUn client envoie GET /id avec l'en-tête x-request-id: trace-42. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ id: 1 } généré, en-tête ignoré sans genReqId",
      "{ id: 'trace-42' } : l'en-tête entrant est adopté comme identifiant de requête",
      "{ id: undefined }",
      "400 id généré manquant"
    ],
    "correctIndex": 1,
    "explanation": "requestIdHeader nomme l'en-tête entrant que Fastify réutilise comme request.id. La valeur adoptée coule aussi dans les lignes de journal de cette requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ logger: true, bodyLimit: 2048 })\napp.get('/cfg', () => ({ limit: app.initialConfig.bodyLimit, logger: app.initialConfig.logger }))\n```\nGET /cfg est injecté. Qu'est-ce qui est envoyé ?",
    "options": [
      "{ limit: 1048576, logger: undefined } valeurs par défaut seulement",
      "500 : initialConfig est interne",
      "{ limit: 2048, logger: true } depuis les options résolues gelées",
      "Un objet vide"
    ],
    "correctIndex": 2,
    "explanation": "initialConfig capture les options de fabrique effectives après fusion des valeurs par défaut. Vos valeurs explicites y apparaissent telles quelles pour inspection.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ trustProxy: 1 })\napp.get('/ip', (req) => ({ ip: req.ip }))\n```\nUn proxy de confiance ajoute : X-Forwarded-For: 198.51.100.9, 203.0.113.1 (falsifié à gauche, vrai client) arrive via ce proxy. Que vaut req.ip ?",
    "options": [
      "203.0.113.1 : en faisant confiance au seul saut le plus proche, l'adresse juste à sa gauche est le client",
      "198.51.100.9 : toujours l'entrée la plus à gauche",
      "L'adresse propre du proxy",
      "undefined sans liste CIDR"
    ],
    "correctIndex": 0,
    "explanation": "trustProxy: 1 ne fait confiance qu'au saut le plus proche, donc le client est l'entrée immédiatement à sa gauche. Les entrées falsifiées plus à gauche ne sont pas crues.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ bodyLimit: 16 })\napp.post('/small', (req) => ({ ok: true }))\napp.post('/big', { bodyLimit: 1000 }, (req) => ({ len: JSON.stringify(req.body).length }))\n```\nUn corps JSON de 100 octets est envoyé en POST à /big, puis le même corps en POST à /small. Que se passe-t-il (dans l'ordre) ?",
    "options": [
      "413 puis 200",
      "Les deux 413",
      "Les deux 200",
      "200 puis 413 : le bodyLimit de route remplace le défaut de fabrique uniquement pour /big"
    ],
    "correctIndex": 3,
    "explanation": "Les options de route se superposent aux options de fabrique. La limite relevée de /big admet le payload tandis que /small garde le plafond strict de 16 octets et le rejette.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "content-type-parsers"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ http2: true, https: { key, cert } })\nawait app.listen({ port: 443 })\n```\nUn client HTTP/1.1 en clair (sans ALPN/h2) se connecte et envoie 'GET / HTTP/1.1'. Que se passe-t-il ?",
    "options": [
      "Il est servi normalement en compatibilité HTTP/1.1",
      "Le handshake TLS échoue : ce socket ne parle que le HTTP/2 sécurisé, le clair est rejeté à la couche TLS",
      "Fastify dégrade automatiquement vers HTTP/1.1",
      "La requête reçoit un 404"
    ],
    "correctIndex": 1,
    "explanation": "http2 avec https crée un serveur h2 (HTTP/2 sécurisé). Les clients en clair ne peuvent pas terminer la négociation TLS requise sur ce port.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```js\nconst { createServer } = require('https')\nconst server = createServer(/* tls options */)\nconst app = Fastify({ serverFactory: (handler) => server })\napp.get('/', () => ({ ok: true }))\nawait app.listen({ port: 8443 })\n```\nOù est le serveur HTTP qui écoute réellement ?",
    "options": [
      "Un nouveau serveur que Fastify crée en interne, ignorant le résultat de la fabrique",
      "Le résultat de la fabrique est ignoré et un avertissement est journalisé",
      "Le serveur https exact renvoyé par la fabrique : Fastify attache son handler à votre serveur",
      "Seule la première requête utilise votre serveur"
    ],
    "correctIndex": 2,
    "explanation": "serverFactory remet à Fastify votre serveur pré-construit au lieu de lui laisser en construire un. Partager ou préconfigurer le socket est le cas d'usage pris en charge.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ forceCloseConnections: 'idle' })\nawait app.listen({ port: 0 })\n// a keep-alive client holds an idle socket open, no requests in flight\nawait app.close()\n```\nQue se passe-t-il ?",
    "options": [
      "close() se résout promptement : les sockets keep-alive inactifs sont fermés proactivement pendant que rien n'est en cours",
      "close() bloque jusqu'à la déconnexion autonome du client",
      "close() lève une erreur car des connexions sont ouvertes",
      "Le socket inactif est mis à niveau en websocket"
    ],
    "correctIndex": 0,
    "explanation": "La forme 'idle' termine les connexions keep-alive inactives pendant close pour que l'arrêt ne soit pas pris en otage par des sockets silencieux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "graceful-shutdown"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ connectionTimeout: 1000 })\nawait app.listen({ port: 3000 })\n```\nUn socket brut se connecte et n'envoie rien pendant 2 secondes. Que fait le serveur à ce socket ?",
    "options": [
      "Le garde ouvert indéfiniment (friendly pour slow-loris)",
      "Lui envoie une réponse JSON 408",
      "Plante avec une erreur non gérée",
      "Ferme le socket inactif après le délai d'inactivité au lieu de garder l'emplacement pour toujours"
    ],
    "correctIndex": 3,
    "explanation": "connectionTimeout transmet un délai d'inactivité au serveur Node. Les sockets qui ne produisent jamais de requête sont récoltés au lieu de s'accumuler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { level: 'warn', stream: { write: (s) => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info('hello'); req.log.warn('careful'); return { ok: true } })\nawait app.inject({ url: '/x' })\n```\nQuelles lignes de journal du handler atteignent le flux ?",
    "options": [
      "info et warn toutes les deux",
      "Uniquement la ligne warn ; info est sous le niveau configuré et filtré",
      "Aucune ; les flux personnalisés suppriment les journaux",
      "Uniquement info"
    ],
    "correctIndex": 1,
    "explanation": "La forme objet du logger transmet level/stream à pino. warn garde warn-et-plus, donc l'appel info est jeté avant écriture.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```js\nfastify.get('/weird', () => { throw Object.assign(new Error('odd'), { statusCode: 200 }) })\n```\nQuel statut le client reçoit-il ?",
    "options": [
      "200 avec le message d'erreur",
      "201",
      "400",
      "500 : un statusCode hors 4xx/5xx est jeté au profit de 500"
    ],
    "correctIndex": 3,
    "explanation": "Seuls les codes de statut de plage d'erreur sont honorés. Un 200 attaché à une erreur est ignoré et le 500 par défaut est envoyé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```js\nfastify.get('/exists', { errorHandler: (e, req, reply) => reply.code(418).send({ by: 'route' }) }, () => ({ ok: true }))\n```\nGET /does-not-exist arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "418 { by: 'route' }",
      "404 depuis le chemin not-found ; les handlers d'erreur de route ne voient jamais les routes sans correspondance",
      "500",
      "200 { ok: true }"
    ],
    "correctIndex": 1,
    "explanation": "Les handlers d'erreur au niveau route enveloppent uniquement le cycle de vie de cette route. Les chemins sans correspondance vont au handler not-found, un chemin complètement séparé.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```js\nfastify.setNotFoundHandler(() => { throw Object.assign(new Error('nf broke'), { statusCode: 502 }) })\nfastify.setErrorHandler((error, req, reply) => reply.code(error.statusCode).send({ handled: error.message }))\n```\nGET /nowhere arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "404 avec le message not-found",
      "Un blocage (erreur dans le handler not-found)",
      "502 { handled: 'nf broke' } depuis le handler d'erreur",
      "Forme par défaut 500"
    ],
    "correctIndex": 2,
    "explanation": "Les erreurs levées par le handler not-found entrent dans la gestion d'erreurs normale. Le handler d'erreur du périmètre formate le 502.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```js\nfastify.get('/login', () => { throw Object.assign(new Error('auth required'), { statusCode: 401, headers: { 'www-authenticate': 'Bearer' } }) })\nconst res = await app.inject({ url: '/login' })\n```\nQue porte res ?",
    "options": [
      "401 et www-authenticate: Bearer copié depuis error.headers par le handler par défaut",
      "401 sans en-tête www-authenticate",
      "401 avec l'objet headers dans le corps",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "Le handler d'erreur par défaut applique error.headers à la réponse. C'est ainsi que les erreurs levées portent des en-têtes de défi comme WWW-Authenticate.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```js\nfastify.get('/down', async () => { await Promise.reject(Object.assign(new Error('upstream down'), { statusCode: 503 })) })\n```\nQue reçoit le client ?",
    "options": [
      "Une requête bloquée (les rejets ne sont pas des throws)",
      "200 vide",
      "400",
      "503 avec le message 'upstream down' : les rejets entrent dans le même chemin d'erreur que les throws"
    ],
    "correctIndex": 3,
    "explanation": "Async/await unifie rejet et throw : Fastify livre les deux au handler d'erreur avec le statusCode de l'erreur honoré.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler((error, req, reply) => {\n  if (error.code === 'FST_ERR_VALIDATION') return reply.send(error)\n  return reply.code(500).send({ custom: true })\n})\n// POST /v with a body schema requiring name; client sends {}\n```\nQue reçoit le client ?",
    "options": [
      "{ custom: true } 500",
      "Le formatage de validation par défaut (400 avec détail de validation), car reply.send(error) délègue en retour",
      "Un 200 vide",
      "Une erreur de boucle levée"
    ],
    "correctIndex": 1,
    "explanation": "reply.send(error) depuis l'intérieur d'un handler personnalisé rentre dans la sérialisation d'erreur par défaut, en préservant les champs de validation et le statut 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```js\nfastify.setNotFoundHandler({\n  preHandler: (req, reply, done) => { if (!req.headers.authorization) reply.code(401).send({ error: 'auth' }); else done() }\n}, (req, reply) => reply.code(404).send({ error: 'missing' }))\n```\nGET /nowhere sans Authorization arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "404 { error: 'missing' }",
      "500",
      "401 { error: 'auth' } : le preHandler not-found s'exécute avant le handler 404",
      "401 puis 404 concaténés"
    ],
    "correctIndex": 2,
    "explanation": "La forme objet d'options de setNotFoundHandler attache des preHandlers aussi aux routes sans correspondance. L'authentification garde donc même les chemins qui n'existent pas.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler((e, req, reply) => reply.code(500).send({ scope: 'root' }))\nfastify.register(async (instance) => {\n  instance.setErrorHandler((e, req, reply) => reply.code(e.statusCode || 500).send({ scope: 'plugin' }))\n  instance.get('/fail', () => { throw Object.assign(new Error('no'), { statusCode: 403 }) })\n})\n```\nGET /fail arrive. Qu'est-ce qui est envoyé ?",
    "options": [
      "403 { scope: 'plugin' } : le handler d'erreur englobant le plus proche l'emporte",
      "500 { scope: 'root' }",
      "Les deux handlers s'exécutent, plugin puis root",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "La gestion d'erreurs suit l'encapsulation : le périmètre le plus proche avec un handler formate l'erreur. Le handler du plugin voit le 403 de sa route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler(async (error, req, reply) => {\n  const ref = await lookupRef(error.code)\n  reply.code(500).send({ ref })\n})\nfastify.get('/x', () => { throw Object.assign(new Error('z'), { code: 'E_Z' }) })\n```\nGET /x arrive et lookupRef se résout en 'R1'. Qu'est-ce qui est envoyé ?",
    "options": [
      "500 immédiat avec l'erreur brute (handlers async non pris en charge)",
      "Un blocage : les handlers d'erreur ne peuvent pas attendre",
      "404",
      "500 { ref: 'R1' } après la recherche attendue"
    ],
    "correctIndex": 3,
    "explanation": "Les handlers d'erreur peuvent être des fonctions async. Fastify les attend comme les handlers, donc l'enrichissement avant de répondre fonctionne tel quel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```js\nfastify.addHook('onReady', () => { throw new Error('cache cold') })\nawait fastify.listen({ port: 3000 }).catch(e => console.log('listen failed:', e.message))\n```\nQu'est-ce qui s'affiche, et le serveur sert-il ?",
    "options": [
      "Le serveur sert ; l'erreur onReady devient un 500 à la première requête",
      "'listen failed: cache cold' et aucun service : les échecs de hooks applicatifs avortent le démarrage",
      "Rien ne s'affiche ; l'erreur est avalée",
      "Le port s'ouvre mais les routes donnent 404"
    ],
    "correctIndex": 1,
    "explanation": "onReady s'exécute hors de toute requête, donc son throw ne peut pas devenir une réponse HTTP. listen() rejette et le processus doit sortir plutôt que servir à moitié prêt.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: (s) => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info({ userId: 9 }, 'login'); return { ok: true } })\nawait app.inject({ url: '/x' })\nconst parsed = lines.map(l => JSON.parse(l))\n```\nQue contient parsed pour la ligne login ?",
    "options": [
      "Du texte simple, JSON.parse lève une erreur",
      "Uniquement la chaîne 'login'",
      "Aucune ligne login ; les journaux du handler sont jetés",
      "Un objet avec level, msg 'login', userId 9 et reqId : un objet JSON par ligne"
    ],
    "correctIndex": 3,
    "explanation": "La sortie pino par défaut est du NDJSON : chaque ligne est un objet JSON autonome portant les liaisons plus les champs journalisés. Les pipelines analysent chaque ligne indépendamment.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ logger: true })\nconst bootLog = app.log.child({ component: 'bootstrap' })\nbootLog.info('warming caches')\n```\nQue contient la ligne émise outre level/msg ?",
    "options": [
      "Uniquement le message",
      "component: 'bootstrap' lié sur chaque ligne de cet enfant",
      "Un reqId issu d'une requête",
      "Le chemin de la route"
    ],
    "correctIndex": 1,
    "explanation": "child() dérive un logger pino avec des liaisons permanentes. Le code de démarrage/arrière-plan utilise fastify.log.child(...) puisqu'aucun logger de requête n'existe encore.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { level: 'warn', stream: { write: s => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info('details'); req.log.warn('heads up'); return {} })\nawait app.inject({ url: '/x' })\n```\nLesquelles des deux lignes du handler figurent dans `lines` ?",
    "options": [
      "Les deux lignes",
      "Uniquement 'details'",
      "Uniquement 'heads up' ; info est filtré sous warn",
      "Aucune ; les flux personnalisés ne reçoivent rien"
    ],
    "correctIndex": 2,
    "explanation": "Le filtrage par niveau se fait à l'émission dans pino. Avec level warn, les appels info sont jetés avant écriture tandis que warn passe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```js\nconst { createWriteStream } = require('fs')\nconst app = Fastify({ logger: { stream: createWriteStream('/tmp/app.log', { flags: 'a' }) } })\n```\nQui ouvre/fait tourner /tmp/app.log dans cette configuration ?",
    "options": [
      "L'application/la plateforme : Fastify écrit juste des lignes dans le flux donné ; la rotation est externe",
      "Fastify le fait tourner quotidiennement lui-même",
      "pino-pretty",
      "Personne : le flux est ignoré"
    ],
    "correctIndex": 0,
    "explanation": "Fastify/pino écrivent dans le flux que vous fournissez et ne possèdent aucun cycle de vie de fichier. La rotation et la rétention appartiennent à la plateforme (logrotate, agents) autour de ce flux.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: s => lines.push(JSON.parse(s)) } } })\napp.get('/x', (req) => { req.log.error({ err: new Error('io failed') }, 'write failed'); return {} })\nawait app.inject({ url: '/x' })\n```\nQuelle forme a le champ err de la ligne d'erreur ?",
    "options": [
      "err: 'io failed' chaîne seulement",
      "err entièrement absent",
      "err: {} vide",
      "err: { type, message, stack } depuis le sérialiseur d'erreur par défaut de pino"
    ],
    "correctIndex": 3,
    "explanation": "Le sérialiseur err standard de pino développe les objets Error en type/message/stack. Journaliser { err } capture donc une structure d'échec recherchable.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ requestIdHeader: 'x-request-id', logger: { stream: { write: s => lines.push(JSON.parse(s)) } } })\napp.get('/x', (req) => { req.log.info('inside'); return {} })\nawait app.inject({ url: '/x', headers: { 'x-request-id': 'trace-7' } })\n```\nQuel reqId les lignes de journal du handler portent-elles ?",
    "options": [
      "Un nombre auto-incrémenté sans rapport avec l'en-tête",
      "'trace-7' adopté depuis l'en-tête entrant sur chaque ligne de cette requête",
      "undefined",
      "Uniquement la ligne de requête entrante, pas les lignes du handler"
    ],
    "correctIndex": 1,
    "explanation": "Avec requestIdHeader défini, la valeur entrante devient request.id, et le logger enfant par requête la lie dans chaque ligne de cette requête.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```js\napp.get('/t', (req) => { req.log.child({ tenant: 'acme' }).info('queried'); return {} })\n```\nQuels champs la ligne 'queried' porte-t-elle (outre level/msg/reqId) ?",
    "options": [
      "Rien de plus ; child() ne fait que renommer le logger",
      "tenant: 'acme' plus un nouveau reqId par enfant",
      "tenant: 'acme' depuis la liaison de l'enfant",
      "Uniquement le texte du message"
    ],
    "correctIndex": 2,
    "explanation": "child() sur le logger de requête tamponne des liaisons supplémentaires sur les loggers dérivés. Le code du handler peut faire circuler cet enfant pour garder le contexte tenant sur ses lignes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: s => lines.push(s) } } })\napp.get('/loud', (req) => { req.log.info('loud'); return {} })\napp.get('/quiet', { logLevel: 'silent' }, (req) => { req.log.info('quiet'); return {} })\nawait app.inject({ url: '/loud' }); lines.length = 0\nawait app.inject({ url: '/quiet' })\n```\nCombien de lignes la requête /quiet produit-elle au total ?",
    "options": [
      "Zéro ligne : le niveau silent de la route fait taire journaux automatiques et du handler pour cette requête",
      "Les lignes habituelles entrante+terminée, info du handler seul supprimé",
      "Exactement une ligne d'erreur",
      "Deux lignes (entrante seulement)"
    ],
    "correctIndex": 0,
    "explanation": "Le logger enfant de requête hérite du logLevel de la route, donc silent supprime les lignes automatiques entrante/terminée ainsi que les appels du handler pour cette route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```js\nconst fakeLogger = { info() {}, warn() {}, error() {} } // no child()\nconst app = Fastify({ loggerInstance: fakeLogger })\napp.get('/x', () => ({ ok: true }))\nawait app.inject({ url: '/x' })\n```\nQu'est-ce qui casse (sans try/catch nulle part) ?",
    "options": [
      "Rien ; Fastify n'appelle que info/warn/error",
      "Le démarrage rejette avec une erreur de type uniquement en TS",
      "Les journaux retombent automatiquement sur console",
      "La gestion de requête échoue car Fastify appelle logger.child() pour construire le logger par requête et il manque"
    ],
    "correctIndex": 3,
    "explanation": "Un loggerInstance personnalisé doit implémenter la surface pino y compris child(). Fastify dérive les loggers par requête via lui, donc un objet squelettique casse la journalisation des requêtes à l'exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```js\n// logger configured with a pino-pretty transport (development obviousness)\napp.get('/x', (req) => { req.log.info('hi'); return {} })\n// a log shipper does JSON.parse on every captured line\n```\nQue rencontre l'expéditeur sur la ligne 'hi' ?",
    "options": [
      "Un objet JSON propre",
      "Une SyntaxError : les lignes pretty sont du texte humain, pas du NDJSON, donc les analyseurs stricts s'étranglent dans les pipelines de production",
      "Une ligne vide silencieusement sautée",
      "La ligne est jetée par pino avant écriture"
    ],
    "correctIndex": 1,
    "explanation": "Le pretty-printing échange le NDJSON analysable par machine contre du texte humain. Le garder hors de la production protège les pipelines de journaux qui font JSON.parse sur chaque ligne.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```js\napp.get('/ip', (req) => ({ ip: req.ip }))\nconst res = await app.inject({ url: '/ip', remoteAddress: '203.0.113.55' })\n```\nQue contient res.json() ?",
    "options": [
      "{ ip: '127.0.0.1' } toujours sous inject",
      "{ ip: undefined }",
      "404",
      "{ ip: '203.0.113.55' } depuis l'adresse distante simulée"
    ],
    "correctIndex": 3,
    "explanation": "L'option remoteAddress de light-my-request devient l'adresse du faux socket derrière request.ip. La logique basée sur l'IP est donc testable sans vrais sockets.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```js\nlet pool\napp.register(async (instance) => {\n  pool = fakePool()\n  instance.addHook('onClose', async () => pool.close())\n  instance.get('/q', () => pool.query())\n})\nawait app.close()\nconst res = await app.inject({ url: '/q' })\n```\nLe handler appelle le pool fermé. Qu'observe le test ?",
    "options": [
      "200 : inject ignore close()",
      "500 depuis l'échec du handler sur le pool fermé ; inject dispatche mais ne ressuscite pas les ressources fermées",
      "404 après close",
      "app se rouvre automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "inject contourne l'écoute, pas l'état du cycle de vie. onClose s'est déjà exécuté, donc les handlers utilisant des ressources fermées échouent exactement comme en production après l'arrêt.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```js\napp.get('/hosted', { constraints: { host: 'api.example.com' } }, () => ({ hosted: true }))\nconst a = await app.inject({ url: '/hosted', headers: { host: 'api.example.com' } })\nconst b = await app.inject({ url: '/hosted', headers: { host: 'other.example.com' } })\n```\nQue valent a.statusCode et b.statusCode ?",
    "options": [
      "200 et 200",
      "404 et 200 (inversé)",
      "200 et 404 : les contraintes d'hôte lisent l'en-tête Host injecté",
      "Les deux 500"
    ],
    "correctIndex": 2,
    "explanation": "Le routage par hôte consomme l'en-tête Host, qu'inject peut définir librement. Aucun DNS ni socket n'est nécessaire pour exercer l'appariement de contraintes.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "routing"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```js\napp.get('/obj', (req, reply) => reply.header('x-custom', 'v1').send({ id: 1 }))\nconst res = await app.inject({ url: '/obj' })\n```\nQuelle assertion lit l'en-tête personnalisé ?",
    "options": [
      "res.headers['x-custom'] === 'v1'",
      "res.body['x-custom']",
      "res.request.headers['x-custom']",
      "Les en-têtes ne sont pas exposés par les réponses inject"
    ],
    "correctIndex": 0,
    "explanation": "Les réponses inject exposent les en-têtes en minuscules comme un objet simple aux côtés du statut et du payload. res.headers['x-custom'] est le point d'assertion.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```js\nlet ready = 0, listened = 0\napp.addHook('onReady', () => { ready++ })\napp.addHook('onListen', () => { listened++ })\nawait app.inject({ url: '/x' })\nconsole.log(ready, listened)\n```\nQu'est-ce qui s'affiche ?",
    "options": [
      "1 1",
      "0 0",
      "0 1",
      "1 0 : inject déclenche ready() implicitement mais n'écoute jamais"
    ],
    "correctIndex": 3,
    "explanation": "inject effectue l'étape ready pour vous tout en sautant entièrement la liaison de socket. onReady se déclenche ; onListen (qui exige un vrai port d'écoute) non.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```js\napp.get('/items', (req) => ({ method: req.method }))\nconst res = await app.inject({ url: '/items' })\n```\nQuelle méthode le handler voit-il, et quel statut revient-il ?",
    "options": [
      "POST par défaut, 404",
      "GET par défaut, 200 avec { method: 'GET' }",
      "PUT par défaut, 405",
      "Méthode undefined, 500"
    ],
    "correctIndex": 1,
    "explanation": "inject({ url }) sans méthode vaut par défaut GET, conformément aux attentes de raccourci HTTP. La route répond normalement.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```js\napp.get('/s', (req) => ({ q: req.query.q, n: req.query.n }))\nconst a = await app.inject({ url: '/s?q=x&n=2' })\nconst b = await app.inject({ url: '/s', querystring: { q: 'x', n: 2 } })\n```\nQue observent les handlers de a et b ?",
    "options": [
      "a voit des valeurs, b voit l'objet d'option brut non analysé",
      "Les deux 400 : deux orthographes de requête en conflit",
      "Les deux handlers voient { q: 'x', n: '2' } : url et option querystring convergent après analyse",
      "b échoue, les options inject ne peuvent pas ajouter de requêtes"
    ],
    "correctIndex": 2,
    "explanation": "light-my-request fusionne l'option querystring dans l'URL de requête avant le dispatch. Les deux orthographes atteignent request.query à l'identique (valeurs comme chaînes).",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```js\napp.decorate('counter', 0)\napp.get('/inc', function (req, reply) { this.counter++; reply.send({ n: this.counter }) })\nconst [r1, r2] = await Promise.all([app.inject({ url: '/inc' }), app.inject({ url: '/inc' })])\n```\nQue valent r1.json().n et r2.json().n (comme ensemble) ?",
    "options": [
      "{1, 2} : les deux requêtes simulées partagent la même décoration d'instance",
      "{1, 1} : chaque inject reçoit une copie d'application neuve",
      "{0, 0}",
      "L'un rejette, les compteurs ne peuvent pas être partagés"
    ],
    "correctIndex": 0,
    "explanation": "Les inject parallèles dispatchent concurremment sur l'unique instance d'application. L'état mutable décoré est partagé entre eux, exactement comme des requêtes réelles concurrentes.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "decorators"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```js\n// app configured with a mismatched/expired TLS certificate for its https listener\nconst res = await app.inject({ url: '/secure' })\nconsole.log(res.statusCode) // 200, route works\n```\nQue ne prouve PAS ce résultat inject() vert ?",
    "options": [
      "Que le routage fonctionne",
      "Que les hooks tournent",
      "Que la validation fonctionne",
      "Que les vrais clients TLS peuvent faire le handshake : inject n'effectue jamais de cryptographie, donc les mauvais certificats passent silencieusement jusqu'à un vrai test de socket"
    ],
    "correctIndex": 3,
    "explanation": "inject simule les requêtes en processus sans pile TLS impliquée. La validité du certificat exige au moins un vrai test de fumée listen()+client.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "deployment"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```js\nlet cleaned = false\napp.addHook('onClose', async () => { cleaned = true })\n// ... inject assertions done ...\nafterAll(async () => { await app.close() })\n// later assertion outside the suite:\nconsole.log(cleaned)\n```\nQu'est-ce qui s'affiche après le démantèlement de la suite ?",
    "options": [
      "false : les applications basées sur inject n'ont jamais besoin de close()",
      "true : close() dans le démantèlement a exécuté le hook onClose de façon déterministe",
      "Le processus bloque avant l'affichage",
      "Une erreur : close après inject est illégal"
    ],
    "correctIndex": 1,
    "explanation": "Même sans listen(), app.close() exécute les hooks de nettoyage du cycle de vie. L'appeler dans afterAll rend la démolition des ressources déterministe entre fichiers de test.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```js\nawait fastify.register(websocket)\nfastify.get('/chat/*', { websocket: true }, (socket, req) => socket.send(req.params['*']))\n```\nUn client ws se connecte à /chat/room-1. Que reçoit-il ?",
    "options": [
      "Un échec de handshake 404 ; les routes ws génériques ne sont pas prises en charge",
      "Hello toujours",
      "L'URL complète /chat/room-1",
      "room-1 : la route générique a mis à niveau et params['*'] nomme la salle"
    ],
    "correctIndex": 3,
    "explanation": "Avec la prise en charge générique du plugin websocket, la route globale met à niveau et le handler reçoit toujours les params de requête. params['*'] est le suffixe de salle après /chat/.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```js\nawait fastify.register(websocket, {\n  preClose: async (done) => { broadcast('server shutting down'); await sleep(500); done() }\n})\nawait fastify.close()\n```\nQu'observe un client connecté, avant la fermeture du socket ?",
    "options": [
      "Une coupure TCP abrupte sans avertissement",
      "Le texte 'server shutting down' suivi d'une fermeture normale, car preClose s'est exécuté avant la terminaison",
      "Une trame HTTP 503",
      "Rien ; preClose ne s'exécute qu'à listen"
    ],
    "correctIndex": 1,
    "explanation": "L'option preClose du plugin est invoquée avant la démolition des sockets pendant close(). Diffuser là donne aux clients une fenêtre d'avertissement gracieuse.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```js\nfastify.get('/plain', () => ({ ok: true }))\nconst ws = new WebSocket('ws://localhost:3000/plain')\nws.on('error', (e) => console.log('ws error'))\n```\nQu'est-ce qui est journalisé ?",
    "options": [
      "Rien ; la mise à niveau réussit sur toute route GET",
      "'open' avec un message",
      "'ws error' : la réponse HTTP 200 ordinaire échoue au handshake de mise à niveau",
      "Le client reçoit { ok: true } comme trame"
    ],
    "correctIndex": 2,
    "explanation": "Seules les routes websocket: true effectuent la mise à niveau 101. Une réponse JSON normale rompt le contrat du handshake, remontant comme un événement d'erreur côté client.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```js\nfastify.get('/bin', { websocket: true }, (socket) => {\n  socket.on('message', (data) => socket.send(JSON.stringify({ len: data.length, first: data[0] })))\n})\n```\nUn client envoie une trame binaire avec les octets [0x41, 0x42, 0x43]. Que reçoit-il ?",
    "options": [
      "{ len: 3, first: 65 } : les données de message arrivent comme un Buffer des octets de la trame",
      "{ len: 'ABC', first: 'A' } chaînes",
      "Une erreur : les trames binaires exigent un plugin",
      "Rien ; le binaire est jeté"
    ],
    "correctIndex": 0,
    "explanation": "ws livre les payloads de trame comme des Buffers, texte ou binaire, dans le code de handler normal. Indexer data[0] donne donc la valeur du premier octet 65.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```js\nfastify.get('/bye', { websocket: true }, (socket) => { socket.send('hi'); socket.close() })\n```\nL'événement 'close' du client rapporte quel code ?",
    "options": [
      "1006 fermeture anormale",
      "1011 erreur serveur",
      "1003 données non prises en charge",
      "1000 fermeture normale, la valeur par défaut de socket.close() nu"
    ],
    "correctIndex": 3,
    "explanation": "socket.close() sans arguments envoie une trame de fermeture normale (1000). L'événement close du pair rapporte donc le code 1000.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```js\nconst clients = new Set()\nfastify.get('/feed', { websocket: true }, (socket) => {\n  clients.add(socket)\n  socket.on('close', () => clients.delete(socket))\n})\n```\nAprès la déconnexion normale de l'unique client, que vaut clients.size ?",
    "options": [
      "1 : les sockets fermés persistent jusqu'au GC",
      "0 : le handler close a retiré le socket du Set de suivi",
      "Il lève une erreur sur delete du socket fermé",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "L'événement 'close' est le déclencheur de nettoyage pour les Sets de suivi. Supprimer là empêche les diffusions d'écrire dans des sockets morts.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```js\nfastify.get('/fragile', { websocket: true }, (socket) => { throw new Error('setup failed') })\n```\nUn client termine la mise à niveau vers /fragile. Qu'arrive-t-il à sa connexion ?",
    "options": [
      "Elle reste ouverte sans handler attaché",
      "Le client reçoit automatiquement une trame texte 500 JSON",
      "La gestion d'erreurs websocket du plugin ferme le socket terminé ; aucun 500 HTTP n'est possible après la mise à niveau",
      "Fastify redémarre le handler en boucle"
    ],
    "correctIndex": 2,
    "explanation": "Une fois mis à niveau, il n'y a plus de réponse HTTP à remodeler. Les erreurs dans le handler ws vont à la gestion d'erreurs du plugin, qui termine ce socket.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "error-handling"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```js\nfunction broadcast(msg) {\n  for (const s of clients) if (s.bufferedAmount < 65536) s.send(msg)\n}\n```\nUn client très lent a bufferedAmount 200000. Que fait broadcast avec lui ?",
    "options": [
      "Le saute ce tour-ci, en utilisant bufferedAmount comme signal de contre-pression",
      "Envoie quand même, en mettant plus d'octets en file",
      "Le termine immédiatement",
      "Lève une erreur et avorte toute la diffusion"
    ],
    "correctIndex": 0,
    "explanation": "bufferedAmount est la profondeur de file sortante de ws. Conditionner les envois dessus est la façon standard d'éviter un tamponnement sans borne derrière des consommateurs lents.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```js\nconst timer = setInterval(() => socket.ping(), 30000)\nsocket.on('pong', () => socket._alive = true)\n// each tick before pinging: if (!socket._alive) return socket.terminate(); socket._alive = false\n```\nUn client disparaît (câble réseau tiré) et ne pong jamais. Que se passe-t-il finalement ?",
    "options": [
      "Le socket fuit ouvert pour toujours ; rien ne le détecte",
      "Le client reçoit immédiatement une trame de fermeture",
      "Fastify ferme tous les sockets en cas d'inactivité",
      "La vérification de battement termine le socket mort après une fenêtre pong manquée"
    ],
    "correctIndex": 3,
    "explanation": "Les connexions semi-ouvertes sont invisibles à TCP jusqu'à l'échec des écritures. Les battements ping/pong avec une règle de terminaison sur silence sont la façon dont les serveurs les récoltent.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```js\nfastify.get('/raw', { websocket: true }, (socket) => { socket.send(Buffer.from([0xde, 0xad])) })\n```\nUn client ws reçoit le message. Quels en sont les octets ?",
    "options": [
      "Le texte 'Þ­' décodé en UTF-8",
      "Le payload de trame binaire [0xde, 0xad] livré comme Buffer au handler client",
      "Une erreur JSON",
      "Rien ; les serveurs ne peuvent pas envoyer de Buffers"
    ],
    "correctIndex": 1,
    "explanation": "Envoyer un Buffer produit une trame binaire. Le client ws récepteur obtient les octets exacts comme données Buffer, pas des caractères décodés en texte.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nfastify.get<{ Reply: { ok: boolean } }>('/x', (req, reply) => reply.send({ ok: 'yes' }))\n```\nQue rapporte tsc ?",
    "options": [
      "Aucune erreur ; Reply est ignoré à la compilation",
      "500 à l'exécution seulement",
      "Il convertit en booléen",
      "Erreur de type : string n'est pas assignable au payload booléen déclaré"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques Reply explicites typent le payload de send(). Une chaîne là où un booléen est déclaré échoue à la compilation même si la sérialisation à l'exécution est pilotée par le schéma.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\ntype App = FastifyInstance<Server, Request, Reply, MyLogger>\nconst app: App = Fastify()\n```\nUn développeur écrit plutôt FastifyInstance<Logger = MyLogger> en espérant ne définir que Logger. Que dit tsc ?",
    "options": [
      "Accepté : les génériques peuvent être nommés",
      "Erreur : les paramètres de type sont positionnels ; il n'y a pas de syntaxe de générique nommé, donc les emplacements précédents doivent être fournis",
      "Accepté avec les valeurs par défaut remplies",
      "Erreur à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les génériques TypeScript se remplissent positionnellement sans arguments nommés. Atteindre le quatrième emplacement exige d'épeler les trois premiers (ou d'aliaser une instanciation pré-construite).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\ndeclare module 'fastify' {\n  interface FastifyInstance { metrics(): Metrics }\n}\n// plugin: instance.decorate('metrics', () => collect())\napp.get('/m', function (req, reply) { reply.send({ at: this.metrics().at }) })\n```\nComme quoi this.metrics() est-il typé dans le handler ?",
    "options": [
      "any (l'augmentation est ignorée dans les handlers)",
      "Une erreur : les méthodes ne peuvent pas être augmentées",
      "Metrics, via l'interface FastifyInstance fusionnée",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "La fusion d'interfaces ajoute la signature metrics() à FastifyInstance partout, y compris le handler typé par this. La décoration et ses sites d'appel partagent un contrat déclaré unique.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\n// types/fastify-augment.d.ts exists in the repo but tsconfig include excludes it,\n// and no source file imports it. Handler reads fastify.db typed via that augmentation.\n```\nQue rapporte tsc à l'accès fastify.db ?",
    "options": [
      "La propriété 'db' n'existe pas : le fichier d'augmentation est hors du programme, donc il n'a jamais fusionné",
      "Rien ; les fichiers .d.ts fusionnent toujours",
      "Une erreur à l'exécution",
      "db devient any silencieusement en mode strict"
    ],
    "correctIndex": 0,
    "explanation": "L'augmentation de module ne fusionne que pour les fichiers inclus dans la compilation. Un .d.ts exclu et non référencé est une cause classique d'erreurs fantômes 'property does not exist'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nimport type { Http2Server, Http2ServerRequest, Http2ServerResponse } from 'node:http2'\nconst app: FastifyInstance<Http2Server, Http2ServerRequest, Http2ServerResponse> = Fastify({ http2: true })\napp.get('/', (req) => ({ url: req.raw.url }))\n```\nQuel est le type de req.raw dans le handler ?",
    "options": [
      "http.ServerRequest (types HTTP/1 simples)",
      "any",
      "Erreur de compilation : les types compat http2 ne sont pas pris en charge",
      "Http2ServerRequest via l'emplacement générique Request"
    ],
    "correctIndex": 3,
    "explanation": "Les deuxième et troisième génériques de FastifyInstance sont les types de requête/réponse bruts. Fournir les types compat http2 rend req.raw/reply.raw correctement typés.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nfastify.post('/p', (req, reply) => reply.send({ title: req.body.title }))\n```\nNi génériques ni fournisseur. Que fait tsc avec req.body.title ?",
    "options": [
      "Infère { title: string } depuis l'usage",
      "Erreur : req.body vaut unknown, l'accès aux propriétés exige un affinage ou un générique Body explicite",
      "Compile avec title: any partout",
      "Lève une erreur à l'exécution à la place"
    ],
    "correctIndex": 1,
    "explanation": "Sans générique Body ni fournisseur de schémas, il n'y a pas de forme de corps déclarée, donc Fastify type prudemment body comme unknown. L'accès typé doit venir des génériques.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nconst plugin: FastifyPluginAsync = async (instance, opts) => { instance.get('/x', () => opts.prefix) }\n```\nAucun générique Options n'est fourni nulle part. Que rapporte tsc pour opts.prefix ?",
    "options": [
      "Compile ; opts vaut any",
      "opts vaut string | undefined silencieusement",
      "La propriété 'prefix' n'existe pas sur le type d'options vide par défaut",
      "undefined à l'exécution est une erreur de type"
    ],
    "correctIndex": 2,
    "explanation": "Les génériques de plugin mettent par défaut Options à un type d'enregistrement vide. Accéder à des options non déclarées est une erreur de compilation tant que l'enregistrant ne fournit pas un vrai type Options.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nfastify.post<{ Body: { count: number } }>('/n', (req) => ({ got: req.body.count }))\n// no schema declared on the route\nconst res = await app.inject({ method: 'POST', url: '/n', payload: { count: 'three' } })\n```\nQue reçoit le handler à l'exécution ?",
    "options": [
      "{ got: 'three' } : le payload chaîne passe à l'exécution ; les génériques ont typé count comme number mais ne l'ont jamais validé",
      "400 : les génériques valident le corps",
      "Le serveur convertit 'three' en NaN",
      "Compilation seulement : inject ne s'exécute jamais"
    ],
    "correctIndex": 0,
    "explanation": "Les RouteGenerics vivent uniquement à la compilation. Sans schéma sur la route, rien ne valide le corps, donc la chaîne mal typée atteint le handler dont les types prétendaient number.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "schemas-and-validation"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nfastify.get<{ Headers: { 'x-token': string } }>('/h', (req) => ({ token: req.headers['x-token'] }))\n```\nComme quoi req.headers['x-token'] est-il typé ?",
    "options": [
      "any",
      "string | undefined forcé par le routeur",
      "Une erreur de compilation : Headers n'est pas un champ de RouteGeneric",
      "string, depuis le membre Headers de RouteGeneric"
    ],
    "correctIndex": 3,
    "explanation": "RouteGeneric.Headers coule dans le type des en-têtes de la requête pour cette route. Les en-têtes déclarés deviennent des accès chaîne vérifiés dans le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconst app: FastifyInstance<Server, Request, Reply, MyLogger> = Fastify({ loggerInstance: myLogger })\n```\nQue doit satisfaire MyLogger pour que cela compile ?",
    "options": [
      "Être exactement des instances de la classe pino.Logger",
      "Implémenter structurellement FastifyBaseLogger (la surface level/child appelée par Fastify)",
      "Étendre http.Server",
      "Rien ; les génériques de logger ne sont pas vérifiés"
    ],
    "correctIndex": 1,
    "explanation": "FastifyBaseLogger est le contrat structurel minimal que le framework appelle (niveaux plus child). Tout logger qui le satisfait, pino ou autre, passe la vérification de type comme Logger d'instance.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "logging"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```ts\nconst app = Fastify().withTypeProvider<ZodTypeProvider>()\napp.post('/n', { schema: { body: z.object({ count: z.number() }) } }, (req) => ({ got: req.body.count }))\n// NOTE: no Zod validator/serializer compilers were installed\nconst res = await app.inject({ method: 'POST', url: '/n', payload: { count: 'three' } })\n```\nQue reçoit le client ?",
    "options": [
      "400 erreur de validation Zod",
      "Le démarrage rejette le schéma Zod",
      "500 depuis Ajv sur un schéma Zod",
      "200 { got: 'three' } : les types prétendent number, mais sans compilateurs runtime rien ne valide le schéma Zod"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider est uniquement au niveau des types. Sans les compilateurs runtime correspondants installés, le chemin JSON-schema par défaut ne peut pas imposer un schéma Zod, donc le payload mal typé atteint le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```ts\n// root app has NO provider. Inside a plugin:\ninstance.register(async (child) => {\n  const scoped = child.withTypeProvider<JsonSchemaToTsProvider>()\n  scoped.get('/in', { schema: { querystring: { q: { type: 'string' } } as const } }, (req) => ({ q: req.query.q }))\n})\n```\nDans /in, req.query.q a quel type, et qu'obtiennent les routes enregistrées sur l'instance racine ?",
    "options": [
      "Les deux inférés ; les fournisseurs sont globaux",
      "string dans /in via le fournisseur limité au périmètre ; les routes racine gardent la vue par défaut non typée",
      "Les deux non typées : les fournisseurs limités ne survivent pas à l'encapsulation",
      "Les routes racine gagnent rétroactivement l'inférence"
    ],
    "correctIndex": 1,
    "explanation": "Le fournisseur voyage sur la vue d'instance à travers l'encapsulation. Les routes enregistrées via la vue limitée infèrent les types de schéma ; les propres routes du parent sont inchangées.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "encapsulation"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```ts\n// schema-driven provider installed; response schemas: 200 -> { id: number }, 201 -> { id: number, location: string }\napp.post('/make', schema, (req, reply) => reply.code(201).send({ id: 1 }))\n```\nQue rapporte tsc ?",
    "options": [
      "Aucune erreur ; les champs manquants sont réservés à l'exécution",
      "Il infère le schéma 200 pour tous les envois",
      "Erreur de type : le payload 201 manque le champ requis location selon le schéma de réponse 201",
      "500 à l'exécution à la place"
    ],
    "correctIndex": 2,
    "explanation": "Les fournisseurs pilotés par schéma dérivent les types de reply par statut. Envoyer un payload 201 est vérifié par rapport à la forme inférée du schéma 201 à la compilation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```ts\nconst plugin: FastifyPluginAsync<Server, IncomingMessage, ServerResponse, FastifyBaseLogger, ZodTypeProvider> =\n  async (instance) => { instance.post('/p', { schema }, (req) => req.body) }\n```\nPourquoi enfiler ZodTypeProvider dans le type du plugin ?",
    "options": [
      "Pour que les routes du plugin gardent l'inférence de schéma Zod au lieu de retomber sur des corps unknown",
      "Les plugins ne peuvent pas porter de fournisseurs",
      "Il change l'ordre de chargement des plugins",
      "Il installe les compilateurs Zod à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Les génériques de plugin reflètent les génériques d'instance, TypeProvider inclus. L'y enfiler préserve l'inférence pilotée par schéma pour les routes enregistrées dans le plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```ts\n// Zod provider + compilers installed. Body schema: z.object({ qty: z.string().transform(Number) })\napp.post('/order', { schema: { body } }, (req) => ({ qtyType: typeof req.body.qty, qty: req.body.qty }))\n```\nUn POST envoie { \"qty\": \"42\" }. Qu'est-ce qui est renvoyé ?",
    "options": [
      "{ qtyType: 'string', qty: '42' }",
      "400 : la chaîne échoue à la validation number",
      "500 depuis le transformateur",
      "{ qtyType: 'number', qty: 42 } : le fournisseur type la sortie analysée et le compilateur Zod transforme à l'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Les fournisseurs Zod infèrent les types de sortie, et le compilateur Zod applique les transformations pendant l'analyse. Les types du handler et les valeurs runtime s'accordent ici sur number.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```ts\n// schema-driven provider installed app-wide\napp.get<{ Querystring: { debug: string } }>('/manual', { schema: { querystring: { /* schema says q: string */ } } },\n  (req) => ({ debug: req.query.debug }))\n```\nQuel typage le handler voit-il pour sa requête ?",
    "options": [
      "Uniquement le { q } inféré du schéma",
      "Le générique manuel { debug: string } l'emporte pour cette route ; req.query.debug du handler passe la vérification de type",
      "Une erreur de compilation : les deux doivent s'accorder",
      "Les deux fusionnés automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les RouteGenerics explicites sur une route prennent le pas sur l'inférence du fournisseur pour cette route. Les échappatoires manuelles restent disponibles même sur les instances équipées d'un fournisseur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```ts\ntype Bad = { compilerMagic: 42 }\nconst app = Fastify().withTypeProvider<Bad>()\n```\nQue rapporte tsc ?",
    "options": [
      "Compile ; tout type peut être un fournisseur",
      "Erreur à l'exécution au démarrage",
      "Erreur : Bad ne satisfait pas l'interface TypeProvider (membres compilateurs validateur/sérialiseur manquants)",
      "Bad devient any silencieusement"
    ],
    "correctIndex": 2,
    "explanation": "Le générique fournisseur est contraint par l'interface TypeProvider. Une forme qui manque les signatures de compilateur est rejetée à l'appel withTypeProvider.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```ts\nconst querystring = { type: 'object', properties: { mode: { type: 'string', enum: ['a', 'b'] } } } as const\napp.get('/m', { schema: { querystring } }, (req) => ({ mode: req.query.mode }))\n```\nAvec le fournisseur JsonSchemaToTs, comme quoi req.query.mode est-il typé ?",
    "options": [
      "'a' | 'b', littéral préservé par as const",
      "string (élargi)",
      "any",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "as const arrête l'élargissement littéral, donc les valeurs enum gardent leurs types littéraux. json-schema-to-ts infère alors l'union précise 'a' | 'b' pour le handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```ts\n// Zod provider + compilers installed. Body: z.object({ name: z.string() }).strict()\napp.post('/s', { schema: { body } }, (req) => ({ ok: true }))\n```\nUn POST envoie { \"name\": \"Ada\", \"admin\": true }. Que se passe-t-il ?",
    "options": [
      "Le handler s'exécute ; les clés supplémentaires retirées à la Ajv",
      "200 avec admin fusionné dans req.body",
      "500 depuis le compilateur",
      "400 : les objets Zod strict rejettent les clés inconnues à la validation runtime"
    ],
    "correctIndex": 3,
    "explanation": "Avec les compilateurs Zod, la sémantique propre du schéma s'exécute : .strict() fait des clés inconnues un échec de validation au lieu d'être retirées par les défauts Ajv.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```ts\nconst app = Fastify()\nconst withA = app.withTypeProvider<ProviderA>()\nconst withB = withA.withTypeProvider<ProviderB>()\nwithB.get('/b-route', { schema: schemaB }, handlerB)\nwithA.get('/a-route', { schema: schemaA }, handlerA)\n```\nQuel fournisseur type le handler de chaque route ?",
    "options": [
      "Les deux routes utilisent ProviderB (le dernier appel est global)",
      "/b-route utilise ProviderB, /a-route garde ProviderA : chaque withTypeProvider renvoie une vue typée distincte de la même instance",
      "Les deux routes non typées jusqu'à listen()",
      "withA devient rétroactivement ProviderB"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider ne mute pas la vue d'origine ; il renvoie un nouvel alias typé de la même instance runtime. Les vues antérieures gardent leur propre typage fournisseur.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```js\n// Dockerfile: CMD [\"node\", \"server.js\"] — server.js calls listen() and installs NO signal handlers\n// orchestrator sends SIGTERM to stop the container (PID 1 is node)\n```\nQu'arrive-t-il aux requêtes en cours ?",
    "options": [
      "Elles drainent gracieusement ; Node gère SIGTERM de PID-1 par défaut",
      "Docker appelle fastify.close() pour l'application",
      "Le processus sort immédiatement avec 0 en vidant les réponses",
      "Aucun handler n'existe pour PID 1, donc SIGTERM est ignoré jusqu'à l'expiration du délai de grâce et SIGKILL abandonne tout"
    ],
    "correctIndex": 3,
    "explanation": "En tant que PID 1, Node ne reçoit que les signaux pour lesquels il a des handlers. Sans gestion de SIGTERM (ou init la transmettant), l'orchestrateur escalade vers SIGKILL et le travail en cours est perdu.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```js\nlet sessionCount = 0 // module-level in-memory counter\napp.get('/count', () => ({ n: ++sessionCount }))\n```\nCette image tourne en 5 réplicas derrière un répartiteur tourniquet. Les appels GET /count consécutifs renvoient quel motif ?",
    "options": [
      "Strictement croissant 1,2,3,... globalement",
      "Chaque réplica compte indépendamment (entrelacements 1,1,1,...), car le compteur est une mémoire par processus",
      "Tous 500",
      "Le répartiteur sérialise vers un réplica"
    ],
    "correctIndex": 1,
    "explanation": "Les réplicas ne partagent rien en processus. Les compteurs par processus se réinitialisent par réplica et s'entrelacent de façon imprévisible, ce qui explique pourquoi l'état partagé doit vivre dans des magasins externes.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```js\n// GET /readyz returns 503 until warmupDone flips true 3s after boot; /healthz always 200\n// new instance boots during a rolling deploy\n```\nQuand le répartiteur de charge commence-t-il à lui envoyer du trafic de production ?",
    "options": [
      "Immédiatement au démarrage du processus",
      "Après la mort de l'ancienne instance",
      "Uniquement après le passage de /readyz à 200 ; la vivacité seule n'admet pas le trafic",
      "Les portes de disponibilité sont ignorées par les répartiteurs"
    ],
    "correctIndex": 2,
    "explanation": "La vivacité dit 'ne me tuez pas', la disponibilité dit 'envoyez-moi du trafic'. Les séparer garde les instances à moitié démarrées hors de la rotation pendant les déploiements glissants.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```js\n// Dockerfile bakes DATABASE_URL=postgres://prod-secret into an ENV layer\n// the team must rotate that credential next week\n```\nQue doit-il se passer pour le faire tourner ?",
    "options": [
      "Reconstruire et republier l'image, car la valeur cuite est immuable dans l'artefact",
      "Redémarrer avec une nouvelle valeur d'environnement à l'exécution",
      "Rien, les couches ENV se mettent à jour en direct",
      "Appeler fastify.reloadConfig()"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs cuites dans les couches d'image sont figées au moment du build. La rotation exige une nouvelle image (et l'ancien secret reste dans l'historique du registre), contrairement aux secrets injectés à l'exécution.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```js\nconst required = ['DATABASE_URL', 'SESSION_SECRET']\nfor (const k of required) if (!process.env[k]) { console.error('missing ' + k); process.exit(1) }\nawait fastify.listen({ port: 3000 })\n```\nSESSION_SECRET n'est pas défini dans l'environnement déployé. Que se passe-t-il ?",
    "options": [
      "L'application démarre avec des valeurs par défaut et échoue par requête plus tard",
      "Fastify génère automatiquement un secret",
      "Les requêtes renvoient 503 jusqu'à sa définition",
      "Le processus sort avec 1 avant listen() avec un journal clair ; le déploiement est marqué échoué immédiatement"
    ],
    "correctIndex": 3,
    "explanation": "La validation de démarrage fail-fast convertit la dérive de configuration en échec de déploiement immédiat et lisible au lieu d'erreurs mystérieuses par requête après l'arrivée du trafic.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```yaml\n# container HEALTHCHECK defined as: CMD curl -f http://localhost:3000/healthz\n```\nOù ce curl s'exécute-t-il, et atteint-il l'application ?",
    "options": [
      "Depuis l'hôte, via le port publié, toujours",
      "Il s'exécute dans l'espace de noms réseau du conteneur contre le loopback, atteignant l'application en écoute sur 0.0.0.0",
      "Via le répartiteur de charge public",
      "Il ne peut pas atteindre l'application depuis l'intérieur"
    ],
    "correctIndex": 1,
    "explanation": "Les vérifications de santé Docker s'exécutent dans l'espace de noms du conteneur, donc localhost est l'application elle-même. Cela fonctionne même si les ports publiés sont un concept de publication côté hôte.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```js\n// cluster primary forks 4 workers, each with its own Fastify app, all listen(3000) on the shared handle\n```\nDix requêtes séquentielles arrivent au port partagé. Quels workers peuvent les servir ?",
    "options": [
      "Uniquement le worker 0 jusqu'à sa mort",
      "Le processus primaire lui-même les sert",
      "N'importe lequel des quatre workers, répartis par le système d'exploitation sur le socket d'écoute partagé",
      "Les requêtes attendent qu'un worker se libère, une à la fois"
    ],
    "correctIndex": 2,
    "explanation": "Les workers du cluster partagent un socket d'écoute unique ; le noyau remet chaque connexion à un worker. C'est tout l'intérêt : un service multicœur derrière un seul port.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```js\n// preStop hook implementation in the app:\nprocess.on('SIGTERM', async () => { readiness.set(false); await sleep(5000); await fastify.close(); process.exit(0) })\n```\nPourquoi passer la disponibilité à false et attendre avant close() ?",
    "options": [
      "Pour que le répartiteur cesse d'envoyer du NOUVEAU trafic et draine les tables de routage existantes avant la fermeture du socket",
      "Pour retarder l'arrêt sans raison",
      "Fastify exige un sleep de 5s avant close",
      "Les bascules de disponibilité redémarrent le serveur"
    ],
    "correctIndex": 0,
    "explanation": "Faire échouer d'abord la disponibilité retire l'instance de la rotation pendant que le travail en cours continue. Fermer immédiatement après ferait concourir la propagation du répartiteur et abandonnerait les arrivées tardives.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```js\n// serverless entrypoint: module-level `const app = buildApp()`; exported handler does app.inject(event)\n```\nQuelle activité de socket se produit par invocation ?",
    "options": [
      "listen() ouvre un port frais par événement",
      "Le cluster fourche par événement",
      "TLS se termine par événement en processus",
      "Aucune : l'instance chaude répond via un dispatch de style inject sans socket d'écoute"
    ],
    "correctIndex": 3,
    "explanation": "Les runtimes serverless gèlent les processus entre les événements sans offrir de socket d'écoute persistant. Réutiliser une application chaude via un dispatch de style inject est la posture Fastify standard là-bas.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```js\nawait fastify.listen({ port: 3000, host: '0.0.0.0' })\n```\nLa plateforme d'hébergement assigne PORT=8080 et ne route le trafic externe que vers 8080. Résultat ?",
    "options": [
      "Le trafic de la plateforme atteint l'application sur 3000 via traduction",
      "Connexion refusée sur 8080 : l'application n'y a jamais écouté, les ports codés en dur ignorent le PORT assigné",
      "Fastify écoute les deux ports",
      "PORT est une documentation consultative"
    ],
    "correctIndex": 1,
    "explanation": "Les plateformes routent vers le port qu'elles assignent via PORT. Le démarrage doit lire process.env.PORT au lieu de coder en dur, sinon le trafic externe touche un port fermé.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```js\nlet closing = false\nasync function shutdown() { if (closing) process.exit(1); closing = true; await fastify.close(); process.exit(0) }\nprocess.on('SIGTERM', shutdown)\nprocess.on('SIGINT', shutdown)\n```\nEn développement, le développeur tape Ctrl-C (SIGINT) en pleine requête. Que se passe-t-il ?",
    "options": [
      "SIGINT tue instantanément, en ignorant close()",
      "Rien : SIGINT ne fonctionne que dans les terminaux avec TTY",
      "Deux arrêts tournent concurremment",
      "Le même chemin gracieux que SIGTERM : l'en cours se termine, close() se résout, exit 0"
    ],
    "correctIndex": 3,
    "explanation": "Enregistrer un handler pour les deux signaux donne un comportement de drainage identique en local et en production. Le drapeau closing fait escalader un second signal vers une sortie forcée au lieu d'un double close.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```js\n// handler sleeps 200ms then returns { done: true }; another task calls await fastify.close() at t=50ms\n```\nQue reçoit le client en cours ?",
    "options": [
      "Une réponse tronquée à t=50ms",
      "La réponse complète { done: true } ; close() attend les handlers en cours quand force-close est désactivé",
      "503",
      "Connexion réinitialisée"
    ],
    "correctIndex": 1,
    "explanation": "La fermeture gracieuse cesse les nouvelles acceptations mais laisse les handlers en cours finir et vider leur réponse. Seul forceCloseConnections échange cet achèvement.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ return503OnClosing: true })\napp.get('/slow', async () => { await sleep(300); return { ok: true } })\n// t=0 close() begins; t=50 a NEW request arrives on an existing keep-alive socket\n```\nQue obtient la nouvelle requête pendant que /slow se termine ?",
    "options": [
      "200 en file derrière /slow",
      "404",
      "503 immédiatement, tandis que /slow en cours se termine normalement",
      "Elle bloque jusqu'au redémarrage"
    ],
    "correctIndex": 2,
    "explanation": "return503OnClosing refuse vite le nouveau travail avec un statut réessayable pendant le drainage. Les requêtes en cours ne sont pas affectées et se terminent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```js\nconst timer = setInterval(() => heartbeat(), 1000) // never cleared, no unref\nprocess.on('SIGTERM', async () => { await fastify.close(); /* no process.exit */ })\n```\nclose() se résout. Le processus sort-il de lui-même ?",
    "options": [
      "Non : l'intervalle vivant garde la boucle d'événements vivante jusqu'à son nettoyage dans onClose ou la sortie explicite du processus",
      "Oui immédiatement",
      "Fastify nettoie tous les minuteurs utilisateurs à close",
      "L'intervalle est ramasse-miettes après close"
    ],
    "correctIndex": 0,
    "explanation": "close() résout la propre démolition de Fastify ; il ne vide pas la boucle d'événements des handles applicatifs. Les minuteurs non nettoyés épinglent le processus jusqu'à nettoyage ou sortie.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```js\nconst closing = fastify.close()\n// immediately afterwards, a brand-new TCP connection tries GET /ping\n```\nQu'arrive-t-il à la nouvelle connexion ?",
    "options": [
      "Elle est acceptée et servie",
      "Elle attend la fin de close, puis est servie",
      "503 sur le nouveau socket",
      "Connexion refusée : close() arrête d'abord le socket d'écoute d'accepter de nouvelles connexions"
    ],
    "correctIndex": 3,
    "explanation": "La sémantique de close du serveur ferme l'écouteur avant l'achèvement du drainage/nettoyage. Les nouvelles connexions sont refusées pendant que les existantes se terminent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```js\nprocess.on('SIGTERM', async () => { await fastify.close(); process.exit(0) })\n// a wedged handler makes close() take >30s; at t=35s a second SIGTERM arrives (same handler again)\n```\nQuel est le résultat observable ?",
    "options": [
      "close() est appelé deux fois concurremment et les deux se résolvent proprement",
      "Le handler rentre : second close/exit en course avec le premier, risquant une terminaison abrupte pendant que le premier draine encore",
      "Le second signal est mis en file par Node",
      "Rien ; les signaux répétés sont livrés une fois"
    ],
    "correctIndex": 1,
    "explanation": "Sans garde de fermeture, un second signal réinvoque le handler concurremment avec le premier drainage. Le motif standard suit l'état d'arrêt pour qu'un signal répété escalade vers une sortie forcée à la place.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.addHook('preClose', async () => { order.push('stop-producers') })\nfastify.addHook('onClose', async () => { order.push('release-pool') })\nawait fastify.close()\nconsole.log(order.join('>'))\n```\nQu'est-ce qui s'affiche ?",
    "options": [
      "release-pool>stop-producers",
      "stop-producers uniquement (onClose sauté à close)",
      "stop-producers>release-pool",
      "release-pool uniquement"
    ],
    "correctIndex": 2,
    "explanation": "preClose s'exécute au début de la séquence d'arrêt pour que les producteurs s'arrêtent pendant que les ressources sont intactes ; onClose effectue ensuite la libération finale.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```js\nfastify.addHook('onClose', async () => { throw new Error('pool release failed') })\nawait fastify.close().catch(e => console.log('close failed:', e.message))\n```\nQu'est-ce qui s'affiche, et le socket d'écoute est-il encore ouvert ?",
    "options": [
      "'close failed: pool release failed' et le socket est fermé : close() rejette même si le serveur a cessé d'écouter",
      "Rien ne s'affiche ; les erreurs de hook sont avalées",
      "Le serveur se rouvre pour réessayer le hook",
      "Le processus sort proprement avec 0"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks onClose sont attendus, donc leur rejet rejette close(). L'écouteur était déjà fermé, mais l'échec est rapporté plutôt que caché.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```js\n// cluster: primary forks 2 workers; each worker's server.js registers the SIGTERM->close handler\n```\nL'orchestrateur envoie SIGTERM au groupe de processus. Qu'arrive-t-il aux requêtes en cours sur les deux workers ?",
    "options": [
      "Les workers sont tués par SIGKILL instantanément ; le primaire draine pour eux",
      "Les requêtes migrent vers le primaire",
      "Seul le worker 0 reçoit le signal",
      "Chaque worker draine ses propres requêtes en cours via son close(), puis sort"
    ],
    "correctIndex": 3,
    "explanation": "Les workers du cluster sont des serveurs indépendants partageant un port. La gestion des signaux doit vivre dans le code du worker pour que chacun draine ses connexions avant de sortir.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```js\nprocess.on('SIGTERM', async () => { await fastify.close(); process.exit(0) })\n// afterAll teardown: await fastify.close() again (already closed by the signal path in a test harness race)\n```\nQue fait le second await fastify.close() ?",
    "options": [
      "Lève ERR_SERVER_NOT_RUNNING en plantant le démantèlement",
      "Se résout comme un serveur déjà fermé sans réexécuter la démolition",
      "Rouvre l'écouteur",
      "Bloque pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "Le close de Fastify est sûr à répéter une fois fermé : les appels suivants se règlent sans réexécuter l'arrêt. Les handlers de signaux et les démantèlements de test peuvent tous deux l'invoquer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  }
];
