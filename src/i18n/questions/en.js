// Fastify questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which router powers Fastify routing?",
    "options": [
      "find-my-way, a radix-tree router optimized for fast matching",
      "Express Router, mounted as middleware",
      "A linear scan over an array of regular expressions",
      "The Node.js built-in HTTP router"
    ],
    "correctIndex": 0,
    "explanation": "Fastify routes requests with find-my-way, a highly optimized radix-tree router. Static, parametric, and wildcard segments are matched from the tree rather than by scanning regexes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "In what order does Fastify match static, parametric, and wildcard routes?",
    "options": [
      "Wildcard first, then parametric, then static",
      "Static routes are always checked before parametric and wildcard routes",
      "Parametric first, then static, then wildcard",
      "Registration order decides everything"
    ],
    "correctIndex": 1,
    "explanation": "Static segments win over parametric ones, and both win over wildcards. This lets a concrete path such as /users/me coexist with /users/:id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What is the difference between fastify.get() shorthand and fastify.route()?",
    "options": [
      "Shorthand only supports GET requests",
      "route() ignores schemas and hooks",
      "Shorthand is sugar for one method and path; route() takes a full options object with method, url, schema, hooks, and handler",
      "route() cannot be used inside plugins"
    ],
    "correctIndex": 2,
    "explanation": "fastify.get(path, [options,] handler) is shorthand sugar; fastify.route(options) accepts the full declaration including method arrays, schemas, per-route hooks, and constraints.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "How does a parametric route segment appear in the handler?",
    "options": [
      "reply.params holds the captured values",
      "request.query contains path parameters",
      "Parameters are only available through request.raw.url parsing",
      "request.params holds the captured values by name"
    ],
    "correctIndex": 3,
    "explanation": "A segment such as :userId is captured and exposed as request.params.userId. Values arrive as strings unless validation coerces them.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What does a wildcard segment such as /files/* capture?",
    "options": [
      "The rest of the path, including slashes, when matched",
      "Exactly one path segment",
      "Nothing; it only matches the root path",
      "Only files with an extension"
    ],
    "correctIndex": 0,
    "explanation": "A trailing star captures the remainder of the path, including separators, and the value is exposed through request.params['*']. Prefer dedicated static-file plugins for serving files.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does exposeHeadRoute do on a GET route?",
    "options": [
      "It hides the route from documentation",
      "It creates a sibling HEAD route that runs the same handler without a body",
      "It exposes routes in the HEADERS response",
      "It disables automatic HEAD handling everywhere"
    ],
    "correctIndex": 1,
    "explanation": "With exposeHeadRoute (or the server-level exposeHeadRoutes), Fastify registers a HEAD twin of the GET route. Define a custom HEAD handler first if you need different behavior.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "How do you prefix every route inside a plugin with /v1?",
    "options": [
      "By calling fastify.setPrefix('/v1')",
      "By naming the file v1-routes.js",
      "By passing { prefix: '/v1' } as options to register()",
      "By setting a basePath header"
    ],
    "correctIndex": 2,
    "explanation": "Passing a prefix option to register() prepends it to all routes declared inside that plugin scope, including nested registrations.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What happens when no route matches an incoming request?",
    "options": [
      "The request hangs until a timeout",
      "The closest parametric route handles it",
      "An uncaught exception crashes the process",
      "Fastify returns the default 404 response handled by the not-found handler"
    ],
    "correctIndex": 3,
    "explanation": "Unmatched requests go to the not-found handler, which by default sends a 404 JSON error. You can customize it per scope with setNotFoundHandler().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What does the server option ignoreTrailingSlash control?",
    "options": [
      "Whether /path and /path/ are treated as the same route",
      "Whether trailing slashes are stripped from response bodies",
      "Whether logs include a trailing newline",
      "Whether the server ignores requests after a slash"
    ],
    "correctIndex": 0,
    "explanation": "ignoreTrailingSlash makes the router treat a trailing slash optionally, so both /path and /path/ match. It is a server factory option passed to Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does the route() method option accept as its method value?",
    "options": [
      "Only a single uppercase string",
      "A string or an array of HTTP methods for the same handler",
      "A regular expression",
      "Only methods registered with addHttpMethod"
    ],
    "correctIndex": 1,
    "explanation": "The method option can be one method or an array such as ['GET', 'POST'] served by the same handler. Non-standard methods need fastify.addHttpMethod().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Which shorthand registers one handler for every supported HTTP method?",
    "options": [
      "fastify.any(path, handler)",
      "fastify.use(path, handler)",
      "fastify.all(path, handler)",
      "fastify.catchAll(path, handler)"
    ],
    "correctIndex": 2,
    "explanation": "fastify.all() is shorthand that binds the handler to all supported methods. Prefer explicit methods when methods should behave differently.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which properties does the Fastify request object expose directly?",
    "options": [
      "statusCode, send, and header",
      "listen, register, and decorate",
      "schema, compile, and validate",
      "params, query, body, headers, raw, log, and id"
    ],
    "correctIndex": 3,
    "explanation": "Handlers read parsed data from request.params, request.query, request.body, and request.headers, plus request.raw for the Node object and request.log for logging.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What is the difference between reply.code() and reply.status()?",
    "options": [
      "They are aliases that both set the HTTP status code",
      "code() sets the body; status() sets the code",
      "status() only works in async handlers",
      "code() can only be called once, status() twice"
    ],
    "correctIndex": 0,
    "explanation": "code() and status() are equivalent aliases for setting the response status code before sending. Both support chaining, for example reply.code(201).send(payload).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What happens when an async handler simply returns an object?",
    "options": [
      "Fastify throws because reply.send() was never called",
      "Fastify sends the resolved value as the response payload",
      "The value is logged and the socket stays open",
      "Fastify waits for a callback that never comes"
    ],
    "correctIndex": 1,
    "explanation": "For async handlers or returned promises, Fastify resolves the promise and sends its value automatically. Returning undefined is not a valid payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What happens if an async handler both returns a value and calls reply.send() with another value?",
    "options": [
      "The reply.send() value always wins",
      "Fastify throws a duplicate-send error",
      "The first value takes precedence, the second is discarded, and a warning is logged",
      "Both payloads are concatenated"
    ],
    "correctIndex": 2,
    "explanation": "Mixing styles causes the returned value to win and the reply.send() payload to be discarded with a warn log. Pick one style per handler, or return/await reply when sending inside an async handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Why do the docs warn against arrow functions for route handlers?",
    "options": [
      "Arrow functions cannot be async",
      "They cannot accept request and reply",
      "They are slower in find-my-way",
      "They break the this binding, since Fastify binds the handler to the instance"
    ],
    "correctIndex": 3,
    "explanation": "Fastify binds this inside a handler to the Fastify instance. Arrow functions capture lexical this instead, so instance access through this silently fails.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What does reply.header(name, value) do?",
    "options": [
      "Sets a response header and returns the reply for chaining",
      "Sets a request header for downstream hooks",
      "Validates a header against the schema",
      "Reads a header sent by the client"
    ],
    "correctIndex": 0,
    "explanation": "reply.header() sets a response header and returns the reply object, so calls chain into .send(). Use reply.getHeader() to read a value already set.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which reply method issues a redirect, and what status does it default to?",
    "options": [
      "reply.forward(url), defaulting to 301",
      "reply.redirect(url), defaulting to 302",
      "reply.send(url) with code 200",
      "reply.rewrite(url), defaulting to 307"
    ],
    "correctIndex": 1,
    "explanation": "reply.redirect() sends a redirect response, using 302 Found by default unless a status code is provided. It sets the Location header for you.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What is request.log?",
    "options": [
      "The global pino instance shared by every route",
      "A file stream for request bodies",
      "A child logger bound to the current request, including its id",
      "The Node.js ServerResponse logger"
    ],
    "correctIndex": 2,
    "explanation": "Each request gets a child logger with request context such as the request id. Logging through request.log therefore correlates lines emitted during one request.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "request-reply"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Which parts of a request can a route schema validate?",
    "options": [
      "Only the request body",
      "Only querystring and params",
      "Cookies and TLS certificates only",
      "body, querystring, params, headers, and response serialization"
    ],
    "correctIndex": 3,
    "explanation": "The schema option supports body, querystring (or query), params, and headers for validation, plus response schemas keyed by status code for serialization.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What is the default outcome when request validation fails?",
    "options": [
      "Fastify responds 400 with a validation error before the handler runs",
      "Fastify logs it and calls the handler anyway",
      "Fastify responds 500 with a stack trace",
      "Fastify strips invalid fields silently"
    ],
    "correctIndex": 0,
    "explanation": "Validation runs before the handler; on failure Fastify sends a 400 Bad Request error describing the problem and skips the handler unless attachValidation is used.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which validator and serializer does Fastify use by default?",
    "options": [
      "Zod for validation and JSON.stringify for output",
      "Ajv for validation and fast-json-stringify for response serialization",
      "Yup for validation and hand-written templates for output",
      "Joi for both validation and serialization"
    ],
    "correctIndex": 1,
    "explanation": "Fastify compiles JSON Schemas with Ajv v8 for validation and fast-json-stringify for response bodies. Schemas are compiled to fast functions at route registration.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which Ajv behaviors does Fastify enable by default?",
    "options": [
      "allErrors: true and strict types only",
      "No coercion and no defaults ever",
      "coerceTypes: 'array', useDefaults: true, and allErrors: false",
      "removeAdditional: 'all' on every schema"
    ],
    "correctIndex": 2,
    "explanation": "The baseline config coerces array query values, applies schema defaults with useDefaults, and keeps allErrors false to avoid denial-of-service via huge error lists. Override via ajv.customOptions.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What is the default JSON body size limit?",
    "options": [
      "100 KB",
      "10 MB",
      "Unlimited unless a schema says otherwise",
      "1048576 bytes (1 MiB), configurable via bodyLimit"
    ],
    "correctIndex": 3,
    "explanation": "The default bodyLimit is 1048576 bytes. Larger bodies get a 413 error from the JSON parser unless you raise the server or route-level limit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "When does Fastify apply body schema validation?",
    "options": [
      "Only for application/json bodies, unless the body schema uses a content map keyed by content type",
      "For every content type, always",
      "Never for POST requests",
      "Only after the handler has run"
    ],
    "correctIndex": 0,
    "explanation": "Plain body validation applies to application/json. With a content property you can map each content type to its own schema, and unlisted types are not validated.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What does a response schema do to extra object properties returned by a handler?",
    "options": [
      "It sends them anyway, unchanged",
      "fast-json-stringify serializes only schema properties, dropping the rest",
      "It throws at registration time",
      "It moves extras into a header"
    ],
    "correctIndex": 1,
    "explanation": "Response serialization uses fast-json-stringify against the schema, so undeclared properties are omitted. This speeds up output and prevents accidental data leaks such as password hashes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "How can one response schema cover many success status codes?",
    "options": [
      "List every code from 200 to 299",
      "Use a regular expression as the key",
      "Use a '2xx' key, or 'default' as a fallback for unmatched codes",
      "Schemas cannot be reused across codes"
    ],
    "correctIndex": 2,
    "explanation": "Response schemas are keyed by status code; range keys such as '2xx' and the 'default' fallback let one shape serve many codes while specific codes override them.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "How do you register a reusable shared schema on the instance?",
    "options": [
      "fastify.setSchema(schema)",
      "By exporting it from a route file",
      "Through a POST to /schemas",
      "fastify.addSchema(schema) with a stable $id"
    ],
    "correctIndex": 3,
    "explanation": "addSchema() stores a schema under its $id for reuse via $ref in route schemas. The call is encapsulated, so schemas are visible in the current scope and descendants.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What does { $ref: 'commonSchema#' } refer to after addSchema()?",
    "options": [
      "The shared schema whose $id is commonSchema",
      "A URL fetched over HTTP at runtime",
      "The nearest route handler",
      "A fragment inside the request body"
    ],
    "correctIndex": 0,
    "explanation": "Referencing a shared schema by its $id plus '#' resolves to the schema registered with addSchema(). Pair it with a fragment such as '#/properties/name' to reuse a sub-schema.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Which methods retrieve shared schemas registered with addSchema()?",
    "options": [
      "Only getSchema() on the root instance",
      "getSchema($id) and getSchemas(), scoped to the current encapsulation context",
      "Reading fastify.schemas directly",
      "Schemas cannot be retrieved once added"
    ],
    "correctIndex": 1,
    "explanation": "getSchema() and getSchemas() return the schemas visible in the calling scope, including inherited ones. A child context sees parent schemas plus its own additions.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does attachValidation: true change on a route?",
    "options": [
      "Validation is disabled completely",
      "Errors are sent twice",
      "Validation errors are attached as request.validationError instead of short-circuiting the handler",
      "The handler receives raw Ajv errors as reply.send() argument"
    ],
    "correctIndex": 2,
    "explanation": "With attachValidation the handler always runs and can inspect request.validationError, which carries the formatted message, raw validation result, context, and statusCode 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "How do you customize validation error messages globally?",
    "options": [
      "By throwing inside the handler",
      "By editing Ajv source code",
      "With a preHandler hook that rewrites messages",
      "With schemaErrorFormatter, via factory options or setSchemaErrorFormatter()"
    ],
    "correctIndex": 3,
    "explanation": "schemaErrorFormatter receives the Ajv errors and the data variable name (body, querystring, params, headers) and returns an Error whose message Fastify sends to the client.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What may a querystring schema contain?",
    "options": [
      "A full object schema, or just the properties object listing parameters",
      "Only a string pattern for the whole URL",
      "Only required field names",
      "Nothing; querystrings cannot be validated"
    ],
    "correctIndex": 0,
    "explanation": "You may supply a complete JSON Schema (type object with properties) or the abbreviated form listing parameter schemas directly. Ajv coercion can convert values such as '2' to numbers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "How are header names treated in a headers schema?",
    "options": [
      "Case-sensitively, exactly as written",
      "Fastify normalizes schema header names to lowercase, matching Node's lowercase header names",
      "Headers schemas are ignored",
      "Only the Host header may be validated"
    ],
    "correctIndex": 1,
    "explanation": "Node lowercases incoming header names, and Fastify lowercases schema names before compiling so 'X-Api-Key' in a schema matches the request. Regex patterns must target lowercase names.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "What is a Fastify plugin, at minimum?",
    "options": [
      "A class extending the HTTP server",
      "A separate npm process",
      "A function receiving (instance, options, done) or an async function receiving (instance, options)",
      "A JSON file describing routes"
    ],
    "correctIndex": 2,
    "explanation": "A plugin is a function Fastify calls with an encapsulated instance and the options passed to register(). Callback plugins call done(); async plugins simply return a promise.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "In what order do registered plugins load?",
    "options": [
      "Reverse declaration order",
      "Randomized by the boot loader",
      "Alphabetically by plugin name",
      "In declaration order; the next plugin loads only after the previous one finishes"
    ],
    "correctIndex": 3,
    "explanation": "Avvio runs plugins sequentially in registration order, awaiting async plugins. That guarantee lets a database connector registered first be used by route plugins registered later.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "When does plugin loading actually start?",
    "options": [
      "When listen(), inject(), or ready() is called (or awaited)",
      "Immediately on the first register() call",
      "At process exit",
      "Only when the first request arrives"
    ],
    "correctIndex": 0,
    "explanation": "register() queues plugins; loading begins when you call listen(), inject(), or ready(). Awaiting the thenable instance also triggers boot.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What does wrapping a plugin with fastify-plugin change?",
    "options": [
      "It makes the plugin run twice",
      "It breaks encapsulation so its decorations and hooks apply to the parent scope",
      "It disables async support",
      "It forces a route prefix"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin sets skip-override so decorations leak into the parent context, and it can declare a supported Fastify version range. Use it for utilities everyone should see.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Where can route-specific configuration values be attached and read?",
    "options": [
      "In a global config file only",
      "Via request.headers",
      "options.config on the route, read via reply.routeOptions.config in the handler",
      "In the schema response object"
    ],
    "correctIndex": 2,
    "explanation": "Passing config in route options stores arbitrary per-route data, readable in handlers through reply.routeOptions.config. It is a handy place for per-route feature flags.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What do route constraints version and host do?",
    "options": [
      "They validate the request body",
      "They limit payload size",
      "They encrypt responses",
      "They let several handlers share one path, matched by Accept-Version header (semver) or Host header"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way constraints can discriminate between handlers on the same path using the version constraint (Accept-Version header) or host constraint (exact string or RegExp).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Why avoid regular-expression route parameters on hot paths?",
    "options": [
      "Regex matching is relatively expensive and can hurt router throughput",
      "They are unsupported in find-my-way",
      "They force callback-style handlers",
      "They disable schema validation"
    ],
    "correctIndex": 0,
    "explanation": "Parametric routes with a regex such as :id(^\\d+$) work, but the docs warn they are expensive. Prefer plain parameters plus validation when possible.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What does the server option exposeHeadRoutes (plural) do?",
    "options": [
      "Hides HEAD routes from the router",
      "Applies HEAD-twin generation to every GET route by default",
      "Adds a /head route",
      "Disables GET routes"
    ],
    "correctIndex": 1,
    "explanation": "exposeHeadRoutes is the instance-wide default; exposeHeadRoute on a single route overrides it. Routes are registered at boot, after which the router is effectively frozen.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "How can a plugin scope define its own 404 response?",
    "options": [
      "By throwing in a preHandler hook on every route",
      "With a wildcard route only",
      "With setNotFoundHandler() inside that encapsulated context",
      "404 responses cannot be customized"
    ],
    "correctIndex": 2,
    "explanation": "setNotFoundHandler() is encapsulated: contexts can install their own not-found handler for unmatched paths under their prefix, falling back to ancestors otherwise.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "What does the route-level logLevel option change?",
    "options": [
      "The global logger level for the whole process",
      "Only error logs",
      "Nothing; it is read by pino directly",
      "The log level used for that route's request logs (and plugin-level equivalents)"
    ],
    "correctIndex": 3,
    "explanation": "A route or plugin logLevel tunes verbosity for its requests without changing fastify.log globally. Invalid levels fail at registration with FST_ERR_ROUTE_LOG_LEVEL_INVALID.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "How are optional route parameters declared, e.g. /posts/:id?",
    "options": [
      "Add a trailing question mark: /posts/:id?",
      "Wrap it in brackets: /posts/[id]",
      "Mark it in the schema as optional",
      "It cannot be optional"
    ],
    "correctIndex": 0,
    "explanation": "A trailing ? on the parameter name makes it optional, so both /posts and /posts/1 match and the value is undefined when absent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which server factory options tune socket behavior?",
    "options": [
      "Only the port option",
      "connectionTimeout and keepAliveTimeout, passed to Fastify()",
      "Socket options must be set through routes",
      "There are no such options"
    ],
    "correctIndex": 1,
    "explanation": "Factory options such as connectionTimeout and keepAliveTimeout control the underlying HTTP server sockets. They sit alongside logger, bodyLimit, and router options on Fastify().",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What does caseSensitivity: false do in router options?",
    "options": [
      "Makes header names case-insensitive",
      "Lowercases all response bodies",
      "Makes route matching case-insensitive so /Users matches /users",
      "Disables schema validation"
    ],
    "correctIndex": 2,
    "explanation": "The router caseSensitivity option controls path matching. It defaults to true; setting false folds case when matching static segments.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "How do you add a non-standard HTTP method such as QUERY handling?",
    "options": [
      "route() already accepts any string",
      "Send sends it anyway",
      "Methods are fixed and cannot be extended",
      "Register it with fastify.addHttpMethod() before declaring routes using it"
    ],
    "correctIndex": 3,
    "explanation": "Fastify supports a fixed method set out of the box; custom verbs are enabled with addHttpMethod(). QUERY support in recent versions still requires a Content-Type header.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What happens when a handler returns undefined from an async function?",
    "options": [
      "undefined cannot be returned as a payload; Fastify treats it as an error case",
      "Fastify sends an empty 200 body",
      "It sends null",
      "It re-runs the handler"
    ],
    "correctIndex": 0,
    "explanation": "Promise resolution treats undefined specially: an async handler must return a value or use reply.send(). Returning undefined triggers Fastify's handling for missing payloads instead of a normal send.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What does await reply accomplish inside an async handler that sends later?",
    "options": [
      "Nothing; it is a no-op everywhere",
      "It tells Fastify to wait for the externally-sent reply instead of auto-sending the resolved value",
      "It closes the connection",
      "It forces a redirect"
    ],
    "correctIndex": 1,
    "explanation": "When a callback API will call reply.send() outside the promise chain, awaiting (or returning) reply prevents Fastify from sending the handler's resolved value first.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Given fastify.get('/users/:id', (req, reply) => reply.send({ id: req.params.id })) and GET /users/42, what is sent?",
    "options": [
      "{ \"id\": 42 } as a number",
      "{ \"id\": undefined }",
      "{ \"id\": \"42\" } as a string",
      "A 404 response"
    ],
    "correctIndex": 2,
    "explanation": "Path parameters are captured as strings. Without a params schema enabling coercion, req.params.id stays '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "A querystring schema declares excitement as type integer. GET /?excitement=3 runs the handler. What is request.query.excitement?",
    "options": [
      "The string '3'",
      "undefined, because query values stay strings",
      "An array ['3']",
      "The number 3, coerced by Ajv"
    ],
    "correctIndex": 3,
    "explanation": "Fastify's default Ajv options coerce values to schema types, so the querystring '3' becomes the number 3 before the handler runs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "A POST body schema requires 'name'. The client sends {}. What happens?",
    "options": [
      "Fastify replies 400 with a message like body should have required property 'name', and the handler never runs",
      "The handler runs with an empty body",
      "Fastify replies 500",
      "Fastify inserts a default empty name"
    ],
    "correctIndex": 0,
    "explanation": "Validation failure short-circuits with status 400 and error code FST_ERR_VALIDATION unless attachValidation is set. The handler is skipped entirely.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "A 200 response schema lists only id and name, but the handler returns { id: 1, name: 'Ada', passwordHash: 'x' }. What does the client receive?",
    "options": [
      "All three properties",
      "{ \"id\": 1, \"name\": \"Ada\" } only; passwordHash is stripped by fast-json-stringify",
      "A 500 serialization error",
      "passwordHash renamed for safety"
    ],
    "correctIndex": 1,
    "explanation": "Response schemas whitelist properties during serialization. Extra fields never reach the wire, which is why response schemas double as a leak-prevention tool.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "An async handler does: return reply.send({ a: 1 }) and also the promise resolves to the reply. A colleague adds a bare return { b: 2 } after reply.send(). What is sent?",
    "options": [
      "{ b: 2 }, the last return wins",
      "Both objects merged",
      "{ a: 1 }; the returned value takes precedence and a warning is logged about the discarded send",
      "An error is thrown"
    ],
    "correctIndex": 2,
    "explanation": "When both a return value and reply.send() compete, Fastify sends the returned value first-precedence and warns. Never mix the two styles in one async handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "An async handler schedules setImmediate(() => reply.send({ ok: true })) and returns nothing. What fix makes the delayed send reliable?",
    "options": [
      "Call reply.send() synchronously too",
      "Set a longer socket timeout",
      "Wrap reply.send in try/catch",
      "await reply (or return reply) inside the handler"
    ],
    "correctIndex": 3,
    "explanation": "The promise resolves immediately, so Fastify would auto-send the resolved (undefined) value. Awaiting or returning reply tells Fastify to wait for the external send.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Two route plugins registering GET /user are registered with prefixes /v1 and /v2. What happens at boot and at GET /v2/user?",
    "options": [
      "No conflict: /v1/user and /v2/user are distinct, and each serves its own handler",
      "Boot fails with a duplicate-route error",
      "Only the first plugin loads",
      "Both prefixes serve the /v1 handler"
    ],
    "correctIndex": 0,
    "explanation": "Prefixes are applied at route compilation time, so identical inner paths under different prefixes do not collide and performance is unaffected.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Route /example/* handles GET /example/a/b/c.txt. What is req.params['*']?",
    "options": [
      "'a'",
      "'a/b/c.txt'",
      "'c.txt'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The wildcard captures the whole remainder of the path including slashes, exposed under the '*' key of request.params.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Route /example/posts/:id? handles GET /example/posts. What is req.params.id?",
    "options": [
      "An empty string",
      "The string 'posts'",
      "undefined; the parameter is optional with the trailing ? syntax",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Both /example/posts and /example/posts/1 match; when the segment is absent the optional parameter is undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Route /files/:file(^\\d+).png handles GET /files/12345.png and GET /files/report.png. What happens?",
    "options": [
      "Both match; the regex is ignored",
      "Both 404",
      "The second matches with file 'report'",
      "The first matches with file '12345'; the second does not match this route"
    ],
    "correctIndex": 3,
    "explanation": "Regex parameters constrain matching to the pattern, so a non-numeric name falls through to 404 (or another route). The docs caution regex routes cost performance.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "A GET route uses exposeHeadRoute: true. What does a HEAD request to the same path return?",
    "options": [
      "Headers as the GET handler produced them, with no response body",
      "404, because HEAD is not registered",
      "The full body like GET",
      "A redirect to the GET route"
    ],
    "correctIndex": 0,
    "explanation": "The sibling HEAD route runs the same handler but Node suppresses the body for HEAD responses, returning only headers such as content-length.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "The server is created with ignoreTrailingSlash: true and a route /hello exists. What happens on GET /hello/?",
    "options": [
      "404",
      "It matches /hello and the handler runs",
      "It redirects with 301",
      "Boot throws"
    ],
    "correctIndex": 1,
    "explanation": "With ignoreTrailingSlash the router treats the trailing slash as optional, so both spellings reach the same handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Only a version-constrained route (constraints: { version: '1.2.0' }) exists for GET /. A request arrives without an Accept-Version header. What happens?",
    "options": [
      "The versioned handler runs anyway",
      "A 400 validation error",
      "404, because a versioned route requires the Accept-Version header; versioned routes are preferred when present",
      "The request is routed to the default error handler"
    ],
    "correctIndex": 2,
    "explanation": "Version constraints match on the Accept-Version header (semver). Without it, a solely versioned path returns 404; with '1.2.x' the 1.2.0 handler satisfies it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "A route has constraints: { host: /.*\\.fastify\\.example/ }. A request with Host: app.fastify.example arrives. What happens?",
    "options": [
      "No match; host constraints only accept exact strings",
      "Boot fails because constraints need strings",
      "It matches only with HTTPS",
      "It matches and the handler runs"
    ],
    "correctIndex": 3,
    "explanation": "Host constraint values may be strings or RegExps. The regexp matches any subdomain of fastify.example, so the request reaches the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "A querystring schema declares ids as type array with default []. GET /?ids=1&ids=2 runs the handler. What is request.query.ids?",
    "options": [
      "['1', '2']",
      "The string '1&ids=2'",
      "[1, 2] as numbers",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Repeated query keys become arrays, and Fastify's coerceTypes: 'array' setting shapes single values toward arrays per the schema. Elements stay strings without an items type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "A querystring schema property excitement has type integer and default 5. GET / runs the handler. What is request.query.excitement?",
    "options": [
      "undefined",
      "5, because useDefaults fills missing properties before the handler",
      "'5' as a string",
      "The handler throws"
    ],
    "correctIndex": 1,
    "explanation": "Fastify enables Ajv useDefaults, so declared defaults are applied during validation and visible in the handler. That is why echoing request.query shows the default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "A headers schema requires 'x-foo'. A request arrives without that header. What happens?",
    "options": [
      "The handler runs; headers are informational",
      "Fastify responds 401 automatically",
      "Fastify responds 400 before the handler",
      "The header is auto-created as empty"
    ],
    "correctIndex": 2,
    "explanation": "Header validation failures produce the same 400 validation response as body failures. The client message names the missing required header property.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "A body schema uses content: { 'application/json': { schema: {...} } } and a YAML parser is registered, but no YAML entry exists. A YAML request with an invalid body arrives. What happens?",
    "options": [
      "It is validated against the JSON schema and rejected",
      "Boot fails",
      "It is rejected with 415",
      "It is parsed but NOT validated, because no content-map entry matches application/yaml"
    ],
    "correctIndex": 3,
    "explanation": "Content-map validation is exact-match on the MIME essence. Types accepted by a parser but missing from the map skip validation, a documented trap when adding custom parsers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "After fastify.addSchema({ $id: 'commonSchema', type: 'object', properties: { hello: { type: 'string' } } }), a route uses body: { $ref: 'commonSchema#' }. A POST with { hello: 5 } arrives. What happens?",
    "options": [
      "400 validation error: hello must be a string",
      "The handler runs; $ref is ignored",
      "500 serialization error",
      "Boot throws FST_ERR_SCH_MISSING_ID"
    ],
    "correctIndex": 0,
    "explanation": "The $ref resolves to the shared schema, so Ajv validates hello as a string and rejects the number 5 with a 400 before the handler runs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Root adds schema $id 'one'; a child plugin adds $id 'two' and a grandchild adds $id 'three'. What does getSchemas() return inside the grandchild route?",
    "options": [
      "Only 'three'",
      "'one', 'two', and 'three' (its own scope plus inherited schemas)",
      "An empty object",
      "Only 'one'"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() is encapsulated and cumulative down the scope tree: the deepest context sees every ancestor schema plus its own.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "A route sets attachValidation: true and the body is invalid. Inside the handler, request.validationError.validationContext equals what?",
    "options": [
      "'handler'",
      "'schema'",
      "'body'",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "validationContext names the failing request part ('body', 'params', 'querystring', or 'headers'), and validation holds the raw Ajv result alongside the formatted message.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "schemaErrorFormatter returns new Error('bad input') for body errors. An invalid body arrives. What does the client see?",
    "options": [
      "The default Ajv message",
      "500 with 'bad input'",
      "An empty body",
      "400 with message 'bad input'"
    ],
    "correctIndex": 3,
    "explanation": "The formatter output becomes the error message inside the standard 400 validation payload, keeping statusCode and error fields intact.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Routes /en and /it share a handler that sends reply.routeOptions.config.output, with config { output: 'hello' } and { output: 'ciao' }. GET /it returns what?",
    "options": [
      "'ciao'",
      "'hello'",
      "undefined",
      "A 500 error"
    ],
    "correctIndex": 0,
    "explanation": "Per-route config objects travel with the matched route, so the shared handler echoes the matched route's own configuration value.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "A plugin registered with prefix /api sets a custom not-found handler sending { error: 'api missing' }. GET /api/nope returns what, and what about GET /nope?",
    "options": [
      "Both use the custom handler",
      "/api/nope uses the custom handler; /nope falls back to the default root 404",
      "Both use the default 404",
      "/api/nope 404s at boot"
    ],
    "correctIndex": 1,
    "explanation": "Not-found handlers are encapsulated by scope and prefix: the API context handles its unmatched paths, while paths outside it use the inherited default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "A route is registered with logLevel: 'warn'. During a request to it, the handler calls req.log.info('hi'). What appears in the logs?",
    "options": [
      "The info line, as usual",
      "The whole process stops logging",
      "Nothing for that info call; the route level filters it, while warn and above still log",
      "Boot fails with FST_ERR_ROUTE_LOG_LEVEL_INVALID"
    ],
    "correctIndex": 2,
    "explanation": "Route and plugin logLevel tune only that scope's request logs, overriding the default level there without changing the global fastify.log level.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Fastify({ exposeHeadRoutes: false }) has one GET /hello route and no HEAD route. What does HEAD /hello return?",
    "options": [
      "200 with headers and no body",
      "The GET body",
      "405 only",
      "404, because no HEAD sibling was generated"
    ],
    "correctIndex": 3,
    "explanation": "With exposeHeadRoutes off and no explicit HEAD route, find-my-way has no HEAD handler for the path, so the request falls to the not-found handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "The server uses caseSensitivity: false and defines GET /hello. GET /HELLO arrives. What happens?",
    "options": [
      "It matches /hello",
      "404",
      "301 redirect to lowercase",
      "Boot throws"
    ],
    "correctIndex": 0,
    "explanation": "Router case folding matches static segments case-insensitively, so /HELLO reaches the /hello handler. Params keep their original case.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "fastify.addHttpMethod('PROPFIND') runs before routes are declared, then a PROPFIND route with a body schema is registered. What is true?",
    "options": [
      "addHttpMethod must run after listen()",
      "PROPFIND becomes a matchable method, and body validation applies to it like POST/PUT/PATCH",
      "Custom methods silently become GET",
      "Schemas are rejected for custom methods"
    ],
    "correctIndex": 1,
    "explanation": "Registering the method up front lets find-my-way route it; the docs list PROPFIND among methods whose bodies are validated.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "fastify.post('/name::verb', handler) is registered. Which URL matches it?",
    "options": [
      "/postgres/verb",
      "/nameverb",
      "/name:verb",
      "/name::verb (two colons sent)"
    ],
    "correctIndex": 2,
    "explanation": "A double colon escapes to a literal single colon in the path, so /name::verb matches the URL /name:verb.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Route /download/:file receives GET /download/..%2fsecret.txt. What is req.params.file, and why does it matter?",
    "options": [
      "'..%2fsecret.txt' unchanged; safe for path.join",
      "'' empty",
      "A 400 is raised automatically",
      "'../secret.txt' after percent-decoding; joining it to a directory can escape the root, so validate containment"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way percent-decodes parameters before handlers see them, turning %2f into '/'. Params are untrusted input: never path.join them unsanitized; prefer @fastify/static.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Route /example/near/:lat-:lng/radius/:r handles /example/near/15N-30E/radius/20. What are the params?",
    "options": [
      "lat '15N', lng '30E', r '20'",
      "lat '15N-30E', lng undefined, r '20'",
      "lat '15N', lng '30E-radius', r undefined",
      "All values numeric"
    ],
    "correctIndex": 0,
    "explanation": "Multiple parameters in one segment split on the literal separator character (here '-'), and each named capture lands in request.params as a string.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "An async handler throws new Error('boom') with no custom error handler. What does the client receive?",
    "options": [
      "A hung connection",
      "500 JSON error via the default error handler (message hidden in production-style payloads)",
      "200 with an empty body",
      "The process exits"
    ],
    "correctIndex": 1,
    "explanation": "Thrown errors are routed to the error handler; the default handler maps unknown errors to 500 and logs the details server-side.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "A handler runs reply.code(201).send({ id: 7 }). What status and body does the client get?",
    "options": [
      "200 with { id: 7 }",
      "201 with an empty body",
      "201 with { id: 7 }",
      "204 overriding the payload"
    ],
    "correctIndex": 2,
    "explanation": "code() (alias status()) sets the status, and send() serializes the object as JSON. Chaining works because code() returns the reply.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "A handler sends reply.header('x-powered-by', 'fastify').send({ ok: true }). What can the client observe?",
    "options": [
      "Only the JSON body",
      "A request header on the next request",
      "A validation error",
      "An x-powered-by: fastify response header plus the JSON body"
    ],
    "correctIndex": 3,
    "explanation": "reply.header() sets response headers before send. Fastify manages content-type and content-length itself when you send an object.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "A handler echoes req.query for GET /search?q=fastify&tag=a&tag=b (no schema). What does it echo?",
    "options": [
      "{ q: 'fastify', tag: ['a', 'b'] }",
      "{ q: 'fastify', tag: 'a' }",
      "{ q: 'fastify', tag: 'a&tag=b' }",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Without a schema, query parsing follows Node querystring semantics: repeated keys collect into arrays and all values remain strings.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "schemas-and-validation"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "A route sets bodyLimit: 16 and receives a 100-byte JSON body. What happens?",
    "options": [
      "The handler runs with a truncated body",
      "The JSON parser rejects it with 413 Payload Too Large before the handler",
      "Fastify reads it anyway",
      "Boot throws"
    ],
    "correctIndex": 1,
    "explanation": "Route-level bodyLimit caps parser input; exceeding it yields a 413 error from the content-type parser. The server default is 1048576 bytes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Response schemas define '2xx' with properties { value } and 201 with { id }. A handler replies 201 { id: 1, value: 'v' }. What is sent?",
    "options": [
      "{ value: 'v' } from the 2xx schema",
      "Both properties",
      "{ id: 1 } from the specific 201 schema",
      "A serialization error"
    ],
    "correctIndex": 2,
    "explanation": "Specific status-code keys beat range keys like '2xx'. Only the 201 contract is serialized, so value is dropped even though it satisfies the range shape.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Response schema has default: { properties: { error: { type: 'boolean', default: true } } }. A handler sends code 418 with { teapot: true }. What does the client see?",
    "options": [
      "{ teapot: true }",
      "418 with empty body",
      "500",
      "An error-shaped payload per the default schema (error field applied)"
    ],
    "correctIndex": 3,
    "explanation": "The 'default' response schema catches codes without a specific entry, applying its contract (including defaults) to error responses too.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "error-handling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "setSerializerCompiler is replaced with data => JSON.stringify(data). A handler returns { id: 1, secret: 's' } under a response schema listing only id. What is sent now?",
    "options": [
      "{ \"id\": 1, \"secret\": \"s\" } because the custom serializer ignores the schema whitelist",
      "Still only { id: 1 }",
      "Nothing; custom compilers break sending",
      "A boot-time error"
    ],
    "correctIndex": 0,
    "explanation": "Replacing the serializer compiler swaps fast-json-stringify for your function globally (or per route), so schema-based stripping no longer happens. That is a deliberate, leaky trade-off.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "You install a Joi-based validatorCompiler. Per the docs, on validation failure the returned function must do what?",
    "options": [
      "Throw the Joi error",
      "Return { error } (and { value } on success), never throw, so async hooks cannot crash on unhandled rejections",
      "Call reply.send() itself",
      "Return false"
    ],
    "correctIndex": 1,
    "explanation": "Sync custom validators follow the { value, error } convention inside try/catch. Throwing from them combined with async preValidation hooks causes unhandled rejections.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "async-handlers"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "fastify.route({ method: ['GET', 'POST'], url: '/items', handler }) is registered. Which requests reach the handler?",
    "options": [
      "Only GET",
      "All methods like fastify.all()",
      "GET and POST; DELETE falls through to not-found",
      "Only POST"
    ],
    "correctIndex": 2,
    "explanation": "An array method binds the same handler to each listed verb. Unlisted verbs do not match this route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "fastify.all('/ping', handler) is registered, then PATCH /ping arrives. What happens?",
    "options": [
      "404",
      "405 Method Not Allowed",
      "Only OPTIONS is answered automatically",
      "The handler runs; all() covers every supported method including PATCH"
    ],
    "correctIndex": 3,
    "explanation": "all() registers the handler for the full supported method set, so PATCH reaches it just like GET or POST.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "fastify.get('/', { handler }, handler2) is called, specifying the handler twice. What happens?",
    "options": [
      "Fastify throws a duplicate handler error at registration",
      "handler2 wins silently",
      "Both handlers run in sequence",
      "The server fails to boot with a routing error only on first request"
    ],
    "correctIndex": 0,
    "explanation": "Supplying a handler in both the options object and the shorthand third argument is rejected immediately with a duplicate-handler error.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "A plugin decorates fastify.decorate('answer', 42). A route handler written as an arrow function tries to read this.answer. What is the outcome?",
    "options": [
      "42, because this is the instance",
      "undefined/error, because arrow functions keep lexical this instead of the instance binding",
      "The decorator value from the parent scope",
      "Boot still succeeds and logs once"
    ],
    "correctIndex": 1,
    "explanation": "Fastify binds this to the instance for function handlers; arrows ignore that binding. Prefer parameters or function handlers when using this.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Plugin A (registered first) decorates fastify.mongo. Plugin B (registered second, not encapsulated away) uses fastify.mongo in its routes. Plugin C was registered before A and also tries fastify.mongo. What differs?",
    "options": [
      "Both B and C work identically",
      "Neither works without fastify-plugin",
      "B works because plugins load sequentially in order; C fails because A has not loaded yet when C runs",
      "C works, B fails"
    ],
    "correctIndex": 2,
    "explanation": "Sequential loading in registration order is what makes register(dbPlugin) then register(routesUsingDb) the canonical pattern. Earlier plugins cannot see later decorations.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "After await fastify.register(plugin), code decorates the parent instance with 'late'. The plugin already loaded. Where is 'late' visible?",
    "options": [
      "Inside the plugin's scope too, because objects are shared",
      "Nowhere; decorate throws after await",
      "Only inside routes registered later inside the plugin",
      "Only in the parent/sibling scopes after that point; the loaded plugin's encapsulated context does not retroactively gain it"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting register finalizes encapsulation: later mutations to the parent are not reflected inside the already-loaded plugin context.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "A plugin with prefix '/api' and route option prefixTrailingSlash: 'no-slash' registers GET /. Which URL matches?",
    "options": [
      "/api without trailing slash",
      "/api/ only",
      "Both /api and /api/",
      "Neither"
    ],
    "correctIndex": 0,
    "explanation": "prefixTrailingSlash: 'no-slash' registers only the bare prefix for the '/' route, overriding the default 'both' behavior of matching /api and /api/.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "A query schema is written in shorthand: querystring: { properties: { name: { type: 'string' } } } versus full form with required. GET /?name=ada passes. What is true?",
    "options": [
      "Shorthand form is invalid and throws at boot",
      "Both forms compile; the shorthand simply lists parameter schemas under properties",
      "Only full form allows type coercion",
      "required works only in shorthand"
    ],
    "correctIndex": 1,
    "explanation": "Fastify accepts abbreviated querystring/params schemas that list parameters at the top level or under properties; the full object-schema form adds required and other keywords.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "A params schema declares id: { type: 'integer' }. GET /users/42 reaches the handler. What is req.params.id?",
    "options": [
      "'42'",
      "undefined",
      "42 (number), coerced during validation",
      "An array ['42']"
    ],
    "correctIndex": 2,
    "explanation": "Ajv coercion converts the string '42' to the integer 42 because the schema declares it, mirroring the documented params example. Without a schema it stays a string.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "fastify.register(plugin, (parent) => parent.settings) is used, where an earlier fastify-plugin wrapped plugin decorated settings = { hello: 'world' }. What options does plugin receive?",
    "options": [
      "{} empty object",
      "The whole Fastify instance",
      "Plugin loading fails",
      "{ hello: 'world' }, evaluated from the parent instance at registration time"
    ],
    "correctIndex": 3,
    "explanation": "register accepts an options function receiving the latest external instance, letting a plugin consume decorations from preceding plugins according to registration order.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "What is the correct request lifecycle order in Fastify?",
    "options": [
      "Routing, onRequest, preParsing, Parsing, preValidation, Validation, preHandler, handler, preSerialization, onSend, onResponse",
      "onRequest, Routing, Validation, preParsing, handler, onSend",
      "preHandler, preParsing, onRequest, handler, onResponse, onSend",
      "Routing, preHandler, Validation, preValidation, handler, onRequest"
    ],
    "correctIndex": 0,
    "explanation": "After routing and the instance logger, hooks run onRequest, preParsing, parsing, preValidation, schema validation, preHandler, the handler, preSerialization, onSend, and finally onResponse after the response is sent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "What is request.body inside an onRequest hook?",
    "options": [
      "The parsed JSON body",
      "Always undefined, because parsing has not happened yet",
      "A raw Buffer of the payload",
      "The querystring object"
    ],
    "correctIndex": 1,
    "explanation": "onRequest runs before preParsing and parsing, so request.body is undefined there. Read headers or raw streams instead; parsed body exists from preValidation onward.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What may a preParsing hook return or pass to its callback?",
    "options": [
      "A plain object body",
      "A reply object",
      "A replacement payload stream, which must be a stream",
      "undefined to skip parsing"
    ],
    "correctIndex": 2,
    "explanation": "preParsing receives the payload stream and may replace it with another stream (for example a decompressor). The docs advise setting receivedEncodedLength so content-length checks stay correct.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Where does schema validation sit relative to the preValidation hook?",
    "options": [
      "Validation runs before preValidation",
      "Validation and preValidation are the same phase",
      "preValidation only runs when validation fails",
      "preValidation runs before the Validation phase, so it can mutate the body to satisfy the schema"
    ],
    "correctIndex": 3,
    "explanation": "The lifecycle diagram places preValidation before Validation. That is why a preValidation hook can enrich request.body (for example injecting a generated key) and have validation pass.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Why is preHandler the documented place for route-level authentication that needs validated input?",
    "options": [
      "It runs after validation, so handlers and later hooks can trust params, query, and body shapes",
      "It runs before parsing, so bodies are cheap",
      "It is the only hook that can send replies",
      "It replaces the error handler"
    ],
    "correctIndex": 0,
    "explanation": "preHandler executes after schema validation, making it a safe spot for auth checks that depend on well-formed input. preValidation suits earlier needs such as injecting fields before validation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "When is the preSerialization hook skipped?",
    "options": [
      "Never; it always runs",
      "When the payload is a string, Buffer, stream, or null",
      "Only in async handlers",
      "Only for error responses"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization transforms object payloads before serialization. String, Buffer, stream, and null payloads bypass it because they are sent largely as-is.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What payload types may an onSend hook substitute?",
    "options": [
      "Only plain objects",
      "Any function",
      "String, Buffer, stream, ReadableStream, Response, or null",
      "Only objects and arrays"
    ],
    "correctIndex": 2,
    "explanation": "onSend sees the serialized payload and may replace it with a string, Buffer, stream, or null to send an empty body. Returning null omits the content-length header, unlike an empty string.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What can an onResponse hook still do after the response is sent?",
    "options": [
      "Send a second response",
      "Restart the handler",
      "Change the status code",
      "Emit metrics or logs; it can no longer send data to the client"
    ],
    "correctIndex": 3,
    "explanation": "onResponse fires after the outgoing response completes, so it suits statistics and external reporting. The socket response is finished; reply.send() there is too late.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "When does the onError hook run, and what should it avoid?",
    "options": [
      "Before the custom error handler; it is for logging, should not modify the error, and calling reply.send() there throws",
      "After setErrorHandler responds; it may rewrite the response",
      "Only at server boot",
      "It replaces setErrorHandler entirely"
    ],
    "correctIndex": 0,
    "explanation": "onError observes errors before setErrorHandler formats them. The docs warn not to use it to change the error and note reply.send() inside it throws an exception.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What is true of the onTimeout hook?",
    "options": [
      "You can still send a response in it",
      "It fires when a request times out and the socket has hung up, so no data can be sent to the client",
      "It replaces connectionTimeout",
      "It runs before onRequest"
    ],
    "correctIndex": 1,
    "explanation": "onTimeout is a monitoring hook for socket-level timeouts (connectionTimeout). By the time it runs the connection is gone, so it cannot rescue the response.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What does the onRequestAbort hook signal, with what caveat?",
    "options": [
      "A completed request; always reliable",
      "A server shutdown; always reliable",
      "The client closed the connection before processing finished; detection is not completely reliable",
      "A validation failure"
    ],
    "correctIndex": 2,
    "explanation": "onRequestAbort reports likely client disconnects mid-processing. Fastify documents that client-abort detection is imperfect, so treat it as a hint for cleanup, not a guarantee.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "In what position do route-level hooks run within their category?",
    "options": [
      "Always first",
      "Interleaved randomly",
      "They replace shared hooks",
      "Always last, after shared (instance/plugin) hooks of the same type"
    ],
    "correctIndex": 3,
    "explanation": "Hooks declared on the route options are appended after the shared hooks for that phase. A route-level preHandler therefore runs after global and encapsulated preHandler hooks.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "How does encapsulation affect hooks?",
    "options": [
      "All hooks except onClose are encapsulated; a hook applies to its context and descendants, and parent hooks inherit downward",
      "Hooks are never encapsulated",
      "Parent hooks never run inside child contexts",
      "Hooks only apply to the root instance"
    ],
    "correctIndex": 0,
    "explanation": "addHook() inside a plugin scope affects routes in that scope and nested scopes. onClose is the exception: it is global, with child-plugin hooks running before parents.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Which set are application (not request) hooks?",
    "options": [
      "onRequest, preHandler, onSend",
      "onReady, onListen, onClose, preClose, onRoute, onRegister",
      "preSerialization, onError, onTimeout",
      "preParsing, onResponse, onRequestAbort"
    ],
    "correctIndex": 1,
    "explanation": "Application hooks fire around boot, routing, and shutdown rather than individual requests: onReady, onListen, onClose, preClose, onRoute, and onRegister.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What restriction applies inside onReady hooks?",
    "options": [
      "They may not be async",
      "They run after the first request",
      "They run serially before listening and cannot change routes or add new hooks",
      "They receive request and reply"
    ],
    "correctIndex": 2,
    "explanation": "onReady hooks complete serially before the server accepts connections and must not mutate routing. Warming a cache there is the canonical use.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "When does the onListen hook NOT run?",
    "options": [
      "During normal listen()",
      "Only inside plugins",
      "It always runs at boot",
      "When the server is started via inject() or ready() instead of listen()"
    ],
    "correctIndex": 3,
    "explanation": "onListen hooks fire when the socket starts listening. inject() and ready() never open that socket, so the hooks are skipped.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "What state is the server in when onClose hooks execute during close()?",
    "options": [
      "Already stopped listening, in-flight requests drained, connections closed; safe to release database pools",
      "Still accepting new requests",
      "Not yet booted",
      "Waiting for the first request"
    ],
    "correctIndex": 0,
    "explanation": "close() stops listening and drains connections before onClose hooks run (child plugins first). That makes onClose the safe place to close pools and files.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "How does preClose differ from onClose?",
    "options": [
      "preClose is identical but earlier in registration order",
      "preClose runs while the server has not fully stopped and in-flight work continues; it is for terminating state such as open WebSockets that would block close",
      "preClose only runs on errors",
      "preClose replaces close()"
    ],
    "correctIndex": 1,
    "explanation": "preClose fires while the server is closing but still up (new requests may get 503). Plugins use it to forcibly end sockets or SSE streams so server.close() can complete.",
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
    "question": "What does an onRoute hook receive?",
    "options": [
      "request and reply",
      "The Fastify instance only",
      "A routeOptions object with method, url (including prefix), routePath (without prefix), schema, and more; it can mutate options such as appending preSerialization hooks",
      "A done callback for async work"
    ],
    "correctIndex": 2,
    "explanation": "onRoute is synchronous and encapsulated, firing as each route registers. Plugin authors use it to introspect or augment route options, for example appending a serialization hook.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "When does onRegister fire, and when does it not?",
    "options": [
      "After all plugins load; always",
      "On every request",
      "Only at close()",
      "Before a new encapsulation context's code runs; it is not called for fastify-plugin-wrapped plugins because no new context forms"
    ],
    "correctIndex": 3,
    "explanation": "onRegister observes new contexts (instance and options) so plugins can prepare scoped state, for example slicing a shared array per context. fastify-plugin skips it since encapsulation is bypassed.",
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
    "question": "How do you answer a request early from a hook?",
    "options": [
      "Call reply.send() and stop the chain (omit done for callbacks; for async hooks send before returning, or return reply for delayed sends)",
      "Throw a special silent error",
      "Set a header and continue",
      "Call the handler manually"
    ],
    "correctIndex": 0,
    "explanation": "Replying from a hook ends the lifecycle: callback hooks reply without calling done, async hooks must send before resolving, and delayed sends must return reply to avoid double execution.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What goes wrong if a hook mixes a done callback with async/returning a promise?",
    "options": [
      "Nothing; both are honored",
      "The hook chain can execute handlers twice due to duplicate invocation",
      "The hook is ignored",
      "Boot fails"
    ],
    "correctIndex": 1,
    "explanation": "Async hooks have no done parameter. Invoking done anyway (or returning a promise from a callback-style hook) confuses the lifecycle and can run the rest of the chain twice.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "How should a hook fail a request with a chosen status code?",
    "options": [
      "Return a status number",
      "Call reply.code(n) and continue normally",
      "Throw (async) or pass the error to done(); call reply.code(n) first for a custom code",
      "Log and return null"
    ],
    "correctIndex": 2,
    "explanation": "Hook errors flow to the error handler automatically. Setting reply.code(400) before done(new Error(...)) makes the error handler use 400 instead of the default 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "What is the documented pattern for a hook to pass processed data (such as the authenticated user) to handlers?",
    "options": [
      "Mutate request.body",
      "Store it in a response header",
      "Return it from the hook",
      "Attach a new custom property such as request.authenticatedUser in a hook, keeping core properties untouched (and declare it in TypeScript module augmentation)"
    ],
    "correctIndex": 3,
    "explanation": "Hooks commonly inject new properties onto the request object for downstream handlers. The docs caution against mutating core properties and show the matching TypeScript interface augmentation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "typescript"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "How does Fastify encapsulation model plugin contexts?",
    "options": [
      "register() creates a child context inheriting from its parent (a DAG); decorations flow to descendants only",
      "Every plugin shares one global instance",
      "Plugins run in isolated processes",
      "Encapsulation only affects routes, not decorations"
    ],
    "correctIndex": 0,
    "explanation": "Each register() creates an encapsulated child instance that inherits decorations, hooks, and schemas from ancestors. Changes in a child never leak to parents or siblings.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "If a plugin decorates fastify.cache inside its scope, which code can access fastify.cache?",
    "options": [
      "The parent instance and all siblings",
      "Only that plugin's context and its descendants",
      "Every route in the application",
      "No one; decorations are private to the plugin function"
    ],
    "correctIndex": 1,
    "explanation": "Decorations are visible downward through the encapsulation tree. Parents and siblings cannot see a child's decorations unless the plugin uses fastify-plugin to break encapsulation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "A parent decorates an array; a child plugin pushes into it. What does the parent observe?",
    "options": [
      "An isolated copy; pushes are invisible",
      "A boot error",
      "The same array reference; mutations are visible to the parent unless the context slices/copies it (e.g. in onRegister)",
      "Only strings are shared"
    ],
    "correctIndex": 2,
    "explanation": "Inheritance shares object references across contexts. The docs show an onRegister hook slicing the array per context to get true per-context isolation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What metadata can fastify-plugin carry (name, dependencies, version range), and why?",
    "options": [
      "Nothing; it only sets skip-override",
      "Route prefixes for its routes",
      "A database connection string",
      "A plugin name plus declared dependencies and a supported Fastify version range, validated at load time"
    ],
    "correctIndex": 3,
    "explanation": "Wrapping with fastify-plugin lets a plugin declare its name, the names it depends on, and compatible Fastify semver ranges. Missing dependencies fail fast at boot instead of at first request.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What is the manual (discouraged) equivalent of fastify-plugin?",
    "options": [
      "plugin[Symbol.for('skip-override')] = true before export",
      "fastify.skipEncapsulation = true",
      "Wrapping routes in a plugin",
      "Setting fp = true on options"
    ],
    "correctIndex": 0,
    "explanation": "Setting Symbol.for('skip-override') on the plugin function tells Fastify to skip creating a new context. The docs recommend fastify-plugin because it also handles version compatibility and future changes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "How are plugin dependencies declared and enforced?",
    "options": [
      "Via require() order only",
      "A fastify-plugin-wrapped plugin lists dependency names; load fails if a named plugin has not been registered",
      "Dependencies are documentation only",
      "Via route schemas"
    ],
    "correctIndex": 1,
    "explanation": "Named plugins form a dependency graph: a plugin depending on 'db' must load after a plugin registered with that name, otherwise boot errors instead of failing obscurely later.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "What is the primary purpose of fastify.decorate()?",
    "options": [
      "To add routes",
      "To style JSON output",
      "To attach reusable values or services (such as a database client) to encapsulated instances for handlers and plugins to share",
      "To replace schema validation"
    ],
    "correctIndex": 2,
    "explanation": "decorate() turns services and utilities into instance properties available wherever in scope they are needed, avoiding repeated requires or global singletons.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What happens when decorate() reuses an existing property name in the same scope?",
    "options": [
      "It silently overwrites",
      "It shadows only in children",
      "It registers a route instead",
      "Fastify throws FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate decorations are errors, guarding against accidental collisions between plugins. Check with hasDecorator() first if idempotency matters.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What do hasDecorator(name) and getDecorator(name) report?",
    "options": [
      "Whether a decoration exists (including inherited ones) and its current value in this context",
      "Only own-scope decorations",
      "Route schemas",
      "Hook counts"
    ],
    "correctIndex": 0,
    "explanation": "hasDecorator reflects the encapsulated view: inherited decorations count as present. getDecorator returns the value visible from the calling context.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does decorateReply() add, and where is it usable?",
    "options": [
      "A new HTTP method",
      "A method/property on every reply object within the decorator's scope (and descendants)",
      "A request header",
      "A global helper on Object.prototype"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply extends the reply prototype for the scope, for example reply.ok(payload) sending a standard envelope. Encapsulation limits visibility like other decorators.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What does decorateRequest() add, and what is a typical use?",
    "options": [
      "A reply helper",
      "Socket options",
      "Properties on request objects in scope, for example a user field populated by an auth preHandler hook",
      "A schema compiler"
    ],
    "correctIndex": 2,
    "explanation": "decorateRequest predeclares request properties so handlers can rely on them existing (typically set by hooks). Both request and reply decorators obey encapsulation.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "How does a getter-based decoration behave?",
    "options": [
      "It is evaluated once at decorate time",
      "It can never be read",
      "It converts to a route",
      "The getter runs on each access with the instance as this, so it reflects current decorated state rather than a stale capture"
    ],
    "correctIndex": 3,
    "explanation": "Passing { getter() { ... } } defines a property whose getter computes on access, bound to the instance. Dependencies between decorations are commonly expressed this way.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Why encapsulate a reply decorator inside a plugin instead of decorating at root?",
    "options": [
      "Root decorations are visible everywhere; scoping limits the helper (and its name) to the routes that should use it and avoids collisions",
      "Reply decorators cannot be used at root",
      "Encapsulation makes replies faster",
      "Root reply decorations break inject()"
    ],
    "correctIndex": 0,
    "explanation": "Scoping reply/request decorations keeps plugin APIs local. A helper named reply.sendData registered broadly risks colliding with sibling plugins' expectations.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "What logger does Fastify use when logger: true is passed?",
    "options": [
      "console.log with pretty printing",
      "A built-in pino instance emitting structured JSON log lines",
      "Winston by default",
      "Node's util.debuglog"
    ],
    "correctIndex": 1,
    "explanation": "Fastify bundles pino as its logger; logger: true enables one at the default level. Pass an options object to configure level, serializers, redaction, or transports.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Where is the per-request child logger created, and what binding does it carry?",
    "options": [
      "In onResponse, bound to the status code",
      "In the handler, only if the user calls it",
      "During the Instance Logger lifecycle phase, bound with the request id (and level/serializers for the route)",
      "At boot, shared by all requests"
    ],
    "correctIndex": 2,
    "explanation": "Fastify creates request.log as a pino child early in the lifecycle with the request id binding, so every log line in hooks and handlers correlates to that request.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "How can request ids be controlled from the factory?",
    "options": [
      "They cannot; ids are random UUIDs only",
      "By decorating request.id",
      "Via a route schema",
      "requestIdHeader names an incoming header to reuse as the id, and genReqId(request) can generate custom ids"
    ],
    "correctIndex": 3,
    "explanation": "requestIdHeader (for example 'request-id') adopts a client-supplied id, while genReqId lets you mint ids (counters, tracing ids) deterministically. Both appear in logs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What does disableRequestLogging: true suppress?",
    "options": [
      "The automatic incoming-request/completed request log lines, while manual req.log calls still work",
      "All log output including errors",
      "Only error logs",
      "The logger entirely"
    ],
    "correctIndex": 0,
    "explanation": "disableRequestLogging turns off Fastify's built-in per-request lines (useful at high traffic or when onResponse does custom metrics). Application logs through req.log continue normally.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "How do you keep authorization headers out of logs?",
    "options": [
      "By setting logLevel: 'silent'",
      "With pino redact paths in logger options, e.g. redact: ['req.headers.authorization']",
      "By deleting headers in a schema",
      "Redaction is impossible"
    ],
    "correctIndex": 1,
    "explanation": "Logger options accept pino redact paths; the serializer output then shows '[Redacted]'. Redact tokens and secrets before serializing request objects.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What do pino serializers customize in Fastify logging?",
    "options": [
      "HTTP status codes",
      "Route matching",
      "How objects like req, res, and err are rendered into each log line",
      "Schema compilation"
    ],
    "correctIndex": 2,
    "explanation": "Serializers shape the req/res/err fields Fastify logs by default. Custom serializers can trim headers or include only chosen fields to control volume and sensitivity.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "How do you pretty-print logs in development with Fastify?",
    "options": [
      "It is built into production defaults",
      "Set NODE_ENV=pretty",
      "Use console.log instead of req.log",
      "Pass pino transport options such as logger: { transport: { target: 'pino-pretty' } } in development only"
    ],
    "correctIndex": 3,
    "explanation": "Because Fastify's logger is pino, its options flow through, including transports. Pretty transports cost throughput, so production deployments ship raw JSON to a collector.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which body parsers does Fastify provide out of the box?",
    "options": [
      "application/json and text/plain natively; other types need a custom parser or return 415",
      "JSON, XML, YAML, and form bodies all built in",
      "Only JSON",
      "No parsers; handlers read request.raw"
    ],
    "correctIndex": 0,
    "explanation": "Core Fastify parses application/json (optimized) and text/plain (string). Anything else, such as XML or form bodies, needs addContentTypeParser or a plugin, otherwise requests fail with 415.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "How is a custom content-type parser registered?",
    "options": [
      "fastify.setBodyParser(type, fn)",
      "fastify.addContentTypeParser(type, [options], parserFn) where parserFn is callback or async (req, payload)",
      "By decorating request.body",
      "Through a route schema content key alone"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser wires a content type to a parser function. Options such as parseAs ('string' | 'buffer') and bodyLimit control how the payload reaches your function.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "When should a custom parser use parseAs: 'buffer'?",
    "options": [
      "For JSON bodies",
      "Never; buffers are unsupported",
      "When the handler needs raw bytes, e.g. binary uploads, signatures, or octet-stream payloads",
      "Only for text/plain"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' hands your parser a Buffer of the full payload for checksums, decompression, or binary formats. parseAs: 'string' suits text formats you then decode yourself.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What does the bodyLimit option on addContentTypeParser (or a route/server) enforce?",
    "options": [
      "Response size",
      "Querystring length",
      "Log retention",
      "The maximum payload bytes the parser will accept; larger bodies are rejected (413)"
    ],
    "correctIndex": 3,
    "explanation": "Each parser gets a byte cap (defaulting to the server bodyLimit). preParsing replacement streams are also checked against it using the receivedEncodedLength accounting.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What happens if you addContentTypeParser for an already-registered type such as application/json?",
    "options": [
      "It throws; remove the existing parser first with removeContentTypeParser() if you truly need to replace it",
      "It silently replaces the parser",
      "Schemas stop working",
      "The route must declare it too"
    ],
    "correctIndex": 0,
    "explanation": "Duplicate parser registration raises FST_ERR_CTP_ALREADY_PRESENT. Replacing a built-in means removing it explicitly, then adding your own.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What does trustProxy: true change on Fastify()?",
    "options": [
      "Enables HTTPS automatically",
      "Makes request.ip (and protocol) honor X-Forwarded-* headers from proxies",
      "Trusts all certificates",
      "Disables header validation"
    ],
    "correctIndex": 1,
    "explanation": "Behind a proxy, trustProxy makes Fastify derive request.ip from forwarding headers instead of the socket address. Only enable it when a trusted proxy sets those headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "For a valid POST, hooks push labels into an array: onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse. What order does the array end in?",
    "options": [
      "preParsing, onRequest, preHandler, preValidation, handler, onSend, preSerialization, onResponse",
      "onRequest, preHandler, preValidation, preParsing, handler, onResponse, onSend, preSerialization",
      "onRequest, preParsing, preValidation, preHandler, handler, preSerialization, onSend, onResponse",
      "handler first, hooks after"
    ],
    "correctIndex": 2,
    "explanation": "That is the lifecycle order with schema validation (no hook label) between preValidation and preHandler. onResponse runs last, after the response has been sent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "A POST has an invalid body (missing required field). Which handlers/hooks run before the 400 response?",
    "options": [
      "handler and preHandler run, then validation inside the handler",
      "Nothing runs; validation is first",
      "Only onResponse runs",
      "onRequest, preParsing, and preValidation run; Validation fails, so preHandler and the handler never run"
    ],
    "correctIndex": 3,
    "explanation": "Validation sits between preValidation and preHandler in the lifecycle. A failure short-circuits to the error handler with 400 before preHandler or the user handler executes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "An onRequest callback hook calls reply.code(401).send({ error: 'no' }) and never calls done(). What happens to the remaining hooks and handler?",
    "options": [
      "The chain stops; the 401 is the response and parsing/preHandler/handler never run",
      "They run anyway and reply.send throws",
      "Fastify waits forever",
      "The handler runs with an empty body"
    ],
    "correctIndex": 0,
    "explanation": "Replying from a callback hook without invoking done stops the lifecycle. Authentication guards in onRequest use exactly this pattern to reject cheaply before parsing.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "An async preHandler schedules setTimeout(() => reply.send({ from: 'hook' }), 10) and returns nothing. What goes wrong, and what is the fix?",
    "options": [
      "Nothing; delayed sends always work",
      "Execution continues into the handler and may double-send (FST_ERR_REP_ALREADY_SENT); fix by returning reply from the hook",
      "The hook must become a route",
      "Set reply.code before the timeout"
    ],
    "correctIndex": 1,
    "explanation": "The async hook resolves immediately, so the lifecycle proceeds. Returning reply signals Fastify to wait for a send that happens outside the promise chain.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "A body schema requires importantKey. A preValidation hook sets request.body = { ...request.body, importantKey: 'generated' }. The client omitted importantKey. What happens?",
    "options": [
      "400, because validation already ran",
      "500, because bodies are immutable",
      "Validation passes, because preValidation runs before the Validation phase",
      "The hook throws FST_ERR_HOOK_INVALID_HANDLER"
    ],
    "correctIndex": 2,
    "explanation": "preValidation can legally enrich the parsed body before Ajv checks it. Doing the same enrichment in preHandler would be too late: validation would already have failed with 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "A preParsing hook decompresses gzip: return zlib.createGunzip() fed by the payload stream, and sets receivedEncodedLength. What does the JSON parser then receive?",
    "options": [
      "The compressed bytes unchanged",
      "An object the hook built",
      "Nothing; returning a stream skips parsing and 415s",
      "The decompressed stream, which the content-type parser consumes as the body"
    ],
    "correctIndex": 3,
    "explanation": "preParsing replaces the payload stream before parsing. Decompression, decryption, and similar stream transforms belong here, with receivedEncodedLength kept in sync for size checks.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "An async preSerialization hook returns { wrapped: payload }. The handler sends { id: 1 } with no response schema. What JSON does the client receive?",
    "options": [
      "{ wrapped: { id: 1 } }",
      "{ id: 1 }",
      "An error, hooks cannot change payloads",
      "{ wrapped: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization may replace the payload before serialization. Wrapping envelopes and scrubbing fields happen here, provided a response schema (if any) agrees with the new shape.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "The same wrapping preSerialization hook exists, but a handler does reply.send('plain text'). What does the client receive?",
    "options": [
      "{ wrapped: 'plain text' }",
      "'plain text' unchanged; preSerialization is not called for string payloads",
      "A 500 error",
      "JSON-quoted '\"plain text\"' always"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization is skipped for strings, Buffers, streams, and null. Use onSend instead when you must transform already-serialized string payloads.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "An onSend hook returns payload.replace('cat', 'dog') for a text response 'the cat sat'. What body is sent?",
    "options": [
      "'the cat sat' unchanged",
      "An error: onSend cannot return strings",
      "'the dog sat'",
      "The JSON object form"
    ],
    "correctIndex": 2,
    "explanation": "onSend receives the serialized string for text payloads and may return a replacement string. This makes onSend the right phase for last-mile text transforms and compression markers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "An onSend hook sets reply.code(304) and returns null as the new payload. What does the client observe?",
    "options": [
      "304 with the original body",
      "200 with 'null' text",
      "A hook error",
      "304 with an empty body and no content-length header set from the payload"
    ],
    "correctIndex": 3,
    "explanation": "Returning null clears the payload; Fastify then omits content-length (unlike returning '' which sets content-length: 0). Combined with code 304 this is the documented conditional-response pattern.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "An onResponse hook tries reply.send({ late: true }) to add metrics to the body. What happens?",
    "options": [
      "Nothing is sent; the response already went out, so later sends are ignored/throw already-sent errors",
      "The body gains a late field",
      "The client receives a second response",
      "Fastify buffers until onResponse finishes"
    ],
    "correctIndex": 0,
    "explanation": "onResponse runs after sending; it is for side effects such as metrics emission. Mutating the response there is impossible by design.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Both an onError hook (logging only) and a custom setErrorHandler exist. A handler throws a 400-coded error. What runs, in what order?",
    "options": [
      "setErrorHandler first, then onError",
      "onError logs first, then setErrorHandler produces the response",
      "Only onError runs",
      "Neither; the default handler always wins"
    ],
    "correctIndex": 1,
    "explanation": "onError is an observability hook executed before the (custom) error handler. Because it must not send or mutate, the error handler remains solely responsible for the response.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "An onError hook calls reply.send({ handled: true }) intending to answer the error itself. What does Fastify do?",
    "options": [
      "It sends { handled: true } and skips the error handler",
      "It logs a warning and continues",
      "It throws an exception; onError is not for sending responses (use setErrorHandler instead)",
      "It converts the send into the error response"
    ],
    "correctIndex": 2,
    "explanation": "The docs state calling reply.send inside onError throws. Error formatting belongs in setErrorHandler (or a route errorHandler), with onError reserved for logging.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "A preHandler does reply.code(403); done(new Error('forbidden zone')). What status does the client get?",
    "options": [
      "500, the default for thrown errors",
      "401 automatically",
      "200 with an empty body",
      "403, because reply.code set before done(error) is used by the error handling"
    ],
    "correctIndex": 3,
    "explanation": "Passing an error to done routes it through reply error handling, honoring a status previously set with reply.code(). For async hooks, throwing after setting the code achieves the same.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "A global preHandler pushes 'global', and the route options define preHandler pushing 'route'. For that route, what order is observed?",
    "options": [
      "global, route (route-level hooks run last in their category)",
      "route, global",
      "Only route runs",
      "Order is by registration time across both"
    ],
    "correctIndex": 0,
    "explanation": "Route-level hooks are always executed as the last hooks in their category, after shared instance/plugin hooks. Global onRequest logging therefore precedes route-specific guards.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "An auth preHandler is added inside a plugin registered with prefix /admin. A root route /public has no such hook in its scope. What happens on requests to each?",
    "options": [
      "Both are guarded",
      "Only /admin routes run the auth hook; /public is unaffected because hooks are encapsulated",
      "Neither runs the hook",
      "/public runs it because hooks are global"
    ],
    "correctIndex": 1,
    "explanation": "addHook inside an encapsulated context applies to that context's routes (and descendants). Sibling/root routes outside the context do not inherit the guard.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "A root onRequest logging hook exists, and routes live inside a child plugin. Do child routes trigger the root hook?",
    "options": [
      "No; child contexts only run their own hooks",
      "Only if the plugin is fp-wrapped",
      "Yes; parent hooks inherit into descendant contexts",
      "Only for onClose"
    ],
    "correctIndex": 2,
    "explanation": "Encapsulation inherits downward: hooks registered in an ancestor apply to descendant routes unless contexts are deliberately isolated. The reverse (child hooks affecting parents) never happens.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "A db plugin and the root both register onClose hooks pushing labels. On close(), what order runs?",
    "options": [
      "root, then db plugin",
      "Registration order across the app",
      "Only the root hook runs",
      "db plugin (child) first, then root; child-plugin onClose hooks run before parents"
    ],
    "correctIndex": 3,
    "explanation": "onClose is the non-encapsulated exception with reverse-context ordering: children clean up before parents, so the db pool closes before root-level teardown that might still reference it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Open WebSocket connections would keep server.close() hanging. Which hook is used to terminate them during shutdown?",
    "options": [
      "preClose, explicitly closing active WebSocket connections so close() can complete",
      "onResponse",
      "onReady",
      "preSerialization"
    ],
    "correctIndex": 0,
    "explanation": "preClose runs while closing is in progress, before the server fully stops. The documented pattern iterates active sockets and closes them (e.g. code 1001) so HTTP close can finish.",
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
    "question": "An onRoute hook appends a preSerialization wrapper to routeOptions.preSerialization for every route in scope. What is the effect?",
    "options": [
      "It throws; route options are read-only",
      "Every subsequently registered route in scope gets the extra preSerialization hook (plus existing ones preserved via spread)",
      "Only routes registered before the hook change",
      "It replaces all route handlers"
    ],
    "correctIndex": 1,
    "explanation": "onRoute receives the options object about to be registered and may mutate it. Spreading any existing preSerialization array and appending yours layers behavior without clobbering route-level hooks.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Root decorates data = []. An onRegister hook does instance.data = instance.data.slice() for each new context. A child pushes 'hello'. What does the root's array contain after boot?",
    "options": [
      "['hello']",
      "['hello', 'world']",
      "[]; each context got its own sliced copy, so child pushes do not reach the parent array",
      "An error at boot"
    ],
    "correctIndex": 2,
    "explanation": "Without the slice, contexts share one array reference and pushes leak upward. Slicing in onRegister severs the reference per context, the documented encapsulation workaround.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Inside a plugin, fastify.decorate('secret', 1) runs. A root handler later reads fastify.secret. What is the result?",
    "options": [
      "1",
      "A boot error",
      "The root instance throws FST_ERR_DEC_NOT_FOUND when reading",
      "undefined; the decoration is encapsulated to the plugin scope and descendants"
    ],
    "correctIndex": 3,
    "explanation": "Plain property reads return undefined for decorations that only exist in child scopes. Only fp-wrapped (non-encapsulated) plugins expose decorations to parents.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Plugin A decorates fastify.shared = 'a' (no fp). Sibling Plugin B's handler reads fastify.shared. What happens?",
    "options": [
      "undefined; sibling contexts are isolated from each other's decorations",
      "'a', because siblings share the parent prototype",
      "Boot fails with a dependency error",
      "'a' after A loads first"
    ],
    "correctIndex": 0,
    "explanation": "Sibling contexts inherit from their common parent, not from each other. Cross-plugin sharing requires a shared ancestor decoration or fastify-plugin, not load order.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "A db connector plugin wrapped with fastify-plugin decorates fastify.db. A routes plugin registered afterwards uses fastify.db. What happens?",
    "options": [
      "undefined, because encapsulation always hides decorations",
      "It works; fp breaks encapsulation so db is visible in parent and later sibling contexts",
      "Boot fails because fp plugins cannot decorate",
      "Only works if routes register first"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin sets skip-override, so its decorations land on the parent instance where subsequently loaded plugins and routes read them. Load order still matters.",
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
    "question": "Two root-scope plugins both call fastify.decorate('config', ...) during load (both fp-wrapped). What happens at boot?",
    "options": [
      "The second silently wins",
      "Routes see an array of both values",
      "Boot fails with FST_ERR_DEC_ALREADY_PRESENT for 'config'",
      "Nothing until first request"
    ],
    "correctIndex": 2,
    "explanation": "Decorating the same name twice in one scope is a hard error surfaced during plugin loading (ready/listen callback or awaited rejection). It catches namespace collisions early.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "A parent decorates 'settings'. Inside a child plugin, fastify.hasDecorator('settings') runs. What does it return, and what does the parent return for a child-only decoration?",
    "options": [
      "Child: false; parent for child-only: true",
      "Both true always",
      "Both false",
      "Child: true (inherited); parent for child-only: false"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator honors encapsulation inheritance: descendants see ancestor decorations, but ancestors never see descendant-only ones.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "decorateReply('ok', function (data) { return this.code(200).send({ data }) }) runs at root. A handler calls reply.ok(5). What is sent?",
    "options": [
      "200 with { data: 5 }",
      "An error: reply.ok is not a function",
      "201 with 5",
      "undefined body"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply attaches the function to reply objects in scope, with this bound to the reply. reply.ok(5) therefore behaves like reply.code(200).send({ data: 5 }).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "decorateRequest('user', null) runs at root. An auth preHandler sets request.user = { id: 9 }. The handler reads req.user.id. What does it get?",
    "options": [
      "null; request decoration is read-only",
      "9; predeclaring the property lets hooks populate it for handlers in scope",
      "An error when assigning",
      "undefined always"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest predeclares the property (often with a null default) so handlers and TypeScript both know it exists, while hooks fill in the real value per request.",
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
    "question": "fastify.decorate('answer', { getter() { return this.base + 1 } }) runs, then fastify.decorate('base', 41). A handler reads fastify.answer. What does it see?",
    "options": [
      "Boot throws because base did not exist at decorate time",
      "undefined forever",
      "42; the getter evaluates lazily on access with this as the instance",
      "41"
    ],
    "correctIndex": 2,
    "explanation": "Getter decorations defer evaluation to access time, binding this to the instance. That is why dependent decorations can be declared before their dependencies exist as values.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "A handler calls req.log.info({ userId: 9 }, 'login'). With logger enabled, what appears in the structured log line?",
    "options": [
      "Just the text 'login'",
      "Only the userId, no message",
      "Nothing; req.log lacks info",
      "A JSON line containing userId: 9, the message 'login', the request id binding, and level info"
    ],
    "correctIndex": 3,
    "explanation": "pino merges the object argument as structured fields next to msg, level, time, and the child-logger bindings (reqId). That structure is what log pipelines index on.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "genReqId: () => 'test-1' and a request arrives. What id do its log lines carry?",
    "options": [
      "'test-1' for every generated request",
      "A random UUID",
      "The socket remote port",
      "No id is bound"
    ],
    "correctIndex": 0,
    "explanation": "genReqId replaces id generation, so deterministic ids (handy in tests) appear in request.log bindings and response correlation. Without the option Fastify generates ids itself.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "With disableRequestLogging: true, a handler logs req.log.warn('careful') and completes normally. Which automatic lines are missing?",
    "options": [
      "All lines, including the warn",
      "The incoming-request and completed lines; the manual warn still logs",
      "Only error lines",
      "None; the option does nothing"
    ],
    "correctIndex": 1,
    "explanation": "The option disables Fastify's built-in per-request logging only. Manual logs through request.log or fastify.log are application output and continue.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Logger options include redact: ['req.headers.authorization']. A request with Authorization: Bearer abc is logged. What shows for that header?",
    "options": [
      "'Bearer abc'",
      "The header is dropped from the request",
      "'[Redacted]'",
      "Boot fails if the path is wrong"
    ],
    "correctIndex": 2,
    "explanation": "pino redaction censors listed paths in serialized objects, replacing values with '[Redacted]'. It protects credentials while keeping the log shape useful.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "A custom req serializer returns only { method: req.method, url: req.url }. What do default request log lines contain for req?",
    "options": [
      "The full raw Node request object",
      "No req field at all",
      "An error at boot",
      "Only method and url, per the custom serializer"
    ],
    "correctIndex": 3,
    "explanation": "Serializers decide how req/res/err render. Trimming them reduces log volume and avoids leaking headers, at the cost of debugging context you chose to drop.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "A plugin is registered with logSerializers: { user: (v) => 'user:' + v.name }. Routes inside log req.log.info({ user: { name: 'Ada' } }). What is rendered for user there vs at root?",
    "options": [
      "Plugin routes render 'user:Ada'; root routes keep the default rendering",
      "Both use the default serializer",
      "Root routes also use the plugin serializer",
      "Boot fails"
    ],
    "correctIndex": 0,
    "explanation": "logSerializers on register()/route options scope serializer overrides to that context and descendants, mirroring how logLevel scoping works.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "encapsulation"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => YAML.parse(body)) is registered and a YAML body 'name: ada' is POSTed. What is req.body?",
    "options": [
      "The raw string 'name: ada'",
      "{ name: 'ada' }, the parser's return value",
      "undefined",
      "A 415 error"
    ],
    "correctIndex": 1,
    "explanation": "Async parsers return the parsed value that becomes request.body. Mixing callback style (done(err, value)) and async style in one parser is a common mistake.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "No XML parser is registered. A POST with Content-Type: application/xml arrives. What response is sent?",
    "options": [
      "200 with an empty body",
      "400 validation error",
      "415 Unsupported Media Type (FST_ERR_CTP_UNSUPPORTED_MEDIA_TYPE)",
      "The handler runs with body undefined"
    ],
    "correctIndex": 2,
    "explanation": "Unknown content types are rejected by the parser layer before validation or hooks beyond preParsing. Register a parser (or plugin) for XML to accept it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "A POST with Content-Type: text/plain and body 'hello' reaches a handler (no custom parsers). What is req.body?",
    "options": [
      "{ hello: true }",
      "A Buffer",
      "undefined",
      "The string 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "text/plain is parsed natively into a string body. Validation schemas for text bodies describe a string when matched via the content map or a plain string schema.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "A POST sends Content-Type: application/json with content-length 0. What is req.body in the handler?",
    "options": [
      "An empty object {}; Fastify treats empty JSON bodies as {}",
      "A 400 parse error is raised",
      "undefined",
      "The string ''"
    ],
    "correctIndex": 0,
    "explanation": "The JSON parser special-cases empty payloads to {} so handlers can destructure safely. A whitespace-only body, by contrast, is invalid JSON and errors.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Code calls addContentTypeParser('application/json', ...) without removing the built-in first. What happens, and what is the supported replacement sequence?",
    "options": [
      "It silently overrides",
      "It throws FST_ERR_CTP_ALREADY_PRESENT; removeContentTypeParser('application/json') first, then add yours",
      "Boot succeeds but JSON parsing is disabled",
      "The schema must opt in"
    ],
    "correctIndex": 1,
    "explanation": "Built-in parsers are registered like any other, so duplicates throw. Explicit remove-then-add is the documented way to swap JSON parsing behavior (e.g. custom revivers).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "A parser for application/octet-stream uses parseAs: 'buffer'. A 4-byte payload arrives. In the parser function, what does the payload argument look like?",
    "options": [
      "A string of the bytes",
      "An object parsed as JSON",
      "A Buffer of length 4 that the parser can inspect or return as body",
      "A readable stream chunk"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' materializes the whole payload as a Buffer before handing it to the parser. It suits binary formats and signature checks where streams would complicate length accounting.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Content-Type-Parser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "A preParsing hook returns a transformed stream but never updates receivedEncodedLength, and the client sent content-length 100 while the new stream yields 60 bytes. What is the documented risk?",
    "options": [
      "Nothing; lengths are ignored after preParsing",
      "The handler receives the original stream",
      "Boot fails",
      "Parser size/length accounting mismatches content-length expectations; the docs say to attach and update receivedEncodedLength on the returned stream"
    ],
    "correctIndex": 3,
    "explanation": "Fastify uses receivedEncodedLength to reconcile stream bytes with the declared content length for bodyLimit checks. Replacement streams should carry and update that property per chunk.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "trustProxy: true is set, and a request arrives with X-Forwarded-For: 1.2.3.4, 5.6.7.8 via a trusted proxy. What is req.ip?",
    "options": [
      "1.2.3.4 (the originating client from the forwarding chain)",
      "5.6.7.8 (the last hop)",
      "The socket remote address always",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "With trustProxy, Fastify reads the forwarding chain and reports the client IP. Enabling it without a trusted proxy lets clients spoof their ip with crafted headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "rewriteUrl: (req, url) => url.replace(/^\\/api/, '') is configured, and GET /api/users arrives for route /users. What happens?",
    "options": [
      "404; rewriteUrl only applies to logs",
      "Routing uses the rewritten url, so /users matches",
      "The handler sees req.url rewritten but routing uses the original",
      "Boot throws"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl transforms the URL before route matching (a common way to strip a gateway prefix). It runs early per request, before find-my-way consults the tree.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Factory ajv customOptions sets coerceTypes: false. A JSON body { count: '5' } meets schema count: { type: 'integer' }. What happens?",
    "options": [
      "The handler receives count as the number 5",
      "The handler receives '5' and validation passes",
      "400 validation error; without coercion the string is not an integer",
      "Boot throws"
    ],
    "correctIndex": 2,
    "explanation": "Disabling coercion removes Fastify's forgiving conversions. Querystring numbers are the usual casualty: '5' stays a string and fails integer schemas unless items/types are adjusted.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Fastify is created with logger: { level: 'silent' }. A handler calls req.log.error('boom') and an unhandled error occurs. What is logged?",
    "options": [
      "Everything at error level",
      "Only the error line",
      "Boot fails",
      "Nothing; silent suppresses all Fastify logger output, including errors"
    ],
    "correctIndex": 3,
    "explanation": "pino level 'silent' disables the logger entirely. Shipping silent in production blinds you to unhandled errors, so reserve it for tests or deliberate log routing elsewhere.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "A registered plugin throws during load. Nobody called after() or ready() with a callback; code just calls listen(). Where does the boot error surface?",
    "options": [
      "In the listen callback/awaited rejection; plugins doc recommends handling errors in after/ready or the listen callback",
      "It is swallowed; listen succeeds",
      "On the first request only",
      "It crashes silently at exit"
    ],
    "correctIndex": 0,
    "explanation": "Avvio funnels load errors to the next after/ready/listen boundary. If you only await listen(), the rejection carries the plugin error; ready(err => ...) is the explicit place to inspect it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "A global setErrorHandler sends { handledBy: 'global' }. One route sets errorHandler sending { handledBy: 'route' }. Both handlers throw a plain Error. What does each client see?",
    "options": [
      "Both see 'global'",
      "The special route sees 'route'; others see 'global'",
      "Both see 'route'",
      "Both see the default 500 payload"
    ],
    "correctIndex": 1,
    "explanation": "A route-level errorHandler overrides both the default and setErrorHandler within that route's scope. Sibling routes keep using the encapsulated global handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "A route sets handlerTimeout: 50 and its handler sleeps 200ms without settling. What happens at ~50ms?",
    "options": [
      "Nothing; the timer only logs",
      "The handler is killed and the socket hangs",
      "request.signal aborts and a 503 error is sent through the error handler (timer cancelled on completion or hijack)",
      "Fastify restarts the handler"
    ],
    "correctIndex": 2,
    "explanation": "handlerTimeout bounds the full lifecycle per route (server default overridable). On expiry Fastify aborts the request signal cooperatively and routes a 503 error, rather than force-killing user code.",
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
    "question": "A child plugin sets its own setErrorHandler sending { scope: 'child' }; the root handler sends { scope: 'root' }. A child route and a root route both throw. What does each client see?",
    "options": [
      "Both 'child'",
      "Both 'root'",
      "Both the Fastify default",
      "Child route sees 'child'; root route sees 'root' (error handlers are encapsulated with inheritance)"
    ],
    "correctIndex": 3,
    "explanation": "setErrorHandler is encapsulated: the nearest handler in the route's context chain wins. Child scopes override for their routes while parents keep their own formatting.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What are the generic parameters of FastifyInstance, in order?",
    "options": [
      "RawServer, RawRequest, RawReply, Logger, TypeProvider",
      "Logger, TypeProvider, RawServer, RawRequest, RawReply",
      "RawRequest, RawReply, RawServer, TypeProvider, Logger",
      "Only RawServer and Logger exist"
    ],
    "correctIndex": 0,
    "explanation": "FastifyInstance is parameterized by the raw server/request/reply types, the logger type, and the type provider. Most code supplies only the ones it customizes and lets defaults fill the rest.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "What job does a Fastify Type Provider do?",
    "options": [
      "It compiles TypeScript to JavaScript",
      "It defines how route generics derive typed params, querystring, body, headers, and reply payloads from route options",
      "It provides the HTTP server socket",
      "It manages plugin load order"
    ],
    "correctIndex": 1,
    "explanation": "Type providers plug into the validator/serializer generics so handler inputs and reply payloads are typed from schemas or schema-builder libraries instead of being hand-written everywhere.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Which fields make up the core RouteGeneric interface?",
    "options": [
      "Method, Url, and Path only",
      "Schema, Handler, and Hooks",
      "Params, Querystring, Body, Headers, and Reply",
      "Logger, Server, and Instance"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric carries the shapes Fastify types handlers with: Params, Querystring, Body, Headers, and the Reply payload map. Supplying them per-route gives fully typed request and reply objects.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "How do you type a Fastify app serving a custom raw request/reply (for example HTTP/2 compat types)?",
    "options": [
      "By setting types in package.json",
      "Via route schemas",
      "TypeScript cannot customize raw types",
      "Through FastifyInstance/Fastify() generics for RawServer, RawRequest, and RawReply"
    ],
    "correctIndex": 3,
    "explanation": "The Fastify() factory and FastifyInstance generics accept raw Node type overrides. That is also how http2 apps pick up correctly typed request/reply surfaces.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "How do you add a properly typed custom property to every FastifyRequest?",
    "options": [
      "Augment the module: declare module 'fastify' { interface FastifyRequest { user?: User } }",
      "Cast req as any in each handler",
      "Add it to the route schema",
      "Use decorateRequest without types (types follow automatically)"
    ],
    "correctIndex": 0,
    "explanation": "Interface merging via declare module 'fastify' extends FastifyRequest (and similarly FastifyInstance/FastifyReply) so decorated or hook-injected properties are typed application-wide.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What types describe plugin functions in TypeScript?",
    "options": [
      "Only Function",
      "FastifyPluginAsync and FastifyPluginCallback, generic over server and options",
      "RouteGeneric covers plugins too",
      "Plugins cannot be typed"
    ],
    "correctIndex": 1,
    "explanation": "FastifyPluginAsync<Server, Options> types async plugins and FastifyPluginCallback the done-callback form, so the instance and opts are checked inside plugin code.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What does RouteShorthandOptions<Server, Request, Reply, RouteGeneric, ...> let you do?",
    "options": [
      "It is only for internal use",
      "It replaces FastifyInstance",
      "Type route option objects (including schemas) standalone, e.g. exporting reusable typed route definitions",
      "It registers routes automatically"
    ],
    "correctIndex": 2,
    "explanation": "Exporting options as RouteShorthandOptions gives schema/hook objects the same contextual typing as inline routes, catching mismatches before registration.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "How does reply .send() payload checking work with schema-driven type providers?",
    "options": [
      "TypeScript checks are disabled for send()",
      "Only runtime validation checks payloads",
      "Providers only type requests, never replies",
      "The Reply generic (from the provider/schema) types send() arguments, so wrong payload shapes fail compilation"
    ],
    "correctIndex": 3,
    "explanation": "With providers such as JSON-Schema-to-TS or Zod, the response schema shapes the Reply generic. reply.code(201).send({ id: 'x' }) can be a compile error when 201 expects a numeric id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Without any generics, how are handler parameters typed by default?",
    "options": [
      "Loosely (RouteGeneric defaults), so you should specify generics where precise request/reply types matter",
      "Fully inferred from schemas automatically",
      "That is a compile error in all apps",
      "As any in every case"
    ],
    "correctIndex": 0,
    "explanation": "Defaults keep untyped apps compiling, but typed query/body access needs explicit RouteGenerics or a schema-driven type provider. The TypeScript guide walks through wiring those generics per route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "What does @fastify/type-provider-json-schema-to-ts require of schemas for inference to work, and what does it produce?",
    "options": [
      "Nothing; loose schemas infer literal types",
      "Schemas declared as const so literal types survive; it infers request and response types from the JSON Schemas",
      "It generates schemas from types (the reverse)",
      "It replaces Ajv at runtime only"
    ],
    "correctIndex": 1,
    "explanation": "Deriving TS types from as-const JSON Schemas at compile time eliminates hand-mirrored interfaces. The schemas remain runtime Ajv/fast-json-stringify inputs, so docs and types cannot drift silently.",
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
    "question": "What is distinctive about the Zod type provider approach versus schema-to-TS?",
    "options": [
      "They are identical",
      "Zod providers only work with inject()",
      "Zod schemas act as the single source for both runtime validation/serialization (via compiler swaps) and inferred TypeScript types",
      "Zod removes the need for schemas"
    ],
    "correctIndex": 2,
    "explanation": "A zod-backed provider builds validator and serializer compilers from zod schemas and infers generic types from them via z.infer, collapsing three artifacts (schema, types, output shaping) into one definition.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "How do you attach a type provider to an existing Fastify instance chain in v5?",
    "options": [
      "fastify.setTypeProvider(Provider)",
      "By exporting FASTIFY_TYPE_PROVIDER env var",
      "Providers attach only at process start via CLI",
      "fastify.withTypeProvider<Provider>() returns the instance typed with that provider for subsequent routes"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider swaps the instance's TypeProvider generic, after which route registration uses the provider's inference rules. It is the v5 way to opt one app subtree into a schema-driven provider.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "How does @fastify/websocket turn a route into a WebSocket endpoint?",
    "options": [
      "Register the plugin and declare the route with websocket: true; its handler receives (socket, req) instead of (request, reply)",
      "Any GET route auto-upgrades",
      "WebSockets need a separate HTTP server",
      "Clients use reply.send() to upgrade"
    ],
    "correctIndex": 0,
    "explanation": "The websocket:true route option intercepts upgrades for that path and calls the handler with the connected socket and the Fastify request. Plain HTTP handling stays available on other routes.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does the socket argument in a websocket handler represent?",
    "options": [
      "The HTTP reply object",
      "The ws WebSocket connection: on('message'), send(), ping(), close(), and connection events",
      "A Fastify request decorator",
      "The raw TCP socket only"
    ],
    "correctIndex": 1,
    "explanation": "Handlers get a ws-library WebSocket. Incoming messages arrive as string/Buffer data with an isBinary flag, and you reply with socket.send() directly on the connection.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Which plugin-level options does @fastify/websocket expose for connection policy?",
    "options": [
      "Only a prefix",
      "Only TLS settings",
      "ws server options pass through (for example maxPayload, verifyClient, handleProtocols) alongside plugin options like prefix",
      "There are no options at all"
    ],
    "correctIndex": 2,
    "explanation": "The plugin forwards relevant ws Server options while adding Fastify-specific ones such as route prefix handling. verifyClient is the hook for rejecting handshakes before the route handler runs.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "How are dead WebSocket connections typically detected server-side?",
    "options": [
      "Automatically by Fastify",
      "Via schema validation",
      "Via onResponse hooks",
      "Manually: periodic socket.ping() with pong/timeout checks, since ws does not reap silently dead peers for you"
    ],
    "correctIndex": 3,
    "explanation": "Applications ping on an interval and terminate sockets that miss pongs (or rely on proxies). Left alone, half-open connections linger until writes fail.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What does app.inject() do differently from a real HTTP request?",
    "options": [
      "It dispatches a simulated request through the full Fastify lifecycle in-process using light-my-request, without listening on a socket",
      "It opens a TCP connection to a listening port",
      "It skips hooks and validation",
      "It only works after listen()"
    ],
    "correctIndex": 0,
    "explanation": "inject() runs routing, parsing, hooks, validation, handlers, and serialization without network I/O, which makes it fast and hermetic for tests while still exercising the real pipeline.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What boot step does inject() perform implicitly for you?",
    "options": [
      "None; plugins must already be loaded",
      "It triggers plugin loading (ready) so registered routes and plugins are live before dispatch",
      "It calls listen(0)",
      "It starts a child process"
    ],
    "correctIndex": 1,
    "explanation": "Plugin loading begins on listen(), inject(), or ready(); inject waits for boot internally. await app.ready() explicitly is still useful to surface boot errors early in test setup.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Which inject() options shape a simulated request?",
    "options": [
      "Only url",
      "Only a raw socket",
      "method, url, payload (object serialized as JSON), headers, and querystring",
      "port and host are required"
    ],
    "correctIndex": 2,
    "explanation": "inject accepts the familiar request shape: method/url, payload auto-serialized per content type, headers, and a querystring object. The response exposes statusCode, headers, payload/body, and json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What is the recommended teardown pattern for inject-based tests?",
    "options": [
      "process.exit() after each test",
      "Leave instances open; GC handles them",
      "Call listen() to a random port for cleanup",
      "await app.close() in teardown (e.g. t.teardown) so onClose plugin cleanup runs and handles are released"
    ],
    "correctIndex": 3,
    "explanation": "Closing the instance runs onClose hooks (closing pools, timers, sockets a plugin opened). Node's test runner teardown pattern keeps suites from leaking handles between files.",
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
    "question": "In containers, why must listen() usually specify host '0.0.0.0'?",
    "options": [
      "The default binds loopback/localhost, unreachable from outside the container network namespace; 0.0.0.0 binds all IPv4 interfaces",
      "Fastify refuses container hosts otherwise",
      "Docker requires HTTPS",
      "0.0.0.0 disables logging"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started warns the examples listen on localhost by default. For Docker or a VM you must bind 0.0.0.0 (or ::) or port publishing maps to nothing reachable.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "How should the listen port be sourced for deployed Fastify apps?",
    "options": [
      "Hardcode 3000",
      "Read the platform-provided PORT env var (falling back locally) and parse it as a number",
      "Always use port 80",
      "Let Fastify pick from schemas"
    ],
    "correctIndex": 1,
    "explanation": "PaaS/container platforms inject PORT. Reading process.env.PORT with a sane local default keeps the same artifact runnable locally and deployed without rebuilds.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What does Node's cluster module give a Fastify deployment, and what does it not?",
    "options": [
      "Replicas automatically synced in memory",
      "A built-in load balancer UI",
      "Multiple processes sharing one listening port across CPUs; each worker is still a separate memory space needing external/shared state for sessions",
      "Thread-level shared heap"
    ],
    "correctIndex": 2,
    "explanation": "Cluster forks workers that share the listen handle, spreading CPU-bound event loops. In-memory state stays per-process, so sessions/caches must be externalized or handled as sticky.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What is the usual Fastify posture for serverless platforms?",
    "options": [
      "Call listen() per invocation on a fixed port",
      "Serverless is forbidden by the docs",
      "Each invocation must re-register all plugins to a new server",
      "Build the instance once (plugins/routes loaded) and adapt platform events to inject()-style dispatch, reusing the warm instance"
    ],
    "correctIndex": 3,
    "explanation": "The serverless guide centers on avoiding listen(), keeping a booted instance for reuse across invocations, and bridging events into inject. Cold starts pay plugin boot, so keep registrations lean.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "testing-inject"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Behind a TLS-terminating reverse proxy, what is the typical Fastify deployment shape?",
    "options": [
      "Proxy terminates TLS and forwards plain HTTP internally; app sets trustProxy so ip/protocol read X-Forwarded-* correctly",
      "Fastify terminates TLS with user certs everywhere",
      "Proxy and app share one port alternately",
      "Proxies are unsupported"
    ],
    "correctIndex": 0,
    "explanation": "Terminating TLS at the edge and running plain HTTP inside is the standard topology. trustProxy then restores client ip/protocol from forwarding headers instead of the proxy hop.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What is the standard graceful-shutdown sequence for a Fastify process?",
    "options": [
      "process.exit() on SIGTERM immediately",
      "Catch SIGTERM/SIGINT, await fastify.close() (drain, run onClose cleanup), then exit",
      "Kill workers then close the database",
      "Let the orchestrator SIGKILL after a grace period always"
    ],
    "correctIndex": 1,
    "explanation": "close() stops accepting connections, finishes in-flight requests, then runs onClose hooks (child plugins first). Exiting only after it resolves avoids dropped requests and half-closed pools.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does the server option forceCloseConnections do during close()?",
    "options": [
      "Nothing; connections always linger",
      "Forces TLS",
      "Controls whether close forcibly ends connections (e.g. idle keep-alive sockets) instead of waiting for them to drain naturally",
      "Disables keep-alive globally"
    ],
    "correctIndex": 2,
    "explanation": "Without it, idle keep-alive sockets can delay close. With forced closure (app-wide or idle-only depending on setting) shutdown completes promptly; inflight requests may be cut, so combine thoughtfully with orchestrator grace periods.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What does return503OnClosing: true do while the server is closing?",
    "options": [
      "Disables the 503 error entirely",
      "Makes close() hang",
      "Only affects WebSockets",
      "Returns 503 for new requests instead of accepting them during the preClose window"
    ],
    "correctIndex": 3,
    "explanation": "During shutdown the server can reject fresh work with 503 while in-flight requests finish. It composes with load-balancer draining so clients retry elsewhere instead of hitting a dying socket.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What shape does the default JSON error response have?",
    "options": [
      "{ statusCode, error, message } derived from the error's statusCode/code/message",
      "Plain text stack trace",
      "An HTML error page",
      "Empty body always"
    ],
    "correctIndex": 0,
    "explanation": "The default handler builds that JSON envelope from error fields, defaulting statusCode to 500 when absent. Custom handlers usually preserve the envelope while changing messages.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "How are Fastify's built-in error factories exposed?",
    "options": [
      "They are not exposed; only strings exist",
      "Via fastify.errorCodes, entries that create errors carrying code and statusCode defaults",
      "Through route schemas",
      "Via process.binding('errors')"
    ],
    "correctIndex": 1,
    "explanation": "FST_ERR_* factories on Fastify.errorCodes build framework errors with stable codes. Matching on error.code in setErrorHandler is how apps special-case validation, parser, and routing failures.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What should a custom error handler avoid echoing for unexpected 5xx errors?",
    "options": [
      "The status code",
      "The request id",
      "Internal messages and stack traces that leak implementation details; log them server-side and send a generic message",
      "Content-Type"
    ],
    "correctIndex": 2,
    "explanation": "Default behavior already guards 5xx detail exposure; custom handlers should keep that posture: full detail in logs via req.log, generic envelope to clients.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which extra fields does a validation error carry for custom error handlers?",
    "options": [
      "Only a generic message",
      "The schema object",
      "The client IP",
      "validation (raw result) and validationContext (body/params/querystring/headers), plus code FST_ERR_VALIDATION and statusCode 400"
    ],
    "correctIndex": 3,
    "explanation": "Those fields let setErrorHandler branch on err.validation to produce localized or restructured 400 responses (for example via ajv-i18n) instead of string-parsing messages.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "How does fast-json-stringify resolve external schema references?",
    "options": [
      "Shared schemas registered with addSchema ($id) are resolved at compile time, including fragments like '#/properties/name'",
      "It fetches them over HTTP per request",
      "External refs are unsupported",
      "It reads them from request headers"
    ],
    "correctIndex": 0,
    "explanation": "Validator and serializer both consume the instance's shared-schema registry at route compilation. That is why addSchema'd fragments can be reused in response schemas safely.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What does the serializerCompiler function receive and return?",
    "options": [
      "It receives request/reply and returns a status code",
      "It receives ({ schema, method, url, httpStatus, contentType }) and returns a function serializing data to a string",
      "It returns a schema",
      "It is only called at boot for logging"
    ],
    "correctIndex": 1,
    "explanation": "setSerializerCompiler replaces fast-json-stringify per instance or route. The compiler is invoked at registration with route context and must return the serializer function.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "How can one status code have different response schemas per media type?",
    "options": [
      "Impossible; one schema per code",
      "Register duplicate routes per type",
      "Nest a content map keyed by content type (e.g. application/json vs application/vnd.v1+json) under the status schema",
      "Encode the type in the schema $id only"
    ],
    "correctIndex": 2,
    "explanation": "Response schemas support content discrimination, including the '*/*' catch-all. The selected serializer follows the response content type the route/reply produces.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Why do the validation docs warn against $async Ajv schemas touching databases during validation?",
    "options": [
      "Async schemas are unsupported entirely",
      "Databases cannot be reached from Fastify",
      "Async validation skips error formatting",
      "Database access inside validation risks denial of service and belongs in hooks like preHandler after initial validation"
    ],
    "correctIndex": 3,
    "explanation": "$async validation runs during the validation phase for every request; unbounded lookups there are an easy DoS amplifier. The docs steer async work to preHandler-style hooks.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Why must schema definitions be treated as application code, never user input?",
    "options": [
      "Ajv and fast-json-stringify compile schemas with new Function(), so a user-supplied schema is effectively code execution",
      "Schemas are JSON only",
      "Schemas are stored in cookies",
      "Validation caches user schemas"
    ],
    "correctIndex": 0,
    "explanation": "Compiled validators/serializers are generated functions. Accepting schema JSON from clients would let attackers smuggle executable code into the process.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What coercion pitfall do the validation docs flag for nullable primitives?",
    "options": [
      "nullable is unsupported",
      "Using anyOf [{type:'null'},{type:'number'}] can coerce 0/false to null because branches evaluate in order; prefer { type: 'number', nullable: true }",
      "Coercion never applies to anyOf",
      "Numbers cannot be nullable"
    ],
    "correctIndex": 1,
    "explanation": "With coerceTypes enabled, Ajv tries the null branch first and succeeds for falsy inputs. The nullable keyword expresses the intent without branch-order surprises.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "How is a schemaErrorFormatter's this bound when set via setSchemaErrorFormatter with a function?",
    "options": [
      "To the global object",
      "To the request",
      "To the Fastify instance, so formatters can use this.log",
      "To the Ajv instance"
    ],
    "correctIndex": 2,
    "explanation": "The instance-scoped setter binds this to the server instance (arrow functions in factory options simply close over your variables instead). Formatters commonly log the raw errors there.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "In the reply lifecycle, what do send(errorInstance) and throwing an error have in common?",
    "options": [
      "Both serialize the Error object as a 200 body",
      "Both crash the process",
      "Both skip logging",
      "Both flow through the onError hook into the error handler, which formats the response"
    ],
    "correctIndex": 3,
    "explanation": "Whether raised by throw, rejection, done(err), or reply.send(error), errors converge on onError then setErrorHandler. Handlers format; hooks/loggers observe; the socket never gets the raw Error JSON by default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does reply.hijack() change in the lifecycle?",
    "options": [
      "It prevents subsequent hooks/handler auto-send and hands response control to you (e.g. writing to reply.raw); onResponse hooks still run when reply.raw is used",
      "It upgrades the socket to TLS",
      "It hijacks other routes",
      "It disables logging"
    ],
    "correctIndex": 0,
    "explanation": "Hijacking is the escape hatch for fully manual responses (proxies, raw streams). Fastify skips its remaining sending steps, but onResponse observers still fire for reply.raw usage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What is request.signal?",
    "options": [
      "A WebSocket signal",
      "An AbortSignal for the request that fires on client disconnect (and on handlerTimeout expiry), for cooperative cancellation",
      "A schema compiler handle",
      "The response content-length signal"
    ],
    "correctIndex": 1,
    "explanation": "Passing request.signal to fetch/DB calls lets you stop work when the client goes away. handlerTimeout aborts the same signal when a route exceeds its budget.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "What are Fastify's diagnostics-channel tracing events used for?",
    "options": [
      "Replacing hooks entirely for user code",
      "Schema compilation",
      "Observability integrations (tracers/metrics) subscribing to request handler start/end/async/error channels with { request, reply, route } payloads",
      "Plugin dependency resolution"
    ],
    "correctIndex": 2,
    "explanation": "node:diagnostics_channel publications (tracing:fastify.request.handler:*) feed APM/tracing packages without patching hooks. They are an instrumentation surface, not application control flow.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "logging"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Why does Fastify recommend inject()-based tests over spinning a real server per test?",
    "options": [
      "Real servers cannot be tested",
      "inject skips plugin loading",
      "Real servers bypass validation",
      "inject exercises the full lifecycle in-process with no ports/sockets, making tests fast and parallel-safe; use real listen only for socket-level concerns like upgrades"
    ],
    "correctIndex": 3,
    "explanation": "The testing guide builds apps and injects requests, asserting on statusCode/payload/json. Reserve listen() for WebSocket upgrades, TLS, or proxy behaviors that need a socket.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "What can you assert on an inject() response object?",
    "options": [
      "statusCode, headers, payload/body string, and parsed json() (plus raw buffers where relevant)",
      "Only statusCode",
      "Server uptime",
      "Plugin load order"
    ],
    "correctIndex": 0,
    "explanation": "light-my-request response objects mirror the essentials of an HTTP response. res.json() parsing is the standard assertion shortcut in Fastify's own test examples.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "How does Fastify handle errors thrown inside hooks versus handlers differently?",
    "options": [
      "Hook errors crash; handler errors are formatted",
      "Neither crashes by itself: both are routed through onError into the error handler (status from reply.code if preset, else error.statusCode or 500)",
      "Hook errors are swallowed",
      "Only handler errors reach setErrorHandler"
    ],
    "correctIndex": 1,
    "explanation": "The lifecycle funnels every phase's errors to the same handling path; the diagram's 4xx/5xx branches mean the same in onRequest as in the handler. That uniformity is what makes hook-based guards safe.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What is the encapsulated-scope rule for addSchema and getSchema?",
    "options": [
      "Schemas are global singletons",
      "Schemas only exist at root",
      "Both follow encapsulation: a child inherits ancestors' schemas and its own additions are invisible to parents/siblings",
      "getSchema ignores scopes in children"
    ],
    "correctIndex": 2,
    "explanation": "Shared schemas participate in the context tree like decorations. Register common schemas at root (or fp-break encapsulation) when siblings must share them.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "When is a response schema compiled, and why does that matter for throughput?",
    "options": [
      "Per request, recompiled each time",
      "Only in production builds",
      "Never; JSON.stringify runs always",
      "At route registration; requests reuse the compiled fast-json-stringify function, which is where the speed and stripping guarantees come from"
    ],
    "correctIndex": 3,
    "explanation": "Schemas compile once when routes register (like Ajv validators). Precompilation is both the performance story and the reason schemas must be static application code.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What is the recommended plugin loading layering in a Fastify app?",
    "options": [
      "Ecosystem plugins, then your plugins, then decorators, then hooks, then route/service registration per scope",
      "Routes first, then plugins, then hooks",
      "Alphabetical by folder",
      "Only one plugin per app"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started prescribes that order per encapsulation context so every later layer can rely on decorations and hooks from earlier ones, and so sub-services repeat the pattern independently.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "What does the onRegister hook example with instance.data.slice() demonstrate?",
    "options": [
      "How to register routes faster",
      "How to give each new context its own copy of an inherited mutable decoration instead of sharing the reference",
      "How to disable encapsulation",
      "How to prefix routes"
    ],
    "correctIndex": 1,
    "explanation": "By slicing during onRegister, each context owns a separate array. It is the canonical fix for the shared-reference leak where child pushes would otherwise appear in the parent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "fastify.get<{ Querystring: { name: string } }>('/hi', (req, reply) => reply.send({ hi: req.query.name })). What does TypeScript conclude about req.query.name, and what breaks if the handler tries req.query.age?",
    "options": [
      "name is any; age is fine",
      "name is unknown; you must cast",
      "name is string; req.query.age is a compile error because age is not in the generic",
      "Both are runtime errors"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric.Querystring shapes req.query for the handler. Accessing undeclared fields fails type-checking, which is the point of specifying generics.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "A handler written in TS reads req.body.title with no generics anywhere and no provider. What is the clean fix?",
    "options": [
      "Add // @ts-ignore permanently",
      "Cast req to any inside every handler",
      "Move the code to JavaScript",
      "Specify the route generic, e.g. fastify.post<{ Body: { title: string } }>(...), or adopt a schema-driven type provider"
    ],
    "correctIndex": 3,
    "explanation": "Default generics do not invent a body shape. Declaring Body in RouteGeneric (or deriving it via a provider from the schema) makes req.body.title a checked string access.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "declare module 'fastify' { interface FastifyInstance { db: Db } } is added, and a plugin decorates fastify.db. In a handler, fastify.db compiles as what?",
    "options": [
      "Db, via the augmented FastifyInstance interface",
      "any",
      "unknown requiring a cast",
      "A compile error inside handlers (this only)"
    ],
    "correctIndex": 0,
    "explanation": "Module augmentation merges the declaration into the framework interfaces app-wide. With the plugin decorating at runtime in the right scope, handlers get a typed fastify.db.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "const app = Fastify().withTypeProvider<ZodTypeProvider>(); then app.post('/x', { schema: zodSchema }, handler). What does the provider change for handler?",
    "options": [
      "Nothing until runtime",
      "Handler request/reply types are inferred from the zod schema for subsequent routes on that instance chain",
      "All routes become untyped",
      "The instance stops accepting plugins"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider re-parameterizes the instance so the zod provider's inference applies to following route registrations. Requests still validate/serialize through the provider's compilers at runtime.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Using the JSON-Schema-to-TS provider, a schema object is declared without as const and passed inline. What inference problem arises?",
    "options": [
      "None; inference is unaffected",
      "Boot fails",
      "Literal types widen (e.g. type: 'object' strings widen), weakening or breaking inferred types; the docs pattern declares schemas as const",
      "TypeScript strips schemas"
    ],
    "correctIndex": 2,
    "explanation": "Deriving types from values needs literal preservation, hence as const. Without it the provider sees widened string/object types and the resulting generics are far less precise.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "A plugin is typed const plugin: FastifyPluginAsync<{ prefix?: string }> = async (parts, opts) => { ... }. What is opts inside the plugin?",
    "options": [
      "any",
      "The FastifyInstance",
      "Untyped unless cast",
      "{ prefix?: string }, with the instance typed by the Server generic default unless overridden"
    ],
    "correctIndex": 3,
    "explanation": "FastifyPluginAsync's second generic is the options shape, so opts.prefix is checked. Register-time options that do not match fail compilation at the register call.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "With a schema-driven provider, the 201 reply schema is { id: number }. Code does reply.code(201).send({ id: '7' }). What happens?",
    "options": [
      "TypeScript reports a compile error because send() expects { id: number } for 201",
      "It compiles; runtime coerces '7' to 7",
      "Runtime returns 400",
      "The number is sent as string anyway"
    ],
    "correctIndex": 0,
    "explanation": "Provider-derived Reply generics type send() payloads per status code. The mismatch is caught at compile time, before Ajv/fast-json-stringify ever see the request.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "fastify.get('/ws', { websocket: true }, (socket, req) => { socket.send('hi') }). A ws client connects. In what order/names do handler arguments arrive?",
    "options": [
      "(req, reply) as usual",
      "(socket, req): the ws connection first, the Fastify request second",
      "(reply, socket)",
      "Only a stats object"
    ],
    "correctIndex": 1,
    "explanation": "Websocket routes flip the handler signature for that route: socket first (ws connection), Fastify request second (params/headers/auth context). socket.send('hi') queues the greeting frame.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "The plugin is registered, but the route omits websocket: true and returns { ok: true }. A ws client tries to connect to that path. What happens?",
    "options": [
      "It upgrades and the handler gets a socket",
      "Fastify auto-detects upgrade headers and adapts",
      "No upgrade: the route is a plain HTTP route, so the upgrade handshake fails (the client errors rather than connecting)",
      "A 101 is returned by the router"
    ],
    "correctIndex": 2,
    "explanation": "Only routes flagged websocket: true participate in upgrades. Without the flag the request is handled as ordinary HTTP and the ws client handshake cannot complete.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "A websocket handler does socket.on('message', (data) => socket.send('echo:' + data.toString())). The client sends 'ping'. What does the client receive?",
    "options": [
      "Nothing; echo needs a route",
      "'ping' unchanged",
      "A 400 frame",
      "'echo:ping'"
    ],
    "correctIndex": 3,
    "explanation": "Message events deliver the payload (string for text frames in this plugin's handling; Buffer when binary). The handler's send() reply arrives as the next message on the same socket.",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "An app with open WebSocket connections calls await fastify.close() with no preClose cleanup. What is predicted?",
    "options": [
      "Close can hang waiting for those connections; a preClose hook closing active sockets is the documented fix",
      "Close resolves instantly",
      "Fastify kills clients silently",
      "Connections upgrade to SSE"
    ],
    "correctIndex": 0,
    "explanation": "Long-lived sockets block server.close() completion. The Hooks docs' preClose example terminates active WebSockets (close code 1001) precisely so shutdown can finish.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Without listen(), a test does const res = await app.inject({ method: 'GET', url: '/' }); then res.json(). The route returns { hello: 'world' }. What does res.json() give?",
    "options": [
      "A string '{\"hello\":\"world\"}'",
      "{ hello: 'world' } parsed, with res.statusCode 200",
      "undefined",
      "An error because no server listens"
    ],
    "correctIndex": 1,
    "explanation": "Packet-level responses carry statusCode, headers, and the payload string; .json() parses it. inject works without a socket because it drives the lifecycle in-process.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "app.inject({ method: 'POST', url: '/echo', payload: { a: 1 } }) hits a handler returning req.body. What content-type/body assumptions hold?",
    "options": [
      "payload is sent as-is and the handler errors",
      "inject requires payload as a string",
      "The object payload is JSON-serialized with an application/json content type (unless overridden), so the handler echoes { a: 1 }",
      "inject sets text/plain always"
    ],
    "correctIndex": 2,
    "explanation": "inject mirrors real client behavior: object payloads default to JSON serialization. That is why validation tests can assert schema failures purely through inject.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "A test injects an invalid body (missing required 'name') into a validated POST route. What does the test observe?",
    "options": [
      "statusCode 200 with the handler result",
      "statusCode 500",
      "inject throws instead of returning",
      "statusCode 400 and a message naming the missing required property"
    ],
    "correctIndex": 3,
    "explanation": "Validation happens inside the same lifecycle inject drives, so tests assert the 400 envelope (statusCode/error/message) exactly as a networked client would receive.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "A test file creates the app, registers plugins, and immediately injects without listen() or ready(). What makes the routes answer?",
    "options": [
      "inject triggers ready/plugin loading internally before dispatching",
      "Nothing; inject would 404 everything",
      "The test must still call listen(0)",
      "Routes answer only after first real request"
    ],
    "correctIndex": 0,
    "explanation": "Boot triggers are listen(), inject(), and ready(). inject awaits boot, so a freshly built app answers inject() calls once plugins finish loading.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "inject({ url: '/search', querystring: { q: 'a b', page: 2 } }) is used. What query does the handler see (no schema)?",
    "options": [
      "q 'a b' broken across spaces; page 2 (number)",
      "q 'a b' (url-encoded on the wire) and page '2' as a string",
      "An error: querystring option needs a string",
      "Empty query"
    ],
    "correctIndex": 1,
    "explanation": "inject encodes the querystring object into the URL; on the Fastify side query values parse back as strings. Schema coercion is what turns '2' into a number when declared.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "A preHandler auth hook rejects missing Authorization with 401. A test injects without the header, then with it. What sequences result?",
    "options": [
      "200 then 401",
      "Both 401 because inject cannot set headers",
      "401 first (handler never runs), then the handler's 200 with the header present",
      "Both 200 because hooks are skipped in tests"
    ],
    "correctIndex": 2,
    "explanation": "inject passes headers through the same hooks a socket request would hit. The rejected call short-circuits in preHandler; the authorized call reaches the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Server startup code: await fastify.listen({ port: 3000 }).catch(err => { fastify.log.error(err); process.exit(1) }). The port is taken. What happens?",
    "options": [
      "The process keeps running headless",
      "Fastify retries on another port",
      "Requests queue until the port frees",
      "The error is logged and the process exits nonzero, surfacing the boot failure to supervisors"
    ],
    "correctIndex": 3,
    "explanation": "listen() rejects on bind errors; failing fast (log + exit code) is the documented startup pattern. Supervisors like Docker/systemd then restart or alert instead of serving nothing.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "A cluster primary forks 4 workers, each running the same Fastify app listening on port 3000 via the shared handle. Requests arrive. What is true?",
    "options": [
      "The OS distributes connections across workers; each worker judges requests independently with its own memory",
      "All requests land on the primary",
      "Workers share one heap via cluster",
      "Only the first worker ever serves"
    ],
    "correctIndex": 0,
    "explanation": "Cluster workers accept on the shared socket with OS balancing. Decorations, caches, and in-memory stores remain per-worker, so correctness must not depend on which worker answers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "SIGTERM handler: await fastify.close(); process.exit(0). An in-flight request is mid-handler when SIGTERM lands. What happens to it?",
    "options": [
      "It is dropped instantly",
      "close() drains in-flight requests before onClose hooks run, so the request completes normally before exit",
      "It is retried on another worker automatically",
      "The socket is hijacked"
    ],
    "correctIndex": 1,
    "explanation": "Graceful close stops new connections but lets active requests finish; only then do onClose hooks (pool teardown) run and the process exit path complete.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "return503OnClosing: true is set and close() has begun (preClose phase). A brand-new request arrives. What response is expected?",
    "options": [
      "200 from the handler",
      "A hang until restart",
      "503 while existing work drains",
      "Connection refused at TCP level only"
    ],
    "correctIndex": 2,
    "explanation": "New work is rejected with 503 during closing so clients/load balancers can retry elsewhere, while in-flight requests still complete.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "forceCloseConnections is enabled and close() is called while an idle keep-alive socket lingers. What is the intended effect?",
    "options": [
      "Close waits forever for the idle socket",
      "All in-flight requests are aborted instantly regardless",
      "Keep-alive is disabled for future boots",
      "Idle connections are closed promptly so shutdown does not stall on keep-alive timeouts"
    ],
    "correctIndex": 3,
    "explanation": "Forced closure targets lingering (idle) sockets that would otherwise hold close() open. Pairing it with graceful draining distinguishes idle sockets from requests still executing.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Factory/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "An image runs Fastify with listen({ port: 3000 }) (no host) and Docker publishes -p 3000:3000. From the host, curl localhost:3000 gets connection refused yet logs show listening. Why?",
    "options": [
      "Binding defaults to loopback inside the container; the published mapping reaches the container interface, so the app must bind 0.0.0.0",
      "Docker publish is broken",
      "Fastify needs root in containers",
      "Port 3000 is reserved"
    ],
    "correctIndex": 0,
    "explanation": "Listening on localhost inside a container only accepts the container's own loopback traffic. Binding 0.0.0.0 exposes the socket on the container interface that Docker's port publishing forwards to.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "const port = Number(process.env.PORT) || 3000; await fastify.listen({ port, host: '0.0.0.0' }). The platform sets PORT=8080. What port is served?",
    "options": [
      "3000 always",
      "8080, from the environment",
      "A random port",
      "Boot fails because PORT is a string"
    ],
    "correctIndex": 1,
    "explanation": "Converting the env string with Number() gives the platform-assigned port; the || 3000 fallback only applies locally. This is the standard twelve-factor listen pattern for Fastify deploys.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "A handler throws Object.assign(new Error('nope'), { statusCode: 403 }) with only the default error handler. What does the client receive?",
    "options": [
      "500 with 'nope' hidden",
      "200 with the error serialized",
      "403 with message 'nope' in the standard error envelope",
      "403 with empty body"
    ],
    "correctIndex": 2,
    "explanation": "The default handler honors error.statusCode within the 4xx/5xx range and uses error.message for client errors. Unknown errors default to 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "setErrorHandler checks if (error.validation) and replies 422 with { message: 'validation failed' }; otherwise it calls reply.send(error). A client sends an invalid body, then a route throws a plain Error. What statuses result?",
    "options": [
      "400 then 500",
      "422 for both",
      "Both 400",
      "422 for validation, and the plain error goes through send(error) handling (500 by default)"
    ],
    "correctIndex": 3,
    "explanation": "Validation errors are distinguishable via error.validation, so the handler remaps them to 422 while delegating other errors. reply.send(error) re-enters error handling rather than serializing the Error as a 200.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "A handler does return reply.send(new Error('kaput')). What does the client actually receive?",
    "options": [
      "A 500 error response via the error handler, not a 200 send of the Error object",
      "200 with {} (Error props are non-enumerable)",
      "500 plain text stack",
      "The promise resolves to the client"
    ],
    "correctIndex": 0,
    "explanation": "Sending an Error instance is the documented trigger for error handling: onError observes, then the error handler formats a 500 (or the error's statusCode).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Global setErrorHandler sends { by: 'global' } with status from error.statusCode || 500. One route's errorHandler sends 418 { by: 'route' } always. The route throws Object.assign(new Error('t'), { statusCode: 403 }). What is sent?",
    "options": [
      "403 { by: 'global' }",
      "418 { by: 'route' } because the route errorHandler fully overrides for that route",
      "500 default",
      "403 { by: 'route' }"
    ],
    "correctIndex": 1,
    "explanation": "A route-level errorHandler replaces the encapsulated handler for that route only, including its status mapping. The thrown statusCode is only consulted if the active handler respects it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "An onError hook increments a counter and logs; setErrorHandler sends { ok: false } with 500. A handler throws twice (two requests). What is observed per request?",
    "options": [
      "Counter increments after the response is written",
      "The error handler runs twice per request",
      "For each request: onError runs first (counter/log), then the custom handler sends the 500 envelope",
      "onError only runs at boot errors"
    ],
    "correctIndex": 2,
    "explanation": "Ordering is fixed: onError observes before formatting. Counters/logs there therefore reflect every error exactly once per failing request.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "A custom setErrorHandler records error.code for validation failures. An invalid body arrives. What code is recorded?",
    "options": [
      "FST_ERR_CTP_INVALID_MEDIA_TYPE",
      "undefined; validation errors have no code",
      "ERR_VALIDATION_CUSTOM",
      "FST_ERR_VALIDATION, with error.statusCode 400 and error.validationContext naming the part"
    ],
    "correctIndex": 3,
    "explanation": "attachValidation docs confirm the validation Error carries code FST_ERR_VALIDATION, statusCode 400, validation, and validationContext. Matching error.code/validation is the supported branching mechanism.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "A 200 response schema declares created: { type: 'string', format: 'date-time' }. The handler returns { created: new Date(0) }. What does fast-json-stringify emit?",
    "options": [
      "'1970-01-01T00:00:00.000Z' formatted per the schema",
      "The Date object raw (invalid JSON)",
      "0",
      "A serialization error at boot"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify understands schema formats and serializes Dates accordingly when a format is declared. Without the format the value may be coerced differently, which is why schemas pin the contract.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "A response schema for an array declares items with properties { id } only. The handler returns [{ id: 1, secret: 's' }, { id: 2, secret: 't' }]. What is sent?",
    "options": [
      "Both objects untouched",
      "[{ id: 1 }, { id: 2 }] with secrets stripped per item",
      "A 500 serialization error",
      "Only the first item"
    ],
    "correctIndex": 1,
    "explanation": "Item schemas apply per element during serialization, so whitelisting works recursively. This is the payoff of declaring nested response contracts instead of trusting handler returns.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "One route sets serializerCompiler: () => (data) => JSON.stringify(data) while its 200 schema lists only id. The handler returns { id: 1, name: 'Ada' }. What is sent for that route?",
    "options": [
      "{ id: 1 } only, schema still enforced",
      "A compile error at registration",
      "{ id: 1, name: 'Ada' } because the custom serializer bypasses schema stripping",
      "Empty body"
    ],
    "correctIndex": 2,
    "explanation": "Per-route serializerCompiler overrides fast-json-stringify for that route. Any properties the schema would have stripped now pass through JSON.stringify untouched.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "A 200 response schema has content: { 'application/json': { schema: { properties: { a } } }, 'application/vnd.v1+json': { schema: { properties: { b } } } }. The handler does reply.type('application/vnd.v1+json').send({ a: 1, b: 2 }). What is sent?",
    "options": [
      "{ a: 1 }",
      "Both a and b",
      "A 406 error",
      "{ b: 2 } per the vnd.v1+json schema"
    ],
    "correctIndex": 3,
    "explanation": "Content-keyed response schemas select serialization by the response content type. Setting reply.type() to the vendor media type picks the matching contract and strips the rest.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "A preSerialization hook wraps payload as { wrapped: payload }, but the 200 response schema declares top-level { id, name } (no wrapped). The handler returns { id: 1, name: 'Ada' }. What does the client receive?",
    "options": [
      "An object missing id/name (serializer applies the schema to the wrapped shape, stripping non-schema keys)",
      "{ id: 1, name: 'Ada' } unchanged",
      "A 500 error",
      "{ wrapped: { id: 1, name: 'Ada' } }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization runs before serialization, so schema and hook shape must agree. Wrapping transforms the payload away from the declared contract and the serializer drops what does not match.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "serialization",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "An async handler sends reply.send({ ok: 1 }) and then throws Error('late'). What does the client get, and where does 'late' go?",
    "options": [
      "500 replacing the body",
      "The already-sent { ok: 1 } response stands; the late error is logged (response already sent cannot be rewritten)",
      "Both payloads concatenated",
      "The process crashes"
    ],
    "correctIndex": 1,
    "explanation": "Once reply.send() completes the response, the error handler cannot unsend it. Fastify logs the post-send error (and warns about already-sent conditions) instead of corrupting the response.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "A callback plugin calls done(new Error('db down')). The app uses fastify.ready((err) => { ... }). What does the ready callback observe?",
    "options": [
      "err === null always",
      "The error only appears on first request",
      "err.message 'db down', so startup can fail fast instead of listening half-configured",
      "ready never fires on plugin errors"
    ],
    "correctIndex": 2,
    "explanation": "Avvio delivers plugin load errors to ready(); listen() is a specialized ready and surfaces them the same way. Checking err there prevents serving routes whose dependencies never loaded.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "A plugin decorates reply.shout = () => 'hi' inside its encapsulated scope. A root route calls reply.shout(). What happens?",
    "options": [
      "'hi' is sent",
      "Boot fails with FST_ERR_DEC_ALREADY_PRESENT",
      "The decorator is hoisted to root at registration",
      "TypeError at runtime (reply.shout is undefined outside the scope), surfacing as a 500 via the error handler"
    ],
    "correctIndex": 3,
    "explanation": "decorateReply follows encapsulation like every decoration. Root routes cannot rely on child-scope reply helpers; fp-wrap the plugin or decorate at the needed ancestor level.",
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
    "question": "With declare module 'fastify' adding FastifyRequest.user, a hook assigns request.user = { id: 1 } and a handler reads req.user?.id. With strict TS, what is the outcome?",
    "options": [
      "Compiles cleanly; user is typed (optional) on every request",
      "Compile error: augmentation is ignored",
      "Runtime error on assignment",
      "Assigning undeclared props is allowed silently"
    ],
    "correctIndex": 0,
    "explanation": "Augmentation merges into the request interface, so hook assignments and handler reads check against the same User type. The optional marker (?.) reflects requests where no hook populated it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "A handler does req.log.child({ component: 'auth' }).info('checked'). What do emitted lines from that child contain?",
    "options": [
      "No component field",
      "component: 'auth' merged into every line from the child, plus reqId bindings",
      "A separate log file",
      "Only the message"
    ],
    "correctIndex": 1,
    "explanation": "pino child() extends bindings for the derived logger. The request-scoped logger already carries reqId, so auth lines stay correlatable while gaining component context.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "A test passes a custom loggerInstance: pino({ level: 'silent' }) to Fastify(). Request logs and handler req.log.error calls produce what output during the test?",
    "options": [
      "Console spam as usual",
      "Boot fails because loggerInstance requires logger: true",
      "No log output at all; the injected silent logger replaces Fastify's default instance",
      "Only errors print"
    ],
    "correctIndex": 2,
    "explanation": "Supplying loggerInstance swaps in your pino instance (children derive from it). Silent level is a common test setting to keep TAP output clean while still exercising logging code paths.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "testing-inject"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "A test needs a real WebSocket handshake (upgrade + frames). inject() cannot do it. What is the correct approach?",
    "options": [
      "inject with websocket: true header",
      "inject upgrade option",
      "WebSocket routes cannot be tested by Fastify",
      "await app.listen({ port: 0 }) to bind an ephemeral port, connect a real ws client, then close the app"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request simulates HTTP requests, not socket upgrades. Ephemeral-port listen() plus a real ws client covers the upgrade path, and close() in teardown releases the port.",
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
    "question": "A headers schema declares required: ['X-Api-Key'] with property 'X-Api-Key'. A client sends header 'x-api-key: secret'. What happens?",
    "options": [
      "Validation passes; Fastify normalizes schema header names to lowercase matching Node's",
      "400 because case differs",
      "400 because required entries are not normalized",
      "Boot throws on mixed case"
    ],
    "correctIndex": 0,
    "explanation": "Known-name assertions (properties, required, dependencies) are lowercased before compilation. Only regex patterns like propertyNames.pattern must be authored against lowercase names.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "A body schema is { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } } with Fastify's default Ajv options. A POST sends { name: 'Ada', admin: true }. What does the handler see?",
    "options": [
      "400 because admin is not allowed",
      "{ name: 'Ada' } with admin removed (default removeAdditional strips extras when additionalProperties is false)",
      "{ name: 'Ada', admin: true } untouched",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Fastify's baseline Ajv sets removeAdditional: true, which activates exactly when additionalProperties is false: extras are dropped instead of failing. Set removeAdditional: false if you want strict rejection.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "A body schema property role has default 'user'. A POST omits role. What does the handler read for req.body.role?",
    "options": [
      "undefined",
      "400 missing required",
      "'user', applied by Ajv useDefaults during validation",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "useDefaults is enabled in Fastify's default Ajv config, so declared defaults materialize before preHandler/handler. The same mechanism powers querystring defaults.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "A params schema declares id: { type: 'string', pattern: '^\\d+$' }. GET /users/abc arrives. What happens?",
    "options": [
      "The handler runs with id 'abc'",
      "404 because the route regex excludes it",
      "500 serialization error",
      "400 validation error; 'abc' violates the digit pattern"
    ],
    "correctIndex": 3,
    "explanation": "The route matches (params are strings), then Ajv enforces the pattern during validation and short-circuits with 400. Route-level regex params would 404 instead—an observable design choice.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Routes GET /users/me (returns { me: true }) and GET /users/:id (returns { id }) are both registered. GET /users/me arrives. Which handler runs?",
    "options": [
      "The static /users/me handler, because static segments are checked before parametric ones",
      "The parametric one; registered last wins",
      "Both run in sequence",
      "A duplicate-route error at boot"
    ],
    "correctIndex": 0,
    "explanation": "find-my-way prioritizes static over parametric at the same tree position regardless of registration order, so literal 'me' never gets captured as an id.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "A plugin with prefix '/api' registers GET /. No prefixTrailingSlash is set. Which requests match?",
    "options": [
      "Only /api/",
      "Both /api and /api/ (default 'both' handling for the '/' route under a non-slash-terminated prefix)",
      "Only /api",
      "Neither; root routes need a path"
    ],
    "correctIndex": 1,
    "explanation": "With a prefix not ending in '/', the '/' route matches both spellings by default. prefixTrailingSlash ('slash'/'no-slash') narrows this when the distinction matters.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Two versioned handlers exist for GET /: version '1.2.0' returns { v: '1.2' }, version '1.0.0' returns { v: '1.0' }. A request sends Accept-Version: 1.x. What is returned?",
    "options": [
      "{ v: '1.0' } (first registered)",
      "404",
      "{ v: '1.2' }; when several versions are compatible, Fastify chooses the highest",
      "400"
    ],
    "correctIndex": 2,
    "explanation": "Version constraints match semver ranges against the Accept-Version header and prefer the highest compatible declared version, so 1.x resolves to the 1.2.0 handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "A child plugin (prefix /api) sets setErrorHandler sending 422 { scope: 'child' } for validation errors; root's handler sends 400. An invalid body hits a child POST route. What status/body does the client receive?",
    "options": [
      "400 from the root handler",
      "500 default envelope",
      "The handler runs with attachValidation semantics automatically",
      "422 { scope: 'child' } because error handlers are encapsulated and the child's governs its routes"
    ],
    "correctIndex": 3,
    "explanation": "Validation errors flow to the nearest error handler in the route's context chain. The child's custom handler therefore formats failures for its subtree while root routes keep the default 400.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation",
      "schemas-and-validation"
    ]
  }
];
