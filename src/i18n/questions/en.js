// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Which factory option makes the router retry vaguely spelled wildcard paths by also matching a parametrized sibling?",
    "options": [
      "Wildcard matching in find-my-way is fixed; there is no factory fallback option",
      "maxParamLength, which caps captured segment length for every route",
      "ignoreTrailingSlash alone creates wildcard fallback routes",
      "caseSensitive false makes wildcards parametric"
    ],
    "correctIndex": 0,
    "explanation": "There is no such fallback: wildcard, parametric, and static matching are structural in find-my-way. Define the parametrised route explicitly if a fallback is needed.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What does the router option maxParamLength limit?",
    "options": [
      "The total URL length",
      "The length of any captured parametric segment; longer matches fail to match that route",
      "Only the querystring length",
      "The response body size"
    ],
    "correctIndex": 1,
    "explanation": "maxParamLength bounds a single captured parameter. A segment longer than the limit simply does not match that parametrised route, often producing a 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What is reply.sent used for?",
    "options": [
      "It counts bytes sent on the socket",
      "It marks the reply as sent so later send attempts are ignored or warned about",
      "It is set to true only after onResponse",
      "It stores the HTTP status code"
    ],
    "correctIndex": 2,
    "explanation": "reply.sent becomes true once a payload has been sent. Code can check it to avoid a second send, which otherwise triggers Fastify's already-sent warning path.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What does reply.getHeader(name) return?",
    "options": [
      "All response headers as an object",
      "Only headers set through reply.header()",
      "The request's header of that name",
      "The value of a response header already set, or undefined if absent"
    ],
    "correctIndex": 3,
    "explanation": "getHeader reads a header previously set on the reply. It does not read request headers; those are read from request.headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Why does Fastify warn against allowing user input to define JSON Schemas?",
    "options": [
      "Users could choose faster schemas",
      "User-supplied schemas could attack the validator or leak data, so schemas must be treated as trusted code",
      "Ajv cannot compile dynamic schemas",
      "Schemas only work as literals"
    ],
    "correctIndex": 1,
    "explanation": "A schema controls validation work and can contain patterns or references with denial-of-service potential. Treat schema definitions as application code, never as client data.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does additionalProperties: false do in a body schema?",
    "options": [
      "It removes unknown properties before the handler",
      "It rejects any property not declared in properties",
      "It allows every extra property",
      "It applies schema defaults to extras"
    ],
    "correctIndex": 1,
    "explanation": "With additionalProperties false, Ajv fails validation when the payload carries undeclared keys. Without it, extra keys normally pass through to the handler unchanged.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What must a shared schema contain to be referenced with { $ref: 'mySchema#/definitions/id' }?",
    "options": [
      "A route URL",
      "Only a title field",
      "An $id of mySchema and a definitions.id subschema to resolve the fragment",
      "The schema must be fetched from a CDN"
    ],
    "correctIndex": 2,
    "explanation": "addSchema registers the schema under its $id, and the fragment after # selects a nested subschema such as definitions/id. Both pieces must exist or compilation fails.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Why compile response schemas ahead of time with fast-json-stringify?",
    "options": [
      "To return stack traces faster",
      "Only to validate responses",
      "To let clients choose the schema",
      "Compiled serializers are fast functions that encode only declared fields, improving throughput and preventing leaks"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify generates a specialized serializer per schema at boot. That removes per-request schema interpretation and guarantees undeclared fields are omitted.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Which hook runs just before the handler, after validation?",
    "options": [
      "preHandler, the last hook stage before the handler itself",
      "onRequest, before parsing",
      "preParsing, before the body is read",
      "onResponse, after sending"
    ],
    "correctIndex": 0,
    "explanation": "Lifecycle order is onRequest, preParsing, preValidation, validation, preHandler, then the handler. That is why preHandler is the place for auth checks needing validated, parsed input.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What is the purpose of the preValidation hook?",
    "options": [
      "It runs after serialization",
      "It can modify parsed input before schema validation runs",
      "It replaces the handler",
      "It only logs the response"
    ],
    "correctIndex": 1,
    "explanation": "preValidation hooks receive the parsed request before validation and may mutate body, query, params, or headers. Mutations then face the schema, so generated required fields can pass.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What should a custom content-type parser do with an unsupported charset in Content-Type?",
    "options": [
      "Ignore it silently",
      "Pass it to JSON parser",
      "Reject or handle it, since the built-in JSON parser only supports utf-8 charsets",
      "Treat body as empty"
    ],
    "correctIndex": 2,
    "explanation": "The built-in JSON parser refuses non-utf-8 charsets such as latin1. A custom parser must do its own decoding for such bodies rather than assuming the default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does the encapsulated-child rule mean for plugins loaded with register() without fastify-plugin?",
    "options": [
      "They share the root instance object directly",
      "They run in parallel by default",
      "They cannot register routes",
      "They get a child instance prototype-chained to the parent, so decorations stay scoped unless the child mutates inherited objects"
    ],
    "correctIndex": 3,
    "explanation": "Each register() creates an encapsulated context inheriting decorations from ancestors. Mutating an inherited object is visible upward, but reassigning a new decoration is not.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "When would you deliberately use fastify-plugin on a small utility plugin?",
    "options": [
      "When its hooks and decorations must apply application-wide instead of breaking encapsulation",
      "When you want a route prefix",
      "When the plugin must be async",
      "When routes should be hidden"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin skips the override that creates a child scope, so the utility decorates the parent instance directly. That is intended for shared infra such as a db connector.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does decorateReply add compared with decorating the instance?",
    "options": [
      "A method on the Fastify instance",
      "A property or function available on every reply object in scope, with this bound to the reply",
      "A route schema helper",
      "A new HTTP method"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply extends the reply prototype in scope, so handlers can call reply.helper(). Inside it, this is the reply, enabling chaining such as return this.code(200).send(data).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Which factory option sets the querystring parser used for request.query?",
    "options": [
      "querystringParser function",
      "setQueryParser is only a route option",
      "Only schema coercion parses querystrings",
      "querystringParser as a string name"
    ],
    "correctIndex": 0,
    "explanation": "Fastify() accepts a querystringParser factory option to replace the default parser. The lowercase-key normalization for headers does not apply here; query keys keep their case.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "How does Fastify decide the status code for an error thrown without statusCode?",
    "options": [
      "It always uses 400",
      "It reads the first digit of the message",
      "It propagates the Node socket code",
      "It defaults to 500, while an error.statusCode or status property overrides it"
    ],
    "correctIndex": 3,
    "explanation": "The default error handler uses error.statusCode (or status) when present and valid, otherwise 500. Client-facing messages for 5xx are not exposed by default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What can a custom genReqId function use to derive per-request ids?",
    "options": [
      "Only a counter, called once at boot",
      "The raw request passed to it, for example an incoming x-request-id header, so ids can align with upstream trace ids",
      "The Fastify reply object",
      "The route schema"
    ],
    "correctIndex": 1,
    "explanation": "genReqId is invoked per request with the raw request, so implementations can reuse a client-supplied header or mint a fresh id. The returned value becomes request.id and appears in log lines.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Why prefer inject() over listen() in unit tests for most handlers?",
    "options": [
      "inject() skips validation",
      "inject() opens a real port faster",
      "inject() runs the full lifecycle in-process without sockets, ports, or network flakiness",
      "inject() cannot test error paths"
    ],
    "correctIndex": 2,
    "explanation": "inject uses light-my-request to dispatch through routing, hooks, validation, and serialization without listening. It is faster and hermetic, though real-socket behaviours still need a listening server test.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What happens to ordinary HTTP behaviour on a path whose route uses websocket: true?",
    "options": [
      "HTTP GET returns the handler payload as JSON",
      "The route becomes a WebSocket endpoint; a non-upgrade HTTP request does not run the (socket, req) handler as HTTP",
      "Both protocols share the handler signature",
      "Fastify answers 101 to every request"
    ],
    "correctIndex": 1,
    "explanation": "websocket:true changes the handler contract to (socket, req) for upgraded connections. Normal HTTP handlers live on separate routes without that option.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What does interface merging allow for FastifyReply in TypeScript?",
    "options": [
      "It replaces the reply class",
      "It adds generics without declaration",
      "It only works for instances",
      "declare module 'fastify' augmentation can add typed custom reply properties alongside decorateReply"
    ],
    "correctIndex": 3,
    "explanation": "Augmenting FastifyReply (like FastifyInstance or FastifyRequest) gives compile-time types for reply.decorations. Runtime still requires decorateReply or a plugin to install the value.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What is the purpose of a type provider's response typing in Fastify?",
    "options": [
      "It types reply.send() payloads (and status codes) from the route definition so mismatches fail at compile time",
      "It chooses the HTTP status automatically",
      "It serializes responses at runtime",
      "It replaces schemas entirely in every app"
    ],
    "correctIndex": 0,
    "explanation": "Schema-driven providers derive the Reply generic from schemas, so send() arguments are checked against declared responses. Runtime serialization still follows the schemas themselves.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Why bind to '::' instead of '0.0.0.0' in some container deployments?",
    "options": [
      "Fastify prefers IPv6 names",
      "'::' listens on all interfaces including IPv6, and on dual-stack hosts also accepts IPv4, whereas 0.0.0.0 is IPv4-only",
      "'::' disables logging",
      "Port publishing requires IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Binding 0.0.0.0 covers IPv4 interfaces only. Binding :: covers IPv6 and, on dual-stack systems, IPv4-mapped connections, which containers often expect.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What is the difference between close() resolving and the process actually exiting?",
    "options": [
      "close() terminating the process is automatic",
      "Nothing; close() calls process.exit",
      "close() finishes server and plugin cleanup, but process exit remains the application's responsibility (or the platform killing it)",
      "close() only closes the logger"
    ],
    "correctIndex": 2,
    "explanation": "fastify.close() stops accepting, drains, and runs onClose hooks, then resolves. Timers, intervals, or other handles your code opened can still keep the process alive unless cleaned up.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Why should route registration be finished before listen() is awaited in normal code?",
    "options": [
      "Routes can be added but never matched afterwards",
      "Listen freezes nothing",
      "Plugins load lazily on first request",
      "After boot the router is effectively frozen; late register() calls do not reliably add routes to a listening server"
    ],
    "correctIndex": 3,
    "explanation": "Boot loads queued plugins and compiles routes, after which the radix tree is in use. Register everything first, then listen or inject, rather than adding routes mid-flight.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What does returning a promise from a callback-style (done) hook cause?",
    "options": [
      "Fastify ignores the promise and waits for done, so mixed styles can hang or double-complete",
      "Fastify uses the promise instead of done automatically",
      "The hook is forced synchronous",
      "done becomes optional with no warning"
    ],
    "correctIndex": 0,
    "explanation": "A hook must use one completion style: callback done, async/await, or returning a promise. Mixing them leads to double invocation or a hook that never signals completion.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does the router option ignoreDuplicateSlashes do?",
    "options": [
      "It removes slashes from response bodies",
      "It makes // in a URL fail routing",
      "It treats repeated slashes in the path as one slash when matching routes",
      "It only affects querystring parsing"
    ],
    "correctIndex": 2,
    "explanation": "With ignoreDuplicateSlashes, //users is matched like /users because duplicate separators are collapsed during matching. It is a find-my-way router option set at factory time.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What is fastify.printRoutes() used for?",
    "options": [
      "It prints request bodies to the log",
      "It starts listening on all routes",
      "It registers routes from a file",
      "It prints the route tree so you can inspect exactly what was registered, including prefixes and constraints"
    ],
    "correctIndex": 3,
    "explanation": "printRoutes renders the find-my-way tree for debugging prefix or registration mistakes. It is diagnostic output only; it does not change routing behaviour.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What does the serverFactory factory option let you supply?",
    "options": [
      "A custom function to create the underlying HTTP server (for example an HTTP/2 or HTTPS server) instead of Node's default",
      "A factory for route handlers",
      "A schema compiler factory",
      "A logger transport factory only"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory replaces how Fastify constructs its server, which is how HTTP/2 or custom TLS servers are plugged in. Fastify then attaches its request handler to the returned server.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What does maxRequestsPerSocket limit on the underlying Node server?",
    "options": [
      "The number of routes per plugin",
      "How many requests are served on one keep-alive socket before it is closed and must be reopened",
      "The maximum concurrent handlers",
      "The request body size"
    ],
    "correctIndex": 1,
    "explanation": "maxRequestsPerSocket is passed through to the HTTP server. Capping requests per socket bounds long-lived keep-alive connections, at the cost of occasional new connections.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What does reply.type(contentType) do before send()?",
    "options": [
      "It validates the payload against a schema",
      "It sets a request header",
      "It sets the response Content-Type header explicitly and returns the reply for chaining",
      "It chooses the serializer by status code"
    ],
    "correctIndex": 2,
    "explanation": "reply.type sets Content-Type for the upcoming response. Sending an object normally defaults to application/json; type() overrides that, for example to text/plain or a vendor media type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What Content-Type does Fastify assume when a handler sends a string without calling reply.type()?",
    "options": [
      "application/json",
      "application/octet-stream",
      "text/html",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 3,
    "explanation": "Strings are sent as text/plain (with charset) unless type() says otherwise, while objects default to JSON. Buffers default to application/octet-stream.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "serialization"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "With trustProxy enabled, what do request.hostname and request.protocol reflect?",
    "options": [
      "Values derived from X-Forwarded-Host and X-Forwarded-Proto when present, falling back to the direct connection otherwise",
      "Only the Host header, proxies ignored",
      "Schema-defined values",
      "The listen address always"
    ],
    "correctIndex": 0,
    "explanation": "Behind a proxy, hostname and protocol read the forwarding headers so generated URLs use the public scheme and host. Without trustProxy they come from the direct socket and Host header.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What do removeContentTypeParser and removeAllContentTypeParsers do?",
    "options": [
      "They delete routes for a content type",
      "They unregister custom or built-in parsers (one media type, or all), the supported way to replace a built-in parser such as JSON",
      "They disable body parsing globally",
      "They remove schemas"
    ],
    "correctIndex": 1,
    "explanation": "Adding a parser for an already-handled type throws. Remove the existing parser first, then register your replacement; removeAllContentTypeParsers clears the registry for a rebuild.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What happens if two addSchema() calls register the same $id in one scope?",
    "options": [
      "The second silently overwrites the first",
      "Both schemas merge",
      "Boot/compilation fails because the $id is already registered in that scope",
      "Only routes using $ref notice later"
    ],
    "correctIndex": 2,
    "explanation": "Duplicate $id registration in the same encapsulation scope is an error, preventing ambiguous $ref resolution. Use distinct ids, or register the shared schema once in an ancestor scope.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Can a response schema describe a bare string or array payload instead of an object?",
    "options": [
      "No, schemas must be objects",
      "Only objects can be sent",
      "Arrays must be wrapped in objects",
      "Yes: the schema may declare type string, array, number, and so on at the root, with items for arrays"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify compiles any root type. An array schema ({ type: 'array', items: {...} }) whitelists each element, and a string schema serializes string payloads.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What does setting ajv customOptions.allErrors to true change?",
    "options": [
      "Ajv reports all validation errors instead of stopping at the first, which schemaErrorFormatter can then use in full",
      "Validation is disabled",
      "Every error becomes a 500",
      "Response serialization changes"
    ],
    "correctIndex": 0,
    "explanation": "Fastify defaults to allErrors false to bound work from hostile payloads. Enabling it collects every error, useful for richer messages but a deliberate DoS trade-off.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "In @fastify/websocket, what does the maxPayload option forwarded to ws control?",
    "options": [
      "The HTTP request body size",
      "The maximum message/frame payload accepted on a WebSocket connection; oversized messages close the connection",
      "The number of sockets",
      "Only outgoing messages"
    ],
    "correctIndex": 1,
    "explanation": "maxPayload is a ws-server safeguard passed through by the plugin. Exceeding it terminates the connection, protecting the server from oversized frames.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What signature does FastifyPluginCallback describe?",
    "options": [
      "(req, reply, done) => void",
      "Routes only, no instance",
      "A plugin function (instance, options, done) => void in callback style, generic over server/options types",
      "An async function returning a promise"
    ],
    "correctIndex": 2,
    "explanation": "FastifyPluginCallback types the done-callback plugin form, while FastifyPluginAsync types the promise form. Using the matching type checks done usage and option shapes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "If withTypeProvider is called halfway through route registration, which routes get the new provider?",
    "options": [
      "Routes registered before the call, retroactively",
      "All routes in the app",
      "Only routes inside plugins",
      "Routes registered after the call on that instance chain; earlier routes keep their previous typing"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider returns a newly typed instance for subsequent registrations. It does not retype routes already registered with the old provider, so attach it early.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Why separate liveness and readiness endpoints in a deployed Fastify service?",
    "options": [
      "Liveness answers cheaply that the process is up, while readiness additionally checks dependencies before traffic is routed",
      "Both must hit the database",
      "Readiness returns response bodies",
      "Orchestrators only use readiness"
    ],
    "correctIndex": 0,
    "explanation": "Liveness should not depend on downstream systems, or a db outage restarts healthy processes. Readiness gates traffic until dependencies the route needs are reachable.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What is the effect of forceCloseConnections: 'idle' during close()?",
    "options": [
      "It rejects all new requests with 503",
      "It forcibly closes only idle connections, letting in-flight requests finish",
      "It kills in-flight requests immediately",
      "It disables keep-alive forever"
    ],
    "correctIndex": 1,
    "explanation": "The 'idle' setting targets idle keep-alive sockets that would otherwise delay shutdown, without aborting requests already being handled. A boolean true is more aggressive.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Why is running pino pretty-printing in production discouraged?",
    "options": [
      "Pretty output cannot be parsed by log shippers",
      "Pretty mode uses a worker transport that adds overhead and formats for humans, not for aggregation pipelines",
      "It disables JSON logs entirely",
      "It changes log levels"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty is a development aid: transforming every line in a worker thread costs throughput and breaks machine parsing. Ship raw JSON lines in production and pretty-print, if at all, at consumption time.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Why branch on error.code in a custom error handler instead of matching message text?",
    "options": [
      "Messages are localized",
      "Messages may be long",
      "Codes are always numeric",
      "Codes such as FST_ERR_VALIDATION are stable identifiers, while messages are human text that can change"
    ],
    "correctIndex": 3,
    "explanation": "Fastify errors carry stable FST_ERR_* codes. Matching code keeps special-casing (validation, parser limits, duplicate routes) robust across versions where wording may differ.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What argument does an onListen hook receive?",
    "options": [
      "The address the server is listening on",
      "Every route",
      "The request object",
      "Only the port number as an object"
    ],
    "correctIndex": 0,
    "explanation": "onListen hooks run after listen with the bound address. Inject-only tests never listen, so onListen does not run there, matching its socket-oriented purpose.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "In an async hook, what is throwing an error equivalent to?",
    "options": [
      "Logging and continuing",
      "Calling done(error): the request fails into the error handler and later hooks/handler are skipped",
      "Auto-sending a 200",
      "Retrying the hook"
    ],
    "correctIndex": 1,
    "explanation": "A rejected async hook is treated like done(error). Fastify routes it to the error handler, so async hooks should throw deliberately rather than swallow mistakes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Why decorate with a Symbol key in some plugins?",
    "options": [
      "Symbols are faster",
      "Symbols print prettier",
      "A Symbol-named decoration cannot collide with string-named decorations from other plugins in the same scope",
      "Symbols skip encapsulation"
    ],
    "correctIndex": 2,
    "explanation": "Duplicate string names throw, so libraries use Symbol keys to avoid clashing with user decorations. Access uses the same exported Symbol with getDecorator/hasDecorator.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "A child scope decorates 'token' where the parent already has 'token'. Who sees which value?",
    "options": [
      "Boot throws everywhere",
      "The parent value is deleted",
      "Both scopes see the child value",
      "The child sees its own shadowing value, while the parent and siblings keep the parent value"
    ],
    "correctIndex": 3,
    "explanation": "Decorating the same name in a descendant scope shadows it there without mutating the ancestor. Duplicate checks apply per scope, so shadowing in children is allowed.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does passing https options to Fastify() do when no serverFactory is given?",
    "options": [
      "Fastify creates an HTTPS server with the supplied key/cert material for TLS termination in-process",
      "It only validates certificates",
      "It enables HTTP/2 automatically",
      "It stores options for a proxy"
    ],
    "correctIndex": 0,
    "explanation": "The https factory option forwards TLS options to Node's HTTPS server creation. Many deployments terminate TLS at a proxy instead and run plain HTTP internally.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "After SIGTERM starts close(), what should an application do if close() has not resolved within the orchestrator grace period?",
    "options": [
      "Wait forever",
      "Force-exit the process after cleanup attempts, because the orchestrator will SIGKILL anyway and an orderly log matters",
      "Register more routes",
      "Call listen() again"
    ],
    "correctIndex": 1,
    "explanation": "Grace periods are finite: if shutdown hangs (for example on leaked handles), exiting explicitly after a timeout avoids an uncontrolled SIGKILL. The timeout should exceed normal drain time.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Does a type provider alone change runtime validation or serialization?",
    "options": [
      "Always, it replaces Ajv",
      "Yes for every provider",
      "No: some providers (JSON-Schema-to-TS) are compile-time only, while others swap in validator/serializer compilers as part of the provider setup",
      "It disables schemas"
    ],
    "correctIndex": 2,
    "explanation": "Providers differ: schema-to-TS only infers types and leaves Ajv/fast-json-stringify at runtime, whereas zod-style providers install compilers so one definition drives both. Check what your provider actually wires up.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "ignoreDuplicateSlashes is enabled and GET /users/:id is registered. A request arrives for GET //users//42. What happens?",
    "options": [
      "404 because double slashes never match",
      "Boot fails",
      "The handler runs with params.id '42' after duplicate slashes are collapsed for matching",
      "The handler runs with an empty id"
    ],
    "correctIndex": 2,
    "explanation": "Duplicate-slash collapsing normalizes //users//42 to the single-slash shape for matching. The captured id is still the string '42'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "A handler does reply.type('text/plain').send('hello'). Without the type call it would send a string anyway. What does the client observe?",
    "options": [
      "Content-Type text/plain; charset=utf-8 with body hello",
      "Content-Type application/json",
      "A 415 error",
      "Body hello with no Content-Type"
    ],
    "correctIndex": 0,
    "explanation": "type() explicitly sets the response Content-Type and returns the reply. Sending a string then writes it as that media type.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "A handler calls reply.send({ a: 1 }), checks reply.sent (true), then calls reply.send({ b: 2 }). What does the client receive?",
    "options": [
      "Both objects merged",
      "{ a: 1 } only; the second send is ignored/warned as already sent",
      "{ b: 2 } only",
      "A 500 for double send"
    ],
    "correctIndex": 1,
    "explanation": "Once sent, further send attempts do not replace the response already committed. reply.sent is the guard to check before sending again.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "A body schema is { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } }. POST { name: 'Ada', admin: true } arrives. What happens?",
    "options": [
      "Handler runs and sees both fields",
      "Handler runs with admin stripped",
      "400 validation error before the handler, because admin is not allowed",
      "500 serialization error"
    ],
    "correctIndex": 2,
    "explanation": "additionalProperties false makes undeclared keys a validation failure unlike the default pass-through. The handler is skipped and the client gets the 400 envelope.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "addSchema registers $id 'common' with definitions: { id: { type: 'string', pattern: '^\\\\d+$' } }. A route body uses { $ref: 'common#/definitions/id' } for a field. POST with id 'abc' arrives. What happens?",
    "options": [
      "Handler runs; fragments are ignored",
      "Boot fails for missing $id",
      "The value is coerced to a number",
      "400 validation error because 'abc' fails the referenced pattern"
    ],
    "correctIndex": 3,
    "explanation": "The fragment selects definitions/id inside the registered common schema. Its pattern is enforced by Ajv, so a non-digit string fails validation before the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "A 200 response schema is { type: 'array', items: { type: 'object', properties: { id: { type: 'integer' } } } }. The handler returns [{ id: 1, secret: 's' }, { id: 2 }]. What is sent?",
    "options": [
      "[{ id: 1 }, { id: 2 }] with secret stripped from each item",
      "All fields including secret",
      "A serialization error for arrays",
      "Only the first item"
    ],
    "correctIndex": 0,
    "explanation": "Array root schemas apply the items schema per element. fast-json-stringify whitelists id in each object and drops secret.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "A body schema requires token. A preValidation hook sets request.body.token = 'generated' when missing. The client POSTs {} without token. What happens?",
    "options": [
      "400 before the hook",
      "Handler runs and sees token 'generated'; preValidation ran before validation satisfied the requirement",
      "Handler runs with token undefined",
      "Boot throws"
    ],
    "correctIndex": 1,
    "explanation": "preValidation executes after parsing but before schema validation, so its mutation is what validation checks. Generating required fields there is the documented use.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Code calls removeAllContentTypeParsers() and registers no replacements, then a POST with Content-Type application/json arrives. What happens?",
    "options": [
      "Built-in JSON parsing still works",
      "The body is ignored and handler runs",
      "415 Unsupported Media Type because no parser matches the media type",
      "500 parser crash"
    ],
    "correctIndex": 2,
    "explanation": "Removing all parsers leaves no handler for application/json. Fastify replies 415 before the route handler because the body cannot be parsed.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "A utility plugin wrapped with fastify-plugin decorates fastify.utils. It is registered first, then a routes plugin reads fastify.utils in its handler. What happens?",
    "options": [
      "Routes plugin throws decorator missing",
      "Only root sees utils",
      "Boot order randomizes it",
      "Handler reads fastify.utils successfully because skip-override exposes the decoration to later scopes"
    ],
    "correctIndex": 3,
    "explanation": "fastify-plugin breaks encapsulation for that plugin, and sequential loading makes the decoration available to subsequently registered plugins and root routes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Root decorates token 'root'. A child plugin decorates token 'child' and its handler returns this.token (function handler). A root handler returns this.token. What does each return?",
    "options": [
      "Child 'child', root 'root' (child scope shadows only itself)",
      "Both 'child'",
      "Both 'root'",
      "Boot fails duplicate decoration"
    ],
    "correctIndex": 0,
    "explanation": "Same-name decoration in a descendant scope shadows the ancestor value locally. The parent instance is unchanged, so root handlers still see 'root'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "A plugin decorates fastify[SYM] = 7 using an exported Symbol and a handler reads fastify.getDecorator(SYM). What is returned?",
    "options": [
      "undefined; symbols cannot be decorations",
      "7, the symbol-keyed decoration from scope",
      "A duplicate-name error at boot",
      "Only the property name string 'Symbol()'"
    ],
    "correctIndex": 1,
    "explanation": "Symbol keys are first-class decoration names, avoiding collisions with string keys. getDecorator with that same Symbol retrieves the value in scope.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "maxParamLength is set to 3 and route /files/:name exists. GET /files/abcdef arrives. What happens?",
    "options": [
      "Handler runs truncated to 'abc'",
      "Handler runs with name 'abcdef'",
      "404 because the captured segment exceeds the maximum length and the route does not match",
      "400 validation error"
    ],
    "correctIndex": 2,
    "explanation": "maxParamLength caps the captured segment length during matching. 'abcdef' is too long for :name, so find-my-way does not match that route.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "An async preHandler does await check(); if (!ok) throw Object.assign(new Error('denied'), { statusCode: 403 }). What happens on failure?",
    "options": [
      "Handler still runs",
      "Process crashes",
      "Request hangs",
      "Throwing in the async hook routes to the error handler with 403; the handler never runs"
    ],
    "correctIndex": 3,
    "explanation": "A rejected async hook is equivalent to done(error). The error handler produces the 403 response and later lifecycle stages are skipped.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "A custom setErrorHandler replies 422 when error.code === 'FST_ERR_VALIDATION', else reply.send(error). An invalid body arrives, then a handler throws a plain Error. What statuses result?",
    "options": [
      "422 for validation, 500 for the plain error",
      "400 for both",
      "422 for both",
      "500 for validation, 422 for plain"
    ],
    "correctIndex": 0,
    "explanation": "Validation failures carry the stable FST_ERR_VALIDATION code, so the branch catches them specifically. Plain errors fall through to reply.send(error) and default to 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "A test app uses logger with a pino-pretty transport. A handler calls req.log.info('hi'). What does the test output look like?",
    "options": [
      "Raw JSON with pid and hostname",
      "Nothing; pretty mode silences logs",
      "Human-formatted pretty lines (level, time, message) rather than raw JSON",
      "A startup error"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty formats lines for human reading via a transport. That is convenient in development terminals but is not the raw JSON production pipelines expect.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "A test calls inject({ url: '/search', querystring: { q: 'a b', page: 2 } }) against a handler echoing req.query (no schema). What does the handler see?",
    "options": [
      "{ q: 'a b', page: 2 } with page as a number",
      "{ q: 'a b', page: '2' } as strings, space encoded in transport",
      "{ q: 'a%20b' } raw",
      "Empty query"
    ],
    "correctIndex": 1,
    "explanation": "inject encodes the querystring object into the URL; without a schema the handler parses it back to strings. 'a b' survives as a decoded space in the value.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "request-reply"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "A websocket plugin forwards maxPayload: 10. A client sends a 100-byte text message. What happens to that connection?",
    "options": [
      "Message is truncated to 10 bytes and echoed",
      "Server echoes it anyway",
      "Only the sender is logged",
      "The oversized message is rejected and the connection is closed by the ws layer"
    ],
    "correctIndex": 3,
    "explanation": "ws enforces maxPayload on received frames. Exceeding it closes the connection rather than delivering the oversized message to the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "const plugin: FastifyPluginCallback = (instance, opts, done) => { instance.get('/x', handler); done(); }. The handler reads opts.prefix. What is opts here?",
    "options": [
      "The options object passed to register() for this plugin, typed by the plugin generic",
      "The Fastify instance itself",
      "Empty always",
      "Route options for /x"
    ],
    "correctIndex": 0,
    "explanation": "FastifyPluginCallback's middle parameter is the plugin options supplied at register(). Typing it checks access such as opts.prefix at compile time.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Routes A is registered, then app.withTypeProvider<JsonSchemaToTsProvider>() is chained, then route B is registered with as-const schemas. What typing applies?",
    "options": [
      "B gets schema-inferred types; A keeps its earlier (non-provider) typing",
      "Both retroactively inferred",
      "Neither gets provider types",
      "A fails to compile"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider changes the instance type for subsequent registrations only. Route A was already typed under the previous provider, while B benefits from the new inference.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "GET /health/live returns 200 unconditionally; GET /health/ready checks the database and currently fails. An orchestrator probes both during a db outage. What happens?",
    "options": [
      "Both endpoints fail and the pod restarts",
      "Liveness keeps passing so the process is not restarted, while readiness fails so traffic is withheld",
      "Readiness passes from cache",
      "Probes are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Separating the checks achieves exactly that: dependency failure removes readiness without killing a healthy process. Restarting would not fix the database.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "forceCloseConnections is 'idle'. close() is called with one in-flight request finishing and one idle keep-alive socket open. What completes?",
    "options": [
      "Close hangs on the idle socket",
      "In-flight request is aborted mid-response",
      "Close waits indefinitely",
      "The idle socket is closed, the in-flight request finishes, and close() resolves thereafter"
    ],
    "correctIndex": 3,
    "explanation": "'idle' targets sockets with no active request, which are the usual cause of close() hanging. In-flight work is allowed to drain before shutdown completes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "After registering app routes, a developer calls console.log(fastify.printRoutes()). What will the output show?",
    "options": [
      "An indented route tree listing registered paths with prefixes/methods",
      "Only the root '/' route",
      "Request logs",
      "An empty string"
    ],
    "correctIndex": 0,
    "explanation": "printRoutes renders the router tree so prefix and constraint mistakes are visible at a glance. It reflects what is registered at call time.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "trustProxy: true. A request arrives via a proxy with X-Forwarded-Host: api.example.com and X-Forwarded-Proto: https. A handler returns { host: req.hostname, proto: req.protocol }. What is returned?",
    "options": [
      "{ host: '127.0.0.1', proto: 'http' }",
      "{ host: 'api.example.com', proto: 'https' } from forwarding headers",
      "{ host: undefined, proto: undefined }",
      "A 400"
    ],
    "correctIndex": 1,
    "explanation": "With trustProxy, hostname/protocol honour X-Forwarded-Host/Proto. That restores the public-facing values the client actually used.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "A client POSTs application/json; charset=iso-8859-1 with a JSON body to a route using the built-in parser. What happens?",
    "options": [
      "Body parses as UTF-8 anyway",
      "Handler runs with mojibake",
      "415/parser error before the handler; the built-in parser only supports utf-8 charsets",
      "Boot fails"
    ],
    "correctIndex": 2,
    "explanation": "The built-in JSON parser restricts charsets to utf-8. Non-utf-8 JSON needs a custom parser that decodes the declared charset itself.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ajv customOptions sets allErrors: true and schemaErrorFormatter joins all messages with '; '. A body missing 'name' and with wrong-typed 'age' arrives. What does the client see?",
    "options": [
      "500 with both messages",
      "400 naming only the first error",
      "An empty 400 body",
      "400 whose message contains both field errors joined by the formatter"
    ],
    "correctIndex": 3,
    "explanation": "allErrors makes Ajv collect every failure, and the formatter receives them all. Its returned message becomes the 400 payload message, so both problems are reported.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "A 200 response schema is { type: 'number' }. The handler returns 42. What body does the client receive?",
    "options": [
      "42 as a JSON number body",
      "An object { value: 42 }",
      "A serialization error",
      "Empty body"
    ],
    "correctIndex": 0,
    "explanation": "Root schemas need not be objects: a number schema serializes the bare number. fast-json-stringify compiles that root type like any other.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "An onListen hook pushes 'listened' into an array. A test only uses await app.inject({ url: '/' }) and never calls listen(). What is in the array?",
    "options": [
      "['listened']",
      "[]; onListen requires an actual listen() and inject does not trigger it",
      "['ready']",
      "It throws"
    ],
    "correctIndex": 1,
    "explanation": "onListen fires with the bound address after listen(). inject boots plugins and routes without binding a socket, so no listen event occurs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "A plugin is registered but a route omits websocket: true and its handler returns { ok: true }. A plain HTTP GET to that path arrives. What happens?",
    "options": [
      "Upgrade is forced",
      "501 response",
      "JSON { ok: true } from the normal handler",
      "The socket handler signature is used"
    ],
    "correctIndex": 2,
    "explanation": "Without websocket: true the route is an ordinary HTTP route. Only routes opting in get the (socket, req) handler and upgrade interception.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "A route is written fastify.post<{ Body: { title: string } }>('/posts', handler) and inside handler code reads req.body.title.toUpperCase(). What does TypeScript conclude?",
    "options": [
      "title is any",
      "title is unknown",
      "The handler does not compile without a schema",
      "title is a string, so toUpperCase() type-checks against the declared Body generic"
    ],
    "correctIndex": 3,
    "explanation": "The Body generic shapes FastifyRequest for that route. req.body.title is therefore string at compile time, independent of any runtime schema.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "With a Zod-backed type provider and compilers installed, a POST route schema expects { count: number }. A client sends { count: 'three' }. What happens at runtime?",
    "options": [
      "400 validation error from the provider's validator compiler before the handler",
      "Handler runs with count as string",
      "Compile-time-only check, runtime passes",
      "500 serialization error"
    ],
    "correctIndex": 0,
    "explanation": "Zod providers wire runtime compilers, so invalid input fails validation before the handler just like Ajv schemas. This differs from compile-time-only providers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "A container app listens with host '::' on port 3000 and publishes 3000. An IPv4 client curls the published port. What is expected on a dual-stack host?",
    "options": [
      "Connection refused because :: is IPv6-only",
      "Reachable: :: binds all interfaces and accepts IPv4-mapped connections on dual-stack systems",
      "Fastify rejects IPv4 clients",
      "Redirect to IPv6"
    ],
    "correctIndex": 1,
    "explanation": "Binding :: listens on IPv6 and, where dual-stack is enabled, IPv4-mapped IPv6 addresses too. That is why '::' is a common container bind choice.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "SIGTERM handler: setTimeout(() => process.exit(1), 5000).unref(); await fastify.close(). Normal drain takes 100ms. What happens?",
    "options": [
      "Process waits full 5s then exits 1",
      "Exit code 0 is forced at 100ms",
      "Close never resolves",
      "close() resolves at ~100ms and the unref'd timer does not keep the process alive afterwards"
    ],
    "correctIndex": 3,
    "explanation": "The timer is only a watchdog for a hung close; unref means it cannot hold the event loop open by itself. A normal drain finishes and the process can exit promptly.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/echo', headers: { 'content-type': 'text/plain' }, payload: 'hello' }) hits a handler returning { body: req.body }. What does it return?",
    "options": [
      "{ body: 'hello' }",
      "{ body: { hello: true } }",
      "{ body: '' }",
      "415 because inject cannot send text"
    ],
    "correctIndex": 0,
    "explanation": "With an explicit text/plain header and string payload, the built-in text parser supplies the raw string as the body. inject does not force JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "An async handler does setTimeout(() => reply.send({ late: true }), 20); return reply;. The client waits. What is sent?",
    "options": [
      "An immediate empty response",
      "{ late: true } when the timer sends, because returning reply makes Fastify wait",
      "A 500 undefined-payload error",
      "Nothing ever"
    ],
    "correctIndex": 1,
    "explanation": "Returning (or awaiting) reply tells Fastify the response will be sent externally, so it does not auto-send the resolved value first. The delayed send then completes the response.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "A handler does return reply.code(301).redirect('/new'). What does the client observe?",
    "options": [
      "200 with body /new",
      "301 executed twice",
      "301 status with Location: /new and no meaningful body",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "redirect sets Location and sends the redirect response with the given status. Chaining code(301) before it keeps the permanent-redirect semantics.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "A querystring schema declares verbose: { type: 'boolean' }. GET /?verbose=true reaches the handler. What is req.query.verbose?",
    "options": [
      "'true' string",
      "undefined",
      "true boolean, coerced by Ajv from the querystring string",
      "An array [true]"
    ],
    "correctIndex": 2,
    "explanation": "Fastify's default Ajv coercion converts 'true' to boolean true for a boolean-typed query property before the handler runs.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Two plugins in the same scope both call addSchema({ $id: 'user', ... }) with different shapes, then ready() is awaited. What happens?",
    "options": [
      "Second schema wins silently",
      "Routes pick the newer shape",
      "Both coexist",
      "Boot/compilation fails with a duplicate $id error for that scope"
    ],
    "correctIndex": 3,
    "explanation": "$id uniqueness per scope prevents ambiguous references. Register the shared schema once with a single shape instead of re-adding it per plugin.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Response schemas are { default: { properties: { msg } }, 200: { properties: { id } } }. A handler replies 200 { id: 1, msg: 'hi' }, and another replies 201 { id: 2, msg: 'yo' }. What is sent in each case?",
    "options": [
      "200: { id: 1 }; 201: { msg: 'yo' } via the default schema",
      "Both send everything",
      "Both send nothing",
      "200 uses default, 201 uses 200 schema"
    ],
    "correctIndex": 0,
    "explanation": "The specific 200 schema wins for 200s, while unmatched codes such as 201 fall back to default. Each response is whitelisted by its applicable schema.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "A custom parser for application/x-shout parses the string body to { shout: body.toUpperCase() }. A POST with body 'hey' arrives and the handler returns req.body. What is sent?",
    "options": [
      "{ shout: 'HEY' } from the parser-produced object",
      "{ shout: 'hey' }",
      "'HEY' raw string",
      "415 because the type is custom"
    ],
    "correctIndex": 1,
    "explanation": "Whatever a content-type parser returns becomes request.body. Here the parser's object flows to the handler and is serialized back as JSON.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "fastify.register(plugin, () => ({ token: fastify.token })) runs after a fastify-plugin plugin decorated token 'abc'. What token value does plugin receive?",
    "options": [
      "undefined, options are static",
      "The whole instance",
      "'abc', evaluated from the parent at registration time",
      "Boot fails"
    ],
    "correctIndex": 2,
    "explanation": "A register options function receives the current parent instance, so decorations from earlier plugins can be forwarded as plugin options in load order.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Root decorates items = []. A child plugin (no fp) pushes 'child' into this.items during load. A root handler later returns fastify.items. What does it contain?",
    "options": [
      "[] unchanged",
      "['child'] mutated through the inherited array",
      "Undefined",
      "Boot duplicate error"
    ],
    "correctIndex": 3,
    "explanation": "Encapsulation shares inherited objects by reference: pushing mutates the parent's array. Reassigning a new array in the child would instead shadow locally.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "decorateReply('ok', function (data) { return this.code(200).send({ data }) }) is registered at root. A handler does return reply.ok(5) inside an async function. What is sent?",
    "options": [
      "{ data: 5 } with 200, because this is the reply inside the decorator",
      "{ data: undefined }",
      "500 this-binding error",
      "A redirect"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply functions run with this bound to the reply when called as reply.ok(). Returning its result (the reply) from an async handler preserves the sent payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "genReqId returns 'trace-9'. A handler calls req.log.info({ userId: 9 }, 'login'). What reqId appears on the log line?",
    "options": [
      "A random UUID instead",
      "'trace-9', the generated request id carried by the child logger",
      "undefined",
      "The userId value"
    ],
    "correctIndex": 1,
    "explanation": "The per-request child logger is bound with the generated id. Lines from that request carry reqId 'trace-9' alongside the logged fields.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Route /posts/:id? is registered. GET /posts arrives and the handler returns { id: req.params.id ?? null }. What is sent?",
    "options": [
      "{ id: 'posts' }",
      "{ id: '' }",
      "{ id: null } because the optional parameter is absent",
      "{ id: 0 }"
    ],
    "correctIndex": 2,
    "explanation": "The trailing ? makes :id optional, so /posts matches with params.id undefined. The handler's ?? turns that into null in the payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "A handler throws Object.assign(new Error('bad'), { statusCode: 400, validation: [{ instancePath: '/x' }], validationContext: 'body' }). A custom error handler replies { ctx: error.validationContext, count: error.validation.length }. What is sent?",
    "options": [
      "500 generic",
      "400 with default envelope only",
      "An empty body",
      "400 with { ctx: 'body', count: 1 } from the error's validation fields"
    ],
    "correctIndex": 3,
    "explanation": "Error objects reaching the handler keep custom fields such as validation and validationContext. The handler can branch on them while reply.send normally preserves the status.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "An onSend hook does reply.header('x-on-send', 'yes'); return payload;. A handler sends { ok: true } with no onSend response schema. What does the client observe?",
    "options": [
      "x-on-send: yes header plus the JSON body",
      "Header stripped by Fastify",
      "A 500 from header mutation",
      "Only the header, no body"
    ],
    "correctIndex": 0,
    "explanation": "onSend runs before the payload is written, so headers set on the reply there still reach the client. Returning the payload unchanged keeps the body intact.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "listen({ port: 0 }) is called and startup then reads fastify.server.address().port. What value is logged?",
    "options": [
      "0 exactly",
      "The OS-assigned ephemeral port (> 0)",
      "3000 default",
      "null because address is unavailable"
    ],
    "correctIndex": 1,
    "explanation": "Port 0 asks the OS for a free ephemeral port. server.address().port then reveals the actually bound port, useful for tests using real sockets.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "const plugin: FastifyPluginAsync<{ prefix?: string }> = async (instance, opts) => { instance.get(opts.prefix ?? '/x', handler) }. register(plugin, {}) is called. What route is registered?",
    "options": [
      "'/' root",
      "opts itself as a path errors at boot",
      "'/x' because prefix is undefined and the fallback applies",
      "No route is registered"
    ],
    "correctIndex": 2,
    "explanation": "The plugin generics type opts as { prefix?: string }, and {} leaves prefix undefined. The ?? fallback therefore registers /x.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "With only the JSON-Schema-to-TS provider (no runtime compiler swap), a JS-ignored-TS handler sends an undeclared field under a response schema listing only id. At runtime, what is sent?",
    "options": [
      "Compile error stops the server",
      "The undeclared field is sent because TS was bypassed",
      "A 400 validation response",
      "Only { id } because schema serialization still strips undeclared fields at runtime"
    ],
    "correctIndex": 3,
    "explanation": "That provider is compile-time only: runtime still uses Ajv and fast-json-stringify. Type checking can be bypassed in plain JS, but response schemas keep whitelisting output.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "serialization"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "In a websocket handler, code does socket.on('pong', () => log('alive')); socket.ping(); and the client automatically pongs. What is observed?",
    "options": [
      "'alive' logged when the pong arrives",
      "The connection closes immediately",
      "A 404",
      "Nothing because ping is HTTP-only"
    ],
    "correctIndex": 0,
    "explanation": "ws clients auto-respond to ping frames with pong. Listening for 'pong' is the standard half-open-connection liveness check.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "What does fastify.after(callback) guarantee?",
    "options": [
      "It runs immediately, before any plugin loads",
      "It runs after previously registered plugins have finished loading, receiving any boot error",
      "It closes the server",
      "It registers a route"
    ],
    "correctIndex": 1,
    "explanation": "after() queues a callback into the boot sequence after earlier-registered plugins. It is the reliable place to surface load errors or add decorations once dependencies are ready.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What does reply.callNotFound() do in a handler?",
    "options": [
      "It throws a 404 error manually",
      "It registers a not-found route",
      "It invokes the not-found handler for the current scope/prefix as if no route matched",
      "It redirects to /404"
    ],
    "correctIndex": 2,
    "explanation": "callNotFound hands control to the encapsulated not-found handler, preserving scope-specific 404 responses. It is not the same as throwing an error with statusCode 404.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What does reply.removeHeader(name) do?",
    "options": [
      "Removes a request header",
      "Removes a route from the router",
      "Deletes a header from the response, typically one set by an earlier hook",
      "Clears all headers including Content-Type managed by Fastify on send"
    ],
    "correctIndex": 2,
    "explanation": "removeHeader unsets a previously set response header before sending. It exists for hooks/plugins that need to undo a header added earlier in the lifecycle.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What does Fastify({ http2: true }) change?",
    "options": [
      "It creates the server using Node's HTTP/2 compatibility server instead of the HTTP/1.1 server",
      "It enables WebSockets globally",
      "It turns on HTTP/2 push for every route",
      "It only changes the documentation"
    ],
    "correctIndex": 0,
    "explanation": "The http2 factory option swaps the underlying server creation to http2.createServer compatibility mode while keeping the req/reply handler contract. TLS for h2c vs https still depends on accompanying options.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Besides true, what forms can trustProxy take?",
    "options": [
      "Only a port number",
      "A list/function describing trusted proxy addresses or subnets, so only those hops' X-Forwarded-* headers are trusted",
      "Only a hostname string of the app",
      "A route prefix"
    ],
    "correctIndex": 1,
    "explanation": "trustProxy can be restricted to specific proxies/subnets, or a function deciding trust per address. Trusting every hop unconditionally lets clients spoof forwarded headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What happens when an async handler returns a readable stream?",
    "options": [
      "Fastify rejects streams in async handlers",
      "The stream must be converted to a string first",
      "Fastify pipes the stream as the response body, streaming chunks as they arrive",
      "Only the first chunk is sent"
    ],
    "correctIndex": 2,
    "explanation": "Returning a stream from a handler sends it via reply handling, enabling streamed downloads without buffering. Errors after streaming starts cannot change the already-sent status/headers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What happens if a custom setErrorHandler itself throws?",
    "options": [
      "The process crashes",
      "Fastify retries the custom handler",
      "The original response is sent unchanged",
      "Fastify falls back to the default error handler for the resulting error"
    ],
    "correctIndex": 3,
    "explanation": "A throwing error handler must not loop; Fastify escalates to the default handler. Keep custom handlers simple and defensive to avoid masking the original error.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What pitfall follows decorateRequest('state', {}) with a shared object default?",
    "options": [
      "Every request sees mutations made by earlier requests, because the same default object is shared unless replaced per request",
      "Decorations are frozen",
      "The default is cloned per request automatically",
      "Only the first request sees it"
    ],
    "correctIndex": 0,
    "explanation": "decorateRequest installs the given value on the prototype/request defaults. Mutable defaults such as {} are shared across requests, so hooks should assign a fresh object per request when isolation matters.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "A plugin typed FastifyPluginAsync<Http2Server, Opts> is registered on a plain HTTP Fastify app. What is the TypeScript result?",
    "options": [
      "It compiles; servers are interchangeable",
      "A compile-time mismatch on the instance generic; the plugin expects an HTTP/2-typed instance",
      "Runtime crash only",
      "Opts are ignored"
    ],
    "correctIndex": 1,
    "explanation": "Plugin generics bind the expected instance type. Registering an HTTP/2-typed plugin on an HTTP-typed app is a type error, catching server mismatch before runtime.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "For a Zod-backed provider in the fastify-type-provider-zod style, what runtime pieces accompany the type provider?",
    "options": [
      "None; types only",
      "A separate HTTP server",
      "Validator and serializer compilers built from Zod schemas, installed alongside the provider",
      "Only Ajv customOptions"
    ],
    "correctIndex": 2,
    "explanation": "That style ships zodValidatorCompiler and zodSerializerCompiler to set on the app plus the ZodTypeProvider generic. Together they validate/serialize at runtime and infer types at compile time.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "What does the ws handleProtocols option forwarded by @fastify/websocket decide?",
    "options": [
      "The route prefix",
      "TLS certificates",
      "HTTP methods allowed",
      "Which WebSocket subprotocol (from Sec-WebSocket-Protocol) is negotiated for the connection"
    ],
    "correctIndex": 3,
    "explanation": "handleProtocols chooses the negotiated subprotocol during the handshake. Clients must offer a protocol the server accepts, or the selected value comes from this callback/function.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "How can Fastify listen on a Unix domain socket instead of a TCP port?",
    "options": [
      "Pass a path string to listen() (for example listen({ path: '/run/app.sock' }))",
      "Use port 'unix'",
      "Set host to 'unix'",
      "Unix sockets require serverFactory only"
    ],
    "correctIndex": 0,
    "explanation": "listen accepts a path for IPC/Unix sockets, common behind local reverse proxies. The bound address reported afterwards is the socket path rather than host/port.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "What does calling .json() on an inject() response with an empty payload do?",
    "options": [
      "Returns null safely",
      "Throws a JSON parse error because there is no JSON text to parse",
      "Returns {}",
      "Returns the status code"
    ],
    "correctIndex": 1,
    "explanation": "light-my-request's json() parses the payload string as JSON. Empty or plain-text bodies throw, so tests for 204/empty responses should assert payload/statusCode instead.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "With logger: false, what happens when a handler calls req.log.info('x')?",
    "options": [
      "It throws because no logger exists",
      "It crashes at boot",
      "Nothing is emitted; Fastify provides a no-op logger surface so handler code need not branch",
      "It writes to stdout as text"
    ],
    "correctIndex": 2,
    "explanation": "Handlers can log unconditionally: with logging disabled the child logger discards output. Enabling logger in a given environment then lights those calls up without code changes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "In a callback-style onClose hook (instance, done), when must done be called?",
    "options": [
      "Never; returning is enough",
      "Synchronously at hook start",
      "Only on error",
      "After async cleanup finishes, so close() waits for it before resolving"
    ],
    "correctIndex": 3,
    "explanation": "Callback onClose hooks signal completion with done after their async work (pool.end(), socket close) completes, or done(err) on failure. Forgetting done stalls shutdown.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Why use parseAs: 'buffer' instead of 'string' for arbitrary binary content?",
    "options": [
      "String decoding can corrupt bytes that are not valid in the assumed encoding; a Buffer preserves the payload exactly",
      "Buffers are always parsed as JSON",
      "String parsers cannot receive bodies",
      "Buffers skip bodyLimit"
    ],
    "correctIndex": 0,
    "explanation": "parseAs 'string' decodes with Node string semantics, lossy for arbitrary bytes. Binary formats (images, protobuf, archives) should arrive as Buffer and be decoded by format-aware code.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What happens to a body schema declared on a GET route?",
    "options": [
      "It validates the querystring instead",
      "It is not applied as body validation because GET requests do not carry parsed bodies like POST/PUT/PATCH",
      "It forces a body to be sent",
      "It becomes a response schema"
    ],
    "correctIndex": 1,
    "explanation": "Body validation applies to methods with bodies. Declaring body on GET does not make Fastify parse or validate a GET payload, which surprises only if the method list is forgotten.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "A child plugin addSchema({ $id: 'childOnly' }). What can a sibling plugin scope do with that $id?",
    "options": [
      "Sibling scopes inherit it automatically",
      "Root can always reference it",
      "It is invisible there; sibling $ref to childOnly fails unless an ancestor registers it",
      "Siblings share the child scope"
    ],
    "correctIndex": 2,
    "explanation": "addSchema is encapsulated: schemas are visible in the registering scope and descendants, not parents or siblings. Hoist shared schemas to a common ancestor for cross-plugin reuse.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "When several response schema keys could apply, what precedence does Fastify use?",
    "options": [
      "Registration order of keys",
      "'default' first, then ranges, then exact codes",
      "Ranges always beat exact codes",
      "Exact status code first, then ranges like '2xx', then 'default'"
    ],
    "correctIndex": 3,
    "explanation": "Specificity wins: an exact code schema overrides range schemas, which override default. That lets teams shape common cases broadly and special-case individual codes.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Two version-constrained handlers exist for one path: version '1.2.0' and '1.0.0'. A request sends Accept-Version: 1.x. Which handler is picked?",
    "options": [
      "The highest satisfying version, '1.2.0'",
      "Random between matches",
      "The first registered regardless of version",
      "404 because ranges are unsupported"
    ],
    "correctIndex": 0,
    "explanation": "Version constraints match semver ranges from Accept-Version, preferring the best satisfying version. '1.x' therefore lands on the 1.2.0 handler in this setup.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does awaiting the value returned by fastify.register(plugin) wait for?",
    "options": [
      "The first HTTP request",
      "Plugin loading to complete, because the instance/register result is thenable in the boot sequence",
      "Server close",
      "Nothing; register is synchronous"
    ],
    "correctIndex": 1,
    "explanation": "register returns the instance whose thenable resolves when queued plugins have loaded (or rejects on boot error). Awaiting it is used to sequence setup code after dependencies.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What do request.routeOptions and reply.routeOptions expose in a handler?",
    "options": [
      "The request raw stream",
      "Only schemas",
      "The matched route's options object (url, method, config, schema, handler metadata) for the current route",
      "Server factory options"
    ],
    "correctIndex": 2,
    "explanation": "routeOptions replaced the older context access and is available from both request and reply. Per-route config values are read this way in shared handlers.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "A stream returned by a handler errors halfway through sending. What can the client change about the response already in progress?",
    "options": [
      "Fastify swaps in a 500 JSON body",
      "Status remains whatever was already sent; the stream simply aborts/errors and headers/status cannot be revised",
      "The handler is re-run",
      "A redirect is appended"
    ],
    "correctIndex": 3,
    "explanation": "Once chunks flow, status and headers are committed. Mid-stream failures truncate the body and surface as a connection/stream error, so validate before streaming begins.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Two inject() calls run against the same app instance, and the first mutates a decorated array. What does the second observe?",
    "options": [
      "The mutation, because inject reuses the same in-process instance and state",
      "A fresh app automatically",
      "Only routes re-registered",
      "An error because instances are single-use"
    ],
    "correctIndex": 0,
    "explanation": "inject dispatches in-process on the existing instance; it does not reboot or clone state. Tests sharing an instance must account for cross-test mutation or build fresh apps.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "encapsulation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Why parse and validate process.env.PORT at startup instead of passing the raw string to listen()?",
    "options": [
      "listen accepts only numbers in practice, so a garbage PORT should fail fast with a clear startup error rather than binding unexpectedly",
      "Strings always work",
      "PORT can be a route path",
      "Fastify reads PORT itself"
    ],
    "correctIndex": 1,
    "explanation": "Platforms inject PORT as a string; converting with Number() and range-checking surfaces misconfiguration at boot. listen({ port: rawString }) risks confusing errors or unintended coercion.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "For params, which two schema shapes does Fastify accept?",
    "options": [
      "Only a full object schema",
      "Only a JSON string",
      "A full object schema, or an abbreviated map listing each parameter's schema directly",
      "Only properties with required"
    ],
    "correctIndex": 2,
    "explanation": "Like querystring, params may be a complete JSON Schema or the abbreviated form listing parameter schemas at top level. The abbreviated form still gets coercion (for example a numeric id).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "If a route option lists preHandler as an array of functions, in what order do they run?",
    "options": [
      "Reverse order",
      "In parallel",
      "Only the first runs",
      "Sequentially in array order, after context/global preHandlers of that stage"
    ],
    "correctIndex": 3,
    "explanation": "Route-level hook arrays execute in declaration order within their stage, following encapsulated ancestor hooks. They are awaited one by one in async form.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does an onRegister hook receive for each new plugin context?",
    "options": [
      "The new encapsulated instance and the options passed to its register() call",
      "Every route",
      "Only the root instance",
      "The HTTP request"
    ],
    "correctIndex": 0,
    "explanation": "onRegister fires when a child context is created and receives that instance plus its registration options. The slice-copy example uses it to give each context its own inherited array.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "A hook added inside a child plugin scope: which routes does it affect?",
    "options": [
      "All routes in the app",
      "Routes in that child scope and its descendants",
      "Only routes registered before the hook was added, everywhere",
      "Sibling plugin routes"
    ],
    "correctIndex": 1,
    "explanation": "addHook is encapsulated like decorations and schemas. Ancestor hooks flow down, but a child's hooks do not flow up or sideways into siblings.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What is the safe pattern before calling decorate() for a name that may already exist?",
    "options": [
      "Catch the duplicate error at boot",
      "Delete the old decoration first",
      "Decorate unconditionally twice",
      "Guard with hasDecorator(name) so re-entry does not throw a duplicate-decoration error"
    ],
    "correctIndex": 3,
    "explanation": "Duplicate decoration in one scope throws. Checking hasDecorator (which also sees inherited names) makes idempotent plugin setup possible when contexts may repeat work.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "In Fastify({ exposeHeadRoutes: true }), when is a custom HEAD route's handler preferred over the generated GET twin?",
    "options": [
      "Never; generated always wins",
      "Only for POST",
      "When registered after GET in another plugin",
      "When an explicit HEAD route is defined, it takes precedence for HEAD requests"
    ],
    "correctIndex": 3,
    "explanation": "Generation fills gaps; it does not override an explicit HEAD handler. Define HEAD explicitly when its logic (for example cheap existence checks) differs from GET.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Which fields appear on Fastify's automatic request-completed log line?",
    "options": [
      "responseTime in milliseconds, reqId, and res with statusCode",
      "Only a message",
      "Request body and headers by default",
      "Stack trace"
    ],
    "correctIndex": 0,
    "explanation": "The completion line is a structured pino object carrying reqId, res.statusCode, and responseTime. Full req serialization defaults to method/url/hostname/version rather than bodies.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "A custom content-type parser throws a plain Error('cannot parse'). What status does the client get under the default error handler?",
    "options": [
      "400 automatically",
      "500, because the thrown error has no statusCode and parser errors are not auto-classified as 400",
      "415 always",
      "204"
    ],
    "correctIndex": 1,
    "explanation": "Parser failures go through the error handler like other errors. To return a client error, throw an error carrying statusCode 400 (or a Fastify error factory such as badRequest).",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "A response schema property has format: 'email' and type string. The handler returns 'not-an-email'. Does serialization validate the format?",
    "options": [
      "Yes, it returns 500",
      "Yes, it returns 400",
      "No: formats affect validation of requests; response serialization emits the string as-is for string types",
      "It lowercases the string"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify uses formats mainly for known serializations such as date-time; it does not re-validate outbound strings against format semantics. Request validation is where 'email' is enforced.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Root registers $id 'shared'. A grandchild plugin route uses { $ref: 'shared#' }. What happens?",
    "options": [
      "404 at boot",
      "Grandchild cannot see ancestors",
      "Only root routes can use it",
      "It resolves, because schemas inherit down the encapsulation tree"
    ],
    "correctIndex": 3,
    "explanation": "Shared schemas flow downward: descendants see ancestor registrations plus their own. That is why registering common schemas at root is the usual pattern.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Inside a websocket handler, what does socket.readyState === 1 mean (WebSocket.OPEN)?",
    "options": [
      "The socket is open and ready to send/receive",
      "The socket is connecting",
      "The socket is closed",
      "HTTP upgrade pending"
    ],
    "correctIndex": 0,
    "explanation": "ws uses the standard readyState values: CONNECTING 0, OPEN 1, CLOSING 2, CLOSED 3. Checking OPEN before send avoids errors on closing sockets.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "After const app2 = app.withTypeProvider<Provider>(), what is app2 relative to app?",
    "options": [
      "The same routes re-registered",
      "A differently-typed view of the instance for subsequent registrations; earlier routes are unchanged",
      "A new HTTP server",
      "A closed instance"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider swaps the TypeProvider generic on the returned instance type. Runtime instance is the same app, but TypeScript applies the provider to routes registered through the new chain.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "With a schema-driven provider installed, can some routes still use hand-written RouteGenerics instead of schemas?",
    "options": [
      "No, providers forbid generics",
      "Only in JavaScript",
      "Yes: explicit generics remain available per route where hand-written types are preferable",
      "Only GET routes"
    ],
    "correctIndex": 2,
    "explanation": "Providers supply default inference, they do not remove explicit generics. Mixing schema-inferred routes with manually generic-typed routes is supported.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Behind a TLS-terminating proxy without trustProxy, what commonly breaks in handlers generating absolute URLs?",
    "options": [
      "Routing stops",
      "Bodies fail validation",
      "Plugins cannot load",
      "req.protocol/hostname reflect the internal http hop, producing wrong-scheme or wrong-host URLs (and possible redirect loops)"
    ],
    "correctIndex": 3,
    "explanation": "The app sees plain HTTP from the proxy unless trustProxy makes it honour X-Forwarded-Proto/Host. URL generation and secure-cookie logic are the usual casualties. ",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "During close(), in which order do encapsulated onClose hooks run?",
    "options": [
      "Child contexts first, then ancestors (plugin cleanup before the plugins that provided them finish)",
      "Root first, then children",
      "Alphabetical by plugin name",
      "Randomly"
    ],
    "correctIndex": 0,
    "explanation": "Teardown unwinds the context tree: leaf plugins clean dependencies they opened before their parents close. That ordering mirrors boot's ancestor-first availability.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "A preHandler mutates request.body after validation. What does the handler see?",
    "options": [
      "Validation re-runs automatically",
      "The mutated body, because validation already passed on pre-mutation data and is not repeated",
      "The original body always",
      "A serialization error"
    ],
    "correctIndex": 1,
    "explanation": "Validation happens once, before preHandler. Mutations in preHandler are trusted code changes and visible to the handler, with no second schema pass.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "The same plugin function is registered twice with different prefixes. How do the two registrations relate?",
    "options": [
      "The second is ignored",
      "They share one encapsulation context",
      "Each gets its own encapsulated context, independent decorations, and its own prefixed routes",
      "Boot fails for duplicate plugin"
    ],
    "correctIndex": 2,
    "explanation": "Each register() call creates a fresh child context (unless skip-override). Registering a routes plugin under /v1 and /v2 therefore mounts independent copies.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "What does getDecorator(name) return for a name decorated only in an ancestor scope?",
    "options": [
      "undefined; ancestors are invisible",
      "It throws",
      "Only names decorated in the current scope",
      "The inherited decoration value, because lookup walks the encapsulation chain"
    ],
    "correctIndex": 3,
    "explanation": "Decoration lookup follows the prototype/context chain upward. A child can read parent decorations, while the parent cannot read child-only ones.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What arguments does a setErrorHandler function receive?",
    "options": [
      "(error, request, reply)",
      "Only the message string",
      "(request, reply)",
      "(error, reply) only"
    ],
    "correctIndex": 0,
    "explanation": "The handler gets the error plus the current request and reply, so it can branch on route/params, log via request.log, and shape the response with reply.code/status.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "With logger enabled and disableRequestLogging false, which automatic lines are emitted per request?",
    "options": [
      "Only errors",
      "An incoming-request line and a request-completed line with responseTime/statusCode",
      "One line per hook",
      "Body dumps"
    ],
    "correctIndex": 1,
    "explanation": "Default request logging emits incoming and completed structured lines. disableRequestLogging suppresses exactly those automatic lines, not explicit req.log calls.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "inject() is given a plain object payload and no Content-Type header. What does Fastify assume?",
    "options": [
      "text/plain string",
      "No body is sent",
      "application/json with the object serialized",
      "multipart/form-data"
    ],
    "correctIndex": 2,
    "explanation": "light-my-request serializes object payloads as JSON and sets application/json when no content type is supplied. Handlers then receive the parsed object as req.body.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "In a ws handler, code calls socket.send('x') after the client has disconnected, with no callback. What does ws do?",
    "options": [
      "Silently queues forever",
      "Upgrades the connection again",
      "Returns the Fastify reply",
      "Throws an error because the socket is not open"
    ],
    "correctIndex": 3,
    "explanation": "ws send on a non-open socket throws when no callback is supplied to receive the error. Guard with readyState or pass a callback in message-sending code paths.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "An async plugin rejects during load and nobody catches ready()/listen(). Where does the failure go?",
    "options": [
      "The awaited boot call (ready/listen/inject) rejects with that error",
      "It is logged and boot continues",
      "The first route returns 500",
      "It vanishes"
    ],
    "correctIndex": 0,
    "explanation": "Boot promises reject with the plugin error, so awaiting listen()/ready() surfaces it to startup code. Left unhandled, startup fails at boot as intended.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "A custom serializerCompiler returns (data) => JSON.stringify(data) ignoring the schema argument. What responsibility shifts to that function?",
    "options": [
      "It must handle every payload shape itself because schema-based selection/stripping no longer applies for its routes",
      "Nothing; Fastify still strips fields",
      "It only runs for errors",
      "It disables routing"
    ],
    "correctIndex": 1,
    "explanation": "Overriding the compiler replaces fast-json-stringify generation. If the function ignores the compiled schema, Fastify cannot whitelist or select response shapes for it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "How do you type `this` inside a function-style Fastify handler in TypeScript?",
    "options": [
      "Annotate this: FastifyInstance on the handler function (arrow functions cannot receive it)",
      "this is always any",
      "Generics inference types this automatically from schemas",
      "Declare a global this"
    ],
    "correctIndex": 0,
    "explanation": "Function handlers are bound to the instance at runtime; an explicit this parameter annotation gives that binding a type. Arrow functions ignore the binding, so they cannot use it.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "async-handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "A plugin with prefix /api sets a custom not-found handler sending { error: 'api missing' }. A handler inside it does return reply.callNotFound(). What does the client receive?",
    "options": [
      "Default root 404 envelope",
      "500 error",
      "An empty 204 body",
      "{ error: 'api missing' } from the scoped not-found handler"
    ],
    "correctIndex": 3,
    "explanation": "callNotFound invokes the not-found handler resolved for the current scope/prefix. Inside /api that is the custom API handler, not the root default.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "A hook sets reply.header('x-debug', '1'). The handler calls reply.removeHeader('x-debug').send({ ok: true }). What does the client observe?",
    "options": [
      "x-debug: 1 present",
      "Header and body both missing",
      "500",
      "No x-debug header, with the JSON body intact"
    ],
    "correctIndex": 3,
    "explanation": "removeHeader unsets the response header before send. The payload is unaffected, so the client gets the body without the debug header.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Fastify({ http2: true }) serves a plain HTTP/1.1 client request to a normal GET route. What happens?",
    "options": [
      "405 because HTTP/1.1 is rejected",
      "The plugin must enable websocket",
      "A redirect to HTTP/2 is forced",
      "The HTTP/1.1 compatibility server answers the request normally"
    ],
    "correctIndex": 3,
    "explanation": "Node's HTTP/2 compatibility API accepts HTTP/1.1 connections on the same server (with secure h2, via ALPN). Existing HTTP/1.1 clients keep working.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "trustProxy is restricted to proxy subnet 10.0.0.0/8. A direct client at 203.0.113.9 sends X-Forwarded-For: 198.51.100.1 and a handler returns req.ip. What is returned?",
    "options": [
      "198.51.100.1 from the header",
      "10.0.0.0 proxy address",
      "undefined",
      "203.0.113.9, because the untrusted direct hop's forwarded header is not honoured"
    ],
    "correctIndex": 3,
    "explanation": "Restricted trustProxy only honours forwarding headers from trusted hops. A spoofed X-Forwarded-For from an untrusted client does not replace req.ip.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "A handler returns Readable.from(['ab', 'cd']). What body does the client receive?",
    "options": [
      "Only 'ab'",
      "A JSON array [\"ab\", \"cd\"]",
      "500 because streams need reply.send(stream)",
      "The concatenated stream bytes 'abcd'"
    ],
    "correctIndex": 3,
    "explanation": "Returning a stream pipes its chunks as the response body, in this case 'ab' then 'cd'. No JSON serialization is applied to stream payloads.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "A custom setErrorHandler does throw new Error('handler broken'). A route then throws a plain Error('route failed'). What does the client ultimately receive?",
    "options": [
      "A 500 from the default error handler fallback",
      "The custom handler's intended body",
      "A hung connection",
      "200 empty"
    ],
    "correctIndex": 0,
    "explanation": "When the custom error handler itself throws, Fastify escalates to the default handler, yielding its standard 500 envelope rather than looping or hanging.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "decorateRequest('state', {}) is set at root, and a hook does request.state.count = (request.state.count ?? 0) + 1 without replacing the object. Two inject() calls run. What does the second handler see?",
    "options": [
      "state.count undefined again",
      "count 2, because the shared default object was mutated by the first request",
      "Boot fresh state per inject",
      "A duplicate decoration error"
    ],
    "correctIndex": 1,
    "explanation": "The {} default is one shared object, so mutations persist across requests on the same instance. Assign request.state = {} per request when isolation is required.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "testing-inject"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "TypeScript code: const p: FastifyPluginAsync<Http2Server> = async (i) => { i.get('/', h) }; Fastify().register(p). h is a normal handler. What happens?",
    "options": [
      "Runs fine because generics are erased to any",
      "Socket upgrades automatically",
      "Compile error: plugin expects an HTTP/2-typed instance, not the default HTTP instance",
      "Only listen() fails"
    ],
    "correctIndex": 2,
    "explanation": "The plugin's instance generic must match the app's server type. Registering it on a default HTTP Fastify() is a compile-time mismatch, even though handler h itself is ordinary.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Route B is registered through app.withTypeProvider<Provider>(), then the original app reference registers route A with the same schema object. What differs?",
    "options": [
      "Nothing at runtime; both routes serve identically",
      "Route A gets provider inference and B does not",
      "Route A fails to boot",
      "A is typed by the old/default generic path while B uses the provider, though runtime serving is the same"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider affects the typed chain it returns. Routes added via the original reference keep prior typing; runtime behaviour is unaffected by the generic difference.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "A ws client offers subprotocols ['chat', 'v1'] and the plugin's handleProtocols selects 'v1'. What does the client connection negotiate?",
    "options": [
      "Subprotocol 'v1'",
      "'chat' because first offered wins regardless",
      "No subprotocol ever",
      "HTTP 101 without protocol header"
    ],
    "correctIndex": 0,
    "explanation": "handleProtocols decides the selected protocol from the client's offers. Here it returns 'v1', so the handshake completes with that subprotocol.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "After await fastify.listen({ path: '/tmp/app.sock' }), startup reads fastify.server.address(). What shape is it?",
    "options": [
      "{ port: 3000, address: '0.0.0.0' }",
      "The string '/tmp/app.sock' (IPC address), with no port field",
      "null until first request",
      "An object with family 'ws'"
    ],
    "correctIndex": 1,
    "explanation": "For Unix/IPC sockets Node's address() returns the path string. Code expecting address.port would get undefined, which is why path-based listens need separate handling.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "A test injects a 204-producing route and then calls res.json() on the response inside try/catch. What is caught?",
    "options": [
      "Nothing; json() returns {}",
      "Nothing; json() returns null",
      "A JSON parse error from the empty payload",
      "A routing 404 error"
    ],
    "correctIndex": 2,
    "explanation": "A 204 body is empty, so JSON.parse('') throws. Tests should assert statusCode/payload for empty responses rather than calling json().",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "logger: false. A handler does req.log.info('x') and returns { ok: true }. What happens?",
    "options": [
      "Boot fails because logger is false",
      "500 response",
      "Stdout text line",
      "200 { ok: true } with no log output and no crash"
    ],
    "correctIndex": 3,
    "explanation": "The no-op logger accepts calls silently. Handler code does not need environment branches around req.log usage.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "An onClose callback hook does setTimeout(() => { order.push('cleaned'); done(); }, 20). Code awaits fastify.close() then pushes 'after'. What order results?",
    "options": [
      "['cleaned', 'after']",
      "['after', 'cleaned']",
      "['after'] only",
      "close rejects"
    ],
    "correctIndex": 0,
    "explanation": "close() waits for callback hooks to call done(), so cleanup completes first. Code after await close() therefore runs next.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "A parser registered with parseAs: 'buffer' receives bytes [0xff, 0x00, 0x41]. The handler returns { len: req.body.length, first: req.body[0] }. What is sent?",
    "options": [
      "{ len: 0, first: undefined }",
      "{ len: 3, first: 255 } preserving the raw bytes",
      "{ len: 3, first: '�' } decoded string",
      "415"
    ],
    "correctIndex": 1,
    "explanation": "Buffer parsing preserves arbitrary bytes exactly, including 0x00 and invalid UTF-8 bytes. The handler receives a Buffer of length 3 with first byte 255.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "A GET route declares a body schema requiring 'name'. A request GET / arrives with no body and the handler returns { ok: true }. What happens?",
    "options": [
      "400 body should have required property 'name'",
      "500",
      "Handler runs and returns { ok: true }; GET body schemas are not applied",
      "Boot throws"
    ],
    "correctIndex": 2,
    "explanation": "Body validation is skipped for bodiless methods like GET. The stray body schema neither parses a body nor blocks the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Plugin A (child scope) addSchema({ $id: 'onlyA', type: 'object' }). Sibling plugin B's route body uses { $ref: 'onlyA#' } with no ancestor registration. What happens at boot?",
    "options": [
      "B resolves it through A",
      "Shared globally by default",
      "B's route is silently unvalidated",
      "Schema compilation fails because onlyA is not visible in B's scope"
    ],
    "correctIndex": 3,
    "explanation": "Sibling scopes cannot see each other's schemas. B's $ref cannot resolve until a common ancestor registers onlyA.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Response schemas: { default: { properties: { msg } }, 200: { properties: { id } } }. A handler replies 200 { id: 1, msg: 'a' }. What is sent?",
    "options": [
      "{ id: 1 } only (exact 200 beats default)",
      "{ msg: 'a' } from default",
      "Both fields",
      "Empty due to default"
    ],
    "correctIndex": 0,
    "explanation": "Exact status keys outrank the default fallback. The 200 payload is whitelisted to id by its specific schema.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Two routes share a handler reading (req as any).routeOptions.config.label, with config { label: 'one' } on /one and { label: 'two' } on /two. GET /two via inject returns what label?",
    "options": [
      "'one'",
      "'two' from the matched route's config via request.routeOptions",
      "undefined",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions is the matched route's options, whether accessed through request or reply. The shared handler therefore echoes the /two route's label.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "A route defines preHandler: [first, second] where each pushes its name into an array. A global preHandler pushes 'global' first. What order does a request observe?",
    "options": [
      "second, first, global",
      "global only",
      "['global', 'first', 'second']",
      "Parallel completion order"
    ],
    "correctIndex": 2,
    "explanation": "Context/global preHandlers run before route-level arrays, and array entries run sequentially in listed order. The observed sequence is therefore global, first, second.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Root decorates data=[]. An onRegister hook assigns instance.data = instance.data.slice() for each new context. A child pushes 'x' into its copy. After boot, root.data is what?",
    "options": [
      "['x']",
      "Boot fails",
      "push throws",
      "[]; each context got its own sliced copy"
    ],
    "correctIndex": 3,
    "explanation": "Reassigning a sliced copy in each child context breaks the shared-reference mutation. The child's push lands in its copy while the root array stays empty.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "exposeHeadRoutes is true (factory). An explicit fastify.head('/item', headHandler) is also registered alongside GET /item whose handler throws if run for HEAD. HEAD /item arrives. What happens?",
    "options": [
      "Explicit HEAD handler runs; generated twin does not override it",
      "GET handler runs and throws",
      "404",
      "Both handlers run"
    ],
    "correctIndex": 0,
    "explanation": "Explicit HEAD routes take precedence over generated GET twins. Generation only supplies a HEAD handler where none was defined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "With logger enabled, a test captures log lines for one inject() request. What type is the completion line's responseTime field?",
    "options": [
      "A string like '3ms'",
      "A number of milliseconds",
      "An object { ms: 3 }",
      "Absent when using inject"
    ],
    "correctIndex": 1,
    "explanation": "Fastify's completed-request log carries responseTime as a numeric millisecond value. Serializers can format it at consumption time, but the raw field is a number.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "A custom parser for application/x-bad throws new Error('nope') with no statusCode. The default error handler is active. A matching POST arrives. What does the client get?",
    "options": [
      "400 automatically",
      "Handler runs with empty body",
      "415 automatically",
      "500 via the default error handler"
    ],
    "correctIndex": 3,
    "explanation": "Throwing a status-less error from a parser lands in the default error handler as 500. Returning 4xx requires attaching statusCode to the thrown error.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "A 200 response schema declares email: { type: 'string', format: 'email' }. The handler returns { email: 'not-an-email' }. What is sent?",
    "options": [
      "500 serialization validation error",
      "{ email: 'not-an-email' } because response serialization does not validate format semantics",
      "400 to the client",
      "Boot had failed"
    ],
    "correctIndex": 1,
    "explanation": "Outbound serialization emits the string without format validation. Format checks apply to inbound validation, so an invalid-but-string email passes through here.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "An onRegister hook pushes opts.prefix ?? '(none)' into an array. Code registers pluginA with { prefix: '/a' } then pluginB with no options, then awaits ready(). What is in the array?",
    "options": [
      "['/a', '(none)'] in registration order",
      "[] because inject/ready skip onRegister",
      "['(none)', '/a'] reversed",
      "It throws for missing prefix"
    ],
    "correctIndex": 0,
    "explanation": "onRegister fires per encapsulated context with that registration's options. A then B therefore record '/a' followed by the absent prefix.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Plugin A adds a preHandler pushing 'A'. Sibling plugin B registers a route with no hook. A request hits B's route. What labels are observed?",
    "options": [
      "['A'] from the sibling",
      "[] for that stage; A's hook is scoped to A and descendants",
      "['A', 'A'] twice",
      "Boot fails"
    ],
    "correctIndex": 1,
    "explanation": "Hooks do not cross sibling encapsulation boundaries. B's route never receives A's preHandler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "A plugin guards setup with if (!fastify.hasDecorator('cfg')) fastify.decorate('cfg', { mode: 'x' }). The plugin function runs in two child contexts. What happens?",
    "options": [
      "Second context throws duplicate",
      "cfg is invisible in children",
      "Both contexts end with cfg { mode: 'x' } visible (guard prevents duplicate errors where inherited/existing)",
      "Boot fails"
    ],
    "correctIndex": 2,
    "explanation": "hasDecorator sees inherited decorations, so the guard avoids re-decorating a name already present in scope chain. Each context can still read cfg.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "A params schema is written abbreviated: params: { id: { type: 'integer' } }. GET /users/42 reaches a handler returning { id: req.params.id }. What is sent?",
    "options": [
      "{ id: '42' }",
      "{ id: undefined }",
      "{ id: 'users' }",
      "{ id: 42 } as a number after coercion"
    ],
    "correctIndex": 3,
    "explanation": "Abbreviated params schemas compile like full schemas, including Ajv coercion. The captured '42' becomes the integer 42 before the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Logger is enabled. A test captures the automatic incoming-request line for GET /missing?x=1. Which fields does its req object include by default?",
    "options": [
      "Body { x: 1 } and all headers",
      "{ method: 'GET', url: '/missing?x=1', hostname: 'localhost', version: ... }-style request summary",
      "Only statusCode",
      "Stack trace"
    ],
    "correctIndex": 1,
    "explanation": "The default req serializer emits method, url, hostname, version, and related summary fields, not bodies or full headers. That keeps default logs compact and safer.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "A custom parser throws Object.assign(new Error('bad payload'), { statusCode: 400 }). A matching POST arrives with the default error handler. What does the client receive?",
    "options": [
      "500 generic",
      "400 with message 'bad payload'",
      "Handler runs with empty body",
      "415 forced"
    ],
    "correctIndex": 1,
    "explanation": "Parser errors flow to the error handler, which honours statusCode on the thrown error. Attaching 400 is how a parser produces a client error instead of a 500.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "A response schema for user has nested profile.properties { name } only. Handler returns { profile: { name: 'Ada', secret: 's' } }. What is sent?",
    "options": [
      "Profile with secret included",
      "Empty profile",
      "{ profile: { name: 'Ada' } } with nested secret stripped",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Schemas apply recursively: nested object schemas whitelist their own properties. fast-json-stringify therefore drops secret inside profile too.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Root addSchema({ $id: 'common', type: 'object', properties: { id: { type: 'string' } } }). A grandchild route validates its body with { $ref: 'common#' }. A matching valid body arrives. What happens?",
    "options": [
      "Boot fails missing $id",
      "Body skipped from validation",
      "500",
      "Validation succeeds via the inherited root schema and the handler runs"
    ],
    "correctIndex": 3,
    "explanation": "Descendant scopes inherit ancestor schemas, so the grandchild resolves common# to the root registration. A valid body then passes to the handler.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "In a ws handler: if (socket.readyState === 1) socket.send('x'); The socket has closed. What happens?",
    "options": [
      "Nothing is sent and no throw occurs from the guarded send",
      "send queues until reconnect",
      "A 404 is generated",
      "The process exits"
    ],
    "correctIndex": 0,
    "explanation": "Guarding with readyState OPEN avoids ws's throw-on-closed-send behaviour. The guarded branch simply does not send on a closed socket.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "A function handler is declared handler(this: FastifyInstance, req, reply) and reads this.db where FastifyInstance is augmented with db: Db and a plugin decorated it. What does TypeScript say and what runs?",
    "options": [
      "Compile error: this cannot be typed",
      "this.db compiles as Db and at runtime is the decorated value",
      "this is the request",
      "Db is any unless cast"
    ],
    "correctIndex": 1,
    "explanation": "The explicit this annotation plus module augmentation types decorated access. At runtime Fastify binds function handlers to the instance, so this.db is the plugin's decoration.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "With a schema-driven provider installed, one route uses fastify.get<{ Querystring: { q: string } }>('/manual', handler) with no route schema, and the handler reads req.query.q. What happens?",
    "options": [
      "Boot rejects mixing generics and providers",
      "req.query.q is a compile error",
      "q is typed string from the explicit generic and the handler runs",
      "The route is skipped"
    ],
    "correctIndex": 2,
    "explanation": "Explicit RouteGenerics still work alongside a provider. This route's query is typed manually as { q: string } and served normally.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Behind an HTTPS-terminating proxy (no trustProxy), a handler returns { proto: req.protocol }. A browser request arrives via the proxy. What is returned?",
    "options": [
      "'https' from X-Forwarded-Proto",
      "'wss'",
      "undefined (throws)",
      "'http' from the internal proxy-to-app hop"
    ],
    "correctIndex": 3,
    "explanation": "Without trustProxy the app sees the plain-HTTP hop from the proxy, so protocol is http. Enabling trustProxy is what restores the forwarded https value.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "deployment",
      "request-reply"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Root and a child plugin each register onClose pushing 'root'/'child'. Code awaits fastify.close(). What order is observed?",
    "options": [
      "['child', 'root']",
      "['root', 'child']",
      "[] because close skips hooks",
      "Alphabetical"
    ],
    "correctIndex": 0,
    "explanation": "Shutdown unwinds encapsulation child-first, so the child cleanup runs before its parent's. The labels therefore appear child then root.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Body schema enum allows role 'user' only. Client sends { role: 'user' }, then a preHandler sets request.body.role = 'admin'. Handler returns req.body.role. What is sent?",
    "options": [
      "'user' (mutation rolled back)",
      "'admin'; post-validation mutation is not re-validated",
      "400 on the mutation",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Validation already passed on the client's 'user'. A later preHandler mutation is trusted application code and reaches the handler as 'admin'.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "A counter plugin decorates count = 0 (no fp) and increments fastify.count in its own scope when its route runs. It is registered at /a and /b; each route returns its scope's count after incrementing. What happens on first hits to each?",
    "options": [
      "Both share and return 1 then 2 in hit order via parent mutation",
      "Boot duplicate error",
      "Each scope returns its own 1 because each registration is a separate context shadowing the name",
      "Both return undefined"
    ],
    "correctIndex": 2,
    "explanation": "Reassigning/incrementing a decorated primitive in each encapsulated copy shadows locally rather than mutating the parent primitive. Each prefixed copy therefore counts independently.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Root decorates fastify.shared = 'from-root'. In a child handler, code does fastify.getDecorator('shared'). What is returned?",
    "options": [
      "undefined",
      "Boot error",
      "Only child decorations resolve",
      "'from-root' through the encapsulation chain"
    ],
    "correctIndex": 3,
    "explanation": "getDecorator walks inherited scopes, so child code reads the ancestor decoration. The reverse (parent reading child-only names) returns undefined.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "setErrorHandler((error, req, reply) => reply.code(500).send({ id: req.params.id, failed: true })). Route /thing/:id handler throws. GET /thing/7 arrives. What is sent?",
    "options": [
      "{ id: '7', failed: true } with 500",
      "{ id: undefined, failed: true }",
      "Default envelope only",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "Error handlers receive the current request, including matched params. The handler can therefore echo id '7' in its custom 500 payload.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/len', headers: { 'content-type': 'application/octet-stream' }, payload: Buffer.from([1, 2, 3]) }) hits a handler returning { len: req.body.length }. What is sent?",
    "options": [
      "415 because inject cannot send buffers",
      "{ len: 3 } with the raw bytes as the body",
      "{ len: 0 }",
      "{ len: 11 } from the stringified Buffer"
    ],
    "correctIndex": 1,
    "explanation": "A Buffer payload with an octet-stream header reaches the default buffer handling as raw bytes. The handler therefore sees a 3-byte body.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "In a ws message handler, code tries socket.send('reply') in a try/catch after the client disconnected, logging caught errors. What is logged?",
    "options": [
      "Nothing; send succeeds silently",
      "A Fastify 404",
      "The send throws 'WebSocket is not open' and the catch logs it",
      "A pong frame"
    ],
    "correctIndex": 2,
    "explanation": "ws throws when sending on a non-open socket without a callback. The try/catch therefore observes that error instead of a successful send.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "An async plugin throws during registration load. Startup code does await fastify.ready() inside try/catch. What does the catch observe?",
    "options": [
      "It never runs; ready resolves",
      "A 500 response object",
      "The first request's error",
      "The plugin's thrown error as the ready() rejection"
    ],
    "correctIndex": 3,
    "explanation": "ready() rejects with boot failures, including async plugin throws. Startup catch blocks are where such failures are logged and turned into process exit.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Response schemas define only 200: { properties: { id } } (no default). The handler replies 201 { id: 1, secret: 's' }. What is sent?",
    "options": [
      "{ id: 1, secret: 's' } because no schema matches 201, so Fastify falls back to plain JSON serialization",
      "{ id: 1 } only via the 200 schema",
      "500 serialization error",
      "Empty body"
    ],
    "correctIndex": 0,
    "explanation": "Without a matching status schema (and no default), Fastify uses JSON.stringify on the payload. Schema whitelisting only applies when a response schema is selected.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "A preHandler reads request.routeOptions.config.audit and logs it. The matched route has config: { audit: true } and also a global hook logs audit false. For that route's request, what does the preHandler see?",
    "options": [
      "false from the global config",
      "true from the matched route's config object",
      "undefined because config is reply-only",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions.config reflects the matched route, accessible via request as well as reply. The preHandler therefore sees this route's audit: true.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "process.env.PORT is 'not-a-number'. Startup does const port = Number(process.env.PORT); await fastify.listen({ port }). What is the outcome?",
    "options": [
      "Fastify silently falls back to 3000",
      "It listens on port 0 randomly",
      "Startup fails (invalid port NaN) instead of binding a usable port",
      "3000 is used from schema default"
    ],
    "correctIndex": 2,
    "explanation": "Number('not-a-number') is NaN, which is not a valid listen port, so startup errors. Validating PORT at boot turns this into a clear misconfiguration failure.",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Params schema (abbreviated) declares id integer. GET /users/007 arrives and handler returns { id: req.params.id }. What is sent?",
    "options": [
      "{ id: '007' }",
      "{ id: '7' } string without leading zeros",
      "404 pattern failure",
      "{ id: 7 } as number"
    ],
    "correctIndex": 3,
    "explanation": "Coercion parses '007' as the integer 7 before the handler. JSON serialization then emits the number 7, dropping the leading zeros.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "A ws handler does socket.ping('hb') and logs every 'pong' event's data. A standard ws client auto-pongs. What is logged?",
    "options": [
      "'hb' from the pong payload",
      "Nothing; pong events carry no data",
      "An HTTP status code",
      "The client IP"
    ],
    "correctIndex": 0,
    "explanation": "ws ping payloads are echoed back in pong frames. Logging the pong data therefore shows the 'hb' heartbeat payload the server sent.",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  }
];
