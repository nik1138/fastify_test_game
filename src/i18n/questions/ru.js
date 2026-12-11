// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Какая опция фабрики заставляет маршрутизатор повторять нечётко заданные wildcard-пути, дополнительно сопоставляя параметрический соседний маршрут?",
    "options": [
      "Сопоставление wildcard в find-my-way фиксировано; опции fallback в фабрике нет",
      "maxParamLength, ограничивающий длину захватываемого сегмента для каждого маршрута",
      "ignoreTrailingSlash сам по себе создаёт wildcard-fallback маршруты",
      "caseSensitive: false делает wildcard параметрическими"
    ],
    "correctIndex": 0,
    "explanation": "Такого fallback нет: сопоставление wildcard, параметрических и статических сегментов структурно заложено в find-my-way. Если нужен fallback, определите параметрический маршрут явно.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что ограничивает опция маршрутизатора maxParamLength?",
    "options": [
      "Общую длину URL",
      "Длину любого захватываемого параметрического сегмента; более длинные совпадения не соответствуют этому маршруту",
      "Только длину querystring",
      "Размер тела ответа"
    ],
    "correctIndex": 1,
    "explanation": "maxParamLength ограничивает один захватываемый параметр. Сегмент длиннее предела просто не соответствует этому параметрическому маршруту, что часто приводит к 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Для чего используется reply.sent?",
    "options": [
      "Он считает байты, отправленные по сокету",
      "Он помечает ответ как отправленный, чтобы последующие попытки send игнорировались или о них предупреждали",
      "Он становится true только после onResponse",
      "Он хранит HTTP-статус-код"
    ],
    "correctIndex": 2,
    "explanation": "reply.sent становится true после отправки payload. Код может проверять его, чтобы избежать второго send, который в противном случае запускает путь предупреждения Fastify об уже отправленном ответе.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Что возвращает reply.getHeader(name)?",
    "options": [
      "Все заголовки ответа в виде объекта",
      "Только заголовки, заданные через reply.header()",
      "Заголовок запроса с этим именем",
      "Значение уже заданного заголовка ответа или undefined, если его нет"
    ],
    "correctIndex": 3,
    "explanation": "getHeader читает заголовок, ранее заданный на reply. Он не читает заголовки запроса; те читаются из request.headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Почему Fastify предупреждает не разрешать пользовательскому вводу определять JSON-схемы?",
    "options": [
      "Пользователи могли бы выбрать более быстрые схемы",
      "Схемы от пользователя могли бы атаковать валидатор или утечь данные, поэтому схемы нужно считать доверенным кодом",
      "Ajv не может компилировать динамические схемы",
      "Схемы работают только как литералы"
    ],
    "correctIndex": 1,
    "explanation": "Схема управляет работой валидации и может содержать паттерны или ссылки с потенциалом отказа в обслуживании. Относитесь к определениям схем как к коду приложения, а не как к клиентским данным.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что делает additionalProperties: false в схеме тела?",
    "options": [
      "Он удаляет неизвестные свойства до handler",
      "Он отклоняет любое свойство, не объявленное в properties",
      "Он разрешает каждое дополнительное свойство",
      "Он применяет значения схемы по умолчанию к лишним свойствам"
    ],
    "correctIndex": 1,
    "explanation": "При additionalProperties: false Ajv не проходит валидацию, когда payload содержит необъявленные ключи. Без этого дополнительные ключи обычно проходят в handler без изменений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Что должна содержать общая схема, чтобы на неё можно было сослаться как { $ref: 'mySchema#/definitions/id' }?",
    "options": [
      "URL маршрута",
      "Только поле title",
      "$id вида mySchema и подсхему definitions.id для разрешения фрагмента",
      "Схему нужно получать с CDN"
    ],
    "correctIndex": 2,
    "explanation": "addSchema регистрирует схему под её $id, а фрагмент после # выбирает вложенную подсхему, например definitions/id. Обе части должны существовать, иначе компиляция завершается ошибкой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Зачем компилировать схемы ответов заранее с помощью fast-json-stringify?",
    "options": [
      "Чтобы быстрее возвращать стек-трейсы",
      "Только для валидации ответов",
      "Чтобы клиенты выбирали схему",
      "Скомпилированные сериализаторы — это быстрые функции, кодирующие только объявленные поля, что повышает пропускную способность и предотвращает утечки"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify при старте генерирует специализированный сериализатор для каждой схемы. Это убирает интерпретацию схемы на каждый запрос и гарантирует, что необъявленные поля будут опущены.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Какой хук выполняется непосредственно перед handler после валидации?",
    "options": [
      "preHandler — последняя стадия хуков перед самим handler",
      "onRequest — перед парсингом",
      "preParsing — перед чтением тела",
      "onResponse — после отправки"
    ],
    "correctIndex": 0,
    "explanation": "Порядок жизненного цикла: onRequest, preParsing, preValidation, валидация, preHandler, затем handler. Поэтому preHandler — место для проверок авторизации, которым нужен провалидированный и распарсенный вход.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Каково назначение хука preValidation?",
    "options": [
      "Он выполняется после сериализации",
      "Он может изменить распарсенный вход до запуска валидации по схеме",
      "Он заменяет handler",
      "Он только логирует ответ"
    ],
    "correctIndex": 1,
    "explanation": "Хуки preValidation получают распарсенный запрос до валидации и могут изменять тело, query, params или заголовки. Изменения затем проходят через схему, поэтому сгенерированные обязательные поля могут пройти.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что должен делать пользовательский парсер content-type с неподдерживаемым charset в Content-Type?",
    "options": [
      "Молча игнорировать его",
      "Передать его JSON-парсеру",
      "Отклонить или обработать, поскольку встроенный JSON-парсер поддерживает только charset utf-8",
      "Считать тело пустым"
    ],
    "correctIndex": 2,
    "explanation": "Встроенный JSON-парсер отказывает charset, отличным от utf-8, например latin1. Пользовательский парсер должен сам выполнять декодирование для таких тел, а не полагаться на поведение по умолчанию.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что означает правило инкапсулированного потомка для плагинов, загруженных через register() без fastify-plugin?",
    "options": [
      "Они разделяют корневой объект экземпляра напрямую",
      "По умолчанию они выполняются параллельно",
      "Они не могут регистрировать маршруты",
      "Они получают дочерний экземпляр, чей прототип цепочкой связан с родителем, поэтому декорации остаются в области видимости, если только потомок не изменит унаследованные объекты"
    ],
    "correctIndex": 3,
    "explanation": "Каждый register() создаёт инкапсулированный контекст, наследующий декорации от предков. Изменение унаследованного объекта видно вверх, а переназначение новой декорации — нет.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Когда вы намеренно использовали бы fastify-plugin для небольшого вспомогательного плагина?",
    "options": [
      "Когда его хуки и декорации должны применяться ко всему приложению вместо нарушения инкапсуляции",
      "Когда нужен префикс маршрута",
      "Когда плагин должен быть async",
      "Когда маршруты нужно скрыть"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin пропускает override, создающий дочернюю область, поэтому вспомогательный плагин декорирует родительский экземпляр напрямую. Это предназначено для общей инфраструктуры, например коннектора БД.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Что добавляет decorateReply по сравнению с декорированием экземпляра?",
    "options": [
      "Метод на экземпляре Fastify",
      "Свойство или функцию, доступные на каждом объекте reply в области, где this привязан к reply",
      "Вспомогательную функцию схемы маршрута",
      "Новый HTTP-метод"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply расширяет прототип reply в области, поэтому handler может вызывать reply.helper(). Внутри него this — это reply, что позволяет цепочечно вызывать return this.code(200).send(data).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Какая опция фабрики задаёт парсер querystring, используемый для request.query?",
    "options": [
      "Функция querystringParser",
      "setQueryParser — это только опция маршрута",
      "Querystring анализирует только приведение типов схемой",
      "querystringParser в виде имени строки"
    ],
    "correctIndex": 0,
    "explanation": "Fastify() принимает опцию фабрики querystringParser для замены парсера по умолчанию. Нормализация ключей заголовков в нижний регистр здесь не применяется; ключи query сохраняют регистр.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Как Fastify решает статус-код для ошибки, выброшенной без statusCode?",
    "options": [
      "Он всегда использует 400",
      "Он читает первую цифру сообщения",
      "Он пробрасывает код сокета Node",
      "Он по умолчанию использует 500, а error.statusCode или свойство status его переопределяет"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик ошибок по умолчанию использует error.statusCode (или status), когда он присутствует и корректен, иначе 500. Сообщения для клиента при 5xx по умолчанию не раскрываются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что может использовать пользовательская функция genReqId для вывода id на запрос?",
    "options": [
      "Только счётчик, вызываемый один раз при старте",
      "Сырой запрос, переданный ей, например входящий заголовок x-request-id, чтобы id могли совпадать с вышестоящими trace id",
      "Объект reply Fastify",
      "Схему маршрута"
    ],
    "correctIndex": 1,
    "explanation": "genReqId вызывается на каждый запрос с сырым запросом, поэтому реализации могут повторно использовать заголовок от клиента или создавать свежий id. Возвращённое значение становится request.id и появляется в строках лога.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Почему в модульных тестах для большинства handler предпочтительнее inject(), а не listen()?",
    "options": [
      "inject() пропускает валидацию",
      "inject() быстрее открывает реальный порт",
      "inject() выполняет полный жизненный цикл внутри процесса без сокетов, портов и сетевой нестабильности",
      "inject() не может тестировать пути ошибок"
    ],
    "correctIndex": 2,
    "explanation": "inject использует light-my-request для диспетчеризации через маршрутизацию, хуки, валидацию и сериализацию без прослушивания. Это быстрее и герметично, хотя поведение с реальными сокетами всё ещё требует теста с прослушивающим сервером.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что происходит с обычным HTTP-поведением на пути, чей маршрут использует websocket: true?",
    "options": [
      "HTTP GET возвращает payload handler в виде JSON",
      "Маршрут становится WebSocket-эндпоинтом; HTTP-запрос без upgrade не выполняет handler (socket, req) как HTTP",
      "Оба протокола разделяют сигнатуру handler",
      "Fastify отвечает 101 на каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "websocket: true меняет контракт handler на (socket, req) для upgraded-соединений. Обычные HTTP-handler живут на отдельных маршрутах без этой опции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Что позволяет для FastifyReply слияние интерфейсов (interface merging) в TypeScript?",
    "options": [
      "Оно заменяет класс reply",
      "Оно добавляет generics без объявления",
      "Оно работает только для экземпляров",
      "Аументация declare module 'fastify' может добавить типизированные пользовательские свойства reply наряду с decorateReply"
    ],
    "correctIndex": 3,
    "explanation": "Расширение FastifyReply (как FastifyInstance или FastifyRequest) даёт типизацию во время компиляции для декораций reply. В рантайме всё равно потребуется decorateReply или плагин, чтобы установить значение.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Каково назначение типизации ответов у type provider в Fastify?",
    "options": [
      "Она типизирует payload reply.send() (и статус-коды) из определения маршрута, чтобы несоответствия падали при компиляции",
      "Она автоматически выбирает HTTP-статус",
      "Она сериализует ответы в рантайме",
      "Она полностью заменяет схемы в каждом приложении"
    ],
    "correctIndex": 0,
    "explanation": "Провайдеры на основе схем выводят generic Reply из схем, поэтому аргументы send() проверяются по объявленным ответам. Сериализация в рантайме по-прежнему следует самим схемам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Зачем привязываться к '::' вместо '0.0.0.0' в некоторых контейнерных деплоях?",
    "options": [
      "Fastify предпочитает имена IPv6",
      "'::' слушает все интерфейсы, включая IPv6, а на двухстекных хостах также принимает IPv4, тогда как 0.0.0.0 — только IPv4",
      "'::' отключает логирование",
      "Публикация портов требует IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Привязка 0.0.0.0 покрывает только IPv4-интерфейсы. Привязка :: покрывает IPv6 и на двухстекных системах — IPv4-mapped соединения, чего часто ожидают контейнеры.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "В чём разница между разрешением close() и фактическим завершением процесса?",
    "options": [
      "Завершение процесса через close() автоматически",
      "Ни в чём; close() вызывает process.exit",
      "close() завершает очистку сервера и плагинов, но выход процесса остаётся обязанностью приложения (или убийством платформой)",
      "close() закрывает только логгер"
    ],
    "correctIndex": 2,
    "explanation": "fastify.close() перестаёт принимать соединения, дожидается их и запускает хуки onClose, затем разрешается. Таймеры, интервалы или другие хэндлы, открытые вашим кодом, могут по-прежнему удерживать процесс, если их не очистить.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Почему регистрация маршрутов должна быть завершена до await listen() в обычном коде?",
    "options": [
      "Маршруты можно добавить, но потом они никогда не сопоставятся",
      "listen ничего не замораживает",
      "Плагины загружаются лениво при первом запросе",
      "После старта маршрутизатор фактически заморожен; поздние вызовы register() надёжно не добавляют маршрутов на прослушиваемый сервер"
    ],
    "correctIndex": 3,
    "explanation": "Старт загружает поставленные в очередь плагины и компилирует маршруты, после чего radix-дерево используется. Сначала зарегистрируйте всё, затем вызывайте listen или inject, а не добавляйте маршруты на ходу.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Что вызывает возврат промиса из хука в стиле callback (done)?",
    "options": [
      "Fastify игнорирует промис и ждёт done, поэтому смешанные стили могут зависнуть или дважды завершиться",
      "Fastify автоматически использует промис вместо done",
      "Хук принудительно становится синхронным",
      "done становится необязательным без предупреждения"
    ],
    "correctIndex": 0,
    "explanation": "Хук должен использовать один стиль завершения: callback done, async/await или возврат промиса. Их смешение приводит к двойному вызову или к хуку, который никогда не сигнализирует о завершении.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что делает опция маршрутизатора ignoreDuplicateSlashes?",
    "options": [
      "Она удаляет слэши из тел ответов",
      "Она заставляет // в URL не проходить маршрутизацию",
      "Она считает повторяющиеся слэши в пути одним слэшем при сопоставлении маршрутов",
      "Она влияет только на парсинг querystring"
    ],
    "correctIndex": 2,
    "explanation": "При ignoreDuplicateSlashes //users сопоставляется как /users, потому что дублирующиеся разделители схлопываются при сопоставлении. Это опция маршрутизатора find-my-way, задаваемая на фабрике.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Для чего используется fastify.printRoutes()?",
    "options": [
      "Она печатает тела запросов в лог",
      "Она начинает прослушивание на всех маршрутах",
      "Она регистрирует маршруты из файла",
      "Она печатает дерево маршрутов, чтобы можно было точно проверить, что зарегистрировано, включая префиксы и ограничения"
    ],
    "correctIndex": 3,
    "explanation": "printRoutes отображает дерево find-my-way для отладки ошибок префиксов или регистрации. Это только диагностический вывод; поведение маршрутизации не меняется.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Что позволяет задать опция фабрики serverFactory?",
    "options": [
      "Пользовательскую функцию создания нижележащего HTTP-сервера (например, сервера HTTP/2 или HTTPS) вместо стандартного сервера Node",
      "Фабрику handler маршрутов",
      "Фабрику компилятора схем",
      "Только фабрику транспортов логгера"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory заменяет то, как Fastify создаёт свой сервер, благодаря чему подключаются серверы HTTP/2 или пользовательские TLS-серверы. Затем Fastify привязывает свой обработчик запросов к возвращённому серверу.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что ограничивает maxRequestsPerSocket на нижележащем сервере Node?",
    "options": [
      "Число маршрутов на плагин",
      "Сколько запросов обслуживается на одном keep-alive сокете, прежде чем он закроется и его нужно будет открыть снова",
      "Максимальное число параллельных handler",
      "Размер тела запроса"
    ],
    "correctIndex": 1,
    "explanation": "maxRequestsPerSocket пробрасывается в HTTP-сервер. Ограничение запросов на сокет ограничивает долгоживущие keep-alive соединения ценой редких новых соединений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Что делает reply.type(contentType) перед send()?",
    "options": [
      "Проверяет payload по схеме",
      "Задаёт заголовок запроса",
      "Явно задаёт заголовок Content-Type ответа и возвращает reply для цепочки",
      "Выбирает сериализатор по статус-коду"
    ],
    "correctIndex": 2,
    "explanation": "reply.type задаёт Content-Type для предстоящего ответа. Отправка объекта обычно по умолчанию даёт application/json; type() переопределяет это, например на text/plain или vendor media type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Какой Content-Type Fastify предполагает, когда handler отправляет строку без вызова reply.type()?",
    "options": [
      "application/json",
      "application/octet-stream",
      "text/html",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 3,
    "explanation": "Строки отправляются как text/plain (с charset), если type() не говорит иное, а объекты по умолчанию — JSON. Буферы по умолчанию — application/octet-stream.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "serialization"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "При включённом trustProxy что отражают request.hostname и request.protocol?",
    "options": [
      "Значения, выведенные из X-Forwarded-Host и X-Forwarded-Proto при их наличии, иначе — из прямого соединения",
      "Только заголовок Host, прокси игнорируются",
      "Значения, заданные схемой",
      "Всегда адрес listen"
    ],
    "correctIndex": 0,
    "explanation": "За прокси hostname и protocol читают заголовки пересылки, чтобы сгенерированные URL использовали публичные схему и хост. Без trustProxy они берутся из прямого сокета и заголовка Host.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что делают removeContentTypeParser и removeAllContentTypeParsers?",
    "options": [
      "Они удаляют маршруты для content type",
      "Они снимают регистрацию пользовательских или встроенных парсеров (один media type или все) — поддерживаемый способ заменить встроенный парсер, например JSON",
      "Они глобально отключают парсинг тела",
      "Они удаляют схемы"
    ],
    "correctIndex": 1,
    "explanation": "Добавление парсера для уже обрабатываемого типа бросает ошибку. Сначала удалите существующий парсер, затем зарегистрируйте замену; removeAllContentTypeParsers очищает реестр для перестройки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что происходит, если два вызова addSchema() регистрируют один $id в одной области?",
    "options": [
      "Второй молча переопределяет первый",
      "Обе схемы сливаются",
      "Старт/компиляция завершается ошибкой, потому что $id уже зарегистрирован в этой области",
      "Позже это заметят только маршруты, использующие $ref"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация дублирующегося $id в той же области инкапсуляции — ошибка, предотвращающая неоднозначное разрешение $ref. Используйте разные id или зарегистрируйте общую схему один раз в области предка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Может ли схема ответа описывать голый строковый или массивный payload вместо объекта?",
    "options": [
      "Нет, схемы должны быть объектами",
      "Отправлять можно только объекты",
      "Массивы нужно оборачивать в объекты",
      "Да: схема может объявлять в корне type string, array, number и т. д., с items для массивов"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify компилирует любой корневой тип. Схема массива ({ type: 'array', items: {...} }) разрешает каждый элемент, а строковая схема сериализует строковые payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Что меняет установка ajv customOptions.allErrors в true?",
    "options": [
      "Ajv сообщает о всех ошибках валидации, а не останавливается на первой, и schemaErrorFormatter может затем использовать их в полном объёме",
      "Валидация отключается",
      "Каждая ошибка становится 500",
      "Меняется сериализация ответов"
    ],
    "correctIndex": 0,
    "explanation": "Fastify по умолчанию ставит allErrors: false, чтобы ограничить работу от вредоносных payload. Включение собирает каждую ошибку — полезно для более богатых сообщений, но это осознанный компромисс с DoS.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "В @fastify/websocket что контролирует опция maxPayload, проброшенная в ws?",
    "options": [
      "Размер тела HTTP-запроса",
      "Максимальный payload сообщения/кадра, принимаемый на WebSocket-соединении; сообщения больше лимита закрывают соединение",
      "Число сокетов",
      "Только исходящие сообщения"
    ],
    "correctIndex": 1,
    "explanation": "maxPayload — защитное ограничение ws-сервера, пробрасываемое плагином. Превышение завершает соединение, защищая сервер от слишком больших кадров.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Какую сигнатуру описывает FastifyPluginCallback?",
    "options": [
      "(req, reply, done) => void",
      "Только маршруты, без экземпляра",
      "Функцию плагина (instance, options, done) => void в callback-стиле, обобщённую по типам сервера/опций",
      "Async-функцию, возвращающую промис"
    ],
    "correctIndex": 2,
    "explanation": "FastifyPluginCallback типизирует форму плагина с callback done, а FastifyPluginAsync — форму с промисом. Использование подходящего типа проверяет использование done и формы опций.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Если withTypeProvider вызвать посередине регистрации маршрутов, какие маршруты получат новый провайдер?",
    "options": [
      "Маршруты, зарегистрированные до вызова, ретроспективно",
      "Все маршруты приложения",
      "Только маршруты внутри плагинов",
      "Маршруты, зарегистрированные после вызова в этой цепочке экземпляра; более ранние маршруты сохраняют прежнюю типизацию"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider возвращает заново типизированный экземпляр для последующих регистраций. Он не перетипизирует уже зарегистрированные маршруты со старым провайдером, поэтому привязывайте его рано.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Зачем разделять liveness- и readiness-эндпоинты в развёрнутом сервисе Fastify?",
    "options": [
      "Liveness дёшево отвечает, что процесс жив, а readiness дополнительно проверяет зависимости, прежде чем направлять трафик",
      "Оба должны ходить в базу данных",
      "Readiness возвращает тела ответов",
      "Оркестраторы используют только readiness"
    ],
    "correctIndex": 0,
    "explanation": "Liveness не должен зависеть от нижестоящих систем, иначе сбой БД перезапустит здоровые процессы. Readiness блокирует трафик, пока не станут доступны нужные маршруту зависимости.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Каков эффект forceCloseConnections: 'idle' во время close()?",
    "options": [
      "Он отклоняет все новые запросы с 503",
      "Он принудительно закрывает только простаивающие соединения, позволяя выполняющимся запросам завершиться",
      "Он немедленно убивает выполняющиеся запросы",
      "Он навсегда отключает keep-alive"
    ],
    "correctIndex": 1,
    "explanation": "Настройка 'idle' нацелена на простаивающие keep-alive сокеты, которые иначе задержали бы завершение, не прерывая уже обрабатываемые запросы. Булево true агрессивнее.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Почему запуск pretty-printing в pino в продакшене не рекомендуется?",
    "options": [
      "Pretty-вывод нельзя разобрать сборщикам логов",
      "Pretty-режим использует worker-транспорт, добавляющий накладные расходы и форматирующий для людей, а не для конвейеров агрегации",
      "Он полностью отключает JSON-логи",
      "Он меняет уровни логирования"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty — помощник разработки: преобразование каждой строки в рабочем потоке стоит пропускной способности и ломает машинный парсинг. В продакшене отправляйте сырые JSON-строки, а pretty-printing, если он нужен, делайте при потреблении.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Почему в пользовательском обработчике ошибок ветвиться по error.code, а не сопоставлять текст сообщения?",
    "options": [
      "Сообщения локализованы",
      "Сообщения могут быть длинными",
      "Коды всегда числовые",
      "Коды, такие как FST_ERR_VALIDATION, — стабильные идентификаторы, а сообщения — человеческий текст, который может меняться"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки Fastify несут стабильные коды FST_ERR_*. Сопоставление по коду сохраняет особую обработку (валидация, лимиты парсера, дубли маршрутов) устойчивой между версиями, где формулировки могут отличаться.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Какой аргумент получает хук onListen?",
    "options": [
      "Адрес, который слушает сервер",
      "Каждый маршрут",
      "Объект запроса",
      "Только номер порта в виде объекта"
    ],
    "correctIndex": 0,
    "explanation": "Хуки onListen выполняются после listen с привязанным адресом. Тесты только на inject никогда не слушают, поэтому onListen там не запускается, что соответствует его сокетной цели.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "В async-хуке чему эквивалентно выбрасывание ошибки?",
    "options": [
      "Логированию и продолжению",
      "Вызову done(error): запрос уходит в обработчик ошибок, а поздние хуки/handler пропускаются",
      "Автоматической отправке 200",
      "Повторному запуску хука"
    ],
    "correctIndex": 1,
    "explanation": "Отклонённый async-хук трактуется как done(error). Fastify направляет его в обработчик ошибок, поэтому async-хуки должны выбрасывать ошибки намеренно, а не глотать их.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Почему некоторые плагины декорируют ключом Symbol?",
    "options": [
      "Символы быстрее",
      "Символы печатаются красивее",
      "Декорация с именем Symbol не может столкнуться со строковыми декорациями других плагинов в той же области",
      "Символы пропускают инкапсуляцию"
    ],
    "correctIndex": 2,
    "explanation": "Дублирующиеся строковые имена бросают ошибку, поэтому библиотеки используют ключи Symbol, чтобы не сталкиваться с пользовательскими декорациями. Доступ идёт тем же экспортированным Symbol через getDecorator/hasDecorator.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Дочерняя область декорирует 'token', где у родителя уже есть 'token'. Кто видит какое значение?",
    "options": [
      "Старт бросает ошибку везде",
      "Значение родителя удаляется",
      "Обе области видят значение потомка",
      "Потомок видит своё затеняющее значение, а родитель и соседи сохраняют значение родителя"
    ],
    "correctIndex": 3,
    "explanation": "Декорирование того же имени в области потомка затеняет его там, не изменяя предка. Проверки дублирования применяются по областям, поэтому затенение в потомках разрешено.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что делает передача https-опций в Fastify() при отсутствии serverFactory?",
    "options": [
      "Fastify создаёт HTTPS-сервер с переданными key/cert-материалами для терминирования TLS внутри процесса",
      "Он только проверяет сертификаты",
      "Он автоматически включает HTTP/2",
      "Он сохраняет опции для прокси"
    ],
    "correctIndex": 0,
    "explanation": "Опция фабрики https пробрасывает TLS-опции в создание HTTPS-сервера Node. Многие деплои вместо этого терминируют TLS на прокси и внутри работают по обычному HTTP.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "После того как SIGTERM запустил close(), что должно делать приложение, если close() не разрешился в пределах grace-периода оркестратора?",
    "options": [
      "Ждать вечно",
      "Принудительно завершить процесс после попыток очистки, потому что оркестратор всё равно пошлёт SIGKILL, а аккуратный лог важен",
      "Зарегистрировать ещё маршрутов",
      "Снова вызвать listen()"
    ],
    "correctIndex": 1,
    "explanation": "Grace-периоды конечны: если завершение зависает (например, на утечках хэндлов), явный выход после тайм-аута избегает неконтролируемого SIGKILL. Тайм-аут должен превышать обычное время дренирования.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Меняет ли сам по себе type provider валидацию или сериализацию в рантайме?",
    "options": [
      "Всегда; он заменяет Ajv",
      "Да, для каждого провайдера",
      "Нет: одни провайдеры (JSON-Schema-to-TS) работают только на этапе компиляции, другие подменяют компиляторы валидатора/сериализатора как часть настройки провайдера",
      "Он отключает схемы"
    ],
    "correctIndex": 2,
    "explanation": "Провайдеры различаются: schema-to-TS только выводит типы и оставляет Ajv/fast-json-stringify в рантайме, а провайдеры в стиле zod устанавливают компиляторы, чтобы одно определение управляло обоими. Проверьте, что именно подключает ваш провайдер.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Включён ignoreDuplicateSlashes и зарегистрирован GET /users/:id. Приходит запрос GET //users//42. Что происходит?",
    "options": [
      "404, потому что двойные слэши никогда не сопоставляются",
      "Старт завершается ошибкой",
      "Handler выполняется с params.id '42' после схлопывания дублирующихся слэшей при сопоставлении",
      "Handler выполняется с пустым id"
    ],
    "correctIndex": 2,
    "explanation": "Схлопывание дублирующихся слэшей нормализует //users//42 к однослэшной форме для сопоставления. Захваченный id по-прежнему строка '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Handler делает reply.type('text/plain').send('hello'). Без вызова type он всё равно отправил бы строку. Что наблюдает клиент?",
    "options": [
      "Content-Type text/plain; charset=utf-8 с телом hello",
      "Content-Type application/json",
      "Ошибку 415",
      "Тело hello без Content-Type"
    ],
    "correctIndex": 0,
    "explanation": "type() явно задаёт Content-Type ответа и возвращает reply. Отправка строки затем записывает её как этот media type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Handler вызывает reply.send({ a: 1 }), проверяет reply.sent (true), затем вызывает reply.send({ b: 2 }). Что получает клиент?",
    "options": [
      "Оба объекта слитыми",
      "Только { a: 1 }; второй send игнорируется/предупреждается как уже отправленный",
      "Только { b: 2 }",
      "500 за двойной send"
    ],
    "correctIndex": 1,
    "explanation": "После отправки дальнейшие попытки send не заменяют уже зафиксированный ответ. reply.sent — это защита, которую нужно проверить перед повторной отправкой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Схема тела: { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } }. Приходит POST { name: 'Ada', admin: true }. Что происходит?",
    "options": [
      "Handler выполняется и видит оба поля",
      "Handler выполняется с вырезанным admin",
      "Ошибка валидации 400 до handler, потому что admin не разрешён",
      "Ошибка сериализации 500"
    ],
    "correctIndex": 2,
    "explanation": "additionalProperties: false делает необъявленные ключи ошибкой валидации, в отличие от пропуска по умолчанию. Handler пропускается, а клиент получает конверт 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "addSchema регистрирует $id 'common' с definitions: { id: { type: 'string', pattern: '^\\\\d+$' } }. Маршрут использует { $ref: 'common#/definitions/id' } для поля. Приходит POST с id 'abc'. Что происходит?",
    "options": [
      "Handler выполняется; фрагменты игнорируются",
      "Старт завершается ошибкой из-за отсутствующего $id",
      "Значение приводится к числу",
      "Ошибка валидации 400, потому что 'abc' не проходит ссылающийся паттерн"
    ],
    "correctIndex": 3,
    "explanation": "Фрагмент выбирает definitions/id внутри зарегистрированной схемы common. Её паттерн применяется Ajv, поэтому нецифровая строка не проходит валидацию до handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Схема ответа 200: { type: 'array', items: { type: 'object', properties: { id: { type: 'integer' } } } }. Handler возвращает [{ id: 1, secret: 's' }, { id: 2 }]. Что отправляется?",
    "options": [
      "[{ id: 1 }, { id: 2 }] с вырезанным secret из каждого элемента",
      "Все поля, включая secret",
      "Ошибка сериализации для массивов",
      "Только первый элемент"
    ],
    "correctIndex": 0,
    "explanation": "Корневые схемы-массивы применяют схему items к каждому элементу. fast-json-stringify разрешает id в каждом объекте и отбрасывает secret.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Схема тела требует token. Хук preValidation задаёт request.body.token = 'generated', когда его нет. Клиент отправляет POST {} без token. Что происходит?",
    "options": [
      "400 до хука",
      "Handler выполняется и видит token 'generated'; preValidation сработал до валидации и удовлетворил требование",
      "Handler выполняется с token undefined",
      "Старт бросает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "preValidation выполняется после парсинга, но до валидации по схеме, поэтому именно его изменение проверяет валидация. Генерация там обязательных полей — документированное использование.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Код вызывает removeAllContentTypeParsers() и не регистрирует замен, затем приходит POST с Content-Type application/json. Что происходит?",
    "options": [
      "Встроенный парсинг JSON по-прежнему работает",
      "Тело игнорируется, handler выполняется",
      "415 Unsupported Media Type, потому что ни один парсер не соответствует media type",
      "500 падение парсера"
    ],
    "correctIndex": 2,
    "explanation": "Удаление всех парсеров не оставляет обработчика для application/json. Fastify отвечает 415 до handler маршрута, потому что тело нельзя распарсить.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Вспомогательный плагин, обёрнутый в fastify-plugin, декорирует fastify.utils. Он зарегистрирован первым, затем плагин маршрутов читает fastify.utils в своём handler. Что происходит?",
    "options": [
      "Плагин маршрутов бросает ошибку отсутствующей декорации",
      "Только корень видит utils",
      "Порядок старта рандомизирует это",
      "Handler успешно читает fastify.utils, потому что skip-override открывает декорацию последующим областям"
    ],
    "correctIndex": 3,
    "explanation": "fastify-plugin ломает инкапсуляцию для этого плагина, а последовательная загрузка делает декорацию доступной позже зарегистрированным плагинам и корневым маршрутам.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Корень декорирует token 'root'. Дочерний плагин декорирует token 'child', и его handler возвращает this.token (функция-handler). Корневой handler возвращает this.token. Что возвращает каждый?",
    "options": [
      "Потомок 'child', корень 'root' (дочерняя область затеняет только себя)",
      "Оба 'child'",
      "Оба 'root'",
      "Старт падает из-за дублирующей декорации"
    ],
    "correctIndex": 0,
    "explanation": "Декорация с тем же именем в области потомка локально затеняет значение предка. Экземпляр родителя не меняется, поэтому корневые handler по-прежнему видят 'root'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Плагин декорирует fastify[SYM] = 7 с помощью экспортированного Symbol, и handler читает fastify.getDecorator(SYM). Что возвращается?",
    "options": [
      "undefined; символы не могут быть декорациями",
      "7 — декорация с ключом-символом из области",
      "Ошибка дублирующего имени при старте",
      "Только строковое имя свойства 'Symbol()'"
    ],
    "correctIndex": 1,
    "explanation": "Ключи Symbol — это полноценные имена декораций, избегающие столкновений со строковыми ключами. getDecorator с тем же Symbol извлекает значение в области.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Задан maxParamLength: 3, и существует маршрут /files/:name. Приходит GET /files/abcdef. Что происходит?",
    "options": [
      "Handler выполняется, обрезанный до 'abc'",
      "Handler выполняется с name 'abcdef'",
      "404, потому что захваченный сегмент превышает максимальную длину и маршрут не соответствует",
      "Ошибка валидации 400"
    ],
    "correctIndex": 2,
    "explanation": "maxParamLength ограничивает длину захватываемого сегмента при сопоставлении. 'abcdef' слишком длинный для :name, поэтому find-my-way не сопоставляет этот маршрут.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Async preHandler делает await check(); если (!ok) бросает Object.assign(new Error('denied'), { statusCode: 403 }). Что происходит при неудаче?",
    "options": [
      "Handler всё равно выполняется",
      "Процесс падает",
      "Запрос зависает",
      "Выброс в async-хуке направляет в обработчик ошибок с 403; handler никогда не выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Отклонённый async-хук эквивалентен done(error). Обработчик ошибок формирует ответ 403, а поздние стадии жизненного цикла пропускаются.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Пользовательский setErrorHandler отвечает 422, когда error.code === 'FST_ERR_VALIDATION', иначе reply.send(error). Приходит некорректное тело, затем handler бросает обычный Error. Какие статусы получаются?",
    "options": [
      "422 для валидации, 500 для обычной ошибки",
      "400 для обоих",
      "422 для обоих",
      "500 для валидации, 422 для обычной"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки валидации несут стабильный код FST_ERR_VALIDATION, поэтому ветка ловит именно их. Обычные ошибки проваливаются в reply.send(error) и по умолчанию дают 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Тестовое приложение использует logger с pino-pretty транспортом. Handler вызывает req.log.info('hi'). Как выглядит вывод теста?",
    "options": [
      "Сырой JSON с pid и hostname",
      "Ничего; pretty-режим глушит логи",
      "Человекочитаемые pretty-строки (уровень, время, сообщение), а не сырой JSON",
      "Ошибка старта"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty форматирует строки для чтения человеком через транспорт. Это удобно в терминале разработки, но это не сырой JSON, ожидаемый продакшен-пайплайнами.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Тест вызывает inject({ url: '/search', querystring: { q: 'a b', page: 2 } }) против handler, эхом возвращающего req.query (без схемы). Что видит handler?",
    "options": [
      "{ q: 'a b', page: 2 } с page в виде числа",
      "{ q: 'a b', page: '2' } в виде строк, пробел закодирован в транспорте",
      "{ q: 'a%20b' } сырым",
      "Пустой query"
    ],
    "correctIndex": 1,
    "explanation": "inject кодирует объект querystring в URL; без схемы handler разбирает его обратно в строки. 'a b' сохраняется как декодированный пробел в значении.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "request-reply"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Websocket-плагин пробрасывает maxPayload: 10. Клиент отправляет текстовое сообщение на 100 байт. Что происходит с этим соединением?",
    "options": [
      "Сообщение обрезается до 10 байт и эхом возвращается",
      "Сервер всё равно его эхом отправляет",
      "Логируется только отправитель",
      "Слишком большое сообщение отклоняется, и соединение закрывается уровнем ws"
    ],
    "correctIndex": 3,
    "explanation": "ws применяет maxPayload к получаемым кадрам. Превышение закрывает соединение, а не доставляет слишком большое сообщение handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "const plugin: FastifyPluginCallback = (instance, opts, done) => { instance.get('/x', handler); done(); }. Handler читает opts.prefix. Что такое opts здесь?",
    "options": [
      "Объект опций, переданный в register() для этого плагина, типизированный generic плагина",
      "Сам экземпляр Fastify",
      "Всегда пустой",
      "Опции маршрута для /x"
    ],
    "correctIndex": 0,
    "explanation": "Средний параметр FastifyPluginCallback — это опции плагина, переданные в register(). Типизация проверяет доступ, такой как opts.prefix, во время компиляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Сначала регистрируется маршрут A, затем цепочкой вызывается app.withTypeProvider<JsonSchemaToTsProvider>(), затем регистрируется маршрут B со схемами as-const. Какая типизация применяется?",
    "options": [
      "B получает выведенные из схем типы; A сохраняет более раннюю (без провайдера) типизацию",
      "Оба ретроспективно выведены",
      "Ни один не получает типы провайдера",
      "A не компилируется"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider меняет тип экземпляра только для последующих регистраций. Маршрут A уже был типизирован предыдущим провайдером, а B выигрывает от нового вывода.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "GET /health/live безусловно возвращает 200; GET /health/ready проверяет базу данных и сейчас падает. Оркестратор проверяет оба во время сбоя БД. Что происходит?",
    "options": [
      "Оба эндпоинта падают, и под перезапускается",
      "Liveness продолжает проходить, поэтому процесс не перезапускается, а readiness падает, поэтому трафик удерживается",
      "Readiness проходит из кэша",
      "Проверки игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "Разделение проверок достигает именно этого: отказ зависимости снимает готовность, не убивая здоровый процесс. Перезапуск не починил бы базу данных.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "forceCloseConnections равен 'idle'. Вызван close() при одном выполняющемся запросе, завершающемся, и одном открытом простаивающем keep-alive сокете. Что завершается?",
    "options": [
      "Close зависает на простаивающем сокете",
      "Выполняющийся запрос прерывается посреди ответа",
      "Close ждёт бесконечно",
      "Простаивающий сокет закрывается, выполняющийся запрос завершается, и после этого close() разрешается"
    ],
    "correctIndex": 3,
    "explanation": "'idle' нацелена на сокеты без активного запроса — обычную причину зависания close(). Выполняющейся работе позволяется дренироваться до завершения остановки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "После регистрации маршрутов приложения разработчик вызывает console.log(fastify.printRoutes()). Что покажет вывод?",
    "options": [
      "Дерево маршрутов с отступом, перечисляющее зарегистрированные пути с префиксами/методами",
      "Только корневой маршрут '/'",
      "Логи запросов",
      "Пустую строку"
    ],
    "correctIndex": 0,
    "explanation": "printRoutes отображает дерево маршрутизатора, чтобы ошибки префиксов и ограничений были видны с первого взгляда. Оно отражает то, что зарегистрировано на момент вызова.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "trustProxy: true. Запрос приходит через прокси с X-Forwarded-Host: api.example.com и X-Forwarded-Proto: https. Handler возвращает { host: req.hostname, proto: req.protocol }. Что возвращается?",
    "options": [
      "{ host: '127.0.0.1', proto: 'http' }",
      "{ host: 'api.example.com', proto: 'https' } из заголовков пересылки",
      "{ host: undefined, proto: undefined }",
      "400"
    ],
    "correctIndex": 1,
    "explanation": "При trustProxy hostname/protocol учитывают X-Forwarded-Host/Proto. Это восстанавливает публично видимые значения, которые фактически использовал клиент.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Клиент отправляет POST application/json; charset=iso-8859-1 с JSON-телом на маршрут со встроенным парсером. Что происходит?",
    "options": [
      "Тело парсится как UTF-8 в любом случае",
      "Handler выполняется с искажённым текстом (mojibake)",
      "Ошибка 415/парсера до handler; встроенный парсер поддерживает только charset utf-8",
      "Старт завершается ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Встроенный JSON-парсер ограничивает charset значениями utf-8. Для не-utf-8 JSON нужен пользовательский парсер, который сам декодирует объявленный charset.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ajv customOptions задаёт allErrors: true, а schemaErrorFormatter соединяет все сообщения через '; '. Приходит тело без 'name' и с неверно типизированным 'age'. Что видит клиент?",
    "options": [
      "500 с обоими сообщениями",
      "400, называющий только первую ошибку",
      "Пустое тело 400",
      "400, чьё сообщение содержит обе ошибки полей, соединённые форматтером"
    ],
    "correctIndex": 3,
    "explanation": "allErrors заставляет Ajv собирать каждую ошибку, и форматтер получает их все. Его возвращённое сообщение становится сообщением payload 400, поэтому сообщаются обе проблемы.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Схема ответа 200: { type: 'number' }. Handler возвращает 42. Какое тело получает клиент?",
    "options": [
      "42 в виде тела JSON-числа",
      "Объект { value: 42 }",
      "Ошибка сериализации",
      "Пустое тело"
    ],
    "correctIndex": 0,
    "explanation": "Корневые схемы не обязаны быть объектами: схема числа сериализует голое число. fast-json-stringify компилирует этот корневой тип как любой другой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Хук onListen добавляет 'listened' в массив. Тест использует только await app.inject({ url: '/' }) и никогда не вызывает listen(). Что в массиве?",
    "options": [
      "['listened']",
      "[]; onListen требует фактического listen(), и inject его не запускает",
      "['ready']",
      "Он бросает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "onListen срабатывает с привязанным адресом после listen(). inject запускает плагины и маршруты без привязки сокета, поэтому события listen не происходит.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Плагин зарегистрирован, но маршрут опускает websocket: true, и его handler возвращает { ok: true }. Приходит обычный HTTP GET на этот путь. Что происходит?",
    "options": [
      "Upgrade форсируется",
      "Ответ 501",
      "JSON { ok: true } от обычного handler",
      "Используется сигнатура сокетного handler"
    ],
    "correctIndex": 2,
    "explanation": "Без websocket: true маршрут — обычный HTTP-маршрут. Только маршруты с opt-in получают handler (socket, req) и перехват upgrade.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Маршрут написан как fastify.post<{ Body: { title: string } }>('/posts', handler), и внутри handler код читает req.body.title.toUpperCase(). Что заключает TypeScript?",
    "options": [
      "title имеет тип any",
      "title имеет тип unknown",
      "Handler не компилируется без схемы",
      "title — строка, поэтому toUpperCase() проходит проверку типов по объявленному generic Body"
    ],
    "correctIndex": 3,
    "explanation": "Generic Body формирует FastifyRequest для этого маршрута. Поэтому req.body.title — string во время компиляции, независимо от схемы в рантайме.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "При type provider на базе Zod с установленными компиляторами схема POST-маршрута ожидает { count: number }. Клиент отправляет { count: 'three' }. Что происходит в рантайме?",
    "options": [
      "Ошибка валидации 400 от компилятора валидатора провайдера до handler",
      "Handler выполняется с count в виде строки",
      "Проверка только на этапе компиляции, в рантайме проходит",
      "Ошибка сериализации 500"
    ],
    "correctIndex": 0,
    "explanation": "Провайдеры Zod подключают компиляторы рантайма, поэтому некорректный вход падает при валидации до handler, как и схемы Ajv. Это отличается от провайдеров только на этапе компиляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Контейнерное приложение слушает host '::' на порту 3000 и публикует 3000. IPv4-клиент обращается curl к опубликованному порту. Что ожидается на двухстекном хосте?",
    "options": [
      "Соединение отклонено, потому что :: — только IPv6",
      "Доступно: :: привязывается ко всем интерфейсам и принимает IPv4-mapped соединения в двухстекных системах",
      "Fastify отклоняет IPv4-клиентов",
      "Редирект на IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Привязка :: слушает IPv6 и, где включён dual-stack, также IPv4-mapped IPv6-адреса. Поэтому '::' — частый выбор привязки в контейнерах.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Обработчик SIGTERM: setTimeout(() => process.exit(1), 5000).unref(); await fastify.close(). Обычное дренирование занимает 100 мс. Что происходит?",
    "options": [
      "Процесс ждёт полные 5 с, затем выходит с 1",
      "Код выхода 0 форсируется на 100 мс",
      "close() никогда не разрешается",
      "close() разрешается примерно на 100 мс, и unref-таймер после этого не удерживает процесс"
    ],
    "correctIndex": 3,
    "explanation": "Таймер — лишь watchdog для зависшего close; unref означает, что он сам не может удерживать цикл событий открытым. Нормальное дренирование завершается, и процесс может быстро выйти.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/echo', headers: { 'content-type': 'text/plain' }, payload: 'hello' }) попадает в handler, возвращающий { body: req.body }. Что он возвращает?",
    "options": [
      "{ body: 'hello' }",
      "{ body: { hello: true } }",
      "{ body: '' }",
      "415, потому что inject не может отправлять text"
    ],
    "correctIndex": 0,
    "explanation": "При явном заголовке text/plain и строковом payload встроенный текстовый парсер поставляет сырую строку в качестве тела. inject не форсирует JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Async handler делает setTimeout(() => reply.send({ late: true }), 20); return reply;. Клиент ждёт. Что отправляется?",
    "options": [
      "Немедленный пустой ответ",
      "{ late: true }, когда таймер отправит, потому что возврат reply заставляет Fastify ждать",
      "Ошибка 500 из-за undefined payload",
      "Ничего и никогда"
    ],
    "correctIndex": 1,
    "explanation": "Возврат (или await) reply говорит Fastify, что ответ будет отправлен извне, поэтому он не отправляет разрешённое значение первым автоматически. Задержанная отправка затем завершает ответ.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Handler делает return reply.code(301).redirect('/new'). Что наблюдает клиент?",
    "options": [
      "200 с телом /new",
      "301 выполняется дважды",
      "Статус 301 с Location: /new и без значимого тела",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "redirect задаёт Location и отправляет ответ-редирект с заданным статусом. Цепочка code(301) перед ним сохраняет семантику постоянного редиректа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Схема querystring объявляет verbose: { type: 'boolean' }. GET /?verbose=true достигает handler. Что такое req.query.verbose?",
    "options": [
      "Строка 'true'",
      "undefined",
      "Булево true, приведённое Ajv из строки querystring",
      "Массив [true]"
    ],
    "correctIndex": 2,
    "explanation": "Приведение типов Ajv по умолчанию в Fastify преобразует 'true' в булево true для query-свойства, типизированного boolean, до запуска handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Два плагина в одной области оба вызывают addSchema({ $id: 'user', ... }) с разными формами, затем ожидается ready(). Что происходит?",
    "options": [
      "Вторая схема молча побеждает",
      "Маршруты берут более новую форму",
      "Обе сосуществуют",
      "Старт/компиляция падает с ошибкой дублирующегося $id для этой области"
    ],
    "correctIndex": 3,
    "explanation": "Уникальность $id на область предотвращает неоднозначные ссылки. Регистрируйте общую схему один раз с единственной формой, а не добавляйте её повторно в каждый плагин.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Схемы ответов: { default: { properties: { msg } }, 200: { properties: { id } } }. Один handler отвечает 200 { id: 1, msg: 'hi' }, другой — 201 { id: 2, msg: 'yo' }. Что отправляется в каждом случае?",
    "options": [
      "200: { id: 1 }; 201: { msg: 'yo' } по схеме по умолчанию",
      "Оба отправляют всё",
      "Оба отправляют ничего",
      "200 использует default, 201 использует схему 200"
    ],
    "correctIndex": 0,
    "explanation": "Конкретная схема 200 выигрывает для ответов 200, а несовпадающие коды, такие как 201, откатываются к default. Каждый ответ разрешается своей применимой схемой.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Пользовательский парсер для application/x-shout парсит строковое тело в { shout: body.toUpperCase() }. Приходит POST с телом 'hey', и handler возвращает req.body. Что отправляется?",
    "options": [
      "{ shout: 'HEY' } из объекта, созданного парсером",
      "{ shout: 'hey' }",
      "Сырая строка 'HEY'",
      "415, потому что тип пользовательский"
    ],
    "correctIndex": 1,
    "explanation": "Что возвращает парсер content-type, то и становится request.body. Здесь объект парсера поступает в handler и сериализуется обратно в JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "fastify.register(plugin, () => ({ token: fastify.token })) выполняется после того, как плагин fastify-plugin декорировал token 'abc'. Какое значение token получает плагин?",
    "options": [
      "undefined, опции статичны",
      "Весь экземпляр",
      "'abc', вычисленное из родителя на момент регистрации",
      "Старт завершается ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Функция опций register() получает текущий родительский экземпляр, поэтому декорации более ранних плагинов можно пробрасывать как опции плагина в порядке загрузки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Корень декорирует items = []. Дочерний плагин (без fp) во время загрузки добавляет 'child' в this.items. Корневой handler позже возвращает fastify.items. Что он содержит?",
    "options": [
      "[] без изменений",
      "['child'], изменённый через унаследованный массив",
      "Undefined",
      "Ошибка дублирования при старте"
    ],
    "correctIndex": 3,
    "explanation": "Инкапсуляция разделяет унаследованные объекты по ссылке: push изменяет массив родителя. Переназначение нового массива в потомке вместо этого затеняло бы локально.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "decorateReply('ok', function (data) { return this.code(200).send({ data }) }) зарегистрирован в корне. Handler внутри async-функции делает return reply.ok(5). Что отправляется?",
    "options": [
      "{ data: 5 } с 200, потому что this внутри декорации — reply",
      "{ data: undefined }",
      "Ошибка 500 привязки this",
      "Редирект"
    ],
    "correctIndex": 0,
    "explanation": "Функции decorateReply выполняются с this, привязанным к reply, когда вызываются как reply.ok(). Возврат его результата (reply) из async-handler сохраняет отправленный payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "genReqId возвращает 'trace-9'. Handler вызывает req.log.info({ userId: 9 }, 'login'). Какой reqId появляется в строке лога?",
    "options": [
      "Случайный UUID вместо этого",
      "'trace-9' — сгенерированный id запроса, несомый дочерним логгером",
      "undefined",
      "Значение userId"
    ],
    "correctIndex": 1,
    "explanation": "Дочерний логгер на запрос привязан к сгенерированному id. Строки этого запроса несут reqId 'trace-9' рядом с залогированными полями.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Зарегистрирован маршрут /posts/:id?. Приходит GET /posts, и handler возвращает { id: req.params.id ?? null }. Что отправляется?",
    "options": [
      "{ id: 'posts' }",
      "{ id: '' }",
      "{ id: null }, потому что необязательный параметр отсутствует",
      "{ id: 0 }"
    ],
    "correctIndex": 2,
    "explanation": "Завершающий ? делает :id необязательным, поэтому /posts соответствует при params.id undefined. ?? в handler превращает это в null в payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Handler бросает Object.assign(new Error('bad'), { statusCode: 400, validation: [{ instancePath: '/x' }], validationContext: 'body' }). Пользовательский обработчик ошибок отвечает { ctx: error.validationContext, count: error.validation.length }. Что отправляется?",
    "options": [
      "Общий 500",
      "400 только с конвертом по умолчанию",
      "Пустое тело",
      "400 с { ctx: 'body', count: 1 } из полей валидации ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Объекты ошибок, достигающие handler, сохраняют пользовательские поля, такие как validation и validationContext. Handler может ветвиться по ним, а reply.send обычно сохраняет статус.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Хук onSend делает reply.header('x-on-send', 'yes'); return payload;. Handler отправляет { ok: true } без схемы ответа onSend. Что наблюдает клиент?",
    "options": [
      "Заголовок x-on-send: yes плюс JSON-тело",
      "Заголовок вырезан Fastify",
      "500 от мутации заголовка",
      "Только заголовок, без тела"
    ],
    "correctIndex": 0,
    "explanation": "onSend выполняется до записи payload, поэтому заголовки, заданные там на reply, всё ещё достигают клиента. Возврат payload без изменений сохраняет тело целым.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Вызывается listen({ port: 0 }), и старт затем читает fastify.server.address().port. Что логируется?",
    "options": [
      "Ровно 0",
      "Назначенный ОС эфемерный порт (> 0)",
      "Значение по умолчанию 3000",
      "null, потому что адрес недоступен"
    ],
    "correctIndex": 1,
    "explanation": "Порт 0 просит ОС свободный эфемерный порт. server.address().port затем раскрывает фактически привязанный порт — полезно для тестов с реальными сокетами.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "const plugin: FastifyPluginAsync<{ prefix?: string }> = async (instance, opts) => { instance.get(opts.prefix ?? '/x', handler) }. Вызывается register(plugin, {}). Какой маршрут регистрируется?",
    "options": [
      "Корень '/'",
      "Сам opts как путь ошибается при старте",
      "'/x', потому что prefix равен undefined и применяется fallback",
      "Маршрут не регистрируется"
    ],
    "correctIndex": 2,
    "explanation": "Generics плагина типизируют opts как { prefix?: string }, а {} оставляет prefix неопределённым. Поэтому ?? fallback регистрирует /x.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Только с провайдером JSON-Schema-to-TS (без подмены компилятора рантайма) JS-handler, игнорирующий TS, отправляет необъявленное поле при схеме ответа, перечисляющей только id. Что отправляется в рантайме?",
    "options": [
      "Ошибка компиляции останавливает сервер",
      "Необъявленное поле отправляется, потому что TS обойдён",
      "Ответ валидации 400",
      "Только { id }, потому что сериализация по схеме по-прежнему вырезает необъявленные поля в рантайме"
    ],
    "correctIndex": 3,
    "explanation": "Этот провайдер работает только на этапе компиляции: рантайм по-прежнему использует Ajv и fast-json-stringify. Проверку типов можно обойти в чистом JS, но схемы ответов по-прежнему разрешают вывод.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "serialization"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "В websocket-handler код делает socket.on('pong', () => log('alive')); socket.ping(); и клиент автоматически отвечает pong. Что наблюдается?",
    "options": [
      "'alive' логируется, когда приходит pong",
      "Соединение немедленно закрывается",
      "404",
      "Ничего, потому что ping — только HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Клиенты ws автоматически отвечают на ping-кадры кадрами pong. Слушание 'pong' — стандартная проверка живучести полуоткрытых соединений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Что гарантирует fastify.after(callback)?",
    "options": [
      "Он выполняется немедленно, до загрузки любого плагина",
      "Он выполняется после завершения загрузки ранее зарегистрированных плагинов, получая любую ошибку старта",
      "Он закрывает сервер",
      "Он регистрирует маршрут"
    ],
    "correctIndex": 1,
    "explanation": "after() ставит callback в последовательность старта после ранее зарегистрированных плагинов. Это надёжное место, чтобы показать ошибки загрузки или добавить декорации, когда зависимости готовы.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что делает reply.callNotFound() в handler?",
    "options": [
      "Он вручную бросает ошибку 404",
      "Он регистрирует маршрут not-found",
      "Он вызывает обработчик not-found текущей области/префикса, как будто ни один маршрут не совпал",
      "Он делает редирект на /404"
    ],
    "correctIndex": 2,
    "explanation": "callNotFound передаёт управление инкапсулированному обработчику not-found, сохраняя специфичные для области ответы 404. Это не то же самое, что бросать ошибку со statusCode 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Что делает reply.removeHeader(name)?",
    "options": [
      "Удаляет заголовок запроса",
      "Удаляет маршрут из маршрутизатора",
      "Удаляет заголовок из ответа, обычно заданный более ранним хуком",
      "Очищает все заголовки, включая Content-Type, управляемый Fastify при отправке"
    ],
    "correctIndex": 2,
    "explanation": "removeHeader снимает ранее заданный заголовок ответа перед отправкой. Он существует для хуков/плагинов, которым нужно отменить заголовок, добавленный раньше в жизненном цикле.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что меняет Fastify({ http2: true })?",
    "options": [
      "Он создаёт сервер с совместимым сервером HTTP/2 Node вместо сервера HTTP/1.1",
      "Он глобально включает WebSockets",
      "Он включает HTTP/2 push для каждого маршрута",
      "Он меняет только документацию"
    ],
    "correctIndex": 0,
    "explanation": "Опция фабрики http2 подменяет создание нижележащего сервера на совместимый режим http2.createServer, сохраняя контракт handler req/reply. TLS для h2c против https по-прежнему зависит от сопутствующих опций.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Помимо true, какие формы может принимать trustProxy?",
    "options": [
      "Только номер порта",
      "Список/функцию, описывающую доверенные прокси-адреса или подсети, чтобы доверять заголовкам X-Forwarded-* только от этих переходов",
      "Только строку hostname приложения",
      "Префикс маршрута"
    ],
    "correctIndex": 1,
    "explanation": "trustProxy можно ограничить конкретными прокси/подсетями или функцией, решающей доверие по адресу. Безусловное доверие каждому переходу позволяет клиентам подделывать пересылаемые заголовки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что происходит, когда async handler возвращает readable stream?",
    "options": [
      "Fastify отклоняет стримы в async handler",
      "Стрим нужно сначала преобразовать в строку",
      "Fastify проксирует стрим как тело ответа, передавая чанки по мере поступления",
      "Отправляется только первый чанк"
    ],
    "correctIndex": 2,
    "explanation": "Возврат стрима из handler отправляет его через обработку reply, позволяя потоковую отдачу без буферизации. Ошибки после начала стриминга не могут изменить уже отправленные статус/заголовки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Что происходит, если сам пользовательский setErrorHandler бросает ошибку?",
    "options": [
      "Процесс падает",
      "Fastify повторно запускает пользовательский handler",
      "Исходный ответ отправляется без изменений",
      "Fastify откатывается к обработчику ошибок по умолчанию для возникшей ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Бросающий обработчик ошибок не должен зацикливаться; Fastify эскалирует к обработчику по умолчанию. Держите пользовательские обработчики простыми и защитными, чтобы не маскировать исходную ошибку.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Какая ловушка следует за decorateRequest('state', {}) с общим объектом по умолчанию?",
    "options": [
      "Каждый запрос видит мутации более ранних запросов, потому что один и тот же объект по умолчанию разделяется, если не заменять его на запрос",
      "Декорации заморожены",
      "Значение по умолчанию автоматически клонируется на запрос",
      "Видит его только первый запрос"
    ],
    "correctIndex": 0,
    "explanation": "decorateRequest устанавливает данное значение в прототипе/значениях по умолчанию запроса. Мутабельные значения по умолчанию, такие как {}, разделяются между запросами, поэтому хуки должны назначать свежий объект на запрос, когда важна изоляция.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Плагин, типизированный FastifyPluginAsync<Http2Server, Opts>, зарегистрирован на обычном HTTP приложении Fastify. Каков результат в TypeScript?",
    "options": [
      "Он компилируется; серверы взаимозаменяемы",
      "Несоответствие на этапе компиляции по generic экземпляра; плагин ожидает экземпляр с типизацией HTTP/2",
      "Только падение в рантайме",
      "Opts игнорируются"
    ],
    "correctIndex": 1,
    "explanation": "Generics плагина связывают ожидаемый тип экземпляра. Регистрация HTTP/2-типизированного плагина на HTTP-приложении — ошибка типа, ловящая несоответствие серверов до рантайма.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Для провайдера на базе Zod в стиле fastify-type-provider-zod какие части рантайма сопровождают type provider?",
    "options": [
      "Никакие; только типы",
      "Отдельный HTTP-сервер",
      "Компиляторы валидатора и сериализатора, построенные из схем Zod, установленные наряду с провайдером",
      "Только customOptions Ajv"
    ],
    "correctIndex": 2,
    "explanation": "Этот стиль поставляет zodValidatorCompiler и zodSerializerCompiler для установки на приложение плюс generic ZodTypeProvider. Вместе они валидируют/сериализуют в рантайме и выводят типы при компиляции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Что решает опция ws handleProtocols, проброшенная @fastify/websocket?",
    "options": [
      "Префикс маршрута",
      "TLS-сертификаты",
      "Разрешённые HTTP-методы",
      "Какой субпротокол WebSocket (из Sec-WebSocket-Protocol) согласовывается для соединения"
    ],
    "correctIndex": 3,
    "explanation": "handleProtocols выбирает согласуемый субпротокол во время рукопожатия. Клиенты должны предлагать протокол, принимаемый сервером, либо выбираемое значение берётся из этого callback/функции.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Как Fastify может слушать Unix domain socket вместо TCP-порта?",
    "options": [
      "Передать строку пути в listen() (например, listen({ path: '/run/app.sock' }))",
      "Использовать port 'unix'",
      "Задать host 'unix'",
      "Unix-сокетам требуется только serverFactory"
    ],
    "correctIndex": 0,
    "explanation": "listen принимает путь для IPC/Unix-сокетов, что часто бывает за локальными обратными прокси. Сообщаемый после этого адрес привязки — путь сокета, а не host/port.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Что делает вызов .json() на ответе inject() с пустым payload?",
    "options": [
      "Безопасно возвращает null",
      "Бросает ошибку парсинга JSON, потому что парсить нечего",
      "Возвращает {}",
      "Возвращает статус-код"
    ],
    "correctIndex": 1,
    "explanation": "json() из light-my-request парсит строку payload как JSON. Пустые или текстовые тела бросают ошибку, поэтому тесты для ответов 204/пустых должны утверждать payload/statusCode вместо этого.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "При logger: false что происходит, когда handler вызывает req.log.info('x')?",
    "options": [
      "Он бросает ошибку, потому что логгера нет",
      "Он падает при старте",
      "Ничего не излучается; Fastify предоставляет no-op поверхность логгера, чтобы коду handler не нужно было ветвиться",
      "Он пишет в stdout текстом"
    ],
    "correctIndex": 2,
    "explanation": "Handler могут логировать безусловно: при отключённом логировании дочерний логгер отбрасывает вывод. Включение logger в данном окружении затем оживляет эти вызовы без изменений кода.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "В callback-стиле хука onClose (instance, done) когда нужно вызывать done?",
    "options": [
      "Никогда; достаточно вернуть",
      "Синхронно в начале хука",
      "Только при ошибке",
      "После завершения async-очистки, чтобы close() ждал его перед разрешением"
    ],
    "correctIndex": 3,
    "explanation": "Callback-хуки onClose сигнализируют о завершении через done после завершения их async-работы (pool.end(), закрытие сокета) или через done(err) при неудаче. Забытый done тормозит остановку.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Почему для произвольного бинарного содержимого использовать parseAs: 'buffer' вместо 'string'?",
    "options": [
      "Декодирование строкой может повредить байты, недопустимые в предполагаемой кодировке; Buffer сохраняет payload точно как есть",
      "Буферы всегда парсятся как JSON",
      "Строковые парсеры не могут получать тела",
      "Буферы пропускают bodyLimit"
    ],
    "correctIndex": 0,
    "explanation": "parseAs 'string' декодирует с семантикой строк Node, что с потерями для произвольных байтов. Бинарные форматы (изображения, protobuf, архивы) должны приходить как Buffer и декодироваться кодом, знающим формат.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Что происходит со схемой тела, объявленной на GET-маршруте?",
    "options": [
      "Она вместо этого валидирует querystring",
      "Она не применяется как валидация тела, потому что GET-запросы не несут распарсенных тел, как POST/PUT/PATCH",
      "Она заставляет отправлять тело",
      "Она становится схемой ответа"
    ],
    "correctIndex": 1,
    "explanation": "Валидация тела применяется к методам с телами. Объявление body на GET не заставляет Fastify парсить или валидировать GET-payload, что удивляет лишь тех, кто забывает список методов.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Дочерний плагин делает addSchema({ $id: 'childOnly' }). Что соседняя область плагина может сделать с этим $id?",
    "options": [
      "Соседние области наследуют его автоматически",
      "Корень всегда может ссылаться на него",
      "Он невидим там; $ref соседа на childOnly падает, пока предок его не зарегистрирует",
      "Соседи разделяют область потомка"
    ],
    "correctIndex": 2,
    "explanation": "addSchema инкапсулирован: схемы видны в регистрирующей области и потомках, а не родителях или соседях. Поднимайте общие схемы к общему предку для кросс-плагинного переиспользования.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Когда несколько ключей схем ответов могли бы применяться, какой приоритет использует Fastify?",
    "options": [
      "Порядок регистрации ключей",
      "Сначала 'default', затем диапазоны, затем точные коды",
      "Диапазоны всегда побеждают точные коды",
      "Сначала точный статус-код, затем диапазоны вроде '2xx', затем 'default'"
    ],
    "correctIndex": 3,
    "explanation": "Выигрывает специфичность: схема точного кода переопределяет схемы диапазонов, которые переопределяют default. Это позволяет командам широко формировать обычные случаи и отдельно обрабатывать отдельные коды.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Существуют два handler с ограничением версии для одного пути: версия '1.2.0' и '1.0.0'. Запрос отправляет Accept-Version: 1.x. Какой handler выбирается?",
    "options": [
      "Самая высокая удовлетворяющая версия, '1.2.0'",
      "Случайно между совпадениями",
      "Первый зарегистрированный независимо от версии",
      "404, потому что диапазоны не поддерживаются"
    ],
    "correctIndex": 0,
    "explanation": "Ограничения версий сопоставляют диапазоны semver с Accept-Version, предпочитая лучшую удовлетворяющую версию. Поэтому '1.x' в этой настройке попадает в handler 1.2.0.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Чего ждёт await значения, возвращённого fastify.register(plugin)?",
    "options": [
      "Первого HTTP-запроса",
      "Завершения загрузки плагина, потому что экземпляр/результат register является thenable в последовательности старта",
      "Закрытия сервера",
      "Ничего; register синхронен"
    ],
    "correctIndex": 1,
    "explanation": "register возвращает экземпляр, чей thenable разрешается, когда поставленные в очередь плагины загружены (или отклоняется при ошибке старта). Await на нём используется для упорядочивания кода настройки после зависимостей.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что открывают request.routeOptions и reply.routeOptions в handler?",
    "options": [
      "Сырой стрим запроса",
      "Только схемы",
      "Объект опций совпавшего маршрута (url, method, config, schema, метаданные handler) текущего маршрута",
      "Опции фабрики сервера"
    ],
    "correctIndex": 2,
    "explanation": "routeOptions заменил более старый доступ к контексту и доступен как из request, так и из reply. Значения конфигурации на маршрут читаются так в общих handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Возвращённый handler стрим ошибается на полпути отправки. Что клиент может изменить в уже идущем ответе?",
    "options": [
      "Fastify подменяет JSON-тело 500",
      "Статус остаётся уже отправленным; стрим просто прерывается/ошибается, и заголовки/статус нельзя пересмотреть",
      "Handler перезапускается",
      "Дописывается редирект"
    ],
    "correctIndex": 3,
    "explanation": "Как только чанки текут, статус и заголовки зафиксированы. Ошибки в середине стрима обрезают тело и проявляются как ошибка соединения/стрима, поэтому валидируйте до начала стриминга.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Два вызова inject() выполняются против одного экземпляра приложения, и первый изменяет декорированный массив. Что наблюдает второй?",
    "options": [
      "Мутацию, потому что inject переиспользует тот же внутрипроцессный экземпляр и состояние",
      "Автоматически свежее приложение",
      "Только перерегистрированные маршруты",
      "Ошибку, потому что экземпляры одноразовы"
    ],
    "correctIndex": 0,
    "explanation": "inject диспетчеризует внутри процесса на существующем экземпляре; он не перезапускает и не клонирует состояние. Тесты, разделяющие экземпляр, должны учитывать кросс-тестовые мутации или строить свежие приложения.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "encapsulation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Почему парсить и валидировать process.env.PORT при старте, а не передавать сырую строку в listen()?",
    "options": [
      "listen на практике принимает только числа, поэтому мусорный PORT должен быстро падать с понятной ошибкой старта, а не привязываться неожиданно",
      "Строки всегда работают",
      "PORT может быть путём маршрута",
      "Fastify сам читает PORT"
    ],
    "correctIndex": 1,
    "explanation": "Платформы подставляют PORT строкой; преобразование через Number() и проверка диапазона всплывают наружу при старте. listen({ port: rawString }) рискует запутанными ошибками или непреднамеренным приведением.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Для params какие две формы схем принимает Fastify?",
    "options": [
      "Только полную объектную схему",
      "Только JSON-строку",
      "Полную объектную схему или сокращённую карту, перечисляющую схему каждого параметра напрямую",
      "Только properties с required"
    ],
    "correctIndex": 2,
    "explanation": "Как и querystring, params может быть полной JSON-схемой или сокращённой формой с перечислением схем параметров на верхнем уровне. Сокращённая форма по-прежнему получает приведение (например, числовой id).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Если опция маршрута задаёт preHandler массивом функций, в каком порядке они выполняются?",
    "options": [
      "В обратном порядке",
      "Параллельно",
      "Выполняется только первая",
      "Последовательно в порядке массива, после контекстных/глобальных preHandler этой стадии"
    ],
    "correctIndex": 3,
    "explanation": "Массивы хуков уровня маршрута выполняются в порядке объявления внутри своей стадии, следуя за инкапсулированными хуками предков. В async-форме они ожидаются по одному.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что получает хук onRegister для каждого нового контекста плагина?",
    "options": [
      "Новый инкапсулированный экземпляр и опции, переданные в его вызов register()",
      "Каждый маршрут",
      "Только корневой экземпляр",
      "HTTP-запрос"
    ],
    "correctIndex": 0,
    "explanation": "onRegister срабатывает, когда создаётся дочерний контекст, и получает этот экземпляр плюс его опции регистрации. Пример со срезом использует это, чтобы дать каждому контексту собственный унаследованный массив.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Хук, добавленный внутри области дочернего плагина: какие маршруты он затрагивает?",
    "options": [
      "Все маршруты приложения",
      "Маршруты в этой дочерней области и её потомках",
      "Только маршруты, зарегистрированные до добавления хука, везде",
      "Маршруты соседних плагинов"
    ],
    "correctIndex": 1,
    "explanation": "addHook инкапсулирован, как декорации и схемы. Хуки предков текут вниз, но хуки потомка не текут вверх или вбок к соседям.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Каков безопасный паттерн перед вызовом decorate() для имени, которое может уже существовать?",
    "options": [
      "Поймать ошибку дублирования при старте",
      "Сначала удалить старую декорацию",
      "Безусловно декорировать дважды",
      "Защититься hasDecorator(name), чтобы повторный вход не бросал ошибку дублирующей декорации"
    ],
    "correctIndex": 3,
    "explanation": "Дублирующая декорация в одной области бросает ошибку. Проверка hasDecorator (которая также видит унаследованные имена) делает идемпотентную настройку плагина возможной, когда контексты могут повторять работу.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "В Fastify({ exposeHeadRoutes: true }) когда handler пользовательского HEAD-маршрута предпочтительнее сгенерированного GET-близнеца?",
    "options": [
      "Никогда; сгенерированный всегда выигрывает",
      "Только для POST",
      "Когда зарегистрирован после GET в другом плагине",
      "Когда явно определён HEAD-маршрут, он имеет приоритет для HEAD-запросов"
    ],
    "correctIndex": 3,
    "explanation": "Генерация заполняет пробелы; она не переопределяет явный HEAD-handler. Определяйте HEAD явно, когда его логика (например, дешёвые проверки существования) отличается от GET.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Какие поля появляются в автоматической строке лога о завершении запроса Fastify?",
    "options": [
      "responseTime в миллисекундах, reqId и res со statusCode",
      "Только сообщение",
      "Тело запроса и заголовки по умолчанию",
      "Стек-трейс"
    ],
    "correctIndex": 0,
    "explanation": "Строка завершения — это структурированный объект pino с reqId, res.statusCode и responseTime. Полная сериализация req по умолчанию — method/url/hostname/version, а не тела.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Пользовательский парсер content-type бросает обычный Error('cannot parse'). Какой статус получает клиент при обработчике ошибок по умолчанию?",
    "options": [
      "Автоматически 400",
      "500, потому что у брошенной ошибки нет statusCode, а ошибки парсера не классифицируются автоматически как 400",
      "Всегда 415",
      "204"
    ],
    "correctIndex": 1,
    "explanation": "Ошибки парсера идут через обработчик ошибок, как и другие ошибки. Чтобы вернуть клиентскую ошибку, бросайте ошибку со statusCode 400 (или фабрику ошибок Fastify, такую как badRequest).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Свойство схемы ответа имеет format: 'email' и type string. Handler возвращает 'not-an-email'. Проверяет ли сериализация формат?",
    "options": [
      "Да, она возвращает 500",
      "Да, она возвращает 400",
      "Нет: форматы влияют на валидацию запросов; сериализация ответа излучает строку как есть для строковых типов",
      "Она приводит строку к нижнему регистру"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify использует форматы в основном для известных сериализаций, таких как date-time; она не перевалидирует исходящие строки по семантике формата. Валидация запросов — место, где применяется 'email'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Корень регистрирует $id 'shared'. Маршрут плагина-внука использует { $ref: 'shared#' }. Что происходит?",
    "options": [
      "404 при старте",
      "Внук не видит предков",
      "Использовать его могут только корневые маршруты",
      "Он разрешается, потому что схемы наследуются вниз по дереву инкапсуляции"
    ],
    "correctIndex": 3,
    "explanation": "Общие схемы текут вниз: потомки видят регистрации предков плюс свои. Поэтому регистрация общих схем в корне — обычный паттерн.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Внутри websocket-handler что означает socket.readyState === 1 (WebSocket.OPEN)?",
    "options": [
      "Сокет открыт и готов отправлять/получать",
      "Сокет подключается",
      "Сокет закрыт",
      "Ожидается HTTP-upgrade"
    ],
    "correctIndex": 0,
    "explanation": "ws использует стандартные значения readyState: CONNECTING 0, OPEN 1, CLOSING 2, CLOSED 3. Проверка OPEN перед send избегает ошибок на закрывающихся сокетах.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "После const app2 = app.withTypeProvider<Provider>() что такое app2 относительно app?",
    "options": [
      "Те же маршруты перерегистрированы",
      "Иначе типизированный взгляд на экземпляр для последующих регистраций; более ранние маршруты неизменны",
      "Новый HTTP-сервер",
      "Закрытый экземпляр"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider подменяет generic TypeProvider в типе возвращённого экземпляра. Экземпляр в рантайме — то же приложение, но TypeScript применяет провайдер к маршрутам, зарегистрированным через новую цепочку.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "С установленным провайдером на основе схем могут ли некоторые маршруты по-прежнему использовать рукописные RouteGenerics вместо схем?",
    "options": [
      "Нет, провайдеры запрещают generics",
      "Только в JavaScript",
      "Да: явные generics остаются доступными на маршрут там, где рукописные типы предпочтительнее",
      "Только GET-маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Провайдеры предоставляют вывод по умолчанию, они не убирают явные generics. Смешение маршрутов с выводом из схем и маршрутов с ручной типизацией generics поддерживается.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "За TLS-терминирующим прокси без trustProxy что обычно ломается в handler, генерирующих абсолютные URL?",
    "options": [
      "Маршрутизация останавливается",
      "Тела не проходят валидацию",
      "Плагины не загружаются",
      "req.protocol/hostname отражают внутренний http-переход, создавая URL с неверной схемой или хостом (и возможные петли редиректов)"
    ],
    "correctIndex": 3,
    "explanation": "Приложение видит обычный HTTP от прокси, если trustProxy не заставляет его учитывать X-Forwarded-Proto/Host. Генерация URL и логика secure-cookie — обычные жертвы.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Во время close() в каком порядке выполняются инкапсулированные хуки onClose?",
    "options": [
      "Сначала дочерние контексты, затем предки (очистка плагина до завершения предоставивших их плагинов)",
      "Сначала корень, затем потомки",
      "По алфавиту имени плагина",
      "Случайно"
    ],
    "correctIndex": 0,
    "explanation": "Разборка разматывает дерево контекстов: листовые плагины очищают открытые ими зависимости до закрытия родителей. Этот порядок зеркалит доступность предков-первым при старте.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "preHandler изменяет request.body после валидации. Что видит handler?",
    "options": [
      "Валидация запускается повторно автоматически",
      "Изменённое тело, потому что валидация уже прошла по данным до мутации и не повторяется",
      "Всегда исходное тело",
      "Ошибка сериализации"
    ],
    "correctIndex": 1,
    "explanation": "Валидация происходит один раз, до preHandler. Мутации в preHandler — изменения доверенного кода, видимые handler, без второго прохода по схеме.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Одна и та же функция плагина зарегистрирована дважды с разными префиксами. Как соотносятся две регистрации?",
    "options": [
      "Вторая игнорируется",
      "Они разделяют один контекст инкапсуляции",
      "Каждая получает собственный инкапсулированный контекст, независимые декорации и собственные префиксные маршруты",
      "Старт падает из-за дублирующего плагина"
    ],
    "correctIndex": 2,
    "explanation": "Каждый вызов register() создаёт свежий дочерний контекст (если нет skip-override). Регистрация плагина маршрутов под /v1 и /v2 поэтому монтирует независимые копии.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Что возвращает getDecorator(name) для имени, декорированного только в области предка?",
    "options": [
      "undefined; предки невидимы",
      "Он бросает ошибку",
      "Только имена, декорированные в текущей области",
      "Унаследованное значение декорации, потому что поиск идёт вверх по цепочке инкапсуляции"
    ],
    "correctIndex": 3,
    "explanation": "Поиск декораций следует вверх по цепочке прототипа/контекста. Потомок может читать декорации родителя, а родитель не может читать только дочерние.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какие аргументы получает функция setErrorHandler?",
    "options": [
      "(error, request, reply)",
      "Только строку сообщения",
      "(request, reply)",
      "Только (error, reply)"
    ],
    "correctIndex": 0,
    "explanation": "Handler получает ошибку плюс текущие request и reply, поэтому может ветвиться по маршруту/params, логировать через request.log и формировать ответ через reply.code/status.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "При включённом логгере и disableRequestLogging: false какие автоматические строки излучаются на запрос?",
    "options": [
      "Только ошибки",
      "Строка входящего запроса и строка завершённого запроса с responseTime/statusCode",
      "Одна строка на хук",
      "Дампы тел"
    ],
    "correctIndex": 1,
    "explanation": "Логирование запросов по умолчанию излучает структурированные строки входящего и завершённого запроса. disableRequestLogging подавляет именно эти автоматические строки, а не явные вызовы req.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "inject() получает обычный объектный payload и ни одного заголовка Content-Type. Что предполагает Fastify?",
    "options": [
      "Строку text/plain",
      "Тело не отправляется",
      "application/json с сериализованным объектом",
      "multipart/form-data"
    ],
    "correctIndex": 2,
    "explanation": "light-my-request сериализует объектные payload как JSON и задаёт application/json, когда content type не передан. Handler затем получают разобранный объект как req.body.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "В ws-handler код вызывает socket.send('x') после отключения клиента без callback. Что делает ws?",
    "options": [
      "Молча ставит в очередь навечно",
      "Снова апгрейдит соединение",
      "Возвращает Fastify reply",
      "Бросает ошибку, потому что сокет не открыт"
    ],
    "correctIndex": 3,
    "explanation": "send в ws на неоткрытом сокете бросает, когда не передан callback для получения ошибки. Защищайтесь readyState или передавайте callback в путях кода отправки сообщений.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Async-плагин отклоняется при загрузке, и никто не ловит ready()/listen(). Куда уходит неудача?",
    "options": [
      "Ожидаемый вызов старта (ready/listen/inject) отклоняется с этой ошибкой",
      "Она логируется, и старт продолжается",
      "Первый маршрут возвращает 500",
      "Она исчезает"
    ],
    "correctIndex": 0,
    "explanation": "Промисы старта отклоняются с ошибкой плагина, поэтому await listen()/ready() показывает её коду старта. Оставленная без обработки, старт падает при загрузке, как и задумано.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Пользовательский serializerCompiler возвращает (data) => JSON.stringify(data), игнорируя аргумент схемы. Какая ответственность переходит этой функции?",
    "options": [
      "Она должна сама обрабатывать каждую форму payload, потому что выбор/вырезание по схеме для её маршрутов больше не применяется",
      "Никакая; Fastify по-прежнему вырезает поля",
      "Она выполняется только для ошибок",
      "Она отключает маршрутизацию"
    ],
    "correctIndex": 1,
    "explanation": "Переопределение компилятора заменяет генерацию fast-json-stringify. Если функция игнорирует скомпилированную схему, Fastify не может разрешать или выбирать формы ответов для неё.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Как типизировать `this` внутри function-стиля handler Fastify в TypeScript?",
    "options": [
      "Аннотировать this: FastifyInstance на функции handler (стрелочные функции не могут его получить)",
      "this всегда any",
      "Вывод generics автоматически типизирует this из схем",
      "Объявить глобальный this"
    ],
    "correctIndex": 0,
    "explanation": "Function-handler привязываются к экземпляру в рантайме; явная аннотация параметра this даёт этой привязке тип. Стрелочные функции игнорируют привязку, поэтому не могут её использовать.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "async-handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Плагин с префиксом /api задаёт пользовательский обработчик not-found, отправляющий { error: 'api missing' }. Handler внутри него делает return reply.callNotFound(). Что получает клиент?",
    "options": [
      "Конверт 404 корня по умолчанию",
      "Ошибку 500",
      "Пустое тело 204",
      "{ error: 'api missing' } от обработчика not-found области"
    ],
    "correctIndex": 3,
    "explanation": "callNotFound вызывает обработчик not-found, разрешённый для текущей области/префикса. Внутри /api это пользовательский API-handler, а не корень по умолчанию.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Хук задаёт reply.header('x-debug', '1'). Handler вызывает reply.removeHeader('x-debug').send({ ok: true }). Что наблюдает клиент?",
    "options": [
      "Присутствует x-debug: 1",
      "Отсутствуют и заголовок, и тело",
      "500",
      "Нет заголовка x-debug, при целом JSON-теле"
    ],
    "correctIndex": 3,
    "explanation": "removeHeader снимает заголовок ответа перед send. Payload не затрагивается, поэтому клиент получает тело без отладочного заголовка.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Fastify({ http2: true }) обслуживает обычный HTTP/1.1 клиентский запрос к обычному GET-маршруту. Что происходит?",
    "options": [
      "405, потому что HTTP/1.1 отклонён",
      "Плагин должен включить websocket",
      "Форсируется редирект на HTTP/2",
      "Совместимый HTTP/1.1-сервер отвечает на запрос нормально"
    ],
    "correctIndex": 3,
    "explanation": "Совместимый API HTTP/2 в Node принимает HTTP/1.1 соединения на том же сервере (при secure h2 — через ALPN). Существующие HTTP/1.1 клиенты продолжают работать.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "trustProxy ограничен подсетью прокси 10.0.0.0/8. Прямой клиент на 203.0.113.9 отправляет X-Forwarded-For: 198.51.100.1, и handler возвращает req.ip. Что возвращается?",
    "options": [
      "198.51.100.1 из заголовка",
      "Адрес прокси 10.0.0.0",
      "undefined",
      "203.0.113.9, потому что пересылаемый заголовок недоверенного прямого перехода не учитывается"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченный trustProxy учитывает заголовки пересылки только от доверенных переходов. Подделанный X-Forwarded-For от недоверенного клиента не заменяет req.ip.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Handler возвращает Readable.from(['ab', 'cd']). Какое тело получает клиент?",
    "options": [
      "Только 'ab'",
      "JSON-массив [\"ab\", \"cd\"]",
      "500, потому что стримам нужен reply.send(stream)",
      "Сконкатенированные байты стрима 'abcd'"
    ],
    "correctIndex": 3,
    "explanation": "Возврат стрима проксирует его чанки как тело ответа, в данном случае 'ab', затем 'cd'. К payload стрима JSON-сериализация не применяется.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Пользовательский setErrorHandler делает throw new Error('handler broken'). Затем маршрут бросает обычный Error('route failed'). Что в итоге получает клиент?",
    "options": [
      "500 от fallback обработчика ошибок по умолчанию",
      "Задуманное тело пользовательского handler",
      "Зависшее соединение",
      "200 пустым"
    ],
    "correctIndex": 0,
    "explanation": "Когда сам пользовательский обработчик ошибок бросает, Fastify эскалирует к обработчику по умолчанию, давая его стандартный конверт 500, а не зацикливаясь или зависая.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "decorateRequest('state', {}) задан в корне, и хук делает request.state.count = (request.state.count ?? 0) + 1, не заменяя объект. Выполняются два вызова inject(). Что видит второй handler?",
    "options": [
      "state.count снова undefined",
      "count 2, потому что общий объект по умолчанию был изменён первым запросом",
      "Свежее состояние на каждый inject при старте",
      "Ошибка дублирующей декорации"
    ],
    "correctIndex": 1,
    "explanation": "Значение по умолчанию {} — один общий объект, поэтому мутации сохраняются между запросами на том же экземпляре. Назначайте request.state = {} на запрос, когда требуется изоляция.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "testing-inject"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Код TypeScript: const p: FastifyPluginAsync<Http2Server> = async (i) => { i.get('/', h) }; Fastify().register(p). h — обычный handler. Что происходит?",
    "options": [
      "Работает нормально, потому что generics стираются в any",
      "Сокет апгрейдится автоматически",
      "Ошибка компиляции: плагин ожидает экземпляр с типизацией HTTP/2, а не экземпляр HTTP по умолчанию",
      "Падает только listen()"
    ],
    "correctIndex": 2,
    "explanation": "Generic экземпляра плагина должен соответствовать типу сервера приложения. Регистрация его на Fastify() с HTTP по умолчанию — несоответствие на этапе компиляции, хотя сам handler h обычен.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Маршрут B зарегистрирован через app.withTypeProvider<Provider>(), затем исходная ссылка app регистрирует маршрут A с тем же объектом схемы. Что отличается?",
    "options": [
      "В рантайме ничего; оба маршрута обслуживают одинаково",
      "Маршрут A получает вывод провайдера, а B — нет",
      "Маршрут A не запускается",
      "A типизируется старым/по умолчанию generic-путём, а B использует провайдер, хотя обслуживание в рантайме одинаково"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider влияет на типизированную цепочку, которую возвращает. Маршруты, добавленные через исходную ссылку, сохраняют прежнюю типизацию; поведение в рантайме разница generic не затрагивает.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Ws-клиент предлагает субпротоколы ['chat', 'v1'], и handleProtocols плагина выбирает 'v1'. Что согласовывает соединение клиента?",
    "options": [
      "Субпротокол 'v1'",
      "'chat', потому что первым предложенный выигрывает независимо",
      "Никогда ни одного субпротокола",
      "HTTP 101 без заголовка протокола"
    ],
    "correctIndex": 0,
    "explanation": "handleProtocols решает выбранный протокол из предложений клиента. Здесь он возвращает 'v1', поэтому рукопожатие завершается с этим субпротоколом.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "После await fastify.listen({ path: '/tmp/app.sock' }) старт читает fastify.server.address(). Какая у него форма?",
    "options": [
      "{ port: 3000, address: '0.0.0.0' }",
      "Строка '/tmp/app.sock' (IPC-адрес), без поля port",
      "null до первого запроса",
      "Объект с family 'ws'"
    ],
    "correctIndex": 1,
    "explanation": "Для Unix/IPC-сокетов address() в Node возвращает строку пути. Код, ожидающий address.port, получил бы undefined, поэтому listen по пути требует отдельной обработки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Тест инжектит маршрут, производящий 204, затем внутри try/catch вызывает res.json() на ответе. Что ловится?",
    "options": [
      "Ничего; json() возвращает {}",
      "Ничего; json() возвращает null",
      "Ошибка парсинга JSON от пустого payload",
      "Ошибка маршрутизации 404"
    ],
    "correctIndex": 2,
    "explanation": "Тело 204 пусто, поэтому JSON.parse('') бросает. Тесты должны утверждать statusCode/payload для пустых ответов, а не вызывать json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "logger: false. Handler делает req.log.info('x') и возвращает { ok: true }. Что происходит?",
    "options": [
      "Старт падает, потому что logger false",
      "Ответ 500",
      "Текстовая строка в stdout",
      "200 { ok: true } без вывода в лог и без падения"
    ],
    "correctIndex": 3,
    "explanation": "No-op логгер молча принимает вызовы. Коду handler не нужны ветвления по окружению вокруг использования req.log.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Callback-хук onClose делает setTimeout(() => { order.push('cleaned'); done(); }, 20). Код ждёт await fastify.close(), затем добавляет 'after'. Какой порядок получается?",
    "options": [
      "['cleaned', 'after']",
      "['after', 'cleaned']",
      "Только ['after']",
      "close отклоняется"
    ],
    "correctIndex": 0,
    "explanation": "close() ждёт вызовов done() от callback-хуков, поэтому очистка завершается первой. Код после await close() поэтому выполняется следующим.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Парсер, зарегистрированный с parseAs: 'buffer', получает байты [0xff, 0x00, 0x41]. Handler возвращает { len: req.body.length, first: req.body[0] }. Что отправляется?",
    "options": [
      "{ len: 0, first: undefined }",
      "{ len: 3, first: 255 } с сохранением сырых байт",
      "{ len: 3, first: '�' } декодированная строка",
      "415"
    ],
    "correctIndex": 1,
    "explanation": "Парсинг в Buffer сохраняет произвольные байты точно, включая 0x00 и недопустимые байты UTF-8. Handler получает Buffer длиной 3 с первым байтом 255.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "GET-маршрут объявляет схему тела, требующую 'name'. Приходит GET-запрос / без тела, и handler возвращает { ok: true }. Что происходит?",
    "options": [
      "400: телу не хватает обязательного свойства 'name'",
      "500",
      "Handler выполняется и возвращает { ok: true }; схемы тела GET не применяются",
      "Старт бросает ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Валидация тела пропускается для бессознательных методов, таких как GET. Лишняя схема тела не парсит тело и не блокирует handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Плагин A (дочерняя область) делает addSchema({ $id: 'onlyA', type: 'object' }). Тело маршрута соседнего плагина B использует { $ref: 'onlyA#' } без регистрации предком. Что происходит при старте?",
    "options": [
      "B разрешает его через A",
      "По умолчанию разделяется глобально",
      "Маршрут B молча остаётся без валидации",
      "Компиляция схемы падает, потому что onlyA не виден в области B"
    ],
    "correctIndex": 3,
    "explanation": "Соседние области не видят схем друг друга. $ref в B не может разрешиться, пока общий предок не зарегистрирует onlyA.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Схемы ответов: { default: { properties: { msg } }, 200: { properties: { id } } }. Handler отвечает 200 { id: 1, msg: 'a' }. Что отправляется?",
    "options": [
      "Только { id: 1 } (точный 200 побеждает default)",
      "{ msg: 'a' } из default",
      "Оба поля",
      "Пусто из-за default"
    ],
    "correctIndex": 0,
    "explanation": "Точные ключи статусов превосходят fallback по умолчанию. Payload 200 разрешается конкретной схемой до поля id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Два маршрута разделяют handler, читающий (req as any).routeOptions.config.label, с config { label: 'one' } на /one и { label: 'two' } на /two. GET /two через inject возвращает какую метку?",
    "options": [
      "'one'",
      "'two' из config совпавшего маршрута через request.routeOptions",
      "undefined",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions — это опции совпавшего маршрута, будь то доступ через request или reply. Общий handler поэтому эхом возвращает метку маршрута /two.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Маршрут определяет preHandler: [first, second], где каждый добавляет своё имя в массив. Глобальный preHandler первым добавляет 'global'. Какой порядок наблюдает запрос?",
    "options": [
      "second, first, global",
      "Только global",
      "['global', 'first', 'second']",
      "Порядок параллельного завершения"
    ],
    "correctIndex": 2,
    "explanation": "Контекстные/глобальные preHandler выполняются до массивов уровня маршрута, а элементы массива выполняются последовательно в указанном порядке. Наблюдаемая последовательность поэтому: global, first, second.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Корень декорирует data=[]. Хук onRegister назначает instance.data = instance.data.slice() для каждого нового контекста. Потомок добавляет 'x' в свою копию. После старта root.data — что?",
    "options": [
      "['x']",
      "Старт падает",
      "push бросает ошибку",
      "[]; каждый контекст получил собственную нарезанную копию"
    ],
    "correctIndex": 3,
    "explanation": "Переназначение нарезанной копии в каждом дочернем контексте разрывает мутацию по общей ссылке. Push потомка попадает в его копию, а корневой массив остаётся пустым.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "exposeHeadRoutes равен true (фабрика). Явный fastify.head('/item', headHandler) также зарегистрирован наряду с GET /item, чей handler бросает при запуске для HEAD. Приходит HEAD /item. Что происходит?",
    "options": [
      "Выполняется явный HEAD-handler; сгенерированный близнец его не переопределяет",
      "Выполняется GET-handler и бросает",
      "404",
      "Выполняются оба handler"
    ],
    "correctIndex": 0,
    "explanation": "Явные HEAD-маршруты имеют приоритет над сгенерированными GET-близнецами. Генерация лишь поставляет HEAD-handler там, где таковой не определён.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "При включённом логгере тест захватывает строки лога для одного inject()-запроса. Какой тип у поля responseTime в строке завершения?",
    "options": [
      "Строка вида '3ms'",
      "Число миллисекунд",
      "Объект { ms: 3 }",
      "Отсутствует при использовании inject"
    ],
    "correctIndex": 1,
    "explanation": "Лог завершённого запроса Fastify несёт responseTime как числовое значение в миллисекундах. Сериализаторы могут форматировать его при потреблении, но сырое поле — число.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Пользовательский парсер для application/x-bad бросает new Error('nope') без statusCode. Активен обработчик ошибок по умолчанию. Приходит совпадающий POST. Что получает клиент?",
    "options": [
      "Автоматически 400",
      "Handler выполняется с пустым телом",
      "Автоматически 415",
      "500 через обработчик ошибок по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Бросок ошибки без статуса из парсера попадает в обработчик ошибок по умолчанию как 500. Для возврата 4xx нужно прикрепить statusCode к брошенной ошибке.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Схема ответа 200 объявляет email: { type: 'string', format: 'email' }. Handler возвращает { email: 'not-an-email' }. Что отправляется?",
    "options": [
      "Ошибка валидации сериализации 500",
      "{ email: 'not-an-email' }, потому что сериализация ответа не валидирует семантику формата",
      "400 клиенту",
      "Старт уже упал"
    ],
    "correctIndex": 1,
    "explanation": "Исходящая сериализация излучает строку без валидации формата. Проверки формата применяются ко входящей валидации, поэтому невалидный, но строковый email здесь проходит.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Хук onRegister добавляет opts.prefix ?? '(none)' в массив. Код регистрирует pluginA с { prefix: '/a' }, затем pluginB без опций, затем ждёт ready(). Что в массиве?",
    "options": [
      "['/a', '(none)'] в порядке регистрации",
      "[] потому что inject/ready пропускают onRegister",
      "['(none)', '/a'] в обратном порядке",
      "Он бросает из-за отсутствующего префикса"
    ],
    "correctIndex": 0,
    "explanation": "onRegister срабатывает на каждый инкапсулированный контекст с опциями его регистрации. A затем B поэтому записывают '/a', за которым следует отсутствующий префикс.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Плагин A добавляет preHandler, добавляющий 'A'. Соседний плагин B регистрирует маршрут без хука. Запрос попадает в маршрут B. Какие метки наблюдаются?",
    "options": [
      "['A'] от соседа",
      "[] для этой стадии; хук A ограничен A и потомками",
      "['A', 'A'] дважды",
      "Старт падает"
    ],
    "correctIndex": 1,
    "explanation": "Хуки не пересекают границы инкапсуляции соседей. Маршрут B никогда не получает preHandler плагина A.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Плагин защищает настройку условием if (!fastify.hasDecorator('cfg')) fastify.decorate('cfg', { mode: 'x' }). Функция плагина выполняется в двух дочерних контекстах. Что происходит?",
    "options": [
      "Второй контекст бросает дублирование",
      "cfg невидим в потомках",
      "Оба контекста заканчивают с видимым cfg { mode: 'x' } (защита предотвращает ошибки дублирования там, где унаследовано/существует)",
      "Старт падает"
    ],
    "correctIndex": 2,
    "explanation": "hasDecorator видит унаследованные декорации, поэтому защита избегает повторной декорации имени, уже присутствующего в цепочке областей. Каждый контекст по-прежнему может читать cfg.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Схема params написана сокращённо: params: { id: { type: 'integer' } }. GET /users/42 достигает handler, возвращающего { id: req.params.id }. Что отправляется?",
    "options": [
      "{ id: '42' }",
      "{ id: undefined }",
      "{ id: 'users' }",
      "{ id: 42 } в виде числа после приведения"
    ],
    "correctIndex": 3,
    "explanation": "Сокращённые схемы params компилируются как полные, включая приведение Ajv. Захваченное '42' становится целым 42 до handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Логгер включён. Тест захватывает автоматическую строку входящего запроса для GET /missing?x=1. Какие поля по умолчанию включает её объект req?",
    "options": [
      "Тело { x: 1 } и все заголовки",
      "Сводку запроса в стиле { method: 'GET', url: '/missing?x=1', hostname: 'localhost', version: ... }",
      "Только statusCode",
      "Стек-трейс"
    ],
    "correctIndex": 1,
    "explanation": "Сериализатор req по умолчанию излучает method, url, hostname, version и связанные поля сводки, а не тела или полные заголовки. Это сохраняет логи по умолчанию компактными и безопасными.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Пользовательский парсер бросает Object.assign(new Error('bad payload'), { statusCode: 400 }). Приходит совпадающий POST при обработчике ошибок по умолчанию. Что получает клиент?",
    "options": [
      "Общий 500",
      "400 с сообщением 'bad payload'",
      "Handler выполняется с пустым телом",
      "Форсированный 415"
    ],
    "correctIndex": 1,
    "explanation": "Ошибки парсера текут в обработчик ошибок, который учитывает statusCode на брошенной ошибке. Прикрепление 400 — это то, как парсер производит клиентскую ошибку вместо 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Схема ответа для пользователя имеет вложенный profile.properties { name } только. Handler возвращает { profile: { name: 'Ada', secret: 's' } }. Что отправляется?",
    "options": [
      "Профиль с включённым secret",
      "Пустой профиль",
      "{ profile: { name: 'Ada' } } с вырезанным вложенным secret",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Схемы применяются рекурсивно: вложенные объектные схемы разрешают свои собственные свойства. fast-json-stringify поэтому отбрасывает secret и внутри profile.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Корень делает addSchema({ $id: 'common', type: 'object', properties: { id: { type: 'string' } } }). Маршрут внука валидирует своё тело через { $ref: 'common#' }. Приходит совпадающее валидное тело. Что происходит?",
    "options": [
      "Старт падает из-за отсутствующего $id",
      "Тело пропускается из валидации",
      "500",
      "Валидация проходит по унаследованной корневой схеме, и handler выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Области потомков наследуют схемы предков, поэтому внук разрешает common# в корневую регистрацию. Валидное тело затем проходит в handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "В ws-handler: if (socket.readyState === 1) socket.send('x'); Сокет закрыт. Что происходит?",
    "options": [
      "Ничего не отправляется, и защищённая отправка не бросает",
      "send ставится в очередь до переподключения",
      "Генерируется 404",
      "Процесс завершается"
    ],
    "correctIndex": 0,
    "explanation": "Защита через readyState OPEN избегает поведения ws бросать при отправке в закрытый сокет. Защищённая ветка просто не отправляет на закрытом сокете.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Function-handler объявлен как handler(this: FastifyInstance, req, reply) и читает this.db, где FastifyInstance расширен полем db: Db, и плагин декорировал его. Что говорит TypeScript и что выполняется?",
    "options": [
      "Ошибка компиляции: this нельзя типизировать",
      "this.db компилируется как Db и в рантайме является декорированным значением",
      "this — это запрос",
      "Db имеет тип any без приведения"
    ],
    "correctIndex": 1,
    "explanation": "Явная аннотация this плюс расширение модуля типизируют декорированный доступ. В рантайме Fastify привязывает function-handler к экземпляру, поэтому this.db — это декорация плагина.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "С установленным провайдером на основе схем один маршрут использует fastify.get<{ Querystring: { q: string } }>('/manual', handler) без схемы маршрута, и handler читает req.query.q. Что происходит?",
    "options": [
      "Старт отклоняет смешение generics и провайдеров",
      "req.query.q — ошибка компиляции",
      "q типизирован как string из явного generic, и handler выполняется",
      "Маршрут пропускается"
    ],
    "correctIndex": 2,
    "explanation": "Явные RouteGenerics по-прежнему работают наряду с провайдером. Query этого маршрута типизирован вручную как { q: string } и обслуживается нормально.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "За HTTPS-терминирующим прокси (без trustProxy) handler возвращает { proto: req.protocol }. Приходит браузерный запрос через прокси. Что возвращается?",
    "options": [
      "'https' из X-Forwarded-Proto",
      "'wss'",
      "undefined (бросает)",
      "'http' из внутреннего перехода прокси-к-приложению"
    ],
    "correctIndex": 3,
    "explanation": "Без trustProxy приложение видит обычный HTTP-переход от прокси, поэтому protocol — http. Включение trustProxy — это то, что восстанавливает пересылаемое значение https.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "deployment",
      "request-reply"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Корень и дочерний плагин каждый регистрируют onClose, добавляющий 'root'/'child'. Код ждёт await fastify.close(). Какой порядок наблюдается?",
    "options": [
      "['child', 'root']",
      "['root', 'child']",
      "[] потому что close пропускает хуки",
      "По алфавиту"
    ],
    "correctIndex": 0,
    "explanation": "Остановка разматывает инкапсуляцию потомок-первым, поэтому очистка потомка выполняется до очистки родителя. Метки поэтому появляются сначала child, затем root.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Enum схемы тела разрешает только role 'user'. Клиент отправляет { role: 'user' }, затем preHandler задаёт request.body.role = 'admin'. Handler возвращает req.body.role. Что отправляется?",
    "options": [
      "'user' (мутация откачена)",
      "'admin'; мутация после валидации не перевалидируется",
      "400 на мутацию",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Валидация уже прошла по клиентскому 'user'. Более поздняя мутация preHandler — доверенный код приложения и достигает handler как 'admin'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Плагин-счётчик декорирует count = 0 (без fp) и инкрементирует fastify.count в собственной области, когда выполняется его маршрут. Он зарегистрирован на /a и /b; каждый маршрут возвращает count своей области после инкремента. Что происходит при первых попаданиях в каждый?",
    "options": [
      "Оба разделяют и возвращают 1 затем 2 в порядке попаданий через мутацию родителя",
      "Ошибка дублирования при старте",
      "Каждая область возвращает собственный 1, потому что каждая регистрация — отдельный контекст, затеняющий имя",
      "Оба возвращают undefined"
    ],
    "correctIndex": 2,
    "explanation": "Переназначение/инкремент декорированного примитива в каждой инкапсулированной копии затеняет локально, а не мутирует примитив родителя. Каждая префиксная копия поэтому считает независимо.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Корень декорирует fastify.shared = 'from-root'. В дочернем handler код делает fastify.getDecorator('shared'). Что возвращается?",
    "options": [
      "undefined",
      "Ошибка старта",
      "Разрешаются только дочерние декорации",
      "'from-root' по цепочке инкапсуляции"
    ],
    "correctIndex": 3,
    "explanation": "getDecorator обходит унаследованные области, поэтому дочерний код читает декорацию предка. Обратное (родитель читает только дочерние имена) возвращает undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "setErrorHandler((error, req, reply) => reply.code(500).send({ id: req.params.id, failed: true })). Handler маршрута /thing/:id бросает. Приходит GET /thing/7. Что отправляется?",
    "options": [
      "{ id: '7', failed: true } с 500",
      "{ id: undefined, failed: true }",
      "Только конверт по умолчанию",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики ошибок получают текущий запрос, включая совпавшие params. Handler поэтому может эхом вернуть id '7' в своём пользовательском payload 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/len', headers: { 'content-type': 'application/octet-stream' }, payload: Buffer.from([1, 2, 3]) }) попадает в handler, возвращающий { len: req.body.length }. Что отправляется?",
    "options": [
      "415, потому что inject не может отправлять буферы",
      "{ len: 3 } с сырыми байтами в качестве тела",
      "{ len: 0 }",
      "{ len: 11 } из строкового Buffer"
    ],
    "correctIndex": 1,
    "explanation": "Buffer-payload с заголовком octet-stream достигает обработки буфера по умолчанию как сырые байты. Handler поэтому видит тело из 3 байт.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "В обработчике ws-сообщений код пытается socket.send('reply') в try/catch после отключения клиента, логируя пойманные ошибки. Что логируется?",
    "options": [
      "Ничего; send молча успешен",
      "Fastify 404",
      "send бросает 'WebSocket is not open', и catch это логирует",
      "Pong-кадр"
    ],
    "correctIndex": 2,
    "explanation": "ws бросает при отправке на неоткрытый сокет без callback. try/catch поэтому наблюдает эту ошибку вместо успешной отправки.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Async-плагин бросает при загрузке регистрации. Код старта делает await fastify.ready() внутри try/catch. Что наблюдает catch?",
    "options": [
      "Он никогда не выполняется; ready разрешается",
      "Объект ответа 500",
      "Ошибку первого запроса",
      "Брошенную плагином ошибку как отклонение ready()"
    ],
    "correctIndex": 3,
    "explanation": "ready() отклоняется при ошибках старта, включая выбросы async-плагинов. Блоки catch старта — место, где такие неудачи логируются и превращаются в выход процесса.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Схемы ответов определяют только 200: { properties: { id } } (без default). Handler отвечает 201 { id: 1, secret: 's' }. Что отправляется?",
    "options": [
      "{ id: 1, secret: 's' }, потому что ни одна схема не соответствует 201, поэтому Fastify откатывается к обычной JSON-сериализации",
      "Только { id: 1 } по схеме 200",
      "Ошибка сериализации 500",
      "Пустое тело"
    ],
    "correctIndex": 0,
    "explanation": "Без совпадающей схемы статуса (и без default) Fastify использует JSON.stringify на payload. Разрешение по схеме применяется только когда выбрана схема ответа.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "preHandler читает request.routeOptions.config.audit и логирует его. Совпавший маршрут имеет config: { audit: true }, а также глобальный хук логирует audit false. Для запроса к этому маршруту что видит preHandler?",
    "options": [
      "false из глобального config",
      "true из конфига совпавшего маршрута",
      "undefined, потому что config только для reply",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions.config отражает совпавший маршрут, доступный как через request, так и через reply. preHandler поэтому видит audit: true этого маршрута.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "process.env.PORT равен 'not-a-number'. Старт делает const port = Number(process.env.PORT); await fastify.listen({ port }). Каков итог?",
    "options": [
      "Fastify молча откатывается к 3000",
      "Он случайно слушает порт 0",
      "Старт падает (недопустимый порт NaN) вместо привязки пригодного порта",
      "3000 используется из значения схемы по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Number('not-a-number') — это NaN, недопустимый порт listen, поэтому старт ошибается. Валидация PORT при старте превращает это в понятную ошибку неверной конфигурации.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Схема params (сокращённая) объявляет id integer. Приходит GET /users/007, и handler возвращает { id: req.params.id }. Что отправляется?",
    "options": [
      "{ id: '007' }",
      "{ id: '7' } строкой без ведущих нулей",
      "Неудача паттерна 404",
      "{ id: 7 } в виде числа"
    ],
    "correctIndex": 3,
    "explanation": "Приведение парсит '007' как целое 7 до handler. JSON-сериализация затем излучает число 7, отбрасывая ведущие нули.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Ws-handler делает socket.ping('hb') и логирует данные каждого события 'pong'. Стандартный ws-клиент автоматически отвечает pong. Что логируется?",
    "options": [
      "'hb' из payload pong",
      "Ничего; события pong не несут данных",
      "HTTP статус-код",
      "IP клиента"
    ],
    "correctIndex": 0,
    "explanation": "Payload ping в ws эхом возвращаются в pong-кадрах. Логирование данных pong поэтому показывает payload heartbeat 'hb', отправленный сервером.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  }
];
