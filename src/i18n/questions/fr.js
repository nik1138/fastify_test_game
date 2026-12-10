// Fastify questions (fr), from the standalone question bank.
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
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
  }
];
