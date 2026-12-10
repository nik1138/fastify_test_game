// Fastify questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какой маршрутизатор обеспечивает маршрутизацию в Fastify?",
    "options": [
      "find-my-way — radix-tree маршрутизатор, оптимизированный для быстрого сопоставления",
      "Express Router, смонтированный как middleware",
      "Линейный проход по массиву регулярных выражений",
      "Встроенный HTTP-маршрутизатор Node.js"
    ],
    "correctIndex": 0,
    "explanation": "Fastify маршрутизирует запросы с помощью find-my-way — высокооптимизированного radix-tree маршрутизатора. Статические, параметрические и wildcard-сегменты сопоставляются по дереву, а не сканированием регулярных выражений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "В каком порядке Fastify сопоставляет статические, параметрические и wildcard-маршруты?",
    "options": [
      "Сначала wildcard, затем параметрические, затем статические",
      "Статические маршруты всегда проверяются раньше параметрических и wildcard",
      "Сначала параметрические, затем статические, затем wildcard",
      "Всё решает порядок регистрации"
    ],
    "correctIndex": 1,
    "explanation": "Статические сегменты выигрывают у параметрических, а оба выигрывают у wildcard. Благодаря этому конкретный путь, например /users/me, может сосуществовать с /users/:id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "В чём разница между сокращённой записью fastify.get() и fastify.route()?",
    "options": [
      "Сокращённая запись поддерживает только GET-запросы",
      "route() игнорирует схемы и хуки",
      "Сокращённая запись — это синтаксический сахар для одного метода и пути; route() принимает полный объект опций с method, url, schema, hooks и handler",
      "route() нельзя использовать внутри плагинов"
    ],
    "correctIndex": 2,
    "explanation": "fastify.get(path, [options,] handler) — это сокращённый сахар; fastify.route(options) принимает полное объявление, включая массивы методов, схемы, хуки уровня маршрута и ограничения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Как параметрический сегмент маршрута появляется в обработчике?",
    "options": [
      "reply.params хранит захваченные значения",
      "request.query содержит параметры пути",
      "Параметры доступны только через разбор request.raw.url",
      "request.params хранит захваченные значения по именам"
    ],
    "correctIndex": 3,
    "explanation": "Сегмент, например :userId, захватывается и становится доступен как request.params.userId. Значения приходят в виде строк, если валидация их не преобразует.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Что захватывает wildcard-сегмент, например /files/*?",
    "options": [
      "Остаток пути, включая слэши, при сопоставлении",
      "Ровно один сегмент пути",
      "Ничего; он соответствует только корневому пути",
      "Только файлы с расширением"
    ],
    "correctIndex": 0,
    "explanation": "Завершающая звезда захватывает остаток пути, включая разделители, и значение доступно через request.params['*']. Для отдачи файлов предпочитайте специализированные плагины для статических файлов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что делает exposeHeadRoute на GET-маршруте?",
    "options": [
      "Скрывает маршрут из документации",
      "Создаёт соседний HEAD-маршрут, запускающий тот же обработчик без тела",
      "Показывает маршруты в заголовке HEADERS ответа",
      "Отключает автоматическую обработку HEAD везде"
    ],
    "correctIndex": 1,
    "explanation": "При exposeHeadRoute (или серверном exposeHeadRoutes) Fastify регистрирует HEAD-близнеца GET-маршрута. Если нужно другое поведение, сначала определите собственный обработчик HEAD.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Как добавить префикс /v1 ко всем маршрутам внутри плагина?",
    "options": [
      "Вызвав fastify.setPrefix('/v1')",
      "Назвав файл v1-routes.js",
      "Передав { prefix: '/v1' } в качестве опций в register()",
      "Задав заголовок basePath"
    ],
    "correctIndex": 2,
    "explanation": "Передача опции prefix в register() добавляет её ко всем маршрутам, объявленным внутри этой области плагина, включая вложенные регистрации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что происходит, когда ни один маршрут не соответствует входящему запросу?",
    "options": [
      "Запрос зависает до тайм-аута",
      "Его обрабатывает ближайший параметрический маршрут",
      "Необработанное исключение роняет процесс",
      "Fastify возвращает стандартный ответ 404, обрабатываемый обработчиком not-found"
    ],
    "correctIndex": 3,
    "explanation": "Несопоставленные запросы направляются в обработчик not-found, который по умолчанию отправляет JSON-ошибку 404. Его можно настроить для отдельной области через setNotFoundHandler().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Что контролирует опция сервера ignoreTrailingSlash?",
    "options": [
      "Считать ли /path и /path/ одним маршрутом",
      "Удалять ли завершающие слэши из тел ответов",
      "Включать ли завершающий перевод строки в логи",
      "Игнорирует ли сервер запросы после слэша"
    ],
    "correctIndex": 0,
    "explanation": "ignoreTrailingSlash заставляет маршрутизатор считать завершающий слэш необязательным, поэтому соответствуют и /path, и /path/. Это опция фабрики сервера, передаваемая в Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что принимает опция method метода route() в качестве значения?",
    "options": [
      "Только одну строку в верхнем регистре",
      "Строку или массив HTTP-методов для одного обработчика",
      "Регулярное выражение",
      "Только методы, зарегистрированные через addHttpMethod"
    ],
    "correctIndex": 1,
    "explanation": "Опция method может быть одним методом или массивом, например ['GET', 'POST'], обслуживаемым одним обработчиком. Нестандартные методы требуют fastify.addHttpMethod().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Какая сокращённая запись регистрирует один обработчик для каждого поддерживаемого HTTP-метода?",
    "options": [
      "fastify.any(path, handler)",
      "fastify.use(path, handler)",
      "fastify.all(path, handler)",
      "fastify.catchAll(path, handler)"
    ],
    "correctIndex": 2,
    "explanation": "fastify.all() — это сокращение, привязывающее обработчик ко всем поддерживаемым методам. Предпочитайте явные методы, когда методы должны вести себя по-разному.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какие свойства напрямую предоставляет объект запроса Fastify?",
    "options": [
      "statusCode, send и header",
      "listen, register и decorate",
      "schema, compile и validate",
      "params, query, body, headers, raw, log и id"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики читают разобранные данные из request.params, request.query, request.body и request.headers, а также request.raw — объект Node и request.log — для журналирования.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "В чём разница между reply.code() и reply.status()?",
    "options": [
      "Это псевдонимы, оба устанавливают HTTP-код статуса",
      "code() устанавливает тело; status() устанавливает код",
      "status() работает только в async-обработчиках",
      "code() можно вызвать только один раз, status() — дважды"
    ],
    "correctIndex": 0,
    "explanation": "code() и status() — эквивалентные псевдонимы для установки кода статуса ответа перед отправкой. Оба поддерживают цепочки, например reply.code(201).send(payload).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что происходит, когда async-обработчик просто возвращает объект?",
    "options": [
      "Fastify выбрасывает исключение, потому что reply.send() никогда не вызывался",
      "Fastify отправляет разрешённое значение как тело ответа",
      "Значение журналируется, а сокет остаётся открытым",
      "Fastify ждёт обратный вызов, который никогда не придёт"
    ],
    "correctIndex": 1,
    "explanation": "Для async-обработчиков или возвращаемых промисов Fastify разрешает промис и автоматически отправляет его значение. Возврат undefined не является допустимым телом.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что происходит, если async-обработчик и возвращает значение, и вызывает reply.send() с другим значением?",
    "options": [
      "Всегда выигрывает значение из reply.send()",
      "Fastify выбрасывает ошибку дублирующей отправки",
      "Первое значение имеет приоритет, второе отбрасывается, и пишется предупреждение",
      "Оба тела конкатенируются"
    ],
    "correctIndex": 2,
    "explanation": "Смешение стилей приводит к тому, что возвращённое значение выигрывает, а тело reply.send() отбрасывается с warn-логом. Выбирайте один стиль на обработчик или возвращайте/await reply при отправке внутри async-обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Почему в документации предупреждают против стрелочных функций для обработчиков маршрутов?",
    "options": [
      "Стрелочные функции не могут быть async",
      "Они не могут принимать request и reply",
      "Они медленнее в find-my-way",
      "Они ломают привязку this, поскольку Fastify привязывает обработчик к экземпляру"
    ],
    "correctIndex": 3,
    "explanation": "Fastify привязывает this внутри обработчика к экземпляру Fastify. Стрелочные функции вместо этого захватывают лексический this, поэтому доступ к экземпляру через this молча не работает.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что делает reply.header(name, value)?",
    "options": [
      "Устанавливает заголовок ответа и возвращает reply для цепочки",
      "Устанавливает заголовок запроса для последующих хуков",
      "Проверяет заголовок по схеме",
      "Читает заголовок, отправленный клиентом"
    ],
    "correctIndex": 0,
    "explanation": "reply.header() устанавливает заголовок ответа и возвращает объект reply, поэтому вызовы выстраиваются в цепочку до .send(). Чтобы прочитать уже установленное значение, используйте reply.getHeader().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какой метод reply выполняет перенаправление и какой статус использует по умолчанию?",
    "options": [
      "reply.forward(url) с умолчанию 301",
      "reply.redirect(url) с умолчанию 302",
      "reply.send(url) с кодом 200",
      "reply.rewrite(url) с умолчанию 307"
    ],
    "correctIndex": 1,
    "explanation": "reply.redirect() отправляет ответ-перенаправление, по умолчанию используя 302 Found, если не указан код статуса. Он сам устанавливает заголовок Location.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Что такое request.log?",
    "options": [
      "Глобальный экземпляр pino, общий для каждого маршрута",
      "Файловый поток для тел запросов",
      "Дочерний логгер, привязанный к текущему запросу, включая его id",
      "Логгер Node.js ServerResponse"
    ],
    "correctIndex": 2,
    "explanation": "Каждый запрос получает дочерний логгер с контекстом запроса, например id запроса. Поэтому журналирование через request.log связывает строки, созданные во время одного запроса.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "request-reply"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Какие части запроса может проверять схема маршрута?",
    "options": [
      "Только тело запроса",
      "Только querystring и params",
      "Только cookies и TLS-сертификаты",
      "body, querystring, params, headers и сериализацию ответа"
    ],
    "correctIndex": 3,
    "explanation": "Опция schema поддерживает body, querystring (или query), params и headers для валидации, а также схемы ответа по кодам статуса для сериализации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Каков стандартный результат при ошибке валидации запроса?",
    "options": [
      "Fastify отвечает 400 с ошибкой валидации до запуска обработчика",
      "Fastify журналирует это и всё равно вызывает обработчик",
      "Fastify отвечает 500 со стек-трейсом",
      "Fastify молча удаляет недопустимые поля"
    ],
    "correctIndex": 0,
    "explanation": "Валидация выполняется до обработчика; при ошибке Fastify отправляет ошибку 400 Bad Request с описанием проблемы и пропускает обработчик, если не используется attachValidation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какой валидатор и сериализатор Fastify использует по умолчанию?",
    "options": [
      "Zod для валидации и JSON.stringify для вывода",
      "Ajv для валидации и fast-json-stringify для сериализации ответа",
      "Yup для валидации и самописные шаблоны для вывода",
      "Joi и для валидации, и для сериализации"
    ],
    "correctIndex": 1,
    "explanation": "Fastify компилирует JSON-схемы с помощью Ajv v8 для валидации и fast-json-stringify для тел ответов. Схемы компилируются в быстрые функции при регистрации маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Какие поведения Ajv Fastify включает по умолчанию?",
    "options": [
      "allErrors: true и только строгие типы",
      "Никакого приведения и никаких значений по умолчанию никогда",
      "coerceTypes: 'array', useDefaults: true и allErrors: false",
      "removeAdditional: 'all' для каждой схемы"
    ],
    "correctIndex": 2,
    "explanation": "Базовая конфигурация приводит массивы значений query, применяет умолчания схемы через useDefaults и оставляет allErrors false, чтобы избежать отказа в обслуживании из-за огромных списков ошибок. Переопределяется через ajv.customOptions.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Каков стандартный лимит размера JSON-тела?",
    "options": [
      "100 КБ",
      "10 МБ",
      "Без ограничений, если схема не говорит иное",
      "1048576 байт (1 МиБ), настраивается через bodyLimit"
    ],
    "correctIndex": 3,
    "explanation": "Стандартный bodyLimit равен 1048576 байт. Большие тела получают ошибку 413 от JSON-парсера, если не повысить лимит сервера или маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Когда Fastify применяет валидацию тела по схеме?",
    "options": [
      "Только для тел application/json, если схема тела не использует карту контента по типам",
      "Для каждого типа контента, всегда",
      "Никогда для POST-запросов",
      "Только после запуска обработчика"
    ],
    "correctIndex": 0,
    "explanation": "Обычная валидация тела применяется к application/json. При свойстве content можно сопоставить каждый тип контента со своей схемой, а неперечисленные типы не валидируются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Что схема ответа делает с лишними свойствами объекта, возвращаемыми обработчиком?",
    "options": [
      "Отправляет их как есть, без изменений",
      "fast-json-stringify сериализует только свойства схемы, отбрасывая остальные",
      "Выбрасывает исключение при регистрации",
      "Перемещает лишние поля в заголовок"
    ],
    "correctIndex": 1,
    "explanation": "Сериализация ответа использует fast-json-stringify по схеме, поэтому необъявленные свойства опускаются. Это ускоряет вывод и предотвращает случайные утечки данных, например хешей паролей.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Как одна схема ответа может охватывать много успешных кодов статуса?",
    "options": [
      "Перечислить каждый код от 200 до 299",
      "Использовать регулярное выражение в качестве ключа",
      "Использовать ключ '2xx' или 'default' как запасной для несопоставленных кодов",
      "Схемы нельзя повторно использовать для разных кодов"
    ],
    "correctIndex": 2,
    "explanation": "Схемы ответа ключируются по коду статуса; ключи диапазонов, например '2xx', и запасной 'default' позволяют одной форме обслуживать много кодов, а конкретные коды их переопределяют.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Как зарегистрировать повторно используемую общую схему на экземпляре?",
    "options": [
      "fastify.setSchema(schema)",
      "Экспортировав её из файла маршрута",
      "Через POST на /schemas",
      "fastify.addSchema(schema) со стабильным $id"
    ],
    "correctIndex": 3,
    "explanation": "addSchema() сохраняет схему под её $id для повторного использования через $ref в схемах маршрутов. Вызов инкапсулирован, поэтому схемы видны в текущей области и потомках.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "На что ссылается { $ref: 'commonSchema#' } после addSchema()?",
    "options": [
      "На общую схему, у которой $id равен commonSchema",
      "На URL, запрашиваемый по HTTP во время выполнения",
      "На ближайший обработчик маршрута",
      "На фрагмент внутри тела запроса"
    ],
    "correctIndex": 0,
    "explanation": "Ссылка на общую схему по её $id плюс '#' разрешается в схему, зарегистрированную через addSchema(). Сочетайте с фрагментом, например '#/properties/name', чтобы переиспользовать подсхему.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Какие методы получают общие схемы, зарегистрированные через addSchema()?",
    "options": [
      "Только getSchema() на корневом экземпляре",
      "getSchema($id) и getSchemas(), с областью текущего контекста инкапсуляции",
      "Чтением fastify.schemas напрямую",
      "Схемы нельзя получить после добавления"
    ],
    "correctIndex": 1,
    "explanation": "getSchema() и getSchemas() возвращают схемы, видимые в вызывающей области, включая унаследованные. Дочерний контекст видит схемы родителя плюс свои собственные добавления.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что меняет attachValidation: true на маршруте?",
    "options": [
      "Валидация полностью отключается",
      "Ошибки отправляются дважды",
      "Ошибки валидации прикрепляются как request.validationError вместо прерывания обработчика",
      "Обработчик получает необработанные ошибки Ajv как аргумент reply.send()"
    ],
    "correctIndex": 2,
    "explanation": "С attachValidation обработчик всегда запускается и может проверить request.validationError, содержащий отформатированное сообщение, необработанный результат валидации, контекст и statusCode 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Как глобально настроить сообщения об ошибках валидации?",
    "options": [
      "Выбрасывая исключение внутри обработчика",
      "Редактируя исходный код Ajv",
      "С помощью preHandler-хука, переписывающего сообщения",
      "Через schemaErrorFormatter — в опциях фабрики или setSchemaErrorFormatter()"
    ],
    "correctIndex": 3,
    "explanation": "schemaErrorFormatter получает ошибки Ajv и имя переменной данных (body, querystring, params, headers) и возвращает Error, сообщение которого Fastify отправляет клиенту.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Что может содержать схема querystring?",
    "options": [
      "Полную объектную схему или просто объект properties со списком параметров",
      "Только строковый шаблон для всего URL",
      "Только имена обязательных полей",
      "Ничего; querystring нельзя валидировать"
    ],
    "correctIndex": 0,
    "explanation": "Можно указать полную JSON-схему (type object с properties) или сокращённую форму, напрямую перечисляющую схемы параметров. Приведение Ajv может преобразовать значения, например '2', в числа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Как имена заголовков обрабатываются в схеме headers?",
    "options": [
      "Чувствительно к регистру, точно как написано",
      "Fastify нормализует имена заголовков схемы к нижнему регистру в соответствии с именами в нижнем регистре у Node",
      "Схемы headers игнорируются",
      "Валидировать можно только заголовок Host"
    ],
    "correctIndex": 1,
    "explanation": "Node приводит входящие имена заголовков к нижнему регистру, и Fastify приводит имена в схеме к нижнему перед компиляцией, чтобы 'X-Api-Key' в схеме соответствовал запросу. Regex-шаблоны должны целиться в имена в нижнем регистре.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Что такое плагин Fastify, как минимум?",
    "options": [
      "Класс, наследующийся от HTTP-сервера",
      "Отдельный npm-процесс",
      "Функция, получающая (instance, options, done), или async-функция, получающая (instance, options)",
      "JSON-файл, описывающий маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Плагин — это функция, которую Fastify вызывает с инкапсулированным экземпляром и опциями, переданными в register(). Callback-плагины вызывают done(); async-плагины просто возвращают промис.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "В каком порядке загружаются зарегистрированные плагины?",
    "options": [
      "В обратном порядке объявления",
      "Случайный порядок, задаваемый загрузчиком при старте",
      "По алфавиту имени плагина",
      "В порядке объявления; следующий плагин загружается только после завершения предыдущего"
    ],
    "correctIndex": 3,
    "explanation": "Avvio выполняет плагины последовательно в порядке регистрации, ожидая async-плагины. Эта гарантия позволяет сначала зарегистрированному коннектору к базе данных использоваться маршрутными плагинами, зарегистрированными позже.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Когда фактически начинается загрузка плагинов?",
    "options": [
      "Когда вызываются (или ожидаются) listen(), inject() или ready()",
      "Немедленно при первом вызове register()",
      "При завершении процесса",
      "Только когда придёт первый запрос"
    ],
    "correctIndex": 0,
    "explanation": "register() ставит плагины в очередь; загрузка начинается, когда вы вызываете listen(), inject() или ready(). Ожидание thenable-экземпляра также запускает загрузку.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что меняет обёртка плагина через fastify-plugin?",
    "options": [
      "Заставляет плагин выполняться дважды",
      "Ломает инкапсуляцию, чтобы его декорации и хуки применялись к родительской области",
      "Отключает поддержку async",
      "Задаёт префикс маршрута принудительно"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin устанавливает skip-override, чтобы декорации протекали в родительский контекст, и может объявить поддерживаемый диапазон версий Fastify. Используйте его для утилит, которые должны видеть все.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Где можно прикрепить и прочитать специфичные для маршрута значения конфигурации?",
    "options": [
      "Только в глобальном файле конфигурации",
      "Через request.headers",
      "options.config на маршруте, читается через reply.routeOptions.config в обработчике",
      "В объекте schema.response"
    ],
    "correctIndex": 2,
    "explanation": "Передача config в опциях маршрута сохраняет произвольные данные на маршрут, читаемые в обработчиках через reply.routeOptions.config. Удобное место для флагов возможностей на маршрут.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Что делают ограничения маршрута version и host?",
    "options": [
      "Проверяют тело запроса",
      "Ограничивают размер полезной нагрузки",
      "Шифруют ответы",
      "Позволяют нескольким обработчикам делить один путь, сопоставляемому по заголовку Accept-Version (semver) или Host"
    ],
    "correctIndex": 3,
    "explanation": "Ограничения find-my-way могут различать обработчики на одном пути с помощью ограничения version (заголовок Accept-Version) или ограничения host (точная строка или RegExp).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Почему следует избегать регулярных выражений в параметрах маршрута на горячих путях?",
    "options": [
      "Сопоставление regex относительно дорого и может снизить пропускную способность маршрутизатора",
      "Они не поддерживаются в find-my-way",
      "Они вынуждают callback-стиль обработчиков",
      "Они отключают валидацию по схеме"
    ],
    "correctIndex": 0,
    "explanation": "Параметрические маршруты с regex, например :id(^\\d+$), работают, но в документации предупреждают, что они дороги. Когда возможно, предпочитайте обычные параметры плюс валидацию.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что делает опция сервера exposeHeadRoutes (множественное число)?",
    "options": [
      "Скрывает HEAD-маршруты от маршрутизатора",
      "По умолчанию применяет генерацию HEAD-близнецов к каждому GET-маршруту",
      "Добавляет маршрут /head",
      "Отключает GET-маршруты"
    ],
    "correctIndex": 1,
    "explanation": "exposeHeadRoutes — это умолчание уровня экземпляра; exposeHeadRoute на отдельном маршруте его переопределяет. Маршруты регистрируются при загрузке, после чего маршрутизатор фактически заморожен.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Как область плагина может задать собственный ответ 404?",
    "options": [
      "Выбрасывая исключение в preHandler-хуке на каждом маршруте",
      "Только wildcard-маршрутом",
      "С помощью setNotFoundHandler() внутри этого инкапсулированного контекста",
      "Ответы 404 нельзя настраивать"
    ],
    "correctIndex": 2,
    "explanation": "setNotFoundHandler() инкапсулирован: контексты могут установить собственный обработчик not-found для несопоставленных путей под своим префиксом, иначе откатываясь к предкам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Что меняет опция маршрута logLevel?",
    "options": [
      "Глобальный уровень логгера для всего процесса",
      "Только логи ошибок",
      "Ничего; её читает напрямую pino",
      "Уровень логов, используемый для логов запросов этого маршрута (и эквиваленты уровня плагина)"
    ],
    "correctIndex": 3,
    "explanation": "logLevel маршрута или плагина настраивает подробность для его запросов, не меняя fastify.log глобально. Недопустимые уровни завершаются ошибкой при регистрации с FST_ERR_ROUTE_LOG_LEVEL_INVALID.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Как объявляются необязательные параметры маршрута, например /posts/:id?",
    "options": [
      "Добавить завершающий знак вопроса: /posts/:id?",
      "Обернуть в скобки: /posts/[id]",
      "Пометить в схеме как необязательное",
      "Они не могут быть необязательными"
    ],
    "correctIndex": 0,
    "explanation": "Завершающий ? в имени параметра делает его необязательным, поэтому соответствуют и /posts, и /posts/1, а значение равно undefined, когда параметр отсутствует.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Какие опции фабрики сервера настраивают поведение сокетов?",
    "options": [
      "Только опция port",
      "connectionTimeout и keepAliveTimeout, передаваемые в Fastify()",
      "Опции сокетов должны устанавливаться через маршруты",
      "Таких опций нет"
    ],
    "correctIndex": 1,
    "explanation": "Опции фабрики, например connectionTimeout и keepAliveTimeout, управляют сокетами нижележащего HTTP-сервера. Они стоят рядом с logger, bodyLimit и опциями маршрутизатора в Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Что делает caseSensitivity: false в опциях маршрутизатора?",
    "options": [
      "Делает имена заголовков нечувствительными к регистру",
      "Приводит все тела ответов к нижнему регистру",
      "Делает сопоставление маршрутов нечувствительным к регистру, чтобы /Users соответствовал /users",
      "Отключает валидацию по схеме"
    ],
    "correctIndex": 2,
    "explanation": "Опция маршрутизатора caseSensitivity управляет сопоставлением путей. По умолчанию она равна true; установка false складывает регистр при сопоставлении статических сегментов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Как добавить обработку нестандартного HTTP-метода, например QUERY?",
    "options": [
      "route() уже принимает любую строку",
      "Отправка и так отправит его",
      "Методы фиксированы и не расширяются",
      "Зарегистрировать его через fastify.addHttpMethod() перед объявлением использующих его маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "Fastify поддерживает фиксированный набор методов из коробки; пользовательские глаголы включаются через addHttpMethod(). Для поддержки QUERY в новых версиях всё ещё требуется заголовок Content-Type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что происходит, когда обработчик возвращает undefined из async-функции?",
    "options": [
      "undefined нельзя вернуть как тело; Fastify считает это ошибкой",
      "Fastify отправляет пустое тело 200",
      "Он отправляет null",
      "Он повторно запускает обработчик"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение промиса особым образом обрабатывает undefined: async-обработчик должен вернуть значение или использовать reply.send(). Возврат undefined запускает обработку Fastify для отсутствующих тел вместо обычной отправки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что делает await reply внутри async-обработчика, отправляющего позже?",
    "options": [
      "Ничего; везде это no-op",
      "Сообщает Fastify подождать отправленный извне reply вместо автоотправки разрешённого значения",
      "Закрывает соединение",
      "Принудительно выполняет перенаправление"
    ],
    "correctIndex": 1,
    "explanation": "Когда callback-API вызовет reply.send() вне цепочки промиса, ожидание (или возврат) reply мешает Fastify сначала отправить разрешённое значение обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Даны fastify.get('/users/:id', (req, reply) => reply.send({ id: req.params.id })) и GET /users/42. Что отправляется?",
    "options": [
      "{ \"id\": 42 } как число",
      "{ \"id\": undefined }",
      "{ \"id\": \"42\" } как строка",
      "Ответ 404"
    ],
    "correctIndex": 2,
    "explanation": "Параметры пути захватываются как строки. Без схемы params, включающей приведение, req.params.id остаётся '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Схема querystring объявляет excitement как тип integer. GET /?excitement=3 запускает обработчик. Что такое request.query.excitement?",
    "options": [
      "Строка '3'",
      "undefined, потому что значения query остаются строками",
      "Массив ['3']",
      "Число 3, приведённое Ajv"
    ],
    "correctIndex": 3,
    "explanation": "Стандартные опции Ajv в Fastify приводят значения к типам схемы, поэтому querystring '3' становится числом 3 до запуска обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Схема тела POST требует 'name'. Клиент отправляет {}. Что происходит?",
    "options": [
      "Fastify отвечает 400 с сообщением вроде body should have required property 'name', и обработчик никогда не запускается",
      "Обработчик запускается с пустым телом",
      "Fastify отвечает 500",
      "Fastify вставляет пустое имя по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Ошибка валидации прерывает выполнение со статусом 400 и кодом ошибки FST_ERR_VALIDATION, если не установлен attachValidation. Обработчик полностью пропускается.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Схема ответа 200 перечисляет только id и name, но обработчик возвращает { id: 1, name: 'Ada', passwordHash: 'x' }. Что получает клиент?",
    "options": [
      "Все три свойства",
      "Только { \"id\": 1, \"name\": \"Ada\" }; passwordHash вырезается fast-json-stringify",
      "Ошибку сериализации 500",
      "passwordHash, переименованный ради безопасности"
    ],
    "correctIndex": 1,
    "explanation": "Схемы ответа создают белый список свойств при сериализации. Лишние поля никогда не попадают в сеть, поэтому схемы ответа также служат инструментом предотвращения утечек.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Async-обработчик выполняет: return reply.send({ a: 1 }) и промис также разрешается в reply. Коллега добавляет голый return { b: 2 } после reply.send(). Что отправляется?",
    "options": [
      "{ b: 2 }; выигрывает последний return",
      "Оба объекта объединены",
      "{ a: 1 }; возвращённое значение имеет приоритет, а отправка отбрасывается с предупреждением в логе",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Когда конкурируют возвращённое значение и reply.send(), Fastify отправляет возвращённое значение в первую очередь и предупреждает. Никогда не смешивайте два стиля в одном async-обработчике.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Async-обработчик планирует setImmediate(() => reply.send({ ok: true })) и ничего не возвращает. Какое исправление сделает отложенную отправку надёжной?",
    "options": [
      "Вызвать reply.send() также синхронно",
      "Установить более длинный тайм-аут сокета",
      "Обернуть reply.send в try/catch",
      "await reply (или return reply) внутри обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Промис разрешается немедленно, поэтому Fastify автоматически отправил бы разрешённое (undefined) значение. Ожидание или возврат reply говорит Fastify подождать внешней отправки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Два маршрутных плагина регистрируют GET /user с префиксами /v1 и /v2. Что происходит при загрузке и при GET /v2/user?",
    "options": [
      "Конфликта нет: /v1/user и /v2/user различны, и каждый обслуживает свой обработчик",
      "Загрузка завершается ошибкой дублирующего маршрута",
      "Загружается только первый плагин",
      "Оба префикса обслуживают обработчик /v1"
    ],
    "correctIndex": 0,
    "explanation": "Префиксы применяются во время компиляции маршрутов, поэтому одинаковые внутренние пути под разными префиксами не сталкиваются, а производительность не страдает.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Маршрут /example/* обрабатывает GET /example/a/b/c.txt. Что такое req.params['*']?",
    "options": [
      "'a'",
      "'a/b/c.txt'",
      "'c.txt'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Wildcard захватывает весь остаток пути, включая слэши, доступный под ключом '*' в request.params.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Маршрут /example/posts/:id? обрабатывает GET /example/posts. Что такое req.params.id?",
    "options": [
      "Пустая строка",
      "Строка 'posts'",
      "undefined; параметр необязателен при синтаксисе с завершающим ?",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Сопоставляются и /example/posts, и /example/posts/1; когда сегмент отсутствует, необязательный параметр равен undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Маршрут /files/:file(^\\d+).png обрабатывает GET /files/12345.png и GET /files/report.png. Что происходит?",
    "options": [
      "Сопоставляются оба; regex игнорируется",
      "Оба получают 404",
      "Второй сопоставляется с file 'report'",
      "Первый сопоставляется с file '12345'; второй не соответствует этому маршруту"
    ],
    "correctIndex": 3,
    "explanation": "Regex-параметры ограничивают сопоставление шаблоном, поэтому нечисловое имя уходит в 404 (или другой маршрут). В документации предупреждают, что regex-маршруты стоят производительности.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "GET-маршрут использует exposeHeadRoute: true. Что возвращает HEAD-запрос по тому же пути?",
    "options": [
      "Заголовки, как их создал GET-обработчик, без тела ответа",
      "404, потому что HEAD не зарегистрирован",
      "Полное тело, как GET",
      "Перенаправление на GET-маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Соседний HEAD-маршрут запускает тот же обработчик, но Node подавляет тело для HEAD-ответов, возвращая только заголовки, например content-length.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Сервер создан с ignoreTrailingSlash: true и существует маршрут /hello. Что происходит при GET /hello/?",
    "options": [
      "404",
      "Он сопоставляется с /hello и обработчик запускается",
      "Он перенаправляет с 301",
      "Загрузка выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "При ignoreTrailingSlash маршрутизатор считает завершающий слэш необязательным, поэтому оба написания достигают одного обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Для GET / существует только маршрут с ограничением версии (constraints: { version: '1.2.0' }). Приходит запрос без заголовка Accept-Version. Что происходит?",
    "options": [
      "Версионный обработчик всё равно запускается",
      "Ошибка валидации 400",
      "404, потому что версионный маршрут требует заголовок Accept-Version; при его наличии версионные маршруты предпочтительны",
      "Запрос направляется в обработчик ошибок по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Ограничения версии сопоставляются по заголовку Accept-Version (семвер). Без него путь, существующий только в версионном виде, возвращает 404; при '1.2.x' обработчик 1.2.0 ему удовлетворяет.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Маршрут имеет constraints: { host: /.*\\.fastify\\.example/ }. Приходит запрос с Host: app.fastify.example. Что происходит?",
    "options": [
      "Нет сопоставления; ограничения host принимают только точные строки",
      "Загрузка завершается ошибкой, потому что ограничениям нужны строки",
      "Сопоставление только с HTTPS",
      "Сопоставляется, и обработчик запускается"
    ],
    "correctIndex": 3,
    "explanation": "Значения ограничения host могут быть строками или RegExp. Регулярка соответствует любому поддомену fastify.example, поэтому запрос достигает обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Схема querystring объявляет ids как тип array с default []. GET /?ids=1&ids=2 запускает обработчик. Что такое request.query.ids?",
    "options": [
      "['1', '2']",
      "Строка '1&ids=2'",
      "[1, 2] как числа",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Повторяющиеся ключи query становятся массивами, а настройка Fastify coerceTypes: 'array' приводит одиночные значения к массивам в соответствии со схемой. Элементы остаются строками без типа items.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Свойство excitement схемы querystring имеет тип integer и default 5. GET / запускает обработчик. Что такое request.query.excitement?",
    "options": [
      "undefined",
      "5, потому что useDefaults заполняет отсутствующие свойства до обработчика",
      "'5' как строка",
      "Обработчик выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "Fastify включает Ajv useDefaults, поэтому объявленные умолчания применяются при валидации и видны в обработчике. Поэтому эхо request.query показывает умолчание.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Схема headers требует 'x-foo'. Запрос приходит без этого заголовка. Что происходит?",
    "options": [
      "Обработчик запускается; заголовки носят информационный характер",
      "Fastify автоматически отвечает 401",
      "Fastify отвечает 400 до обработчика",
      "Заголовок автоматически создаётся пустым"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки валидации заголовков дают тот же ответ валидации 400, что и ошибки тела. Сообщение клиенту называет отсутствующее обязательное свойство заголовка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Схема тела использует content: { 'application/json': { schema: {...} } }, и зарегистрирован YAML-парсер, но записи YAML нет. Приходит YAML-запрос с недопустимым телом. Что происходит?",
    "options": [
      "Он валидируется по JSON-схеме и отклоняется",
      "Загрузка завершается ошибкой",
      "Он отклоняется с 415",
      "Он разбирается, но НЕ валидируется, потому что ни одна запись карты контента не соответствует application/yaml"
    ],
    "correctIndex": 3,
    "explanation": "Валидация по карте контента — точное совпадение по сути MIME. Типы, принимаемые парсером, но отсутствующие в карте, пропускают валидацию — документированная ловушка при добавлении пользовательских парсеров.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "После fastify.addSchema({ $id: 'commonSchema', type: 'object', properties: { hello: { type: 'string' } } }) маршрут использует body: { $ref: 'commonSchema#' }. Приходит POST с { hello: 5 }. Что происходит?",
    "options": [
      "Ошибка валидации 400: hello должно быть строкой",
      "Обработчик запускается; $ref игнорируется",
      "Ошибка сериализации 500",
      "Загрузка выбрасывает FST_ERR_SCH_MISSING_ID"
    ],
    "correctIndex": 0,
    "explanation": "$ref разрешается в общую схему, поэтому Ajv валидирует hello как строку и отклоняет число 5 с 400 до запуска обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Корень добавляет схему с $id 'one'; дочерний плагин добавляет $id 'two', а внучатый — $id 'three'. Что возвращает getSchemas() внутри маршрута внука?",
    "options": [
      "Только 'three'",
      "'one', 'two' и 'three' (его собственная область плюс унаследованные схемы)",
      "Пустой объект",
      "Только 'one'"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() инкапсулирован и накапливается вниз по дереву областей: самый глубокий контекст видит каждую схему предков плюс свою.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Маршрут устанавливает attachValidation: true, и тело недопустимо. Внутри обработчика request.validationError.validationContext равен чему?",
    "options": [
      "'handler'",
      "'schema'",
      "'body'",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "validationContext называет отказавшую часть запроса ('body', 'params', 'querystring' или 'headers'), а validation хранит необработанный результат Ajv рядом с отформатированным сообщением.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "schemaErrorFormatter возвращает new Error('bad input') для ошибок тела. Приходит недопустимое тело. Что видит клиент?",
    "options": [
      "Стандартное сообщение Ajv",
      "500 с 'bad input'",
      "Пустое тело",
      "400 с сообщением 'bad input'"
    ],
    "correctIndex": 3,
    "explanation": "Вывод форматтера становится сообщением об ошибке внутри стандартного тела валидации 400, сохраняя поля statusCode и error без изменений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Маршруты /en и /it делят обработчик, отправляющий reply.routeOptions.config.output, с config { output: 'hello' } и { output: 'ciao' }. GET /it возвращает что?",
    "options": [
      "'ciao'",
      "'hello'",
      "undefined",
      "Ошибку 500"
    ],
    "correctIndex": 0,
    "explanation": "Объекты конфигурации на маршрут следуют за сопоставленным маршрутом, поэтому общий обработчик повторяет собственное значение конфигурации сопоставленного маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Плагин, зарегистрированный с префиксом /api, устанавливает пользовательский обработчик not-found, отправляющий { error: 'api missing' }. Что возвращает GET /api/nope и что насчёт GET /nope?",
    "options": [
      "Оба используют пользовательский обработчик",
      "/api/nope использует пользовательский обработчик; /nope откатывается к стандартному корневому 404",
      "Оба используют стандартный 404",
      "/api/nope получает 404 при загрузке"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики not-found инкапсулированы по области и префиксу: контекст API обрабатывает свои несопоставленные пути, а пути вне его используют унаследованное умолчание.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Маршрут зарегистрирован с logLevel: 'warn'. Во время запроса к нему обработчик вызывает req.log.info('hi'). Что появляется в логах?",
    "options": [
      "Строка info, как обычно",
      "Весь процесс перестаёт журналировать",
      "Ничего для этого вызова info; уровень маршрута его фильтрует, а warn и выше по-прежнему журналируются",
      "Загрузка завершается с FST_ERR_ROUTE_LOG_LEVEL_INVALID"
    ],
    "correctIndex": 2,
    "explanation": "logLevel маршрута и плагина настраивает только логи запросов этой области, переопределяя там стандартный уровень без изменения глобального уровня fastify.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Fastify({ exposeHeadRoutes: false }) имеет один маршрут GET /hello и ни одного маршрута HEAD. Что возвращает HEAD /hello?",
    "options": [
      "200 с заголовками и без тела",
      "Тело GET",
      "Только 405",
      "404, потому что HEAD-близнец не был сгенерирован"
    ],
    "correctIndex": 3,
    "explanation": "При отключённом exposeHeadRoutes и без явного HEAD-маршрута у find-my-way нет HEAD-обработчика для пути, поэтому запрос уходит в обработчик not-found.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Сервер использует caseSensitivity: false и определяет GET /hello. Приходит GET /HELLO. Что происходит?",
    "options": [
      "Он сопоставляется с /hello",
      "404",
      "Перенаправление 301 в нижний регистр",
      "Загрузка выбрасывает исключение"
    ],
    "correctIndex": 0,
    "explanation": "Складывание регистра маршрутизатором сопоставляет статические сегменты без учёта регистра, поэтому /HELLO достигает обработчика /hello. Параметры сохраняют исходный регистр.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "fastify.addHttpMethod('PROPFIND') выполняется до объявления маршрутов, затем регистрируется маршрут PROPFIND со схемой тела. Что истинно?",
    "options": [
      "addHttpMethod должен выполняться после listen()",
      "PROPFIND становится сопоставляемым методом, и валидация тела применяется к нему как к POST/PUT/PATCH",
      "Пользовательские методы молча становятся GET",
      "Схемы отклоняются для пользовательских методов"
    ],
    "correctIndex": 1,
    "explanation": "Регистрация метода заранее позволяет find-my-way маршрутизировать его; в документации PROPFIND числится среди методов, чьи тела валидируются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Зарегистрирован fastify.post('/name::verb', handler). Какой URL ему соответствует?",
    "options": [
      "/postgres/verb",
      "/nameverb",
      "/name:verb",
      "/name::verb (отправлены два двоеточия)"
    ],
    "correctIndex": 2,
    "explanation": "Двойное двоеточие экранируется в одиночное буквальное двоеточие в пути, поэтому /name::verb соответствует URL /name:verb.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Маршрут /download/:file получает GET /download/..%2fsecret.txt. Что такое req.params.file и почему это важно?",
    "options": [
      "'..%2fsecret.txt' без изменений; безопасно для path.join",
      "'' пусто",
      "Автоматически возникает 400",
      "'../secret.txt' после percent-декодирования; соединение с каталогом может выйти за корень, поэтому проверяйте вложенность"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way percent-декодирует параметры до обработчиков, превращая %2f в '/'. Параметры — недоверенный ввод: никогда не соединяйте их через path.join без очистки; предпочитайте @fastify/static.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Маршрут /example/near/:lat-:lng/radius/:r обрабатывает /example/near/15N-30E/radius/20. Каковы параметры?",
    "options": [
      "lat '15N', lng '30E', r '20'",
      "lat '15N-30E', lng undefined, r '20'",
      "lat '15N', lng '30E-radius', r undefined",
      "Все значения числовые"
    ],
    "correctIndex": 0,
    "explanation": "Несколько параметров в одном сегменте разделяются буквальным символом-разделителем (здесь '-'), и каждый именованный захват попадает в request.params как строка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Async-обработчик выбрасывает new Error('boom') без пользовательского обработчика ошибок. Что получает клиент?",
    "options": [
      "Зависшее соединение",
      "JSON-ошибку 500 через стандартный обработчик ошибок (сообщение скрыто в производственно-подобных телах)",
      "200 с пустым телом",
      "Процесс завершается"
    ],
    "correctIndex": 1,
    "explanation": "Выброшенные ошибки направляются в обработчик ошибок; стандартный обработчик сопоставляет неизвестные ошибки с 500 и журналирует детали на сервере.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Обработчик выполняет reply.code(201).send({ id: 7 }). Какой статус и тело получает клиент?",
    "options": [
      "200 с { id: 7 }",
      "201 с пустым телом",
      "201 с { id: 7 }",
      "204, переопределяющий тело"
    ],
    "correctIndex": 2,
    "explanation": "code() (псевдоним status()) устанавливает статус, а send() сериализует объект как JSON. Цепочка работает, потому что code() возвращает reply.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Обработчик отправляет reply.header('x-powered-by', 'fastify').send({ ok: true }). Что может наблюдать клиент?",
    "options": [
      "Только тело JSON",
      "Заголовок запроса в следующем запросе",
      "Ошибку валидации",
      "Заголовок ответа x-powered-by: fastify плюс тело JSON"
    ],
    "correctIndex": 3,
    "explanation": "reply.header() устанавливает заголовки ответа до send. Fastify сам управляет content-type и content-length при отправке объекта.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Обработчик повторяет req.query для GET /search?q=fastify&tag=a&tag=b (без схемы). Что он повторяет?",
    "options": [
      "{ q: 'fastify', tag: ['a', 'b'] }",
      "{ q: 'fastify', tag: 'a' }",
      "{ q: 'fastify', tag: 'a&tag=b' }",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Без схемы разбор query следует семантике Node querystring: повторяющиеся ключи собираются в массивы, а все значения остаются строками.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "schemas-and-validation"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Маршрут устанавливает bodyLimit: 16 и получает JSON-тело в 100 байт. Что происходит?",
    "options": [
      "Обработчик запускается с обрезанным телом",
      "JSON-парсер отклоняет его с 413 Payload Too Large до обработчика",
      "Fastify всё равно читает его",
      "Загрузка выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "bodyLimit уровня маршрута ограничивает вход парсера; превышение даёт ошибку 413 от парсера content-type. Серверное умолчание — 1048576 байт.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Схемы ответа определяют '2xx' со свойствами { value } и 201 с { id }. Обработчик отвечает 201 { id: 1, value: 'v' }. Что отправляется?",
    "options": [
      "{ value: 'v' } из схемы 2xx",
      "Оба свойства",
      "{ id: 1 } из конкретной схемы 201",
      "Ошибка сериализации"
    ],
    "correctIndex": 2,
    "explanation": "Конкретные ключи кодов статуса побеждают ключи диапазонов, например '2xx'. Сериализуется только контракт 201, поэтому value отбрасывается, хотя и удовлетворяет форме диапазона.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Схема ответа имеет default: { properties: { error: { type: 'boolean', default: true } } }. Обработчик отправляет код 418 с { teapot: true }. Что видит клиент?",
    "options": [
      "{ teapot: true }",
      "418 с пустым телом",
      "500",
      "Тело в форме ошибки по схеме default (применено поле error)"
    ],
    "correctIndex": 3,
    "explanation": "Схема ответа 'default' ловит коды без конкретной записи, применяя свой контракт (включая умолчания) и к ответам об ошибках.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "error-handling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "setSerializerCompiler заменён на data => JSON.stringify(data). Обработчик возвращает { id: 1, secret: 's' } при схеме ответа, перечисляющей только id. Что теперь отправляется?",
    "options": [
      "{ \"id\": 1, \"secret\": \"s\" }, потому что пользовательский сериализатор игнорирует белый список схемы",
      "По-прежнему только { id: 1 }",
      "Ничего; пользовательские компиляторы ломают отправку",
      "Ошибка при загрузке"
    ],
    "correctIndex": 0,
    "explanation": "Замена компилятора сериализатора меняет fast-json-stringify на вашу функцию глобально (или на маршрут), поэтому вырезание по схеме больше не происходит. Это осознанный, протекающий компромисс.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Вы устанавливаете валидатор-компилятор на базе Joi. Согласно документации, при ошибке валидации возвращаемая функция должна что делать?",
    "options": [
      "Выбрасывать ошибку Joi",
      "Возвращать { error } (и { value } при успехе), никогда не выбрасывать, чтобы async-хуки не падали на необработанных отклонениях",
      "Сама вызывать reply.send()",
      "Возвращать false"
    ],
    "correctIndex": 1,
    "explanation": "Синхронные пользовательские валидаторы следуют соглашению { value, error } внутри try/catch. Выброс из них вместе с async-хуками preValidation вызывает необработанные отклонения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "async-handlers"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Зарегистрирован fastify.route({ method: ['GET', 'POST'], url: '/items', handler }). Какие запросы достигают обработчика?",
    "options": [
      "Только GET",
      "Все методы, как fastify.all()",
      "GET и POST; DELETE уходит в not-found",
      "Только POST"
    ],
    "correctIndex": 2,
    "explanation": "Массивный method привязывает один обработчик к каждому перечисленному глаголу. Неперечисленные глаголы не соответствуют этому маршруту.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Зарегистрирован fastify.all('/ping', handler), затем приходит PATCH /ping. Что происходит?",
    "options": [
      "404",
      "405 Method Not Allowed",
      "Автоматически отвечает только OPTIONS",
      "Обработчик запускается; all() охватывает каждый поддерживаемый метод, включая PATCH"
    ],
    "correctIndex": 3,
    "explanation": "all() регистрирует обработчик для полного поддерживаемого набора методов, поэтому PATCH достигает его так же, как GET или POST.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Вызывается fastify.get('/', { handler }, handler2), обработчик указан дважды. Что происходит?",
    "options": [
      "Fastify выбрасывает ошибку дублирующего обработчика при регистрации",
      "Молча выигрывает handler2",
      "Оба обработчика запускаются последовательно",
      "Сервер не загружается с ошибкой маршрутизации только при первом запросе"
    ],
    "correctIndex": 0,
    "explanation": "Указание обработчика и в объекте опций, и третьим аргументом сокращения немедленно отклоняется с ошибкой дублирующего обработчика.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Плагин декорирует fastify.decorate('answer', 42). Обработчик маршрута, написанный как стрелочная функция, пытается прочитать this.answer. Каков результат?",
    "options": [
      "42, потому что this — это экземпляр",
      "undefined/ошибка, потому что стрелочные функции сохраняют лексический this вместо привязки к экземпляру",
      "Значение декорации из родительской области",
      "Загрузка всё равно проходит и журналирует один раз"
    ],
    "correctIndex": 1,
    "explanation": "Fastify привязывает this к экземпляру для обработчиков-функций; стрелки игнорируют эту привязку. Предпочитайте параметры или обработчики-функции при использовании this.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Плагин A (зарегистрирован первым) декорирует fastify.mongo. Плагин B (зарегистрирован вторым, не инкапсулирован прочь) использует fastify.mongo в своих маршрутах. Плагин C был зарегистрирован до A и тоже пытается использовать fastify.mongo. Что различается?",
    "options": [
      "B и C работают одинаково",
      "Ни один не работает без fastify-plugin",
      "B работает, потому что плагины загружаются последовательно по порядку; C завершается ошибкой, потому что A ещё не загружен, когда запускается C",
      "C работает, B завершается ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Последовательная загрузка в порядке регистрации — вот что делает register(dbPlugin), затем register(routesUsingDb) каноническим паттерном. Более ранние плагины не видят более поздних декораций.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "После await fastify.register(plugin) код декорирует родительский экземпляр значением 'late'. Плагин уже загружен. Где виден 'late'?",
    "options": [
      "Также внутри области плагина, потому что объекты общие",
      "Нигде; decorate выбрасывает исключение после await",
      "Только внутри маршрутов, зарегистрированных позже внутри плагина",
      "Только в родительских/сестринских областях после этого момента; загруженный инкапсулированный контекст плагина ретроактивно его не получает"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание register завершает инкапсуляцию: более поздние изменения родителя не отражаются внутри уже загруженного контекста плагина.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Плагин с префиксом '/api' и опцией маршрута prefixTrailingSlash: 'no-slash' регистрирует GET /. Какой URL соответствует?",
    "options": [
      "/api без завершающего слэша",
      "Только /api/",
      "И /api, и /api/",
      "Ни один"
    ],
    "correctIndex": 0,
    "explanation": "prefixTrailingSlash: 'no-slash' регистрирует только голый префикс для маршрута '/', переопределяя стандартное поведение 'both', при котором соответствуют /api и /api/.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Схема query записана в сокращённой форме: querystring: { properties: { name: { type: 'string' } } } против полной формы с required. GET /?name=ada проходит. Что истинно?",
    "options": [
      "Сокращённая форма недопустима и выбрасывает исключение при загрузке",
      "Обе формы компилируются; сокращённая просто перечисляет схемы параметров под properties",
      "Только полная форма разрешает приведение типов",
      "required работает только в сокращённой форме"
    ],
    "correctIndex": 1,
    "explanation": "Fastify принимает сокращённые схемы querystring/params, перечисляющие параметры на верхнем уровне или под properties; полная объектная форма добавляет required и другие ключи.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Схема params объявляет id: { type: 'integer' }. GET /users/42 достигает обработчика. Что такое req.params.id?",
    "options": [
      "'42'",
      "undefined",
      "42 (число), приведённое при валидации",
      "Массив ['42']"
    ],
    "correctIndex": 2,
    "explanation": "Приведение Ajv преобразует строку '42' в целое 42, потому что схема это объявляет, повторяя документированный пример params. Без схемы остаётся строка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Используется fastify.register(plugin, (parent) => parent.settings), где более ранний обёрнутый fastify-plugin плагин декорировал settings = { hello: 'world' }. Какие опции получает plugin?",
    "options": [
      "{} пустой объект",
      "Весь экземпляр Fastify",
      "Загрузка плагина завершается ошибкой",
      "{ hello: 'world' }, вычисленное из родительского экземпляра во время регистрации"
    ],
    "correctIndex": 3,
    "explanation": "register принимает функцию опций, получающую последний внешний экземпляр, позволяя плагину потреблять декорации предшествующих плагинов в соответствии с порядком регистрации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Каков правильный порядок жизненного цикла запроса в Fastify?",
    "options": [
      "Routing, onRequest, preParsing, Parsing, preValidation, Validation, preHandler, handler, preSerialization, onSend, onResponse",
      "onRequest, Routing, Validation, preParsing, handler, onSend",
      "preHandler, preParsing, onRequest, handler, onResponse, onSend",
      "Routing, preHandler, Validation, preValidation, handler, onRequest"
    ],
    "correctIndex": 0,
    "explanation": "После маршрутизации и логгера экземпляра хуки выполняются в порядке onRequest, preParsing, parsing, preValidation, валидация по схеме, preHandler, обработчик, preSerialization, onSend и наконец onResponse после отправки ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Что такое request.body внутри onRequest-хука?",
    "options": [
      "Разобранное JSON-тело",
      "Всегда undefined, потому что разбор ещё не произошёл",
      "Необработанный Buffer полезной нагрузки",
      "Объект querystring"
    ],
    "correctIndex": 1,
    "explanation": "onRequest выполняется до preParsing и parsing, поэтому там request.body равен undefined. Вместо этого читайте заголовки или необработанные потоки; разобранное тело существует начиная с preValidation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что может вернуть preParsing-хук или передать в свой обратный вызов?",
    "options": [
      "Обычный объект тела",
      "Объект reply",
      "Заменяющий поток полезной нагрузки, который должен быть потоком",
      "undefined, чтобы пропустить разбор"
    ],
    "correctIndex": 2,
    "explanation": "preParsing получает поток полезной нагрузки и может заменить его другим потоком (например, распаковщиком). В документации советуют устанавливать receivedEncodedLength, чтобы проверки content-length оставались правильными.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Где валидация по схеме находится относительно preValidation-хука?",
    "options": [
      "Валидация выполняется до preValidation",
      "Валидация и preValidation — одна фаза",
      "preValidation выполняется только при ошибке валидации",
      "preValidation выполняется до фазы Validation, поэтому может изменить тело под схему"
    ],
    "correctIndex": 3,
    "explanation": "Диаграмма жизненного цикла помещает preValidation до Validation. Поэтому preValidation-хук может обогатить request.body (например, внедрить сгенерированный ключ), и валидация пройдёт.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Почему preHandler — документированное место для аутентификации уровня маршрута, нуждающейся в проверенном входе?",
    "options": [
      "Он выполняется после валидации, поэтому обработчики и более поздние хуки могут доверять формам params, query и body",
      "Он выполняется до разбора, поэтому тела дёшевы",
      "Это единственный хук, который может отправлять ответы",
      "Он заменяет обработчик ошибок"
    ],
    "correctIndex": 0,
    "explanation": "preHandler выполняется после валидации по схеме, что делает его безопасным местом для проверок auth, зависящих от корректного входа. preValidation подходит для более ранних нужд, например внедрения полей до валидации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Когда preSerialization-хук пропускается?",
    "options": [
      "Никогда; он всегда выполняется",
      "Когда полезная нагрузка — строка, Buffer, поток или null",
      "Только в async-обработчиках",
      "Только для ответов об ошибках"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization преобразует объектные тела до сериализации. Строковые, Buffer, потоковые и null-тела его обходят, потому что отправляются в основном как есть.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Какие типы тел может подменять onSend-хук?",
    "options": [
      "Только обычные объекты",
      "Любую функцию",
      "Строку, Buffer, поток, ReadableStream, Response или null",
      "Только объекты и массивы"
    ],
    "correctIndex": 2,
    "explanation": "onSend видит сериализованное тело и может заменить его строкой, Buffer, потоком или null для отправки пустого тела. Возврат null опускает заголовок content-length, в отличие от пустой строки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что onResponse-хук ещё может делать после отправки ответа?",
    "options": [
      "Отправить второй ответ",
      "Перезапустить обработчик",
      "Изменить код статуса",
      "Выдавать метрики или логи; он больше не может отправлять данные клиенту"
    ],
    "correctIndex": 3,
    "explanation": "onResponse срабатывает после завершения исходящего ответа, поэтому подходит для статистики и внешней отчётности. Ответ сокета завершён; reply.send() там слишком поздно.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Когда выполняется onError-хук и чего следует избегать?",
    "options": [
      "До пользовательского обработчика ошибок; он для журналирования, не должен изменять ошибку, и вызов reply.send() там выбрасывает исключение",
      "После ответа setErrorHandler; он может переписать ответ",
      "Только при загрузке сервера",
      "Он полностью заменяет setErrorHandler"
    ],
    "correctIndex": 0,
    "explanation": "onError наблюдает ошибки до того, как setErrorHandler их отформатирует. В документации предупреждают не использовать его для изменения ошибки и отмечают, что reply.send() внутри него выбрасывает исключение.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что истинно об onTimeout-хуке?",
    "options": [
      "В нём ещё можно отправить ответ",
      "Он срабатывает при тайм-ауте запроса и разорванном сокете, поэтому клиенту нельзя отправить данные",
      "Он заменяет connectionTimeout",
      "Он выполняется до onRequest"
    ],
    "correctIndex": 1,
    "explanation": "onTimeout — это хук мониторинга для тайм-аутов уровня сокета (connectionTimeout). К моменту его выполнения соединение потеряно, поэтому он не может спасти ответ.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что сигнализирует onRequestAbort-хук и с какой оговоркой?",
    "options": [
      "Завершённый запрос; всегда надёжно",
      "Завершение работы сервера; всегда надёжно",
      "Клиент закрыл соединение до завершения обработки; обнаружение не полностью надёжно",
      "Ошибка валидации"
    ],
    "correctIndex": 2,
    "explanation": "onRequestAbort сообщает о вероятных отключениях клиента во время обработки. Fastify документирует, что обнаружение прерывания клиентом несовершенно, поэтому относитесь к нему как к подсказке для очистки, а не как к гарантии.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "В какой позиции хуки уровня маршрута выполняются внутри своей категории?",
    "options": [
      "Всегда первыми",
      "Чередуются случайно",
      "Они заменяют общие хуки",
      "Всегда последними, после общих (экземпляра/плагина) хуков того же типа"
    ],
    "correctIndex": 3,
    "explanation": "Хуки, объявленные в опциях маршрута, добавляются после общих хуков этой фазы. Поэтому preHandler уровня маршрута выполняется после глобальных и инкапсулированных preHandler-хуков.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Как инкапсуляция влияет на хуки?",
    "options": [
      "Все хуки, кроме onClose, инкапсулированы; хук применяется к своему контексту и потомкам, а родительские хуки наследуются вниз",
      "Хуки никогда не инкапсулированы",
      "Родительские хуки никогда не выполняются внутри дочерних контекстов",
      "Хуки применяются только к корневому экземпляру"
    ],
    "correctIndex": 0,
    "explanation": "addHook() внутри области плагина затрагивает маршруты этой области и вложенных областей. Исключение — onClose: он глобален, при этом хуки дочерних плагинов выполняются раньше родительских.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какой набор является хуками приложения (а не запроса)?",
    "options": [
      "onRequest, preHandler, onSend",
      "onReady, onListen, onClose, preClose, onRoute, onRegister",
      "preSerialization, onError, onTimeout",
      "preParsing, onResponse, onRequestAbort"
    ],
    "correctIndex": 1,
    "explanation": "Хуки приложения срабатывают вокруг загрузки, маршрутизации и завершения, а не отдельных запросов: onReady, onListen, onClose, preClose, onRoute и onRegister.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Какое ограничение действует внутри onReady-хуков?",
    "options": [
      "Они не могут быть async",
      "Они выполняются после первого запроса",
      "Они выполняются последовательно до прослушивания и не могут менять маршруты или добавлять новые хуки",
      "Они получают request и reply"
    ],
    "correctIndex": 2,
    "explanation": "onReady-хуки завершаются последовательно до того, как сервер начнёт принимать соединения, и не должны изменять маршрутизацию. Каноничное применение — прогрев кеша там.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Когда onListen-хук НЕ выполняется?",
    "options": [
      "При обычном listen()",
      "Только внутри плагинов",
      "Он всегда выполняется при загрузке",
      "Когда сервер запускается через inject() или ready() вместо listen()"
    ],
    "correctIndex": 3,
    "explanation": "onListen-хуки срабатывают, когда сокет начинает прослушивание. inject() и ready() никогда не открывают этот сокет, поэтому хуки пропускаются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "В каком состоянии находится сервер, когда при close() выполняются onClose-хуки?",
    "options": [
      "Уже перестал прослушивать, запросы в полёте осушены, соединения закрыты; безопасно освобождать пулы базы данных",
      "Всё ещё принимает новые запросы",
      "Ещё не загружен",
      "Ждёт первого запроса"
    ],
    "correctIndex": 0,
    "explanation": "close() останавливает прослушивание и осушает соединения до запуска onClose-хуков (сначала дочерние плагины). Поэтому onClose — безопасное место для закрытия пулов и файлов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Чем preClose отличается от onClose?",
    "options": [
      "preClose идентичен, но раньше в порядке регистрации",
      "preClose выполняется, пока сервер не полностью остановился и работа в полёте продолжается; он для принудительного завершения состояния, например открытых WebSocket, блокирующих закрытие",
      "preClose выполняется только при ошибках",
      "preClose заменяет close()"
    ],
    "correctIndex": 1,
    "explanation": "preClose срабатывает, пока сервер закрывается, но всё ещё живой (новые запросы могут получать 503). Плагины используют его, чтобы принудительно завершить сокеты или SSE-потоки, чтобы server.close() мог завершиться.",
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
    "question": "Что получает onRoute-хук?",
    "options": [
      "request и reply",
      "Только экземпляр Fastify",
      "Объект routeOptions с method, url (включая префикс), routePath (без префикса), schema и другим; он может изменять опции, например добавлять preSerialization-хуки",
      "Обратный вызов done для async-работы"
    ],
    "correctIndex": 2,
    "explanation": "onRoute синхронен и инкапсулирован, срабатывает при регистрации каждого маршрута. Авторы плагинов используют его для инспекции или расширения опций маршрута, например добавление хука сериализации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Когда срабатывает onRegister и когда нет?",
    "options": [
      "После загрузки всех плагинов; всегда",
      "На каждый запрос",
      "Только при close()",
      "До запуска кода нового контекста инкапсуляции; он не вызывается для плагинов, обёрнутых fastify-plugin, потому что новый контекст не образуется"
    ],
    "correctIndex": 3,
    "explanation": "onRegister наблюдает новые контексты (экземпляр и опции), чтобы плагины могли подготовить ограниченное состояние, например нарезать общий массив под каждый контекст. fastify-plugin его пропускает, поскольку инкапсуляция обходится.",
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
    "question": "Как досрочно ответить на запрос из хука?",
    "options": [
      "Вызвать reply.send() и остановить цепочку (пропустить done для callback; для async-хуков отправить до возврата или вернуть reply для отложенных отправок)",
      "Выбросить специальную тихую ошибку",
      "Установить заголовок и продолжить",
      "Вызвать обработчик вручную"
    ],
    "correctIndex": 0,
    "explanation": "Ответ из хука завершает жизненный цикл: callback-хуки отвечают без вызова done, async-хуки должны отправить до разрешения, а отложенные отправки должны возвращать reply, чтобы избежать двойного выполнения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что идёт не так, если хук смешивает обратный вызов done с async/возвратом промиса?",
    "options": [
      "Ничего; учитываются оба",
      "Цепочка хуков может выполнить обработчики дважды из-за дублирующего вызова",
      "Хук игнорируется",
      "Загрузка завершается ошибкой"
    ],
    "correctIndex": 1,
    "explanation": "У async-хуков нет параметра done. Вызов done всё равно (или возврат промиса из callback-хука) запутывает жизненный цикл и может дважды запустить остаток цепочки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Как хук должен отклонить запрос с выбранным кодом статуса?",
    "options": [
      "Вернуть число статуса",
      "Вызвать reply.code(n) и продолжить как обычно",
      "Выбросить (async) или передать ошибку в done(); сначала вызвать reply.code(n) для пользовательского кода",
      "Журналировать и вернуть null"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки хуков автоматически направляются в обработчик ошибок. Установка reply.code(400) перед done(new Error(...)) заставляет обработчик ошибок использовать 400 вместо стандартного 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Каков документированный паттерн передачи хуком обработанных данных (например, аутентифицированного пользователя) обработчикам?",
    "options": [
      "Изменить request.body",
      "Сохранить в заголовке ответа",
      "Вернуть из хука",
      "Прикрепить новое пользовательское свойство, например request.authenticatedUser, в хуке, не трогая основные свойства (и объявить его в TypeScript module augmentation)"
    ],
    "correctIndex": 3,
    "explanation": "Хуки обычно внедряют новые свойства в объект запроса для последующих обработчиков. В документации предупреждают не изменять основные свойства и показывают соответствующее расширение интерфейса TypeScript.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "typescript"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Как модель инкапсуляции Fastify описывает контексты плагинов?",
    "options": [
      "register() создаёт дочерний контекст, наследующийся от родителя (DAG); декорации текут только к потомкам",
      "Каждый плагин делит один глобальный экземпляр",
      "Плагины выполняются в изолированных процессах",
      "Инкапсуляция затрагивает только маршруты, а не декорации"
    ],
    "correctIndex": 0,
    "explanation": "Каждый register() создаёт инкапсулированный дочерний экземпляр, наследующий декорации, хуки и схемы от предков. Изменения в дочернем элементе никогда не протекают к родителям или братьям.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Если плагин декорирует fastify.cache внутри своей области, какой код может получить доступ к fastify.cache?",
    "options": [
      "Родительский экземпляр и все братья",
      "Только контекст этого плагина и его потомки",
      "Каждый маршрут приложения",
      "Никто; декорации приватны для функции плагина"
    ],
    "correctIndex": 1,
    "explanation": "Декорации видны вниз по дереву инкапсуляции. Родители и братья не видят декораций дочернего элемента, если плагин не использует fastify-plugin для разрыва инкапсуляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Родитель декорирует массив; дочерний плагин в него добавляет элементы. Что наблюдает родитель?",
    "options": [
      "Изолированную копию; добавления невидимы",
      "Ошибку загрузки",
      "Ту же ссылку на массив; изменения видны родителю, если контекст не нарезает/копирует его (например, в onRegister)",
      "Общими являются только строки"
    ],
    "correctIndex": 2,
    "explanation": "Наследование делит ссылки на объекты между контекстами. В документации показан onRegister-хук, нарезающий массив под каждый контекст, чтобы получить настоящую изоляцию по контекстам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Какие метаданные может нести fastify-plugin (name, dependencies, version range) и зачем?",
    "options": [
      "Никакие; он устанавливает только skip-override",
      "Префиксы маршрутов для своих маршрутов",
      "Строку подключения к базе данных",
      "Имя плагина плюс объявленные зависимости и поддерживаемый диапазон версий Fastify, проверяемые при загрузке"
    ],
    "correctIndex": 3,
    "explanation": "Обёртка через fastify-plugin позволяет плагину объявить своё имя, имена, от которых он зависит, и совместимые диапазоны семвер Fastify. Отсутствующие зависимости завершаются ошибкой быстро при загрузке, а не при первом запросе.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Каков ручной (нерекомендуемый) эквивалент fastify-plugin?",
    "options": [
      "plugin[Symbol.for('skip-override')] = true перед экспортом",
      "fastify.skipEncapsulation = true",
      "Обёртка маршрутов в плагин",
      "Установка fp = true в опциях"
    ],
    "correctIndex": 0,
    "explanation": "Установка Symbol.for('skip-override') на функцию плагина говорит Fastify пропустить создание нового контекста. В документации рекомендуют fastify-plugin, потому что он также обрабатывает совместимость версий и будущие изменения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Как объявляются и проверяются зависимости плагинов?",
    "options": [
      "Только порядком require()",
      "Обёрнутый fastify-plugin плагин перечисляет имена зависимостей; загрузка завершается ошибкой, если именованный плагин не зарегистрирован",
      "Зависимости — только документация",
      "Через схемы маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Именованные плагины образуют граф зависимостей: плагин, зависящий от 'db', должен загружаться после плагина, зарегистрированного под этим именем, иначе загрузка завершится ошибкой вместо загадочного провала позже.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какова главная цель fastify.decorate()?",
    "options": [
      "Добавлять маршруты",
      "Стилизовать JSON-вывод",
      "Прикреплять повторно используемые значения или сервисы (например, клиент базы данных) к инкапсулированным экземплярам для совместного использования обработчиками и плагинами",
      "Заменять валидацию по схеме"
    ],
    "correctIndex": 2,
    "explanation": "decorate() превращает сервисы и утилиты в свойства экземпляра, доступные везде, где они нужны в области, избегая повторных require или глобальных синглтонов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Что происходит, когда decorate() повторно использует существующее имя свойства в той же области?",
    "options": [
      "Оно молча перезаписывается",
      "Оно затеняется только в дочерних элементах",
      "Вместо этого регистрируется маршрут",
      "Fastify выбрасывает FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 3,
    "explanation": "Дублирующие декорации — ошибки, защищающие от случайных коллизий между плагинами. Если важна идемпотентность, сначала проверяйте через hasDecorator().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что сообщают hasDecorator(name) и getDecorator(name)?",
    "options": [
      "Существует ли декорация (включая унаследованные) и её текущее значение в этом контексте",
      "Только декорации собственной области",
      "Схемы маршрутов",
      "Количество хуков"
    ],
    "correctIndex": 0,
    "explanation": "hasDecorator отражает инкапсулированный взгляд: унаследованные декорации считаются присутствующими. getDecorator возвращает значение, видимое из вызывающего контекста.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Что добавляет decorateReply() и где это можно использовать?",
    "options": [
      "Новый HTTP-метод",
      "Метод/свойство на каждом объекте reply внутри области декорации (и потомков)",
      "Заголовок запроса",
      "Глобальный помощник на Object.prototype"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply расширяет прототип reply для области, например reply.ok(payload), отправляющий стандартный конверт. Инкапсуляция ограничивает видимость, как у других декораций.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что добавляет decorateRequest() и каков типичный сценарий использования?",
    "options": [
      "Помощник reply",
      "Опции сокетов",
      "Свойства объектов request в области, например поле user, заполняемое auth preHandler-хуком",
      "Компилятор схем"
    ],
    "correctIndex": 2,
    "explanation": "decorateRequest заранее объявляет свойства запроса, чтобы обработчики могли полагаться на их существование (обычно устанавливаются хуками). И декорации request, и reply подчиняются инкапсуляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Как ведёт себя декорация на базе геттера?",
    "options": [
      "Вычисляется один раз во время decorate",
      "Её никогда нельзя прочитать",
      "Она превращается в маршрут",
      "Геттер выполняется при каждом доступе с экземпляром в качестве this, поэтому отражает текущее декорированное состояние, а не устаревший захват"
    ],
    "correctIndex": 3,
    "explanation": "Передача { getter() { ... } } определяет свойство, чей геттер вычисляется при доступе и привязан к экземпляру. Зависимости между декорациями обычно выражают именно так.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Зачем инкапсулировать декорацию reply внутри плагина вместо декорирования в корне?",
    "options": [
      "Корневые декорации видны везде; область ограничивает помощник (и его имя) маршрутами, которые должны его использовать, и избегает коллизий",
      "Декорации reply нельзя использовать в корне",
      "Инкапсуляция делает reply быстрее",
      "Корневые декорации reply ломают inject()"
    ],
    "correctIndex": 0,
    "explanation": "Ограничение декораций reply/request областью сохраняет API плагинов локальными. Помощник с именем reply.sendData, зарегистрированный широко, рискует столкнуться с ожиданиями соседних плагинов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какой логгер использует Fastify при передаче logger: true?",
    "options": [
      "console.log с pretty-печатью",
      "Встроенный экземпляр pino, выдающий структурированные JSON-строки логов",
      "Winston по умолчанию",
      "Node util.debuglog"
    ],
    "correctIndex": 1,
    "explanation": "Fastify поставляет pino как свой логгер; logger: true включает его на стандартном уровне. Передайте объект опций, чтобы настроить уровень, сериализаторы, редакцию или транспорты.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Где создаётся дочерний логгер на запрос и какую привязку он несёт?",
    "options": [
      "В onResponse, привязан к коду статуса",
      "В обработчике, только если пользователь его вызовет",
      "Во время фазы Instance Logger жизненного цикла, привязан с id запроса (и уровнем/сериализаторами для маршрута)",
      "При загрузке, общий для всех запросов"
    ],
    "correctIndex": 2,
    "explanation": "Fastify создаёт request.log как дочерний pino-элемент рано в жизненном цикле с привязкой id запроса, поэтому каждая строка лога в хуках и обработчиках относится к этому запросу.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Как id запросов можно контролировать из фабрики?",
    "options": [
      "Нельзя; id — только случайные UUID",
      "Декорированием request.id",
      "Через схему маршрута",
      "requestIdHeader называет входящий заголовок для повторного использования как id, а genReqId(request) может генерировать пользовательские id"
    ],
    "correctIndex": 3,
    "explanation": "requestIdHeader (например, 'request-id') принимает id, предоставленный клиентом, а genReqId позволяет детерминированно выпускать id (счётчики, id трассировки). Оба появляются в логах.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Что подавляет disableRequestLogging: true?",
    "options": [
      "Автоматические строки лога входящего/завершённого запроса, а ручные вызовы req.log по-прежнему работают",
      "Весь вывод логов, включая ошибки",
      "Только логи ошибок",
      "Логгер целиком"
    ],
    "correctIndex": 0,
    "explanation": "disableRequestLogging отключает встроенные по запросу строки Fastify (полезно при высокой нагрузке или когда onResponse делает пользовательские метрики). Логи приложения через req.log продолжают работать как обычно.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Как не допустить попадания заголовков авторизации в логи?",
    "options": [
      "Установив logLevel: 'silent'",
      "С путями pino redact в опциях логгера, например redact: ['req.headers.authorization']",
      "Удалив заголовки в схеме",
      "Редакция невозможна"
    ],
    "correctIndex": 1,
    "explanation": "Опции логгера принимают пути redact pino; затем вывод сериализатора показывает '[Redacted]'. Редактируйте токены и секреты до сериализации объектов запроса.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Что настраивают pino-сериализаторы в логировании Fastify?",
    "options": [
      "HTTP-коды статуса",
      "Сопоставление маршрутов",
      "Как объекты вроде req, res и err отображаются в каждой строке лога",
      "Компиляцию схем"
    ],
    "correctIndex": 2,
    "explanation": "Сериализаторы формируют поля req/res/err, которые Fastify по умолчанию журналирует. Пользовательские сериализаторы могут обрезать заголовки или включать только выбранные поля, чтобы контролировать объём и чувствительность.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Как pretty-печатать логи при разработке с Fastify?",
    "options": [
      "Это встроено в производственные умолчания",
      "Установить NODE_ENV=pretty",
      "Использовать console.log вместо req.log",
      "Передавать опции транспорта pino, например logger: { transport: { target: 'pino-pretty' } }, только при разработке"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку логгер Fastify — это pino, его опции проходят насквозь, включая транспорты. Pretty-транспорты стоят пропускной способности, поэтому в продакшене сырой JSON уходит коллектору.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какие парсеры тел Fastify предоставляет из коробки?",
    "options": [
      "application/json и text/plain нативно; другим типам нужен пользовательский парсер или возвращается 415",
      "JSON, XML, YAML и тела форм — всё встроено",
      "Только JSON",
      "Парсеров нет; обработчики читают request.raw"
    ],
    "correctIndex": 0,
    "explanation": "Ядро Fastify разбирает application/json (оптимизировано) и text/plain (строка). Всё остальное, например XML или тела форм, требует addContentTypeParser или плагин, иначе запросы завершаются с 415.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Как регистрируется пользовательский парсер content-type?",
    "options": [
      "fastify.setBodyParser(type, fn)",
      "fastify.addContentTypeParser(type, [options], parserFn), где parserFn — callback или async (req, payload)",
      "Декорированием request.body",
      "Только ключом content в схеме маршрута"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser привязывает тип контента к функции-парсеру. Опции, например parseAs ('string' | 'buffer') и bodyLimit, управляют тем, как полезная нагрузка достигает вашей функции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Когда пользовательскому парсеру следует использовать parseAs: 'buffer'?",
    "options": [
      "Для JSON-тел",
      "Никогда; буферы не поддерживаются",
      "Когда обработчику нужны необработанные байты, например бинарные загрузки, подписи или octet-stream тела",
      "Только для text/plain"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' передаёт вашему парсеру Buffer полной полезной нагрузки для контрольных сумм, распаковки или бинарных форматов. parseAs: 'string' подходит для текстовых форматов, которые вы затем декодируете сами.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Что обеспечивает опция bodyLimit в addContentTypeParser (или на маршруте/сервере)?",
    "options": [
      "Размер ответа",
      "Длину querystring",
      "Хранение логов",
      "Максимальное число байт полезной нагрузки, которое примет парсер; большие тела отклоняются (413)"
    ],
    "correctIndex": 3,
    "explanation": "Каждый парсер получает ограничение по байтам (по умолчанию — серверное bodyLimit). Заменяющие потоки preParsing также проверяются по нему с учётом receivedEncodedLength.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что происходит, если вызвать addContentTypeParser для уже зарегистрированного типа, например application/json?",
    "options": [
      "Выбрасывается исключение; сначала удалите существующий парсер через removeContentTypeParser(), если действительно нужно его заменить",
      "Он молча заменяет парсер",
      "Схемы перестают работать",
      "Маршрут должен объявить это тоже"
    ],
    "correctIndex": 0,
    "explanation": "Дублирующая регистрация парсера вызывает FST_ERR_CTP_ALREADY_PRESENT. Замена встроенного означает явное его удаление, затем добавление своего.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Что меняет trustProxy: true в Fastify()?",
    "options": [
      "Автоматически включает HTTPS",
      "Заставляет request.ip (и protocol) учитывать заголовки X-Forwarded-* от прокси",
      "Доверяет всем сертификатам",
      "Отключает валидацию заголовков"
    ],
    "correctIndex": 1,
    "explanation": "За прокси trustProxy заставляет Fastify выводить request.ip из заголовков перенаправления, а не из адреса сокета. Включайте только когда доверенный прокси устанавливает эти заголовки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Для корректного POST хуки добавляют метки в массив: onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse. В каком порядке окажется массив в итоге?",
    "options": [
      "preParsing, onRequest, preHandler, preValidation, handler, onSend, preSerialization, onResponse",
      "onRequest, preHandler, preValidation, preParsing, handler, onResponse, onSend, preSerialization",
      "onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse",
      "handler первый, хуки после"
    ],
    "correctIndex": 2,
    "explanation": "Это порядок жизненного цикла с валидацией по схеме (без метки хука) между preValidation и preHandler. onResponse выполняется последним, после отправки ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "У POST некорректное тело (отсутствует обязательное поле). Какие обработчики/хуки выполняются до ответа 400?",
    "options": [
      "Выполняются handler и preHandler, затем валидация внутри handler",
      "Ничего не выполняется; валидация идёт первой",
      "Выполняется только onResponse",
      "Выполняются onRequest, preParsing и preValidation; валидация завершается ошибкой, поэтому preHandler и handler никогда не запускаются"
    ],
    "correctIndex": 3,
    "explanation": "Валидация находится в жизненном цикле между preValidation и preHandler. Ошибка прерывает обработку и передаёт управление обработчику ошибок с кодом 400 до выполнения preHandler или пользовательского handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Callback-хук onRequest вызывает reply.code(401).send({ error: 'no' }) и никогда не вызывает done(). Что происходит с остальными хуками и handler?",
    "options": [
      "Цепочка останавливается; ответом является 401, а parsing/preHandler/handler никогда не выполняются",
      "Они всё равно выполняются, и reply.send выбрасывает исключение",
      "Fastify ждёт бесконечно",
      "Handler выполняется с пустым телом"
    ],
    "correctIndex": 0,
    "explanation": "Ответ из callback-хука без вызова done останавливает жизненный цикл. Проверки аутентификации в onRequest используют именно этот паттерн, чтобы дёшево отклонять запросы до парсинга.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Async-хук preHandler планирует setTimeout(() => reply.send({ from: 'hook' }), 10) и ничего не возвращает. Что идёт не так и как это исправить?",
    "options": [
      "Ничего; отложенные отправки всегда работают",
      "Выполнение продолжается в handler и может произойти двойная отправка (FST_ERR_REP_ALREADY_SENT); исправление — возвращать reply из хука",
      "Хук должен стать маршрутом",
      "Установить reply.code до тайм-аута"
    ],
    "correctIndex": 1,
    "explanation": "Async-хук завершается немедленно, поэтому жизненный цикл продолжается. Возврат reply сигнализирует Fastify подождать отправку, которая происходит вне цепочки промисов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Схема тела требует importantKey. Хук preValidation устанавливает request.body = { ...request.body, importantKey: 'generated' }. Клиент не прислал importantKey. Что происходит?",
    "options": [
      "400, потому что валидация уже выполнилась",
      "500, потому что тела неизменяемы",
      "Валидация проходит, потому что preValidation выполняется до фазы Validation",
      "Хук выбрасывает FST_ERR_HOOK_INVALID_HANDLER"
    ],
    "correctIndex": 2,
    "explanation": "preValidation может на законных основаниях обогатить распарсенное тело до его проверки Ajv. То же обогащение в preHandler было бы слишком поздним: валидация уже завершилась бы ошибкой 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Хук preParsing распаковывает gzip: возвращает zlib.createGunzip(), куда подаётся поток payload, и устанавливает receivedEncodedLength. Что затем получает JSON-парсер?",
    "options": [
      "Сжатые байты без изменений",
      "Объект, созданный хуком",
      "Ничего; возврат потока пропускает парсинг и приводит к 415",
      "Распакованный поток, который парсер content-type использует как тело"
    ],
    "correctIndex": 3,
    "explanation": "preParsing заменяет поток payload до парсинга. Распаковка, расшифровка и подобные преобразования потоков относятся сюда, при этом receivedEncodedLength следует поддерживать в актуальном состоянии для проверок размера.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Async-хук preSerialization возвращает { wrapped: payload }. Handler отправляет { id: 1 } без схемы ответа. Какой JSON получит клиент?",
    "options": [
      "{ wrapped: { id: 1 } }",
      "{ id: 1 }",
      "Ошибку: хуки не могут менять payload",
      "{ wrapped: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization может заменить payload до сериализации. Обёртки-конверты и очистка полей происходят здесь при условии, что схема ответа (если она есть) согласуется с новой формой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Тот же preSerialization-хук с обёрткой существует, но handler делает reply.send('plain text'). Что получит клиент?",
    "options": [
      "{ wrapped: 'plain text' }",
      "'plain text' без изменений; preSerialization не вызывается для строковых payload",
      "Ошибку 500",
      "Всегда JSON-строку '\"plain text\"'"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization пропускается для строк, Buffer, потоков и null. Вместо него используйте onSend, когда нужно преобразовать уже сериализованные строковые payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Хук onSend возвращает payload.replace('cat', 'dog') для текстового ответа 'the cat sat'. Какое тело будет отправлено?",
    "options": [
      "'the cat sat' без изменений",
      "Ошибка: onSend не может возвращать строки",
      "'the dog sat'",
      "JSON-объектная форма"
    ],
    "correctIndex": 2,
    "explanation": "onSend получает сериализованную строку для текстовых payload и может вернуть строку-замену. Именно поэтому onSend — подходящая фаза для финальных текстовых преобразований и маркеров сжатия.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Хук onSend устанавливает reply.code(304) и возвращает null в качестве нового payload. Что наблюдает клиент?",
    "options": [
      "304 с исходным телом",
      "200 с текстом 'null'",
      "Ошибку хука",
      "304 с пустым телом и без заголовка content-length, установленного из payload"
    ],
    "correctIndex": 3,
    "explanation": "Возврат null очищает payload; Fastify затем не устанавливает content-length (в отличие от возврата '', который устанавливает content-length: 0). В сочетании с кодом 304 это документированный паттерн условного ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Хук onResponse пытается выполнить reply.send({ late: true }), чтобы добавить метрики в тело. Что происходит?",
    "options": [
      "Ничего не отправляется; ответ уже ушёл, поэтому последующие отправки игнорируются/выбрасывают ошибки already-sent",
      "Тело получает позднее поле",
      "Клиент получает второй ответ",
      "Fastify буферизует до завершения onResponse"
    ],
    "correctIndex": 0,
    "explanation": "onResponse выполняется после отправки; он предназначен для побочных эффектов, таких как отправка метрик. Изменять там ответ по замыслу невозможно.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Существуют и хук onError (только логирование), и пользовательский setErrorHandler. Handler выбрасывает ошибку с кодом 400. Что выполняется и в каком порядке?",
    "options": [
      "Сначала setErrorHandler, затем onError",
      "Сначала onError логирует, затем setErrorHandler формирует ответ",
      "Выполняется только onError",
      "Ни один; обработчик по умолчанию всегда побеждает"
    ],
    "correctIndex": 1,
    "explanation": "onError — это хук наблюдаемости, выполняемый до обработчика ошибок (пользовательского). Поскольку он не должен отправлять или изменять ответ, обработчик ошибок остаётся полностью ответственным за ответ.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Хук onError вызывает reply.send({ handled: true }), намереваясь самому ответить на ошибку. Что делает Fastify?",
    "options": [
      "Отправляет { handled: true } и пропускает обработчик ошибок",
      "Пишет предупреждение в лог и продолжает",
      "Выбрасывает исключение; onError не предназначен для отправки ответов (вместо этого используйте setErrorHandler)",
      "Преобразует отправку в ответ с ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "В документации указано, что вызов reply.send внутри onError выбрасывает исключение. Форматирование ошибок относится к setErrorHandler (или errorHandler маршрута), а onError зарезервирован для логирования.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "preHandler выполняет reply.code(403); done(new Error('forbidden zone')). Какой статус получит клиент?",
    "options": [
      "500 — значение по умолчанию для выброшенных ошибок",
      "401 автоматически",
      "200 с пустым телом",
      "403, потому что reply.code, установленный перед done(error), используется обработкой ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Передача ошибки в done направляет её через обработку ошибок reply с учётом ранее установленного reply.code(). Для async-хуков тот же результат даёт выброс исключения после установки кода.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Глобальный preHandler добавляет 'global', а опции маршрута определяют preHandler, добавляющий 'route'. Для этого маршрута какой порядок наблюдается?",
    "options": [
      "global, route (хуки уровня маршрута выполняются последними в своей категории)",
      "route, global",
      "Выполняется только route",
      "Порядок определяется временем регистрации в обоих случаях"
    ],
    "correctIndex": 0,
    "explanation": "Хуки уровня маршрута всегда выполняются последними в своей категории, после общих хуков экземпляра/плагина. Поэтому глобальное логирование onRequest предшествует маршрутным проверкам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "preHandler аутентификации добавлен внутри плагина, зарегистрированного с префиксом /admin. Корневой маршрут /public не имеет такого хука в своей области. Что происходит при запросах к каждому из них?",
    "options": [
      "Оба защищены",
      "Только маршруты /admin выполняют хук аутентификации; /public не затронут, потому что хуки инкапсулированы",
      "Ни один не выполняет хук",
      "/public выполняет его, потому что хуки глобальны"
    ],
    "correctIndex": 1,
    "explanation": "addHook внутри инкапсулированного контекста применяется к маршрутам этого контекста (и потомкам). Соседние/корневые маршруты вне контекста не наследуют эту защиту.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Существует корневой хук логирования onRequest, а маршруты находятся внутри дочернего плагина. Срабатывает ли корневой хук для дочерних маршрутов?",
    "options": [
      "Нет; дочерние контексты выполняют только собственные хуки",
      "Только если плагин обёрнут в fp",
      "Да; родительские хуки наследуются дочерними контекстами",
      "Только для onClose"
    ],
    "correctIndex": 2,
    "explanation": "Инкапсуляция наследуется вниз: хуки, зарегистрированные у предка, применяются к маршрутам потомков, если контексты специально не изолированы. Обратное (хуки потомка, влияющие на родителей) никогда не происходит.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Плагин db и корень оба регистрируют onClose-хуки, добавляющие метки. При close() в каком порядке они выполняются?",
    "options": [
      "Корень, затем плагин db",
      "Порядок регистрации по всему приложению",
      "Выполняется только корневой хук",
      "Сначала плагин db (потомок), затем корень; onClose-хуки дочерних плагинов выполняются раньше родительских"
    ],
    "correctIndex": 3,
    "explanation": "onClose — неинкапсулированное исключение с обратным порядком контекстов: потомки очищаются раньше родителей, поэтому пул db закрывается до корневой очистки, которая может на него ещё ссылаться.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Открытые WebSocket-соединения будут удерживать server.close() в зависшем состоянии. Какой хук используется для их завершения при остановке?",
    "options": [
      "preClose, явно закрывающий активные WebSocket-соединения, чтобы close() мог завершиться",
      "onResponse",
      "onReady",
      "preSerialization"
    ],
    "correctIndex": 0,
    "explanation": "preClose выполняется, пока идёт закрытие, до полной остановки сервера. Документированный паттерн перебирает активные сокеты и закрывает их (например, с кодом 1001), чтобы HTTP-закрытие могло завершиться.",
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
    "question": "Хук onRoute добавляет preSerialization-обёртку в routeOptions.preSerialization для каждого маршрута в области. Каков эффект?",
    "options": [
      "Выбрасывает исключение; опции маршрута доступны только для чтения",
      "Каждый впоследствии зарегистрированный маршрут в области получает дополнительный хук preSerialization (а существующие сохраняются через spread)",
      "Изменяются только маршруты, зарегистрированные до хука",
      "Он заменяет все обработчики маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "onRoute получает объект опций, который вот-вот будет зарегистрирован, и может его изменять. Распыление существующего массива preSerialization и добавление своего наслаивает поведение, не затирая хуки уровня маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Корень декорирует data = []. Хук onRegister для каждого нового контекста выполняет instance.data = instance.data.slice(). Потомок добавляет 'hello'. Что содержит массив корня после загрузки?",
    "options": [
      "['hello']",
      "['hello', 'world']",
      "[]; каждый контекст получил собственную копию-срез, поэтому добавления потомка не доходят до массива родителя",
      "Ошибка при загрузке"
    ],
    "correctIndex": 2,
    "explanation": "Без среза контексты разделяют одну ссылку на массив, и добавления утекают вверх. Срез в onRegister обрывает ссылку для каждого контекста — документированный обходной путь инкапсуляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Внутри плагина выполняется fastify.decorate('secret', 1). Корневой обработчик позже читает fastify.secret. Каков результат?",
    "options": [
      "1",
      "Ошибка загрузки",
      "Корневой экземпляр выбрасывает FST_ERR_DEC_NOT_FOUND при чтении",
      "undefined; декорация инкапсулирована областью плагина и его потомками"
    ],
    "correctIndex": 3,
    "explanation": "Обычное чтение свойств возвращает undefined для декораций, существующих только в дочерних областях. Родителям декорации раскрывают только плагины, обёрнутые в fp (неинкапсулированные).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Плагин A декорирует fastify.shared = 'a' (без fp). Обработчик соседнего плагина B читает fastify.shared. Что происходит?",
    "options": [
      "undefined; соседние контексты изолированы от декораций друг друга",
      "'a', потому что соседи разделяют прототип родителя",
      "Загрузка завершается с ошибкой зависимости",
      "'a' после того, как A загрузится первым"
    ],
    "correctIndex": 0,
    "explanation": "Соседние контексты наследуются от общего родителя, а не друг от друга. Совместное использование между плагинами требует декорации общего предка или fastify-plugin, а не порядка загрузки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Плагин коннектора db, обёрнутый в fastify-plugin, декорирует fastify.db. Плагин маршрутов, зарегистрированный после него, использует fastify.db. Что происходит?",
    "options": [
      "undefined, потому что инкапсуляция всегда скрывает декорации",
      "Работает; fp ломает инкапсуляцию, поэтому db виден в родителе и последующих соседних контекстах",
      "Загрузка завершается с ошибкой, потому что fp-плагины не могут декорировать",
      "Работает только если маршруты зарегистрированы первыми"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin устанавливает skip-override, поэтому его декорации попадают в родительский экземпляр, откуда их читают впоследствии загружаемые плагины и маршруты. Порядок загрузки при этом всё ещё важен.",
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
    "question": "Два плагина корневой области оба вызывают fastify.decorate('config', ...) при загрузке (оба обёрнуты в fp). Что происходит при загрузке?",
    "options": [
      "Второй молча побеждает",
      "Маршруты видят массив из обоих значений",
      "Загрузка завершается с ошибкой FST_ERR_DEC_ALREADY_PRESENT для 'config'",
      "Ничего до первого запроса"
    ],
    "correctIndex": 2,
    "explanation": "Декорирование одного имени дважды в одной области — жёсткая ошибка, возникающая при загрузке плагинов (в callback ready/listen или как отклонённый промис при await). Она рано выявляет коллизии пространств имён.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Родитель декорирует 'settings'. Внутри дочернего плагина выполняется fastify.hasDecorator('settings'). Что он возвращает, и что родитель возвращает для декорации, существующей только у потомка?",
    "options": [
      "Потомок: false; родитель для потомковой декорации: true",
      "Оба всегда true",
      "Оба false",
      "Потомок: true (унаследовано); родитель для потомковой декорации: false"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator учитывает наследование инкапсуляции: потомки видят декорации предков, но предки никогда не видят декорации, существующие только у потомков.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "В корне выполняется decorateReply('ok', function (data) { return this.code(200).send({ data }) }). Handler вызывает reply.ok(5). Что отправляется?",
    "options": [
      "200 с { data: 5 }",
      "Ошибка: reply.ok не является функцией",
      "201 с 5",
      "Тело undefined"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply привязывает функцию к объектам reply в области с this, привязанным к reply. Поэтому reply.ok(5) ведёт себя как reply.code(200).send({ data: 5 }).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "В корне выполняется decorateRequest('user', null). preHandler аутентификации устанавливает request.user = { id: 9 }. Handler читает req.user.id. Что он получает?",
    "options": [
      "null; декорация запроса доступна только для чтения",
      "9; предварительное объявление свойства позволяет хукам заполнять его для обработчиков в области",
      "Ошибка при присваивании",
      "Всегда undefined"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest предварительно объявляет свойство (часто со значением по умолчанию null), чтобы и обработчики, и TypeScript знали, что оно существует, а хуки заполняли реальное значение для каждого запроса.",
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
    "question": "Выполняется fastify.decorate('answer', { getter() { return this.base + 1 } }), затем fastify.decorate('base', 41). Handler читает fastify.answer. Что он видит?",
    "options": [
      "Загрузка выбрасывает исключение, потому что base не существовал во время decorate",
      "undefined навсегда",
      "42; геттер лениво вычисляется при обращении с this как экземпляром",
      "41"
    ],
    "correctIndex": 2,
    "explanation": "Геттерные декорации откладывают вычисление до момента обращения, привязывая this к экземпляру. Поэтому зависимые декорации можно объявлять до того, как их зависимости существуют как значения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Handler вызывает req.log.info({ userId: 9 }, 'login'). При включённом логгере что появляется в структурированной строке лога?",
    "options": [
      "Только текст 'login'",
      "Только userId, без сообщения",
      "Ничего; у req.log нет info",
      "JSON-строка, содержащая userId: 9, сообщение 'login', привязку id запроса и уровень info"
    ],
    "correctIndex": 3,
    "explanation": "pino объединяет объектный аргумент как структурированные поля рядом с msg, level, time и привязками дочернего логгера (reqId). Именно на эту структуру опираются конвейеры логов при индексировании.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Установлен genReqId: () => 'test-1', и приходит запрос. Какой id несут его строки лога?",
    "options": [
      "'test-1' для каждого сгенерированного запроса",
      "Случайный UUID",
      "Удалённый порт сокета",
      "Id никак не привязывается"
    ],
    "correctIndex": 0,
    "explanation": "genReqId заменяет генерацию id, поэтому детерминированные id (удобные в тестах) появляются в привязках request.log и в корреляции ответов. Без этой опции Fastify генерирует id сам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "При disableRequestLogging: true handler логирует req.log.warn('careful') и завершается нормально. Каких автоматических строк не хватает?",
    "options": [
      "Всех строк, включая warn",
      "Строк входящего запроса и завершения; ручной warn по-прежнему логируется",
      "Только строк ошибок",
      "Никаких; опция ничего не делает"
    ],
    "correctIndex": 1,
    "explanation": "Опция отключает только встроенное позапросное логирование Fastify. Ручные логи через request.log или fastify.log — это вывод приложения, и они продолжаются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Опции логгера включают redact: ['req.headers.authorization']. Логируется запрос с Authorization: Bearer abc. Что показывается для этого заголовка?",
    "options": [
      "'Bearer abc'",
      "Заголовок удаляется из запроса",
      "'[Redacted]'",
      "Загрузка завершается с ошибкой, если путь неверен"
    ],
    "correctIndex": 2,
    "explanation": "Редактирование pino цензурирует перечисленные пути в сериализованных объектах, заменяя значения на '[Redacted]'. Оно защищает учётные данные, сохраняя полезную форму лога.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Пользовательский сериализатор req возвращает только { method: req.method, url: req.url }. Что содержат строки лога запросов по умолчанию для req?",
    "options": [
      "Полный сырой объект Node-запроса",
      "Вообще никакого поля req",
      "Ошибка при загрузке",
      "Только method и url согласно пользовательскому сериализатору"
    ],
    "correctIndex": 3,
    "explanation": "Сериализаторы определяют, как рендерятся req/res/err. Их усечение уменьшает объём логов и предотвращает утечку заголовков ценой отладочного контекста, от которого вы решили отказаться.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Плагин зарегистрирован с logSerializers: { user: (v) => 'user:' + v.name }. Маршруты внутри логируют req.log.info({ user: { name: 'Ada' } }). Что рендерится для user там против корня?",
    "options": [
      "Маршруты плагина рендерят 'user:Ada'; корневые маршруты сохраняют рендеринг по умолчанию",
      "Оба используют сериализатор по умолчанию",
      "Корневые маршруты тоже используют сериализатор плагина",
      "Загрузка завершается с ошибкой"
    ],
    "correctIndex": 0,
    "explanation": "logSerializers в опциях register()/route ограничивает переопределения сериализаторов этим контекстом и потомками, зеркально тому, как работает область logLevel.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "encapsulation"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Зарегистрирован addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => YAML.parse(body)), и отправлено YAML-тело 'name: ada'. Что такое req.body?",
    "options": [
      "Сырая строка 'name: ada'",
      "{ name: 'ada' } — возвращаемое значение парсера",
      "undefined",
      "Ошибка 415"
    ],
    "correctIndex": 1,
    "explanation": "Async-парсеры возвращают распарсенное значение, которое становится request.body. Смешение callback-стиля (done(err, value)) и async-стиля в одном парсере — распространённая ошибка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "XML-парсер не зарегистрирован. Приходит POST с Content-Type: application/xml. Какой ответ отправляется?",
    "options": [
      "200 с пустым телом",
      "Ошибка валидации 400",
      "415 Unsupported Media Type (FST_ERR_CTP_UNSUPPORTED_MEDIA_TYPE)",
      "Handler выполняется с телом undefined"
    ],
    "correctIndex": 2,
    "explanation": "Неизвестные content-type отклоняются слоем парсеров до валидации или хуков за пределами preParsing. Зарегистрируйте парсер (или плагин) для XML, чтобы принимать такой тип.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "POST с Content-Type: text/plain и телом 'hello' достигает handler (без пользовательских парсеров). Что такое req.body?",
    "options": [
      "{ hello: true }",
      "Buffer",
      "undefined",
      "Строка 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "text/plain изначально парсится в строковое тело. Схемы валидации для текстовых тел описывают строку, когда они сопоставляются через карту content или обычной строковой схемой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "POST отправляет Content-Type: application/json с content-length 0. Что такое req.body в handler?",
    "options": [
      "Пустой объект {}; Fastify трактует пустые JSON-тела как {}",
      "Выбрасывается ошибка парсинга 400",
      "undefined",
      "Строка ''"
    ],
    "correctIndex": 0,
    "explanation": "JSON-парсер специально обрабатывает пустые payload как {}, чтобы обработчики могли безопасно деструктурировать. Тело, состоящее только из пробелов, напротив, является некорректным JSON и приводит к ошибке.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Код вызывает addContentTypeParser('application/json', ...), не удалив сначала встроенный. Что происходит и какова поддерживаемая последовательность замены?",
    "options": [
      "Молча переопределяет",
      "Выбрасывает FST_ERR_CTP_ALREADY_PRESENT; сначала removeContentTypeParser('application/json'), затем добавить свой",
      "Загрузка успешна, но парсинг JSON отключён",
      "Схема должна явно разрешить это"
    ],
    "correctIndex": 1,
    "explanation": "Встроенные парсеры регистрируются как любые другие, поэтому дубли выбрасывают исключение. Явное удаление с последующим добавлением — документированный способ заменить поведение парсинга JSON (например, пользовательские reviver).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Парсер для application/octet-stream использует parseAs: 'buffer'. Приходит payload из 4 байт. Как выглядит аргумент payload в функции парсера?",
    "options": [
      "Строка из этих байт",
      "Объект, распарсенный как JSON",
      "Buffer длиной 4, который парсер может проверить или вернуть как тело",
      "Часть (chunk) читаемого потока"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' материализует весь payload как Buffer перед передачей парсеру. Это подходит для бинарных форматов и проверок сигнатур, где потоки осложнили бы учёт длины.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Хук preParsing возвращает преобразованный поток, но никогда не обновляет receivedEncodedLength, а клиент отправил content-length 100, тогда как новый поток отдаёт 60 байт. Каков документированный риск?",
    "options": [
      "Никакого; длины игнорируются после preParsing",
      "Handler получает исходный поток",
      "Загрузка завершается с ошибкой",
      "Учёт размера/длины парсера расходится с ожиданиями content-length; документация советует прикреплять и обновлять receivedEncodedLength на возвращаемом потоке"
    ],
    "correctIndex": 3,
    "explanation": "Fastify использует receivedEncodedLength, чтобы сверять байты потока с объявленной длиной содержимого для проверок bodyLimit. Потоки-замены должны нести и обновлять это свойство для каждого chunk.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Установлен trustProxy: true, и запрос приходит с X-Forwarded-For: 1.2.3.4, 5.6.7.8 через доверенный прокси. Что такое req.ip?",
    "options": [
      "1.2.3.4 (исходный клиент из цепочки пересылки)",
      "5.6.7.8 (последний промежуточный узел)",
      "Всегда удалённый адрес сокета",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "При trustProxy Fastify читает цепочку пересылки и сообщает IP клиента. Включение без доверенного прокси позволяет клиентам подделывать свой ip специально сформированными заголовками.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Настроен rewriteUrl: (req, url) => url.replace(/^\\/api/, ''), и GET /api/users приходит для маршрута /users. Что происходит?",
    "options": [
      "404; rewriteUrl применяется только к логам",
      "Маршрутизация использует переписанный url, поэтому /users совпадает",
      "Handler видит переписанный req.url, но маршрутизация использует исходный",
      "Загрузка выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl преобразует URL до сопоставления маршрутов (распространённый способ убрать префикс шлюза). Он выполняется рано для каждого запроса, до обращения find-my-way к дереву.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Фабричные customOptions ajv устанавливают coerceTypes: false. JSON-тело { count: '5' } встречает схему count: { type: 'integer' }. Что происходит?",
    "options": [
      "Handler получает count как число 5",
      "Handler получает '5', и валидация проходит",
      "Ошибка валидации 400; без приведения строка не является целым числом",
      "Загрузка выбрасывает исключение"
    ],
    "correctIndex": 2,
    "explanation": "Отключение приведения убирает снисходительные преобразования Fastify. Числа querystring обычно страдают первыми: '5' остаётся строкой и не проходит схемы integer, если не скорректировать items/типы.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Fastify создан с logger: { level: 'silent' }. Handler вызывает req.log.error('boom'), и происходит необработанная ошибка. Что логируется?",
    "options": [
      "Всё на уровне error",
      "Только строка ошибки",
      "Загрузка завершается с ошибкой",
      "Ничего; silent подавляет весь вывод логгера Fastify, включая ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Уровень pino 'silent' полностью отключает логгер. Silent в продакшене ослепляет вас к необработанным ошибкам, поэтому резервируйте его для тестов или намеренной маршрутизации логов в другое место.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Зарегистрированный плагин выбрасывает исключение при загрузке. Никто не вызывал after() или ready() с callback; код просто вызывает listen(). Где всплывает ошибка загрузки?",
    "options": [
      "В callback listen/отклонённом ожидаемом промисе; документация плагинов рекомендует обрабатывать ошибки в after/ready или в callback listen",
      "Она проглатывается; listen успешен",
      "Только на первом запросе",
      "Молча завершает процесс при выходе"
    ],
    "correctIndex": 0,
    "explanation": "Avvio направляет ошибки загрузки к следующей границе after/ready/listen. Если вы просто ожидаете listen(), отклонение несёт ошибку плагина; ready(err => ...) — явное место для её проверки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Глобальный setErrorHandler отправляет { handledBy: 'global' }. Один маршрут задаёт errorHandler, отправляющий { handledBy: 'route' }. Оба обработчика выбрасывают обычный Error. Что видит каждый клиент?",
    "options": [
      "Оба видят 'global'",
      "Специальный маршрут видит 'route'; остальные видят 'global'",
      "Оба видят 'route'",
      "Оба видят payload по умолчанию 500"
    ],
    "correctIndex": 1,
    "explanation": "errorHandler уровня маршрута переопределяет внутри области этого маршрута и обработчик по умолчанию, и setErrorHandler. Соседние маршруты продолжают использовать инкапсулированный глобальный обработчик.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Маршрут задаёт handlerTimeout: 50, а его handler спит 200 мс, не завершаясь. Что происходит примерно через 50 мс?",
    "options": [
      "Ничего; таймер только логирует",
      "Handler убивается, и сокет зависает",
      "request.signal прерывается, и ошибка 503 отправляется через обработчик ошибок (таймер отменяется при завершении или hijack)",
      "Fastify перезапускает handler"
    ],
    "correctIndex": 2,
    "explanation": "handlerTimeout ограничивает весь жизненный цикл для маршрута (значение сервера по умолчанию можно переопределить). По истечении Fastify кооперативно прерывает сигнал запроса и маршрутизирует ошибку 503, а не насильно убивает пользовательский код.",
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
    "question": "Дочерний плагин задаёт собственный setErrorHandler, отправляющий { scope: 'child' }; корневой обработчик отправляет { scope: 'root' }. Дочерний маршрут и корневой маршрут оба выбрасывают исключение. Что видит каждый клиент?",
    "options": [
      "Оба видят 'child'",
      "Оба видят 'root'",
      "Оба видят значение по умолчанию Fastify",
      "Дочерний маршрут видит 'child'; корневой маршрут видит 'root' (обработчики ошибок инкапсулированы с наследованием)"
    ],
    "correctIndex": 3,
    "explanation": "setErrorHandler инкапсулирован: побеждает ближайший обработчик в цепочке контекстов маршрута. Дочерние области переопределяют форматирование для своих маршрутов, а родители сохраняют собственное.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Каковы дженерик-параметры FastifyInstance по порядку?",
    "options": [
      "RawServer, RawRequest, RawReply, Logger, TypeProvider",
      "Logger, TypeProvider, RawServer, RawRequest, RawReply",
      "RawRequest, RawReply, RawServer, TypeProvider, Logger",
      "Существуют только RawServer и Logger"
    ],
    "correctIndex": 0,
    "explanation": "FastifyInstance параметризуется типами сырого сервера/запроса/ответа, типом логгера и провайдером типов. Большинство кода задаёт только те, которые настраивает, а остальные заполняют значения по умолчанию.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какую работу выполняет провайдер типов Fastify?",
    "options": [
      "Компилирует TypeScript в JavaScript",
      "Определяет, как дженерики маршрутов выводят типизированные params, querystring, body, headers и payload ответов из опций маршрута",
      "Предоставляет сокет HTTP-сервера",
      "Управляет порядком загрузки плагинов"
    ],
    "correctIndex": 1,
    "explanation": "Провайдеры типов подключаются к дженерикам валидатора/сериализатора, чтобы входные данные handler и payload ответов типизировались из схем или библиотек-построителей схем, а не писались вручную повсюду.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Какие поля составляют основной интерфейс RouteGeneric?",
    "options": [
      "Только Method, Url и Path",
      "Schema, Handler и Hooks",
      "Params, Querystring, Body, Headers и Reply",
      "Logger, Server и Instance"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric несёт формы, которыми Fastify типизирует обработчики: Params, Querystring, Body, Headers и карта payload ответа Reply. Их задание для каждого маршрута даёт полностью типизированные объекты запроса и ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Как типизировать приложение Fastify, обслуживающее пользовательский сырой запрос/ответ (например, типы HTTP/2 compat)?",
    "options": [
      "Указав типы в package.json",
      "Через схемы маршрутов",
      "TypeScript не может настраивать сырые типы",
      "Через дженерики FastifyInstance/Fastify() для RawServer, RawRequest и RawReply"
    ],
    "correctIndex": 3,
    "explanation": "Фабрика Fastify() и дженерики FastifyInstance принимают переопределения сырых типов Node. Так приложения http2 и получают корректно типизированные поверхности запроса/ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Как добавить корректно типизированное пользовательское свойство к каждому FastifyRequest?",
    "options": [
      "Расширить модуль: declare module 'fastify' { interface FastifyRequest { user?: User } }",
      "Приводить req к any в каждом handler",
      "Добавить его в схему маршрута",
      "Использовать decorateRequest без типов (типы появятся автоматически)"
    ],
    "correctIndex": 0,
    "explanation": "Слияние интерфейсов через declare module 'fastify' расширяет FastifyRequest (аналогично FastifyInstance/FastifyReply), чтобы декорированные или внедрённые хуками свойства были типизированы по всему приложению.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Какие типы описывают функции плагинов в TypeScript?",
    "options": [
      "Только Function",
      "FastifyPluginAsync и FastifyPluginCallback, дженерические по серверу и опциям",
      "RouteGeneric покрывает и плагины",
      "Плагины нельзя типизировать"
    ],
    "correctIndex": 1,
    "explanation": "FastifyPluginAsync<Server, Options> типизирует async-плагины, а FastifyPluginCallback — форму с done-callback, поэтому экземпляр и opts проверяются внутри кода плагина.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Что позволяет делать RouteShorthandOptions<Server, Request, Reply, RouteGeneric, ...>?",
    "options": [
      "Он только для внутреннего использования",
      "Он заменяет FastifyInstance",
      "Типизировать объекты опций маршрута (включая схемы) отдельно, например экспортировать повторно используемые типизированные определения маршрутов",
      "Он автоматически регистрирует маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Экспорт опций как RouteShorthandOptions даёт объектам схем/хуков ту же контекстуальную типизацию, что и встроенным маршрутам, выявляя несоответствия до регистрации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Как работает проверка payload в reply .send() с провайдерами типов на основе схем?",
    "options": [
      "Проверки TypeScript отключены для send()",
      "Payload проверяет только runtime-валидация",
      "Провайдеры типизируют только запросы, никогда ответы",
      "Дженерик Reply (от провайдера/схемы) типизирует аргументы send(), поэтому неверные формы payload завершаются ошибкой компиляции"
    ],
    "correctIndex": 3,
    "explanation": "У провайдеров вроде JSON-Schema-to-TS или Zod схема ответа формирует дженерик Reply. Вызов reply.code(201).send({ id: 'x' }) может быть ошибкой компиляции, когда 201 ожидает числовой id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Без всяких дженериков как по умолчанию типизируются параметры handler?",
    "options": [
      "Свободно (значения по умолчанию RouteGeneric), поэтому следует указывать дженерики там, где важны точные типы запроса/ответа",
      "Полностью выводятся из схем автоматически",
      "Это ошибка компиляции во всех приложениях",
      "Как any во всех случаях"
    ],
    "correctIndex": 0,
    "explanation": "Значения по умолчанию позволяют нетипизированным приложениям компилироваться, но типизированный доступ к query/body требует явных RouteGeneric или провайдера типов на основе схем. Руководство по TypeScript показывает, как привязать эти дженерики для каждого маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Что требует @fastify/type-provider-json-schema-to-ts от схем для работы вывода и что он производит?",
    "options": [
      "Ничего; свободные схемы выводят литеральные типы",
      "Схемы, объявленные как const, чтобы литеральные типы сохранялись; он выводит типы запроса и ответа из JSON-схем",
      "Он генерирует схемы из типов (наоборот)",
      "Он заменяет Ajv только в runtime"
    ],
    "correctIndex": 1,
    "explanation": "Вывод TS-типов из as-const JSON-схем во время компиляции устраняет необходимость вручную зеркалить интерфейсы. Схемы остаются входными данными Ajv/fast-json-stringify в runtime, поэтому документация и типы не могут молча разойтись.",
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
    "question": "Чем подход провайдера типов Zod отличается от schema-to-TS?",
    "options": [
      "Они идентичны",
      "Провайдеры Zod работают только с inject()",
      "Схемы Zod служат единым источником и для runtime-валидации/сериализации (через подмену компиляторов), и для выводимых типов TypeScript",
      "Zod убирает необходимость в схемах"
    ],
    "correctIndex": 2,
    "explanation": "Провайдер на базе zod строит компиляторы валидатора и сериализатора из схем zod и выводит из них дженерик-типы через z.infer, сводя три артефакта (схему, типы, формирование вывода) к одному определению.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Как прикрепить провайдер типов к существующей цепочке экземпляров Fastify в v5?",
    "options": [
      "fastify.setTypeProvider(Provider)",
      "Экспортировав переменную окружения FASTIFY_TYPE_PROVIDER",
      "Провайдеры прикрепляются только при старте процесса через CLI",
      "fastify.withTypeProvider<Provider>() возвращает экземпляр, типизированный этим провайдером для последующих маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider меняет дженерик TypeProvider экземпляра, после чего регистрация маршрутов использует правила вывода провайдера. Это способ v5 включить провайдер на основе схем для одного поддерева приложения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Как @fastify/websocket превращает маршрут в WebSocket-точку?",
    "options": [
      "Зарегистрируйте плагин и объявите маршрут с websocket: true; его handler получает (socket, req) вместо (request, reply)",
      "Любой GET-маршрут автоматически повышается до WebSocket",
      "WebSocket нужны отдельный HTTP-сервер",
      "Клиенты используют reply.send() для повышения"
    ],
    "correctIndex": 0,
    "explanation": "Опция маршрута websocket:true перехватывает upgrade для этого пути и вызывает handler с подключённым сокетом и запросом Fastify. Обычная HTTP-обработка остаётся доступной на других маршрутах.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что представляет аргумент socket в обработчике websocket?",
    "options": [
      "Объект HTTP-ответа",
      "WebSocket-соединение ws: on('message'), send(), ping(), close() и события соединения",
      "Декорацию запроса Fastify",
      "Только сырой TCP-сокет"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики получают WebSocket библиотеки ws. Входящие сообщения приходят как данные string/Buffer с флагом isBinary, а вы отвечаете напрямую socket.send() по соединению.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какие опции уровня плагина предоставляет @fastify/websocket для политики соединений?",
    "options": [
      "Только префикс",
      "Только настройки TLS",
      "Опции сервера ws пробрасываются дальше (например, maxPayload, verifyClient, handleProtocols) наряду с опциями плагина вроде prefix",
      "Опций вообще нет"
    ],
    "correctIndex": 2,
    "explanation": "Плагин пробрасывает соответствующие опции ws Server, добавляя специфичные для Fastify вроде обработки префикса маршрута. verifyClient — это хук для отклонения рукопожатий до запуска handler маршрута.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Как на стороне сервера обычно обнаруживают мёртвые WebSocket-соединения?",
    "options": [
      "Автоматически Fastify",
      "Через валидацию схем",
      "Через хуки onResponse",
      "Вручную: периодические socket.ping() с проверками pong/тайм-аута, поскольку ws не собирает молча умерших пиров за вас"
    ],
    "correctIndex": 3,
    "explanation": "Приложения пингуют по интервалу и завершают сокеты, пропустившие pong (или полагаются на прокси). Без этого полуоткрытые соединения задерживаются, пока записи не начнут завершаться ошибкой.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Чем app.inject() отличается от настоящего HTTP-запроса?",
    "options": [
      "Он отправляет смоделированный запрос через полный жизненный цикл Fastify внутри процесса с помощью light-my-request, без прослушивания сокета",
      "Он открывает TCP-соединение на прослушиваемый порт",
      "Он пропускает хуки и валидацию",
      "Он работает только после listen()"
    ],
    "correctIndex": 0,
    "explanation": "inject() выполняет маршрутизацию, парсинг, хуки, валидацию, обработчики и сериализацию без сетевого ввода-вывода, что делает его быстрым и герметичным для тестов, при этом по-прежнему прогоняя настоящий конвейер.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Какой шаг загрузки inject() выполняет неявно за вас?",
    "options": [
      "Никакого; плагины уже должны быть загружены",
      "Он запускает загрузку плагинов (ready), чтобы зарегистрированные маршруты и плагины были живы до отправки",
      "Он вызывает listen(0)",
      "Он запускает дочерний процесс"
    ],
    "correctIndex": 1,
    "explanation": "Загрузка плагинов начинается при listen(), inject() или ready(); inject внутренне ждёт загрузку. Явный await app.ready() по-прежнему полезен, чтобы рано выявлять ошибки загрузки при настройке тестов.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какие опции inject() формируют смоделированный запрос?",
    "options": [
      "Только url",
      "Только сырой сокет",
      "method, url, payload (объект, сериализуемый как JSON), headers и querystring",
      "Обязательно нужны port и host"
    ],
    "correctIndex": 2,
    "explanation": "inject принимает знакомую форму запроса: method/url, payload, автоматически сериализуемый по типу содержимого, headers и объект querystring. Ответ предоставляет statusCode, headers, payload/body и json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Каков рекомендуемый паттерн teardown для тестов на inject()?",
    "options": [
      "process.exit() после каждого теста",
      "Оставлять экземпляры открытыми; GC разберётся с ними",
      "Вызывать listen() на случайный порт для очистки",
      "await app.close() в teardown (например, t.teardown), чтобы выполнялась очистка onClose плагинов и освобождались дескрипторы"
    ],
    "correctIndex": 3,
    "explanation": "Закрытие экземпляра запускает хуки onClose (закрытие пулов, таймеров, сокетов, открытых плагином). Паттерн teardown тест-раннера Node предотвращает утечку дескрипторов между файлами наборов.",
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
    "question": "Почему в контейнерах listen() обычно должен указывать host '0.0.0.0'?",
    "options": [
      "Значение по умолчанию привязывается к loopback/localhost, недостижимому снаружи сетевого пространства контейнера; 0.0.0.0 привязывается ко всем интерфейсам IPv4",
      "Иначе Fastify отказывается работать с хостами контейнеров",
      "Docker требует HTTPS",
      "0.0.0.0 отключает логирование"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started предупреждает, что примеры по умолчанию слушают localhost. Для Docker или VM нужно привязываться к 0.0.0.0 (или ::), иначе публикация портов отображается на недостижимую пустоту.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Откуда следует брать порт listen для развёрнутых приложений Fastify?",
    "options": [
      "Жёстко закодировать 3000",
      "Читать предоставляемую платформой переменную окружения PORT (с локальным запасным значением) и разбирать её как число",
      "Всегда использовать порт 80",
      "Дать Fastify выбрать из схем"
    ],
    "correctIndex": 1,
    "explanation": "PaaS/контейнерные платформы внедряют PORT. Чтение process.env.PORT с разумным локальным значением по умолчанию сохраняет один и тот же артефакт запускаемым локально и в развёрнутом виде без пересборок.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что даёт модуль cluster Node развёртыванию Fastify, а чего не даёт?",
    "options": [
      "Реплики, автоматически синхронизируемые в памяти",
      "Встроенный интерфейс балансировщика нагрузки",
      "Несколько процессов, разделяющих один прослушиваемый порт между CPU; каждый воркер по-прежнему является отдельным пространством памяти, нуждающимся в внешнем/разделяемом состоянии для сессий",
      "Общую кучу на уровне потоков"
    ],
    "correctIndex": 2,
    "explanation": "Cluster форкает воркеры, разделяющие дескриптор прослушивания и распределяющие циклы событий, ограниченные CPU. Состояние в памяти остаётся попроцессным, поэтому сессии/кэши нужно выносить наружу или обрабатывать как липкие.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Какова обычная позиция Fastify для serverless-платформ?",
    "options": [
      "Вызывать listen() при каждом обращении на фиксированный порт",
      "Serverless запрещён документацией",
      "Каждое обращение должно заново регистрировать все плагины на новом сервере",
      "Создать экземпляр один раз (плагины/маршруты загружены) и адаптировать события платформы к отправке в стиле inject(), переиспользуя тёплый экземпляр"
    ],
    "correctIndex": 3,
    "explanation": "Руководство по serverless сосредоточено на избегании listen(), сохранении загруженного экземпляра для повторного использования между обращениями и передаче событий в inject. Холодные старты платят за загрузку плагинов, поэтому держите регистрации скудными.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "testing-inject"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "За обратным прокси, завершающим TLS, какова типичная форма развёртывания Fastify?",
    "options": [
      "Прокси завершает TLS и пересылает обычный HTTP внутрь; приложение задаёт trustProxy, чтобы ip/protocol корректно читались из X-Forwarded-*",
      "Fastify завершает TLS пользовательскими сертификатами повсюду",
      "Прокси и приложение по очереди разделяют один порт",
      "Прокси не поддерживаются"
    ],
    "correctIndex": 0,
    "explanation": "Завершение TLS на границе и обычный HTTP внутри — стандартная топология. trustProxy затем восстанавливает ip/protocol клиента из заголовков пересылки, а не из промежуточного узла прокси.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какова стандартная последовательность graceful shutdown для процесса Fastify?",
    "options": [
      "process.exit() сразу по SIGTERM",
      "Поймать SIGTERM/SIGINT, дождаться fastify.close() (осушение, очистка onClose), затем выйти",
      "Убить воркеры, затем закрыть базу данных",
      "Всегда позволять оркестратору SIGKILL по истечении льготного периода"
    ],
    "correctIndex": 1,
    "explanation": "close() прекращает принимать соединения, завершает выполняющиеся запросы, затем запускает onClose-хуки (сначала дочерние плагины). Выход только после его разрешения предотвращает потерянные запросы и полузакрытые пулы.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что делает опция сервера forceCloseConnections во время close()?",
    "options": [
      "Ничего; соединения всегда задерживаются",
      "Принудительно включает TLS",
      "Управляет тем, принудительно ли close() завершает соединения (например, простаивающие keep-alive сокеты), вместо ожидания их естественного осушения",
      "Глобально отключает keep-alive"
    ],
    "correctIndex": 2,
    "explanation": "Без неё простаивающие keep-alive сокеты могут задерживать close. При принудительном закрытии (по всему приложению или только простаивающих, в зависимости от настройки) завершение быстро, но выполняющиеся запросы могут быть оборваны, поэтому сочетайте продуманно с льготными периодами оркестратора.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что делает return503OnClosing: true, пока сервер закрывается?",
    "options": [
      "Полностью отключает ошибку 503",
      "Заставляет close() зависнуть",
      "Влияет только на WebSocket",
      "Возвращает 503 для новых запросов вместо их принятия во время окна preClose"
    ],
    "correctIndex": 3,
    "explanation": "Во время завершения сервер может отклонять свежую работу с 503, пока выполняющиеся запросы завершаются. Это сочетается с осушением балансировщиком нагрузки, чтобы клиенты повторили запрос в другом месте, а не попали в умирающий сокет.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Какую форму имеет ответ ошибки Fastify в JSON по умолчанию?",
    "options": [
      "{ statusCode, error, message }, выведенные из statusCode/code/message ошибки",
      "Текстовый stack trace",
      "HTML-страница ошибки",
      "Всегда пустое тело"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик по умолчанию строит этот JSON-конверт из полей ошибки, принимая statusCode равным 500 при его отсутствии. Пользовательские обработчики обычно сохраняют конверт, меняя сообщения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Как раскрыты встроенные фабрики ошибок Fastify?",
    "options": [
      "Они не раскрыты; существуют только строки",
      "Через fastify.errorCodes — записи, создающие ошибки с кодами и значениями statusCode по умолчанию",
      "Через схемы маршрутов",
      "Через process.binding('errors')"
    ],
    "correctIndex": 1,
    "explanation": "Фабрики FST_ERR_* в Fastify.errorCodes строят ошибки фреймворка со стабильными кодами. Сопоставление по error.code в setErrorHandler — способ, которым приложения выделяют особым образом ошибки валидации, парсера и маршрутизации.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Чего не должен раскрывать пользовательский обработчик ошибок для неожиданных ошибок 5xx?",
    "options": [
      "Код статуса",
      "Id запроса",
      "Внутренние сообщения и stack trace, раскрывающие детали реализации; логируйте их на сервере и отправляйте общее сообщение",
      "Content-Type"
    ],
    "correctIndex": 2,
    "explanation": "Поведение по умолчанию уже защищает от раскрытия деталей 5xx; пользовательские обработчики должны сохранять эту позицию: полные детали в логах через req.log, общий конверт клиентам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какие дополнительные поля несёт ошибка валидации для пользовательских обработчиков ошибок?",
    "options": [
      "Только общее сообщение",
      "Объект схемы",
      "IP клиента",
      "validation (сырой результат) и validationContext (body/params/querystring/headers), плюс код FST_ERR_VALIDATION и statusCode 400"
    ],
    "correctIndex": 3,
    "explanation": "Эти поля позволяют setErrorHandler ветвиться по err.validation и формировать локализованные или перестроенные ответы 400 (например, через ajv-i18n) вместо парсинга сообщений строками.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Как fast-json-stringify разрешает внешние ссылки на схемы?",
    "options": [
      "Общие схемы, зарегистрированные через addSchema ($id), разрешаются во время компиляции, включая фрагменты вида '#/properties/name'",
      "Он запрашивает их по HTTP для каждого запроса",
      "Внешние ссылки не поддерживаются",
      "Он читает их из заголовков запроса"
    ],
    "correctIndex": 0,
    "explanation": "Валидатор и сериализатор оба используют реестр общих схем экземпляра при компиляции маршрутов. Поэтому фрагменты, добавленные через addSchema, можно безопасно переиспользовать в схемах ответов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что получает функция serializerCompiler и что возвращает?",
    "options": [
      "Получает request/reply и возвращает код статуса",
      "Получает ({ schema, method, url, httpStatus, contentType }) и возвращает функцию, сериализующую данные в строку",
      "Возвращает схему",
      "Вызывается только при загрузке для логирования"
    ],
    "correctIndex": 1,
    "explanation": "setSerializerCompiler заменяет fast-json-stringify для экземпляра или маршрута. Компилятор вызывается при регистрации с контекстом маршрута и должен вернуть функцию сериализатора.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Как один код статуса может иметь разные схемы ответа для разных типов медиа?",
    "options": [
      "Невозможно; одна схема на код",
      "Регистрировать дубли маршрутов для каждого типа",
      "Вложить карту content по типу содержимого (например, application/json против application/vnd.v1+json) под схемой статуса",
      "Закодировать тип только в $id схемы"
    ],
    "correctIndex": 2,
    "explanation": "Схемы ответов поддерживают различение по содержимому, включая запасной вариант '*/*'. Выбранный сериализатор следует за типом содержимого ответа, который производит маршрут/reply.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Почему документация по валидации предостерегает от $async-схем Ajv, обращающихся к базам данных во время валидации?",
    "options": [
      "Async-схемы полностью не поддерживаются",
      "До баз данных нельзя достучаться из Fastify",
      "Async-валидация пропускает форматирование ошибок",
      "Доступ к базе внутри валидации создаёт риск отказа в обслуживании и относится к хукам вроде preHandler после начальной валидации"
    ],
    "correctIndex": 3,
    "explanation": "$async-валидация выполняется на фазе валидации для каждого запроса; неограниченные обращения туда — лёгкий усилитель DoS. Документация направляет async-работу в хуки в стиле preHandler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Почему определения схем следует рассматривать как код приложения, никогда как пользовательский ввод?",
    "options": [
      "Ajv и fast-json-stringify компилируют схемы через new Function(), поэтому пользовательская схема фактически является выполнением кода",
      "Схемы — только JSON",
      "Схемы хранятся в cookie",
      "Валидация кэширует пользовательские схемы"
    ],
    "correctIndex": 0,
    "explanation": "Скомпилированные валидаторы/сериализаторы — это сгенерированные функции. Принятие JSON схем от клиентов позволило бы атакующим пронести исполняемый код в процесс.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какую ловушку приведения отмечают документы по валидации для nullable-примитивов?",
    "options": [
      "nullable не поддерживается",
      "Использование anyOf [{type:'null'},{type:'number'}] может привести 0/false к null, потому что ветви вычисляются по порядку; предпочитайте { type: 'number', nullable: true }",
      "Приведение никогда не применяется к anyOf",
      "Числа не могут быть nullable"
    ],
    "correctIndex": 1,
    "explanation": "При включённом coerceTypes Ajv сначала пробует ветвь null и успешно срабатывает для ложных входных данных. Ключевое слово nullable выражает намерение без сюрпризов порядка ветвей.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Как привязывается this у schemaErrorFormatter при установке через setSchemaErrorFormatter функцией?",
    "options": [
      "К глобальному объекту",
      "К запросу",
      "К экземпляру Fastify, чтобы форматтеры могли использовать this.log",
      "К экземпляру Ajv"
    ],
    "correctIndex": 2,
    "explanation": "Сеттер с областью экземпляра привязывает this к экземпляру сервера (стрелочные функции в опциях фабрики просто замыкаются на ваши переменные). Форматтеры обычно логируют там сырые ошибки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "В жизненном цикле reply что общего у send(errorInstance) и выброса ошибки?",
    "options": [
      "Оба сериализуют объект Error как тело 200",
      "Оба завершают процесс падением",
      "Оба пропускают логирование",
      "Оба проходят через хук onError в обработчик ошибок, который форматирует ответ"
    ],
    "correctIndex": 3,
    "explanation": "Будь то throw, rejection, done(err) или reply.send(error), ошибки сходятся на onError, а затем setErrorHandler. Обработчики форматируют; хуки/логгеры наблюдают; сокет по умолчанию никогда не получает сырой JSON Error.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что меняет reply.hijack() в жизненном цикле?",
    "options": [
      "Он предотвращает последующие шаги автоотправки хуками/handler и передаёт управление ответом вам (например, запись в reply.raw); onResponse-хуки по-прежнему выполняются при использовании reply.raw",
      "Он повышает сокет до TLS",
      "Он перехватывает другие маршруты",
      "Он отключает логирование"
    ],
    "correctIndex": 0,
    "explanation": "Hijack — это аварийный выход для полностью ручных ответов (прокси, сырые потоки). Fastify пропускает оставшиеся шаги отправки, но наблюдатели onResponse по-прежнему срабатывают при использовании reply.raw.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Что такое request.signal?",
    "options": [
      "WebSocket-сигнал",
      "AbortSignal для запроса, срабатывающий при отключении клиента (и по истечении handlerTimeout), для кооперативной отмены",
      "Дескриптор компилятора схем",
      "Сигнал content-length ответа"
    ],
    "correctIndex": 1,
    "explanation": "Передача request.signal в fetch/вызовы БД позволяет остановить работу, когда клиент уходит. handlerTimeout прерывает тот же сигнал, когда маршрут превышает свой бюджет.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Для чего используются события трассировки через diagnostics-channel в Fastify?",
    "options": [
      "Полностью заменять хуки в пользовательском коде",
      "Компиляция схем",
      "Интеграции наблюдаемости (трейсеры/метрики), подписывающиеся на каналы начала/конца обработчика запроса/async/ошибки с payload { request, reply, route }",
      "Разрешение зависимостей плагинов"
    ],
    "correctIndex": 2,
    "explanation": "Публикации node:diagnostics_channel (tracing:fastify.request.handler:*) питают пакеты APM/трассировки без патчинга хуков. Это поверхность инструментирования, а не управление потоком приложения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "logging"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Почему Fastify рекомендует тесты на inject() вместо запуска настоящего сервера для каждого теста?",
    "options": [
      "Настоящие серверы нельзя тестировать",
      "inject пропускает загрузку плагинов",
      "Настоящие серверы обходят валидацию",
      "inject прогоняет полный жизненный цикл внутри процесса без портов/сокетов, делая тесты быстрыми и безопасными для параллелизма; настоящий listen используйте только для вопросов уровня сокета вроде upgrade"
    ],
    "correctIndex": 3,
    "explanation": "Руководство по тестированию строит приложения и внедряет запросы, утверждая по statusCode/payload/json. Приберегите listen() для WebSocket-upgrade, TLS или поведения прокси, которым нужен сокет.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "На чём можно утверждать в объекте ответа inject()?",
    "options": [
      "statusCode, headers, строковый payload/body и распарсенный json() (плюс сырые буферы, где применимо)",
      "Только statusCode",
      "Время работы сервера",
      "Порядок загрузки плагинов"
    ],
    "correctIndex": 0,
    "explanation": "Объекты ответов light-my-request повторяют существенное от HTTP-ответа. Парсинг res.json() — стандартный короткий путь утверждений в собственных примерах тестов Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Как Fastify по-разному обрабатывает ошибки, выброшенные внутри хуков против обработчиков?",
    "options": [
      "Ошибки хуков приводят к падению; ошибки handler форматируются",
      "Ни одни сами по себе не приводят к падению: оба направляются через onError в обработчик ошибок (статус из reply.code, если задан, иначе error.statusCode или 500)",
      "Ошибки хуков проглатываются",
      "До setErrorHandler доходят только ошибки handler"
    ],
    "correctIndex": 1,
    "explanation": "Жизненный цикл направляет ошибки каждой фазы в один и тот же путь обработки; ветви 4xx/5xx на диаграмме означают одно и то же в onRequest и в handler. Эта единообразность и делает защиты на хуках безопасными.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Каково правило инкапсулированной области для addSchema и getSchema?",
    "options": [
      "Схемы — глобальные синглтоны",
      "Схемы существуют только в корне",
      "Оба следуют инкапсуляции: потомок наследует схемы предков, а его собственные добавления невидимы родителям/сиблингам",
      "getSchema игнорирует области у потомков"
    ],
    "correctIndex": 2,
    "explanation": "Общие схемы участвуют в дереве контекстов подобно декорациям. Регистрируйте общие схемы в корне (или ломайте инкапсуляцию через fp), когда сиблинги должны их разделять.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Когда компилируется схема ответа и почему это важно для пропускной способности?",
    "options": [
      "Для каждого запроса, перекомпилируется каждый раз",
      "Только в продакшен-сборках",
      "Никогда; всегда выполняется JSON.stringify",
      "При регистрации маршрута; запросы переиспользуют скомпилированную функцию fast-json-stringify, откуда и берутся скорость и гарантии отсечения"
    ],
    "correctIndex": 3,
    "explanation": "Схемы компилируются один раз при регистрации маршрутов (подобно валидаторам Ajv). Предварительная компиляция — это и история производительности, и причина, по которой схемы должны быть статичным кодом приложения.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Каково рекомендуемое наслоение загрузки плагинов в приложении Fastify?",
    "options": [
      "Плагины экосистемы, затем ваши плагины, затем декорации, затем хуки, затем регистрация маршрутов/сервисов для каждой области",
      "Сначала маршруты, затем плагины, затем хуки",
      "По алфавиту по папкам",
      "Только один плагин на приложение"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started предписывает этот порядок для каждого контекста инкапсуляции, чтобы каждый последующий слой мог полагаться на декорации и хуки предыдущих, а подсервисы повторяли паттерн независимо.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Что демонстрирует пример хука onRegister с instance.data.slice()?",
    "options": [
      "Как регистрировать маршруты быстрее",
      "Как дать каждому новому контексту собственную копию унаследованной изменяемой декорации вместо разделения ссылки",
      "Как отключить инкапсуляцию",
      "Как задавать префиксы маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Срезом во время onRegister каждый контекст владеет отдельным массивом. Это каноничное исправление утечки разделяемой ссылки, когда добавления потомка иначе появлялись бы у родителя.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "fastify.get<{ Querystring: { name: string } }>('/hi', (req, reply) => reply.send({ hi: req.query.name })). Что TypeScript заключает о req.query.name, и что ломается, если handler попробует req.query.age?",
    "options": [
      "name имеет тип any; age в порядке",
      "name имеет тип unknown; нужно приведение",
      "name имеет тип string; req.query.age — ошибка компиляции, потому что age отсутствует в дженерике",
      "Оба являются ошибками времени выполнения"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric.Querystring формирует req.query для handler. Обращение к необъявленным полям не проходит проверку типов — в этом и смысл указания дженериков.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Handler на TS читает req.body.title без дженериков повсюду и без провайдера. Каково аккуратное исправление?",
    "options": [
      "Добавить // @ts-ignore навсегда",
      "Приводить req к any внутри каждого handler",
      "Перенести код на JavaScript",
      "Указать дженерик маршрута, например fastify.post<{ Body: { title: string } }>(...), или перейти на провайдер типов на основе схем"
    ],
    "correctIndex": 3,
    "explanation": "Дженерики по умолчанию не придумывают форму тела. Объявление Body в RouteGeneric (или его вывод провайдером из схемы) делает req.body.title проверяемым обращением к строке.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Добавлено declare module 'fastify' { interface FastifyInstance { db: Db } }, и плагин декорирует fastify.db. В handler fastify.db компилируется как что?",
    "options": [
      "Db через расширенный интерфейс FastifyInstance",
      "any",
      "unknown, требующий приведения",
      "Ошибка компиляции внутри handler (только this)"
    ],
    "correctIndex": 0,
    "explanation": "Расширение модуля вливает объявление в интерфейсы фреймворка по всему приложению. При условии, что плагин декорирует в runtime в правильной области, handler получают типизированный fastify.db.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "const app = Fastify().withTypeProvider<ZodTypeProvider>(); затем app.post('/x', { schema: zodSchema }, handler). Что провайдер меняет для handler?",
    "options": [
      "Ничего до runtime",
      "Типы запроса/ответа handler выводятся из схемы zod для последующих маршрутов в этой цепочке экземпляра",
      "Все маршруты становятся нетипизированными",
      "Экземпляр перестаёт принимать плагины"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider пере-параметризует экземпляр, чтобы вывод провайдера zod применялся к последующим регистрациям маршрутов. Запросы по-прежнему валидируются/сериализуются в runtime через компиляторы провайдера.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "При провайдере JSON-Schema-to-TS объект схемы объявлен без as const и передан встроенно. Какая проблема вывода возникает?",
    "options": [
      "Никакой; вывод не затронут",
      "Загрузка завершается с ошибкой",
      "Литеральные типы расширяются (например, строки type: 'object' расширяются), ослабляя или ломая выводимые типы; паттерн документации объявляет схемы как const",
      "TypeScript вырезает схемы"
    ],
    "correctIndex": 2,
    "explanation": "Вывод типов из значений требует сохранения литералов, отсюда as const. Без него провайдер видит расширенные типы string/object, и результирующие дженерики оказываются гораздо менее точными.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Плагин типизирован как const plugin: FastifyPluginAsync<{ prefix?: string }> = async (parts, opts) => { ... }. Что такое opts внутри плагина?",
    "options": [
      "any",
      "Экземпляр FastifyInstance",
      "Нетипизировано без приведения",
      "{ prefix?: string }, при этом экземпляр типизирован дженериком Server по умолчанию, если не переопределён"
    ],
    "correctIndex": 3,
    "explanation": "Второй дженерик FastifyPluginAsync — это форма опций, поэтому opts.prefix проверяется. Опции времени регистрации, не соответствующие форме, завершаются ошибкой компиляции на вызове register.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "При провайдере на основе схем схема ответа 201 равна { id: number }. Код делает reply.code(201).send({ id: '7' }). Что происходит?",
    "options": [
      "TypeScript сообщает об ошибке компиляции, потому что send() ожидает { id: number } для 201",
      "Компилируется; runtime приводит '7' к 7",
      "Runtime возвращает 400",
      "Число всё равно отправляется как строка"
    ],
    "correctIndex": 0,
    "explanation": "Дженерики Reply, выведенные провайдером, типизируют payload в send() по кодам статуса. Несоответствие выявляется во время компиляции, до того как Ajv/fast-json-stringify увидят запрос.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "fastify.get('/ws', { websocket: true }, (socket, req) => { socket.send('hi') }). Подключается ws-клиент. В каком порядке и с какими именами приходят аргументы handler?",
    "options": [
      "(req, reply) как обычно",
      "(socket, req): сначала ws-соединение, затем запрос Fastify",
      "(reply, socket)",
      "Только объект статистики"
    ],
    "correctIndex": 1,
    "explanation": "Websocket-маршруты переворачивают сигнатуру handler для этого маршрута: сначала socket (ws-соединение), затем запрос Fastify (params/headers/контекст аутентификации). socket.send('hi') ставит в очередь приветственный кадр.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Плагин зарегистрирован, но маршрут опускает websocket: true и возвращает { ok: true }. Ws-клиент пытается подключиться к этому пути. Что происходит?",
    "options": [
      "Происходит upgrade, и handler получает сокет",
      "Fastify автоматически обнаруживает заголовки upgrade и адаптируется",
      "Upgrade нет: маршрут является обычным HTTP-маршрутом, поэтому рукопожатие upgrade завершается ошибкой (клиент ошибается, а не подключается)",
      "Роутер возвращает 101"
    ],
    "correctIndex": 2,
    "explanation": "Только маршруты с флагом websocket: true участвуют в upgrade. Без флага запрос обрабатывается как обычный HTTP, и рукопожатие ws-клиента не может завершиться.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Websocket-handler делает socket.on('message', (data) => socket.send('echo:' + data.toString())). Клиент отправляет 'ping'. Что получает клиент?",
    "options": [
      "Ничего; для echo нужен маршрут",
      "'ping' без изменений",
      "Кадр 400",
      "'echo:ping'"
    ],
    "correctIndex": 3,
    "explanation": "События сообщений доставляют payload (строку для текстовых кадров в обработке этого плагина; Buffer для бинарных). Ответ send() handler приходит как следующее сообщение по тому же сокету.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Приложение с открытыми WebSocket-соединениями вызывает await fastify.close() без очистки preClose. Что прогнозируется?",
    "options": [
      "Close может зависнуть в ожидании этих соединений; документированное исправление — preClose-хук, закрывающий активные сокеты",
      "Close разрешается мгновенно",
      "Fastify молча убивает клиентов",
      "Соединения повышаются до SSE"
    ],
    "correctIndex": 0,
    "explanation": "Долгоживущие сокеты блокируют завершение server.close(). Пример preClose в документации по хукам завершает активные WebSocket (код закрытия 1001) именно чтобы завершение могло закончиться.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Без listen() тест делает const res = await app.inject({ method: 'GET', url: '/' }); затем res.json(). Маршрут возвращает { hello: 'world' }. Что даёт res.json()?",
    "options": [
      "Строку '{\"hello\":\"world\"}'",
      "Распарсенный { hello: 'world' } при res.statusCode 200",
      "undefined",
      "Ошибку, потому что сервер не слушает"
    ],
    "correctIndex": 1,
    "explanation": "Ответы уровня пакетов несут statusCode, headers и строку payload; .json() её парсит. inject работает без сокета, потому что ведёт жизненный цикл внутри процесса.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "app.inject({ method: 'POST', url: '/echo', payload: { a: 1 } }) попадает в handler, возвращающий req.body. Какие допущения о content-type/теле справедливы?",
    "options": [
      "payload отправляется как есть, и handler ошибается",
      "inject требует payload строкой",
      "Объект payload JSON-сериализуется с типом содержимого application/json (если не переопределён), поэтому handler эхо-возвращает { a: 1 }",
      "inject всегда устанавливает text/plain"
    ],
    "correctIndex": 2,
    "explanation": "inject повторяет поведение настоящего клиента: объект payload по умолчанию сериализуется в JSON. Поэтому тесты валидации могут утверждать ошибки схем чисто через inject.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Тест inject-ит некорректное тело (нет обязательного 'name') в валидируемый POST-маршрут. Что наблюдает тест?",
    "options": [
      "statusCode 200 с результатом handler",
      "statusCode 500",
      "inject выбрасывает исключение вместо возврата",
      "statusCode 400 и сообщение с именованием отсутствующего обязательного свойства"
    ],
    "correctIndex": 3,
    "explanation": "Валидация происходит внутри того же жизненного цикла, который ведёт inject, поэтому тесты утверждают конверт 400 (statusCode/error/message) точно так, как его получил бы сетевой клиент.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Тестовый файл создаёт приложение, регистрирует плагины и сразу inject-ит без listen() или ready(). Что заставляет маршруты отвечать?",
    "options": [
      "inject внутренне запускает ready/загрузку плагинов перед отправкой",
      "Ничего; inject будет отвечать 404 на всё",
      "Тест всё равно должен вызвать listen(0)",
      "Маршруты отвечают только после первого настоящего запроса"
    ],
    "correctIndex": 0,
    "explanation": "Триггеры загрузки — listen(), inject() и ready(). inject дожидается загрузки, поэтому свежепостроенное приложение отвечает на вызовы inject(), как только плагины завершат загрузку.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Используется inject({ url: '/search', querystring: { q: 'a b', page: 2 } }). Какой query видит handler (без схемы)?",
    "options": [
      "q 'a b' разорван пробелами; page 2 (число)",
      "q 'a b' (url-кодирован при передаче) и page '2' как строка",
      "Ошибка: опция querystring нуждается в строке",
      "Пустой query"
    ],
    "correctIndex": 1,
    "explanation": "inject кодирует объект querystring в URL; на стороне Fastify значения query парсятся обратно как строки. Именно приведение по схеме превращает '2' в число, когда оно объявлено.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "PreHandler-хук аутентификации отклоняет отсутствующий Authorization с 401. Тест inject-ит без заголовка, затем с ним. Какие последовательности получаются?",
    "options": [
      "200, затем 401",
      "Оба 401, потому что inject не может устанавливать заголовки",
      "Сначала 401 (handler никогда не выполняется), затем 200 от handler при наличии заголовка",
      "Оба 200, потому что в тестах хуки пропускаются"
    ],
    "correctIndex": 2,
    "explanation": "inject пропускает заголовки через те же хуки, что и сокетный запрос. Отклонённый вызов прерывается в preHandler; авторизованный вызов доходит до handler.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Код запуска сервера: await fastify.listen({ port: 3000 }).catch(err => { fastify.log.error(err); process.exit(1) }). Порт занят. Что происходит?",
    "options": [
      "Процесс продолжает работать безголовым",
      "Fastify повторяет попытку на другом порте",
      "Запросы встают в очередь, пока порт не освободится",
      "Ошибка логируется, и процесс завершается с ненулевым кодом, сигнализируя супервизорам о сбое загрузки"
    ],
    "correctIndex": 3,
    "explanation": "listen() отклоняется при ошибках привязки; быстрый отказ (лог + код выхода) — документированный паттерн запуска. Супервизоры вроде Docker/systemd затем либо перезапускают, либо оповещают, вместо обслуживания пустоты.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Главный процесс cluster форкает 4 воркеров, каждый запускает то же приложение Fastify, слушающее порт 3000 через общий дескриптор. Приходят запросы. Что истинно?",
    "options": [
      "ОС распределяет соединения между воркерами; каждый воркер судит запросы независимо со своей памятью",
      "Все запросы попадают на главный процесс",
      "Воркеры разделяют одну кучу через cluster",
      "Обслуживает только первый воркер"
    ],
    "correctIndex": 0,
    "explanation": "Воркеры cluster принимают на общем сокете с балансировкой ОС. Декорации, кэши и хранилища в памяти остаются попроцессными, поэтому корректность не должна зависеть от того, какой воркер ответит.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Обработчик SIGTERM: await fastify.close(); process.exit(0). Выполняющийся запрос находится посреди handler, когда приходит SIGTERM. Что с ним происходит?",
    "options": [
      "Он мгновенно отбрасывается",
      "close() осушает выполняющиеся запросы до запуска onClose-хуков, поэтому запрос завершается нормально до выхода",
      "Он автоматически повторяется на другом воркере",
      "Сокет перехватывается"
    ],
    "correctIndex": 1,
    "explanation": "Graceful close прекращает новые соединения, но позволяет активным запросам завершиться; только затем запускаются onClose-хуки (разбор пулов) и завершается путь выхода процесса.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Установлен return503OnClosing: true, и close() начался (фаза preClose). Приходит совершенно новый запрос. Какой ответ ожидается?",
    "options": [
      "200 от handler",
      "Зависание до перезапуска",
      "503, пока существующая работа осушается",
      "Только отказ соединения на TCP-уровне"
    ],
    "correctIndex": 2,
    "explanation": "Новая работа отклоняется с 503 во время закрытия, чтобы клиенты/балансировщики могли повторить запрос в другом месте, а выполняющиеся запросы по-прежнему завершаются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Включён forceCloseConnections, и close() вызван, пока простаивающий keep-alive сокет задерживается. Каков запланированный эффект?",
    "options": [
      "Close ждёт вечно простаивающий сокет",
      "Все выполняющиеся запросы мгновенно прерываются независимо от обстоятельств",
      "Keep-alive отключается для будущих запусков",
      "Простаивающие соединения закрываются быстро, чтобы завершение не застряло на тайм-аутах keep-alive"
    ],
    "correctIndex": 3,
    "explanation": "Принудительное закрытие нацелено на задержавшиеся (простаивающие) сокеты, которые иначе удерживали бы close() открытым. Сочетание с graceful-осушением различает простаивающие сокеты от ещё выполняющихся запросов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Образ запускает Fastify с listen({ port: 3000 }) (без host), и Docker публикует -p 3000:3000. С хоста curl localhost:3000 получает отказ соединения, хотя логи показывают прослушивание. Почему?",
    "options": [
      "Привязка по умолчанию — loopback внутри контейнера; опубликованное отображение достигает интерфейса контейнера, поэтому приложение должно привязываться к 0.0.0.0",
      "Публикация Docker сломана",
      "Fastify нужен root в контейнерах",
      "Порт 3000 зарезервирован"
    ],
    "correctIndex": 0,
    "explanation": "Прослушивание localhost внутри контейнера принимает только собственный loopback-трафик контейнера. Привязка 0.0.0.0 выставляет сокет на интерфейсе контейнера, куда пробрасывает публикация портов Docker.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "const port = Number(process.env.PORT) || 3000; await fastify.listen({ port, host: '0.0.0.0' }). Платформа задаёт PORT=8080. Какой порт обслуживается?",
    "options": [
      "Всегда 3000",
      "8080 из окружения",
      "Случайный порт",
      "Загрузка завершается с ошибкой, потому что PORT — строка"
    ],
    "correctIndex": 1,
    "explanation": "Преобразование строки окружения через Number() даёт порт, назначенный платформой; запасной || 3000 применяется только локально. Это стандартный listen-паттерн twelve-factor для развёртываний Fastify.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Handler выбрасывает Object.assign(new Error('nope'), { statusCode: 403 }) только с обработчиком ошибок по умолчанию. Что получает клиент?",
    "options": [
      "500 со скрытым 'nope'",
      "200 с сериализованной ошибкой",
      "403 с сообщением 'nope' в стандартном конверте ошибок",
      "403 с пустым телом"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик по умолчанию учитывает error.statusCode в диапазоне 4xx/5xx и использует error.message для клиентских ошибок. Неизвестные ошибки по умолчанию становятся 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "setErrorHandler проверяет if (error.validation) и отвечает 422 с { message: 'validation failed' }; иначе вызывает reply.send(error). Клиент отправляет некорректное тело, затем маршрут выбрасывает обычный Error. Какие статусы получаются?",
    "options": [
      "400, затем 500",
      "422 в обоих случаях",
      "Оба 400",
      "422 для валидации, а обычная ошибка проходит через обработку send(error) (500 по умолчанию)"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки валидации отличимы по error.validation, поэтому обработчик переотображает их на 422, делегируя прочие ошибки. reply.send(error) повторно входит в обработку ошибок, а не сериализует Error как 200.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Handler делает return reply.send(new Error('kaput')). Что клиент фактически получает?",
    "options": [
      "Ответ с ошибкой 500 через обработчик ошибок, а не отправку объекта Error с 200",
      "200 с {} (свойства Error не перечисляются)",
      "500 обычным текстом stack trace",
      "Промис разрешается клиенту"
    ],
    "correctIndex": 0,
    "explanation": "Отправка экземпляра Error — документированный триггер обработки ошибок: onError наблюдает, затем обработчик ошибок форматирует 500 (или statusCode ошибки).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Глобальный setErrorHandler отправляет { by: 'global' } со статусом из error.statusCode || 500. ErrorHandler одного маршрута всегда отправляет 418 { by: 'route' }. Маршрут выбрасывает Object.assign(new Error('t'), { statusCode: 403 }). Что отправляется?",
    "options": [
      "403 { by: 'global' }",
      "418 { by: 'route' }, потому что errorHandler маршрута полностью переопределяет его для этого маршрута",
      "500 по умолчанию",
      "403 { by: 'route' }"
    ],
    "correctIndex": 1,
    "explanation": "ErrorHandler уровня маршрута заменяет инкапсулированный обработчик только для этого маршрута, включая его отображение статуса. Выброшенный statusCode учитывается только если активный обработчик его уважает.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Хук onError увеличивает счётчик и логирует; setErrorHandler отправляет { ok: false } с 500. Handler выбрасывает исключение дважды (два запроса). Что наблюдается для каждого запроса?",
    "options": [
      "Счётчик увеличивается после записи ответа",
      "Обработчик ошибок выполняется дважды для каждого запроса",
      "Для каждого запроса: сначала выполняется onError (счётчик/лог), затем пользовательский обработчик отправляет конверт 500",
      "onError выполняется только при ошибках загрузки"
    ],
    "correctIndex": 2,
    "explanation": "Порядок фиксирован: onError наблюдает до форматирования. Поэтому счётчики/логи там отражают каждую ошибку ровно один раз на падающий запрос.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Пользовательский setErrorHandler записывает error.code для ошибок валидации. Приходит некорректное тело. Какой код записывается?",
    "options": [
      "FST_ERR_CTP_INVALID_MEDIA_TYPE",
      "undefined; у ошибок валидации нет кода",
      "ERR_VALIDATION_CUSTOM",
      "FST_ERR_VALIDATION при error.statusCode 400 и error.validationContext, именующем часть"
    ],
    "correctIndex": 3,
    "explanation": "Документация attachValidation подтверждает, что Error валидации несёт код FST_ERR_VALIDATION, statusCode 400, validation и validationContext. Поддерживаемый механизм ветвления — сопоставление error.code/validation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Схема ответа 200 объявляет created: { type: 'string', format: 'date-time' }. Handler возвращает { created: new Date(0) }. Что выдаёт fast-json-stringify?",
    "options": [
      "'1970-01-01T00:00:00.000Z', отформатированную по схеме",
      "Сырой объект Date (некорректный JSON)",
      "0",
      "Ошибку сериализации при загрузке"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify понимает форматы схем и соответственно сериализует даты, когда формат объявлен. Без формата значение может приводиться иначе, поэтому схемы фиксируют контракт.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Схема ответа для массива объявляет items только со свойствами { id }. Handler возвращает [{ id: 1, secret: 's' }, { id: 2, secret: 't' }]. Что отправляется?",
    "options": [
      "Оба объекта без изменений",
      "[{ id: 1 }, { id: 2 }] с секретами, отсечёнными для каждого элемента",
      "Ошибка сериализации 500",
      "Только первый элемент"
    ],
    "correctIndex": 1,
    "explanation": "Схемы элементов применяются к каждому элементу во время сериализации, поэтому отсечение по белому списку работает рекурсивно. Это выигрыш от объявления вложенных контрактов ответов вместо доверия возвратам handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Один маршрут задаёт serializerCompiler: () => (data) => JSON.stringify(data), а его схема 200 перечисляет только id. Handler возвращает { id: 1, name: 'Ada' }. Что отправляется для этого маршрута?",
    "options": [
      "Только { id: 1 }, схема по-прежнему применяется",
      "Ошибка компиляции при регистрации",
      "{ id: 1, name: 'Ada' }, потому что пользовательский сериализатор обходит отсечение по схеме",
      "Пустое тело"
    ],
    "correctIndex": 2,
    "explanation": "SerializerCompiler для маршрута переопределяет fast-json-stringify для этого маршрута. Любые свойства, которые схема отсекла бы, теперь проходят через JSON.stringify без изменений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Схема ответа 200 имеет content: { 'application/json': { schema: { properties: { a } } }, 'application/vnd.v1+json': { schema: { properties: { b } } } }. Handler делает reply.type('application/vnd.v1+json').send({ a: 1, b: 2 }). Что отправляется?",
    "options": [
      "{ a: 1 }",
      "И a, и b",
      "Ошибка 406",
      "{ b: 2 } по схеме vnd.v1+json"
    ],
    "correctIndex": 3,
    "explanation": "Схемы ответов с ключами content выбирают сериализацию по типу содержимого ответа. Установка reply.type() в вендорный тип медиа выбирает соответствующий контракт и отсекает остальное.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Хук preSerialization оборачивает payload как { wrapped: payload }, но схема ответа 200 объявляет верхний уровень { id, name } (без wrapped). Handler возвращает { id: 1, name: 'Ada' }. Что получает клиент?",
    "options": [
      "Объект без id/name (сериализатор применяет схему к обёрнутой форме, отсекая ключи вне схемы)",
      "{ id: 1, name: 'Ada' } без изменений",
      "Ошибку 500",
      "{ wrapped: { id: 1, name: 'Ada' } }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization выполняется до сериализации, поэтому схема и форма хука должны согласовываться. Обёртка преобразует payload от объявленного контракта, и сериализатор отбрасывает то, что не соответствует.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "serialization",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Async-handler отправляет reply.send({ ok: 1 }), а затем выбрасывает Error('late'). Что получает клиент и куда уходит 'late'?",
    "options": [
      "500, заменяющий тело",
      "Уже отправленный ответ { ok: 1 } остаётся; поздняя ошибка логируется (уже отправленное нельзя переписать)",
      "Оба payload конкатенируются",
      "Процесс падает"
    ],
    "correctIndex": 1,
    "explanation": "После завершения reply.send() ответа обработчик ошибок не может его отозвать. Fastify логирует ошибку после отправки (и предупреждает о already-sent условиях) вместо порчи ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Callback-плагин вызывает done(new Error('db down')). Приложение использует fastify.ready((err) => { ... }). Что наблюдает callback ready?",
    "options": [
      "err === null всегда",
      "Ошибка появляется только на первом запросе",
      "err.message 'db down', чтобы запуск мог быстро завершиться ошибкой вместо прослушивания полунастроенным",
      "ready никогда не срабатывает при ошибках плагинов"
    ],
    "correctIndex": 2,
    "explanation": "Avvio доставляет ошибки загрузки плагинов в ready(); listen() — это специализированный ready и показывает их так же. Проверка err там предотвращает обслуживание маршрутов, чьи зависимости никогда не загрузились.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Плагин декорирует reply.shout = () => 'hi' внутри своей инкапсулированной области. Корневой маршрут вызывает reply.shout(). Что происходит?",
    "options": [
      "Отправляется 'hi'",
      "Загрузка завершается с ошибкой FST_ERR_DEC_ALREADY_PRESENT",
      "Декорация поднимается в корень при регистрации",
      "TypeError в runtime (reply.shout равен undefined вне области), всплывающий как 500 через обработчик ошибок"
    ],
    "correctIndex": 3,
    "explanation": "decorateReply следует инкапсуляции, как и любая декорация. Корневые маршруты не могут полагаться на помощники reply дочерней области; оборачивайте плагин в fp или декорируйте на нужном уровне предка.",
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
    "question": "При declare module 'fastify', добавляющем FastifyRequest.user, хук присваивает request.user = { id: 1 }, а handler читает req.user?.id. При строгом TS каков результат?",
    "options": [
      "Компилируется чисто; user типизирован (необязателен) для каждого запроса",
      "Ошибка компиляции: расширение игнорируется",
      "Ошибка runtime при присваивании",
      "Присвоение необъявленных свойств молча разрешено"
    ],
    "correctIndex": 0,
    "explanation": "Расширение вливается в интерфейс запроса, поэтому присваивания хука и чтения handler проверяются по одному типу User. Опциональный маркер (?.) отражает запросы, где ни один хук его не заполнил.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Handler делает req.log.child({ component: 'auth' }).info('checked'). Что содержат строки, испускаемые этим дочерним логгером?",
    "options": [
      "Никакого поля component",
      "component: 'auth', слитый в каждую строку от дочернего, плюс привязки reqId",
      "Отдельный файл лога",
      "Только сообщение"
    ],
    "correctIndex": 1,
    "explanation": "pino child() расширяет привязки для производного логгера. Логгер с областью запроса уже несёт reqId, поэтому строки auth остаются коррелируемыми, приобретая контекст компонента.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Тест передаёт пользовательский loggerInstance: pino({ level: 'silent' }) в Fastify(). Какой вывод дают логи запросов и вызовы handler req.log.error во время теста?",
    "options": [
      "Спам в консоль как обычно",
      "Загрузка завершается с ошибкой, потому что loggerInstance требует logger: true",
      "Вообще никакого вывода логов; внедрённый silent-логгер заменяет экземпляр Fastify по умолчанию",
      "Печатаются только ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Передача loggerInstance подменяет вашим экземпляром pino (дочерние выводятся из него). Уровень Silent — частая тестовая настройка, чтобы вывод TAP оставался чистым, при этом пути логирования по-прежнему прогоняются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "testing-inject"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Тесту нужно настоящее рукопожатие WebSocket (upgrade + кадры). inject() не может этого. Каков правильный подход?",
    "options": [
      "inject с заголовком websocket: true",
      "Опция upgrade у inject",
      "WebSocket-маршруты нельзя тестировать в Fastify",
      "await app.listen({ port: 0 }) для привязки к эфемерному порту, подключите настоящего ws-клиента, затем закройте приложение"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request моделирует HTTP-запросы, а не upgrade сокетов. Listen() на эфемерном порту плюс настоящий ws-клиент покрывают путь upgrade, а close() в teardown освобождает порт.",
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
    "question": "Схема headers объявляет required: ['X-Api-Key'] со свойством 'X-Api-Key'. Клиент отправляет заголовок 'x-api-key: secret'. Что происходит?",
    "options": [
      "Валидация проходит; Fastify нормализует имена заголовков схемы к нижнему регистру, совпадающему с Node",
      "400 из-за различия в регистре",
      "400, потому что записи required не нормализуются",
      "Загрузка выбрасывает исключение на смешанном регистре"
    ],
    "correctIndex": 0,
    "explanation": "Утверждения известных имён (properties, required, dependencies) переводятся в нижний регистр перед компиляцией. Только regex-паттерны вроде propertyNames.pattern следует писать в расчёте на имена в нижнем регистре.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Схема тела равна { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } } при опциях Ajv Fastify по умолчанию. POST отправляет { name: 'Ada', admin: true }. Что видит handler?",
    "options": [
      "400, потому что admin не разрешён",
      "{ name: 'Ada' } с удалённым admin (removeAdditional по умолчанию отсекает лишнее, когда additionalProperties равен false)",
      "{ name: 'Ada', admin: true } без изменений",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Базовый Ajv Fastify задаёт removeAdditional: true, что срабатывает ровно когда additionalProperties равен false: лишнее отбрасывается вместо ошибки. Задайте removeAdditional: false, если нужно строгое отклонение.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Свойство role в схеме тела имеет default 'user'. POST опускает role. Что handler читает для req.body.role?",
    "options": [
      "undefined",
      "400 missing required",
      "'user', применённый Ajv useDefaults во время валидации",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "useDefaults включён в конфигурации Ajv Fastify по умолчанию, поэтому объявленные значения по умолчанию материализуются до preHandler/handler. Тот же механизм питает значения по умолчанию querystring.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Схема params объявляет id: { type: 'string', pattern: '^\\d+$' }. Приходит GET /users/abc. Что происходит?",
    "options": [
      "Handler выполняется с id 'abc'",
      "404, потому что regex маршрута его исключает",
      "Ошибка сериализации 500",
      "Ошибка валидации 400; 'abc' нарушает цифровой паттерн"
    ],
    "correctIndex": 3,
    "explanation": "Маршрут совпадает (params — строки), затем Ajv применяет паттерн во время валидации и прерывает с 400. Regex-params уровня маршрута вместо этого давали бы 404 — наблюдаемый выбор дизайна.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Зарегистрированы оба маршрута GET /users/me (возвращает { me: true }) и GET /users/:id (возвращает { id }). Приходит GET /users/me. Какой handler выполняется?",
    "options": [
      "Статический handler /users/me, потому что статические сегменты проверяются раньше параметрических",
      "Параметрический; последний зарегистрированный побеждает",
      "Оба выполняются последовательно",
      "Ошибка дублирующего маршрута при загрузке"
    ],
    "correctIndex": 0,
    "explanation": "find-my-way отдаёт приоритет статическому перед параметрическим в одной позиции дерева независимо от порядка регистрации, поэтому литеральное 'me' никогда не захватывается как id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Плагин с префиксом '/api' регистрирует GET /. prefixTrailingSlash не задан. Какие запросы совпадают?",
    "options": [
      "Только /api/",
      "И /api, и /api/ (обработка по умолчанию 'both' для маршрута '/' под префиксом, не заканчивающимся слэшем)",
      "Только /api",
      "Ни один; корневым маршрутам нужен путь"
    ],
    "correctIndex": 1,
    "explanation": "При префиксе, не заканчивающемся на '/', маршрут '/' по умолчанию совпадает с обоими написаниями. prefixTrailingSlash ('slash'/'no-slash') сужает это, когда различие важно.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Существуют два версионированных handler для GET /: версия '1.2.0' возвращает { v: '1.2' }, версия '1.0.0' возвращает { v: '1.0' }. Запрос отправляет Accept-Version: 1.x. Что возвращается?",
    "options": [
      "{ v: '1.0' } (первый зарегистрированный)",
      "404",
      "{ v: '1.2' }; когда несколько версий совместимы, Fastify выбирает самую высокую",
      "400"
    ],
    "correctIndex": 2,
    "explanation": "Ограничения версий сопоставляют диапазоны semver с заголовком Accept-Version и предпочитают самую высокую совместимую объявленную версию, поэтому 1.x разрешается в handler 1.2.0.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Дочерний плагин (префикс /api) задаёт setErrorHandler, отправляющий 422 { scope: 'child' } для ошибок валидации; handler корня отправляет 400. Некорректное тело попадает в дочерний POST-маршрут. Какой статус/тело получает клиент?",
    "options": [
      "400 от корневого обработчика",
      "Конверт по умолчанию 500",
      "Handler выполняется с семантикой attachValidation автоматически",
      "422 { scope: 'child' }, потому что обработчики ошибок инкапсулированы и дочерний управляет своими маршрутами"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки валидации идут к ближайшему обработчику ошибок в цепочке контекстов маршрута. Поэтому пользовательский обработчик потомка форматирует ошибки для своего поддерева, а корневые маршруты сохраняют 400 по умолчанию.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation",
      "schemas-and-validation"
    ]
  }
];
