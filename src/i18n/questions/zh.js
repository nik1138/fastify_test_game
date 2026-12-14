// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Fastify 的路由由哪个路由器提供支持？",
    "options": [
      "find-my-way，一个为快速匹配而优化的基数树路由器",
      "Express Router，以中间件形式挂载",
      "对正则表达式数组进行线性扫描",
      "Node.js 内置的 HTTP 路由器"
    ],
    "correctIndex": 0,
    "explanation": "Fastify 使用 find-my-way（一个高度优化的基数树路由器）路由请求。静态、参数化和通配符片段都是通过树匹配，而不是扫描正则表达式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Fastify 按什么顺序匹配静态、参数化和通配符路由？",
    "options": [
      "先通配符，再参数化，最后静态",
      "静态路由总是先于参数化和通配符路由被检查",
      "先参数化，再静态，最后通配符",
      "注册顺序决定一切"
    ],
    "correctIndex": 1,
    "explanation": "静态片段优先于参数化片段，两者又都优先于通配符。这样具体路径（如 /users/me）可以与 /users/:id 共存。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "fastify.get() 简写方法和 fastify.route() 有什么区别？",
    "options": [
      "简写方法仅支持 GET 请求",
      "route() 会忽略 schemas 和 hooks",
      "简写方法是单个方法和路径的语法糖；route() 接受包含 method、url、schema、hooks 和 handler 的完整选项对象",
      "route() 不能在插件内部使用"
    ],
    "correctIndex": 2,
    "explanation": "fastify.get(path, [options,] handler) 是简写语法糖；fastify.route(options) 接受完整声明，包括方法数组、schemas、单路由 hooks 和约束条件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "参数化路由片段在 handler 中如何呈现？",
    "options": [
      "reply.params 保存捕获的值",
      "request.query 包含路径参数",
      "参数只能通过解析 request.raw.url 获得",
      "request.params 按名称保存捕获的值"
    ],
    "correctIndex": 3,
    "explanation": "诸如 :userId 的片段会被捕获，并通过 request.params.userId 暴露。这些值以字符串形式到达，除非验证时进行了强制转换。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "诸如 /files/* 的通配符片段会捕获什么内容？",
    "options": [
      "匹配时路径的其余部分，包括斜杠",
      "恰好一个路径片段",
      "不捕获任何内容；它只匹配根路径",
      "仅匹配带扩展名的文件"
    ],
    "correctIndex": 0,
    "explanation": "尾部星号会捕获路径的剩余部分（包括分隔符），该值通过 request.params['*'] 暴露。提供文件时应优先使用专门的静态文件插件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "exposeHeadRoute 对 GET 路由有什么作用？",
    "options": [
      "将该路由从文档中隐藏",
      "创建一个运行相同 handler 但不带响应体的同级 HEAD 路由",
      "在 HEADERS 响应中暴露路由",
      "禁用所有地方的自动 HEAD 处理"
    ],
    "correctIndex": 1,
    "explanation": "启用 exposeHeadRoute（或服务器级别的 exposeHeadRoutes）后，Fastify 会为 GET 路由注册一个 HEAD 孪生路由。如果需要不同行为，请先定义自定义 HEAD handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "如何为插件内的每条路由添加 /v1 前缀？",
    "options": [
      "调用 fastify.setPrefix('/v1')",
      "将文件命名为 v1-routes.js",
      "向 register() 传入选项 { prefix: '/v1' }",
      "设置 basePath 请求头"
    ],
    "correctIndex": 2,
    "explanation": "向 register() 传入 prefix 选项，会将其添加到该插件作用域内声明的所有路由（含嵌套注册）之前。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "当传入请求没有匹配到任何路由时会发生什么？",
    "options": [
      "请求一直悬挂，直到超时",
      "最接近的参数化路由处理它",
      "未捕获异常导致进程崩溃",
      "Fastify 返回由 not-found handler 处理的默认 404 响应"
    ],
    "correctIndex": 3,
    "explanation": "未匹配的请求会转到 not-found handler，默认发送 404 JSON 错误。你可以用 setNotFoundHandler() 按作用域自定义它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "error-handling"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "服务器选项 ignoreTrailingSlash 控制什么？",
    "options": [
      "/path 和 /path/ 是否视为同一路由",
      "响应体中的尾随斜杠是否被去除",
      "日志是否包含尾随换行符",
      "服务器是否忽略斜杠之后的请求"
    ],
    "correctIndex": 0,
    "explanation": "ignoreTrailingSlash 让路由器将尾随斜杠视为可选，因而 /path 和 /path/ 都能匹配。它是传入 Fastify() 的服务器工厂选项。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "route() 方法选项的 method 值可以接受什么类型？",
    "options": [
      "仅单个大写字符串",
      "单个 HTTP 方法字符串或方法数组，由同一 handler 处理",
      "正则表达式",
      "仅通过 addHttpMethod 注册过的方法"
    ],
    "correctIndex": 1,
    "explanation": "method 选项可以是一个方法，也可以是数组（如 ['GET', 'POST']），由同一 handler 提供服务。非标准方法需要使用 fastify.addHttpMethod()。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "哪个简写方法为每个受支持的 HTTP 方法注册一个 handler？",
    "options": [
      "fastify.any(path, handler)",
      "fastify.use(path, handler)",
      "fastify.all(path, handler)",
      "fastify.catchAll(path, handler)"
    ],
    "correctIndex": 2,
    "explanation": "fastify.all() 是简写方法，可将 handler 绑定到所有受支持的方法。当各方法行为应有所区别时，应优先使用显式方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Fastify 请求对象直接暴露了哪些属性？",
    "options": [
      "statusCode、send 和 header",
      "listen、register 和 decorate",
      "schema、compile 和 validate",
      "params、query、body、headers、raw、log 和 id"
    ],
    "correctIndex": 3,
    "explanation": "Handler 从 request.params、request.query、request.body 和 request.headers 读取已解析的数据，还可通过 request.raw 获取 Node 对象，通过 request.log 记录日志。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "reply.code() 和 reply.status() 有什么区别？",
    "options": [
      "它们是别名，都设置 HTTP 状态码",
      "code() 设置响应体；status() 设置状态码",
      "status() 仅在 async handler 中有效",
      "code() 只能调用一次，status() 可以两次"
    ],
    "correctIndex": 0,
    "explanation": "code() 和 status() 是设置响应状态码的等价别名。两者都支持链式调用，例如 reply.code(201).send(payload)。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "当 async handler 直接返回一个对象时会发生什么？",
    "options": [
      "由于从未调用 reply.send()，Fastify 会抛错",
      "Fastify 将解析后的值作为响应载荷发送",
      "该值被记录，套接字保持打开",
      "Fastify 等待一个永远不会到来的回调"
    ],
    "correctIndex": 1,
    "explanation": "对于 async handler 或返回的 Promise，Fastify 会解析该 Promise 并自动发送其值。返回 undefined 不是有效的载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "如果 async handler 同时返回一个值并用另一个值调用 reply.send()，会发生什么？",
    "options": [
      "reply.send() 的值总是胜出",
      "Fastify 抛出重复发送错误",
      "第一个值优先，第二个被舍弃，并记录一条警告",
      "两个载荷被拼接在一起"
    ],
    "correctIndex": 2,
    "explanation": "混用两种风格时，返回值胜出，reply.send() 的载荷被舍弃并写入警告日志。每个 handler 应只选一种风格，或在 async handler 内发送时 return/await reply。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "文档为何警告不要对路由 handler 使用箭头函数？",
    "options": [
      "箭头函数不能是 async",
      "它们无法接受 request 和 reply",
      "它们在 find-my-way 中较慢",
      "它们破坏了 this 绑定，因为 Fastify 将 handler 绑定到实例"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 将 handler 内的 this 绑定到 Fastify 实例。箭头函数捕获的是词法 this，因此通过 this 访问实例会悄然失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "reply.header(name, value) 有什么作用？",
    "options": [
      "设置一个响应头，并返回 reply 以便链式调用",
      "为下游 hooks 设置请求头",
      "根据 schema 验证请求头",
      "读取客户端发送的请求头"
    ],
    "correctIndex": 0,
    "explanation": "reply.header() 设置响应头并返回 reply 对象，因而调用可链式连接到 .send()。使用 reply.getHeader() 可读取已设置的值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "哪个 reply 方法发出重定向，默认状态码是什么？",
    "options": [
      "reply.forward(url)，默认 301",
      "reply.redirect(url)，默认 302",
      "reply.send(url)，状态码 200",
      "reply.rewrite(url)，默认 307"
    ],
    "correctIndex": 1,
    "explanation": "reply.redirect() 发送重定向响应，未提供状态码时默认使用 302 Found，并会为你设置 Location 头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "request.log 是什么？",
    "options": [
      "所有路由共享的全局 pino 实例",
      "请求体的文件流",
      "绑定到当前请求（包括其 id）的子记录器",
      "Node.js ServerResponse 的记录器"
    ],
    "correctIndex": 2,
    "explanation": "每个请求都会获得一个带有请求上下文（如请求 id）的子记录器。因此通过 request.log 记录日志可以关联单次请求期间发出的各行日志。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "request-reply"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "路由 schema 可以验证请求中的哪些部分？",
    "options": [
      "仅请求体",
      "仅 querystring 和 params",
      "仅 cookies 和 TLS 证书",
      "body、querystring、params、headers 以及响应序列化"
    ],
    "correctIndex": 3,
    "explanation": "schema 选项支持用 body、querystring（或 query）、params 和 headers 进行验证，还支持按状态码键入的 response schemas 进行序列化。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "请求验证失败时，默认结果是什么？",
    "options": [
      "Fastify 在 handler 运行前回复 400 并附验证错误",
      "Fastify 记录错误后仍调用 handler",
      "Fastify 回复 500 并附堆栈跟踪",
      "Fastify 悄然去除无效字段"
    ],
    "correctIndex": 0,
    "explanation": "验证在 handler 之前运行；失败时 Fastify 发送描述问题的 400 Bad Request 错误并跳过 handler，除非使用了 attachValidation。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Fastify 默认使用哪个验证器和序列化器？",
    "options": [
      "验证用 Zod，输出用 JSON.stringify",
      "验证用 Ajv，响应序列化用 fast-json-stringify",
      "验证用 Yup，输出用手写模板",
      "验证和序列化都用 Joi"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 用 Ajv v8 编译 JSON Schemas 进行验证，用 fast-json-stringify 生成响应体。Schemas 在路由注册时被编译为快速函数。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Fastify 默认启用了哪些 Ajv 行为？",
    "options": [
      "allErrors: true 且仅使用严格类型",
      "从不强制转换，也从不使用默认值",
      "coerceTypes: 'array'、useDefaults: true 且 allErrors: false",
      "每个 schema 都使用 removeAdditional: 'all'"
    ],
    "correctIndex": 2,
    "explanation": "基础配置会将数组形式的查询值强制转换、通过 useDefaults 应用 schema 默认值，并保持 allErrors 为 false，以避免庞大的错误列表造成拒绝服务。可通过 ajv.customOptions 覆盖。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "默认的 JSON 请求体大小上限是多少？",
    "options": [
      "100 KB",
      "10 MB",
      "无限大，除非 schema 另有说明",
      "1048576 字节（1 MiB），可通过 bodyLimit 配置"
    ],
    "correctIndex": 3,
    "explanation": "默认 bodyLimit 为 1048576 字节。更大的请求体会使 JSON 解析器返回 413 错误，除非你提高服务器或路由级别的上限。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Fastify 何时应用 body schema 验证？",
    "options": [
      "仅对 application/json 请求体，除非 body schema 使用了按内容类型键入的内容映射",
      "对每种内容类型总是应用",
      "从不对 POST 请求应用",
      "仅在 handler 运行之后应用"
    ],
    "correctIndex": 0,
    "explanation": "普通 body 验证仅适用于 application/json。使用 content 属性时，可将每种内容类型映射到各自的 schema，未列出的类型则不进行验证。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "响应 schema 如何处理 handler 返回的对象多余属性？",
    "options": [
      "原样发送它们",
      "fast-json-stringify 只序列化 schema 中的属性，舍弃其余",
      "在注册时抛出错误",
      "将多余属性移入响应头"
    ],
    "correctIndex": 1,
    "explanation": "响应序列化基于 schema 使用 fast-json-stringify，因此未声明的属性被省略。这既加快了输出速度，也防止了意外的数据泄漏（如密码哈希）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "一个响应 schema 如何覆盖许多成功状态码？",
    "options": [
      "列出 200 到 299 的每个状态码",
      "使用正则表达式作为键",
      "使用 '2xx' 键，或使用 'default' 作为未匹配状态码的回退",
      "schemas 不能跨状态码复用"
    ],
    "correctIndex": 2,
    "explanation": "响应 schemas 按状态码键入；'2xx' 这类范围键和 'default' 回退让一种结构可服务于许多状态码，具体状态码则覆盖它们。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "如何在实例上注册一个可复用的共享 schema？",
    "options": [
      "fastify.setSchema(schema)",
      "从某个路由文件导出它",
      "通过向 /schemas 发送 POST",
      "使用 fastify.addSchema(schema)，并提供稳定的 $id"
    ],
    "correctIndex": 3,
    "explanation": "addSchema() 按 $id 存储 schema，以便在路由 schemas 中通过 $ref 复用。该调用是封装的，因此 schema 在当前作用域及其后代中可见。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "addSchema() 之后，{ $ref: 'commonSchema#' } 引用的是什么？",
    "options": [
      "$id 为 commonSchema 的共享 schema",
      "运行时通过 HTTP 获取的 URL",
      "最近的路由 handler",
      "请求体内的某个片段"
    ],
    "correctIndex": 0,
    "explanation": "通过 $id 加 '#' 引用共享 schema，会解析到用 addSchema() 注册的 schema。再配合 '#/properties/name' 之类的片段即可复用子 schema。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "哪些方法可以取回用 addSchema() 注册的共享 schemas？",
    "options": [
      "仅根实例上的 getSchema()",
      "getSchema($id) 和 getSchemas()，作用域限于当前封装上下文",
      "直接读取 fastify.schemas",
      "schema 添加后无法取回"
    ],
    "correctIndex": 1,
    "explanation": "getSchema() 和 getSchemas() 返回调用作用域中可见的 schemas，包括继承得到的。子上下文能看到父级 schemas 及自身新增的 schemas。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "attachValidation: true 对路由有什么改变？",
    "options": [
      "完全禁用验证",
      "错误被发送两次",
      "验证错误被附加为 request.validationError，而不是短路 handler",
      "handler 收到的是作为 reply.send() 参数的原始 Ajv 错误"
    ],
    "correctIndex": 2,
    "explanation": "启用 attachValidation 后 handler 总会运行，并可检查 request.validationError，其中包含格式化消息、原始验证结果、上下文以及状态码 400。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "如何全局自定义验证错误消息？",
    "options": [
      "在 handler 内抛错",
      "编辑 Ajv 源码",
      "使用改写消息的 preHandler hook",
      "通过工厂选项或 setSchemaErrorFormatter() 使用 schemaErrorFormatter"
    ],
    "correctIndex": 3,
    "explanation": "schemaErrorFormatter 接收 Ajv 错误和数据变量名（body、querystring、params、headers），返回一个 Error，其消息由 Fastify 发送给客户端。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "querystring schema 可以包含什么内容？",
    "options": [
      "完整对象 schema，或仅列出参数的 properties 对象",
      "仅整个 URL 的字符串模式",
      "仅必填字段名",
      "不包含任何内容；querystrings 无法验证"
    ],
    "correctIndex": 0,
    "explanation": "你可以提供完整的 JSON Schema（type 为 object 并含 properties），或直接列出参数 schemas 的简写形式。Ajv 强制转换可将诸如 '2' 的值转为数字。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "headers schema 中如何处理请求头名称？",
    "options": [
      "区分大小写，完全按书写形式处理",
      "Fastify 将 schema 中的请求头名称规范化为小写，以匹配 Node 的小写请求头名",
      "headers schemas 被忽略",
      "仅允许验证 Host 头"
    ],
    "correctIndex": 1,
    "explanation": "Node 会将传入的请求头名称转为小写，Fastify 在编译前也会将 schema 名称转为小写，于是 schema 中的 'X-Api-Key' 能匹配请求。正则模式必须针对小写名称。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Fastify 插件至少是什么形态？",
    "options": [
      "继承 HTTP 服务器的类",
      "独立的 npm 进程",
      "接收 (instance, options, done) 的函数，或接收 (instance, options) 的 async 函数",
      "描述路由的 JSON 文件"
    ],
    "correctIndex": 2,
    "explanation": "插件是 Fastify 以封装的实例和传入 register() 的选项调用的函数。回调插件调用 done()；async 插件则直接返回一个 Promise。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "已注册的插件按什么顺序加载？",
    "options": [
      "声明顺序的逆序",
      "由启动加载器随机排序",
      "按插件名称字母顺序",
      "按声明顺序；前一个插件完成前，后一个不会加载"
    ],
    "correctIndex": 3,
    "explanation": "Avvio 按注册顺序串行运行插件，并等待 async 插件完成。这一保证使得先注册的数据库连接插件可被后注册的路由插件使用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "插件加载实际何时开始？",
    "options": [
      "调用（或 await）listen()、inject() 或 ready() 时",
      "第一次调用 register() 时立即开始",
      "进程退出时",
      "仅当第一个请求到达时"
    ],
    "correctIndex": 0,
    "explanation": "register() 只是将插件排入队列；当你调用 listen()、inject() 或 ready() 时加载才开始。await 该 thenable 实例也会触发启动。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "用 fastify-plugin 包装插件会改变什么？",
    "options": [
      "让插件运行两次",
      "破坏封装，使其 decorations 和 hooks 作用于父级作用域",
      "禁用 async 支持",
      "强制添加路由前缀"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin 设置了 skip-override，使 decorations 泄漏到父级上下文，还可声明支持的 Fastify 版本范围。适用于所有人都应可见的工具插件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "路由专属的配置值在哪里附加和读取？",
    "options": [
      "仅在全局配置文件中",
      "通过 request.headers",
      "路由上的 options.config，在 handler 中通过 reply.routeOptions.config 读取",
      "在 schema response 对象中"
    ],
    "correctIndex": 2,
    "explanation": "在路由选项中传入 config 可存储任意的单路由数据，handler 可通过 reply.routeOptions.config 读取。它是存放单路由功能开关的好位置。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "路由约束 version 和 host 有什么作用？",
    "options": [
      "验证请求体",
      "限制载荷大小",
      "加密响应",
      "让多个 handler 共用一条路径，按 Accept-Version 头（semver）或 Host 头匹配"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way 的约束可使用 version 约束（Accept-Version 头）或 host 约束（精确字符串或 RegExp）在同一路径上的 handlers 之间区分。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "为何应避免在热点路径上使用正则表达式路由参数？",
    "options": [
      "正则匹配相对昂贵，会损害路由器吞吐量",
      "find-my-way 不支持它们",
      "它们强制使用回调风格的 handler",
      "它们禁用 schema 验证"
    ],
    "correctIndex": 0,
    "explanation": "诸如 :id(^\\d+$) 的带正则参数路由可以工作，但文档警告它们代价高昂。尽可能优先使用普通参数加验证。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "服务器选项 exposeHeadRoutes（复数）有什么作用？",
    "options": [
      "将 HEAD 路由从路由器隐藏",
      "默认对每条 GET 路由应用 HEAD 孪生生成",
      "添加一条 /head 路由",
      "禁用 GET 路由"
    ],
    "correctIndex": 1,
    "explanation": "exposeHeadRoutes 是实例级默认值；单条路由上的 exposeHeadRoute 会覆盖它。路由在启动时注册，此后路由器实质上被冻结。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "插件作用域如何定义自己的 404 响应？",
    "options": [
      "在每条路由的 preHandler hook 中抛错",
      "仅使用通配符路由",
      "在该封装上下文内使用 setNotFoundHandler()",
      "404 响应无法自定义"
    ],
    "correctIndex": 2,
    "explanation": "setNotFoundHandler() 是封装的：各上下文可为其前缀下未匹配的路径安装自己的 not-found handler，否则回退到祖先级处理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "路由级 logLevel 选项改变了什么？",
    "options": [
      "整个进程的全局日志级别",
      "仅错误日志",
      "什么也不改变；它由 pino 直接读取",
      "该路由请求日志使用的日志级别（以及插件级对应项）"
    ],
    "correctIndex": 3,
    "explanation": "路由或插件的 logLevel 只调整其请求的详细程度，不改变全局的 fastify.log。无效级别在注册时即以 FST_ERR_ROUTE_LOG_LEVEL_INVALID 失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "可选路由参数（如 /posts/:id）如何声明？",
    "options": [
      "在参数名后加问号：/posts/:id?",
      "用方括号括起来：/posts/[id]",
      "在 schema 中标记为可选",
      "它不能是可选的"
    ],
    "correctIndex": 0,
    "explanation": "参数名后的尾随 ? 使其成为可选参数，/posts 和 /posts/1 都能匹配，缺失时值为 undefined。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "哪些服务器工厂选项调优套接字行为？",
    "options": [
      "仅 port 选项",
      "connectionTimeout 和 keepAliveTimeout，传入 Fastify()",
      "套接字选项必须通过路由设置",
      "没有这样的选项"
    ],
    "correctIndex": 1,
    "explanation": "诸如 connectionTimeout 和 keepAliveTimeout 的工厂选项控制底层 HTTP 服务器套接字。它们与 logger、bodyLimit 和路由器选项一起位于 Fastify() 上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "路由器选项中的 caseSensitivity: false 有什么作用？",
    "options": [
      "使请求头名称不区分大小写",
      "将所有响应体转为小写",
      "使路由匹配不区分大小写，于是 /Users 能匹配 /users",
      "禁用 schema 验证"
    ],
    "correctIndex": 2,
    "explanation": "路由器 caseSensitivity 选项控制路径匹配。它默认为 true；设为 false 时，匹配静态片段会折叠大小写。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "如何添加诸如 QUERY 处理之类的非标准 HTTP 方法？",
    "options": [
      "route() 本来就接受任意字符串",
      "直接发送即可",
      "方法集合固定，无法扩展",
      "在声明使用它的路由之前，用 fastify.addHttpMethod() 注册它"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 开箱支持固定的方法集合；自定义动词需用 addHttpMethod() 启用。近期版本对 QUERY 的支持仍要求 Content-Type 头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "async 函数返回 undefined 时会发生什么？",
    "options": [
      "undefined 不能作为载荷返回；Fastify 将其视为错误情形",
      "Fastify 发送空的 200 响应体",
      "它发送 null",
      "它重新运行 handler"
    ],
    "correctIndex": 0,
    "explanation": "Promise 解析对 undefined 有特殊处理：async handler 必须返回一个值或使用 reply.send()。返回 undefined 会触发 Fastify 对缺失载荷的处理，而不是正常发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "在稍后才发送的 async handler 内 await reply 有什么作用？",
    "options": [
      "没有任何作用；到处都是空操作",
      "它告诉 Fastify 等待外部发送的 reply，而不是自动发送解析后的值",
      "它关闭连接",
      "它强制重定向"
    ],
    "correctIndex": 1,
    "explanation": "当回调 API 将在 Promise 链之外调用 reply.send() 时，await（或 return）reply 可防止 Fastify 先发送 handler 解析后的值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "给定 fastify.get('/users/:id', (req, reply) => reply.send({ id: req.params.id }))，发出 GET /users/42 时发送了什么？",
    "options": [
      "{ \"id\": 42 }（数字）",
      "{ \"id\": undefined }",
      "{ \"id\": \"42\" }（字符串）",
      "404 响应"
    ],
    "correctIndex": 2,
    "explanation": "路径参数以字符串形式捕获。没有启用强制转换的 params schema 时，req.params.id 保持为 '42'。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "querystring schema 将 excitement 声明为 integer 类型。GET /?excitement=3 运行了 handler。此时 request.query.excitement 是什么？",
    "options": [
      "字符串 '3'",
      "undefined，因为查询值始终是字符串",
      "数组 ['3']",
      "数字 3，由 Ajv 强制转换得到"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 默认的 Ajv 选项会将值强制转换为 schema 类型，因此 querystring 中的 '3' 在 handler 运行前已变成数字 3。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "POST body schema 要求 'name' 字段。客户端发送 {}。会发生什么？",
    "options": [
      "Fastify 回复 400，消息类似 body should have required property 'name'，且 handler 从不运行",
      "handler 以空请求体运行",
      "Fastify 回复 500",
      "Fastify 插入一个默认空名称"
    ],
    "correctIndex": 0,
    "explanation": "验证失败以状态码 400 和错误码 FST_ERR_VALIDATION 短路，除非设置了 attachValidation。handler 完全被跳过。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "200 响应 schema 仅列出 id 和 name，但 handler 返回 { id: 1, name: 'Ada', passwordHash: 'x' }。客户端收到什么？",
    "options": [
      "全部三个属性",
      "{ \"id\": 1, \"name\": \"Ada\" }，passwordHash 被 fast-json-stringify 去除",
      "500 序列化错误",
      "passwordHash 被改名以保安全"
    ],
    "correctIndex": 1,
    "explanation": "响应 schema 在序列化时对属性设置白名单。多余字段不会到达客户端，这正是响应 schema 兼作防泄漏工具的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "async handler 执行了 return reply.send({ a: 1 })，Promise 也解析为 reply。同事在 reply.send() 之后加了一句裸的 return { b: 2 }。发送了什么？",
    "options": [
      "{ b: 2 }，最后的返回值胜出",
      "两个对象合并",
      "{ a: 1 }；返回值优先，并记录一条关于被舍弃发送的警告",
      "抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "当返回值与 reply.send() 相争时，Fastify 优先发送返回值并发出警告。切勿在单个 async handler 中混用两种风格。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "async handler 安排了 setImmediate(() => reply.send({ ok: true })) 且没有返回值。哪种修复能让延迟发送可靠？",
    "options": [
      "再同步调用一次 reply.send()",
      "设置更长的套接字超时",
      "将 reply.send 包裹在 try/catch 中",
      "在 handler 内 await reply（或 return reply）"
    ],
    "correctIndex": 3,
    "explanation": "该 Promise 会立即解析，因此 Fastify 会自动发送解析值（undefined）。await 或 return reply 会告诉 Fastify 等待外部发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "两个路由插件分别在 /v1 和 /v2 前缀下注册 GET /user。启动时以及 GET /v2/user 时会发生什么？",
    "options": [
      "没有冲突：/v1/user 与 /v2/user 不同，各自服务自己的 handler",
      "启动因重复路由错误失败",
      "只有第一个插件加载",
      "两个前缀都服务 /v1 的 handler"
    ],
    "correctIndex": 0,
    "explanation": "前缀在路由编译时应用，因此不同前缀下相同的内部路径不会冲突，性能也不受影响。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "路由 /example/* 处理 GET /example/a/b/c.txt。此时 req.params['*'] 是什么？",
    "options": [
      "'a'",
      "'a/b/c.txt'",
      "'c.txt'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "通配符捕获路径的全部剩余部分（包括斜杠），并通过 request.params 的 '*' 键暴露。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "路由 /example/posts/:id? 处理 GET /example/posts。此时 req.params.id 是什么？",
    "options": [
      "空字符串",
      "字符串 'posts'",
      "undefined；该参数使用尾随 ? 语法，是可选的",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "/example/posts 和 /example/posts/1 都能匹配；片段缺失时，可选参数为 undefined。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "路由 /files/:file(^\\d+).png 处理 GET /files/12345.png 和 GET /files/report.png。会发生什么？",
    "options": [
      "两者都匹配；正则被忽略",
      "两者都 404",
      "第二个以 file 为 'report' 匹配",
      "第一个以 file 为 '12345' 匹配；第二个不匹配此路由"
    ],
    "correctIndex": 3,
    "explanation": "正则参数将匹配限制在模式范围内，因此非数字名称会落到 404（或其他路由）。文档提醒正则路由有性能代价。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "GET 路由使用了 exposeHeadRoute: true。对同一路径的 HEAD 请求会返回什么？",
    "options": [
      "GET handler 产生的请求头，但没有响应体",
      "404，因为 HEAD 未被注册",
      "与 GET 相同的完整响应体",
      "重定向到 GET 路由"
    ],
    "correctIndex": 0,
    "explanation": "同级 HEAD 路由运行同一 handler，但 Node 会为 HEAD 响应抑制响应体，仅返回诸如 content-length 的请求头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "服务器以 ignoreTrailingSlash: true 创建，且存在路由 /hello。GET /hello/ 时会发生什么？",
    "options": [
      "404",
      "它匹配 /hello 并运行 handler",
      "以 301 重定向",
      "启动抛错"
    ],
    "correctIndex": 1,
    "explanation": "启用 ignoreTrailingSlash 后，路由器将尾随斜杠视为可选，两种写法都能到达同一 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "GET / 仅存在版本约束路由（constraints: { version: '1.2.0' }）。请求到达时没有 Accept-Version 头。会发生什么？",
    "options": [
      "带版本的 handler 照样运行",
      "400 验证错误",
      "404，因为带版本的路由需要 Accept-Version 头；版本存在时优先选择带版本路由",
      "请求被路由到默认错误 handler"
    ],
    "correctIndex": 2,
    "explanation": "版本约束按 Accept-Version 头（semver）匹配。没有该头时，仅有版本约束的路径返回 404；有了 '1.2.x' 则 1.2.0 的 handler 能满足它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "路由带有 constraints: { host: /.*\\.fastify\\.example/ }。请求带有 Host: app.fastify.example。会发生什么？",
    "options": [
      "不匹配；host 约束仅接受精确字符串",
      "启动因约束需要字符串而失败",
      "仅在 HTTPS 时匹配",
      "匹配成功且 handler 运行"
    ],
    "correctIndex": 3,
    "explanation": "Host 约束值可以是字符串或 RegExp。该正则匹配 fastify.example 的任意子域名，因此请求到达 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "querystring schema 将 ids 声明为 array 类型且默认值为空数组 []。GET /?ids=1&ids=2 运行了 handler。此时 request.query.ids 是什么？",
    "options": [
      "['1', '2']",
      "字符串 '1&ids=2'",
      "数字数组 [1, 2]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "重复的查询键会变成数组，Fastify 的 coerceTypes: 'array' 设置按 schema 将单个值塑形为数组。没有 items 类型时，元素保持字符串。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "querystring schema 属性 excitement 的类型为 integer 且默认值为 5。GET / 运行了 handler。此时 request.query.excitement 是什么？",
    "options": [
      "undefined",
      "5，因为 useDefaults 在 handler 之前填充了缺失属性",
      "字符串 '5'",
      "handler 抛错"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 启用了 Ajv 的 useDefaults，因此声明的默认值在验证期间被应用，并在 handler 中可见。这就是回显 request.query 能看到默认值的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "headers schema 要求 'x-foo'。请求到达时没有该头。会发生什么？",
    "options": [
      "handler 运行；headers 仅供参考",
      "Fastify 自动回复 401",
      "Fastify 在 handler 之前回复 400",
      "该头会被自动创建为空值"
    ],
    "correctIndex": 2,
    "explanation": "请求头验证失败产生与请求体失败相同的 400 验证响应。客户端消息会指明缺失的必填请求头属性。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "body schema 使用 content: { 'application/json': { schema: {...} } }，且已注册 YAML 解析器，但没有 YAML 条目。一个请求体无效的 YAML 请求到达。会发生什么？",
    "options": [
      "它根据 JSON schema 验证并被拒绝",
      "启动失败",
      "它被以 415 拒绝",
      "它被解析但不验证，因为没有内容映射条目匹配 application/yaml"
    ],
    "correctIndex": 3,
    "explanation": "内容映射验证按 MIME 本质精确匹配。解析器接受但映射中缺失的类型会跳过验证，这是添加自定义解析器时文档记录在案的陷阱。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "已执行 fastify.addSchema({ $id: 'commonSchema', type: 'object', properties: { hello: { type: 'string' } } })，路由使用 body: { $ref: 'commonSchema#' }。POST 发送 { hello: 5 }。会发生什么？",
    "options": [
      "400 验证错误：hello 必须是字符串",
      "handler 运行；$ref 被忽略",
      "500 序列化错误",
      "启动抛出 FST_ERR_SCH_MISSING_ID"
    ],
    "correctIndex": 0,
    "explanation": "$ref 解析到共享 schema，因此 Ajv 将 hello 验证为字符串，并在 handler 运行前以 400 拒绝数字 5。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "根级添加了 $id 为 'one' 的 schema；子插件添加了 $id 为 'two'，孙级插件添加了 $id 为 'three'。在孙级路由内 getSchemas() 返回什么？",
    "options": [
      "仅 'three'",
      "'one'、'two' 和 'three'（自身作用域加继承的 schemas）",
      "空对象",
      "仅 'one'"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() 是封装且沿作用域树累积的：最深的上下文能看到每个祖先的 schema 以及自身的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "路由设置了 attachValidation: true 且请求体无效。在 handler 内，request.validationError.validationContext 等于什么？",
    "options": [
      "'handler'",
      "'schema'",
      "'body'",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "validationContext 指明失败的请求部分（'body'、'params'、'querystring' 或 'headers'），validation 字段保存格式化消息旁的原始 Ajv 结果。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "schemaErrorFormatter 对 body 错误返回 new Error('bad input')。无效请求体到达时，客户端看到什么？",
    "options": [
      "默认的 Ajv 消息",
      "500 且消息为 'bad input'",
      "空响应体",
      "400 且消息为 'bad input'"
    ],
    "correctIndex": 3,
    "explanation": "格式化器的输出成为标准 400 验证载荷中的错误消息，statusCode 和 error 字段保持不变。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "路由 /en 和 /it 共用一个发送 reply.routeOptions.config.output 的 handler，配置分别为 { output: 'hello' } 和 { output: 'ciao' }。GET /it 返回什么？",
    "options": [
      "'ciao'",
      "'hello'",
      "undefined",
      "500 错误"
    ],
    "correctIndex": 0,
    "explanation": "单路由配置对象随匹配的路由一起传递，因此共享 handler 回显的是匹配路由自身的配置值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "以 /api 前缀注册的插件设置了发送 { error: 'api missing' } 的自定义 not-found handler。GET /api/nope 返回什么，GET /nope 又返回什么？",
    "options": [
      "两者都使用自定义 handler",
      "/api/nope 使用自定义 handler；/nope 回退到默认根级 404",
      "两者都使用默认 404",
      "/api/nope 在启动时 404"
    ],
    "correctIndex": 1,
    "explanation": "Not-found handlers 按作用域和前缀封装：API 上下文处理其未匹配路径，其范围之外的路径使用继承的默认处理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "路由注册时使用了 logLevel: 'warn'。处理它的请求期间，handler 调用了 req.log.info('hi')。日志中会出现什么？",
    "options": [
      "info 行照常出现",
      "整个进程停止记录日志",
      "该 info 调用什么都不产生；路由级别过滤了它，warn 及以上仍会记录",
      "启动以 FST_ERR_ROUTE_LOG_LEVEL_INVALID 失败"
    ],
    "correctIndex": 2,
    "explanation": "路由和插件的 logLevel 只调整该作用域的请求日志，在那里覆盖默认级别而不改变全局 fastify.log 级别。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "logging",
      "routing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Fastify({ exposeHeadRoutes: false }) 有一条 GET /hello 路由且没有 HEAD 路由。HEAD /hello 返回什么？",
    "options": [
      "200，带响应头且没有响应体",
      "GET 的响应体",
      "仅 405",
      "404，因为没有生成 HEAD 同级路由"
    ],
    "correctIndex": 3,
    "explanation": "exposeHeadRoutes 关闭且没有显式 HEAD 路由时，find-my-way 没有该路径的 HEAD handler，请求因此落到 not-found handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "服务器使用 caseSensitivity: false 并定义了 GET /hello。GET /HELLO 到达时会发生什么？",
    "options": [
      "它匹配 /hello",
      "404",
      "301 重定向到小写路径",
      "启动抛错"
    ],
    "correctIndex": 0,
    "explanation": "路由器大小写折叠会不区分大小写地匹配静态片段，因此 /HELLO 到达 /hello 的 handler。参数保持原始大小写。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "在声明路由之前执行了 fastify.addHttpMethod('PROPFIND')，随后注册了一条带 body schema 的 PROPFIND 路由。哪项为真？",
    "options": [
      "addHttpMethod 必须在 listen() 之后运行",
      "PROPFIND 成为可匹配的方法，且与 POST/PUT/PATCH 一样应用 body 验证",
      "自定义方法悄然变成 GET",
      "自定义方法会拒绝 schemas"
    ],
    "correctIndex": 1,
    "explanation": "预先注册该方法后，find-my-way 就能路由它；文档将 PROPFIND 列为请求体会被验证的方法之一。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "注册了 fastify.post('/name::verb', handler)。哪个 URL 能匹配它？",
    "options": [
      "/postgres/verb",
      "/nameverb",
      "/name:verb",
      "/name::verb（发送两个冒号）"
    ],
    "correctIndex": 2,
    "explanation": "双冒号在路径中转义为单个字面冒号，因此 /name::verb 匹配 URL /name:verb。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "路由 /download/:file 收到 GET /download/..%2fsecret.txt。此时 req.params.file 是什么，为什么重要？",
    "options": [
      "'..%2fsecret.txt' 未改变；对 path.join 是安全的",
      "'' 空字符串",
      "自动抛出 400",
      "百分号解码后为 '../secret.txt'；将其拼接到目录可逃逸根目录，因此必须验证包含关系"
    ],
    "correctIndex": 3,
    "explanation": "find-my-way 在 handler 看到参数之前先做百分号解码，将 %2f 变成 '/'。Params 是不可信输入：切勿未经净化就 path.join 它们；应优先使用 @fastify/static。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "路由 /example/near/:lat-:lng/radius/:r 处理 /example/near/15N-30E/radius/20。各参数是什么？",
    "options": [
      "lat 为 '15N'，lng 为 '30E'，r 为 '20'",
      "lat 为 '15N-30E'，lng 为 undefined，r 为 '20'",
      "lat 为 '15N'，lng 为 '30E-radius'，r 为 undefined",
      "所有值都是数字"
    ],
    "correctIndex": 0,
    "explanation": "单个片段中的多个参数按字面分隔符（此处为 '-'）拆分，每个具名捕获都以字符串形式落入 request.params。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "async handler 在没有自定义错误 handler 的情况下抛出 new Error('boom')。客户端收到什么？",
    "options": [
      "悬挂的连接",
      "通过默认错误 handler 返回的 500 JSON 错误（生产风格载荷中隐藏消息）",
      "200 且空响应体",
      "进程退出"
    ],
    "correctIndex": 1,
    "explanation": "抛出的错误被路由到错误 handler；默认 handler 将未知错误映射为 500，并将详细信息记录在服务器端。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "handler 执行了 reply.code(201).send({ id: 7 })。客户端得到什么状态和响应体？",
    "options": [
      "200 且 { id: 7 }",
      "201 且空响应体",
      "201 且 { id: 7 }",
      "204 覆盖载荷"
    ],
    "correctIndex": 2,
    "explanation": "code()（别名 status()）设置状态码，send() 将对象序列化为 JSON。链式调用可行的原因是 code() 返回 reply。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "handler 发送了 reply.header('x-powered-by', 'fastify').send({ ok: true })。客户端能观察到什么？",
    "options": [
      "仅 JSON 响应体",
      "下一次请求上的请求头",
      "验证错误",
      "x-powered-by: fastify 响应头以及 JSON 响应体"
    ],
    "correctIndex": 3,
    "explanation": "reply.header() 在 send 之前设置响应头。当你发送对象时，Fastify 自行管理 content-type 和 content-length。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "handler 对 GET /search?q=fastify&tag=a&tag=b（无 schema）回显 req.query。它回显什么？",
    "options": [
      "{ q: 'fastify', tag: ['a', 'b'] }",
      "{ q: 'fastify', tag: 'a' }",
      "{ q: 'fastify', tag: 'a&tag=b' }",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "没有 schema 时，查询解析遵循 Node querystring 语义：重复键收集为数组，所有值保持字符串。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "schemas-and-validation"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "路由设置了 bodyLimit: 16，却收到 100 字节的 JSON 请求体。会发生什么？",
    "options": [
      "handler 以被截断的请求体运行",
      "JSON 解析器在 handler 之前以 413 Payload Too Large 拒绝它",
      "Fastify 还是会读取它",
      "启动抛错"
    ],
    "correctIndex": 1,
    "explanation": "路由级 bodyLimit 限制解析器输入；超限会产生来自内容类型解析器的 413 错误。服务器默认值为 1048576 字节。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "响应 schemas 定义了含 { value } 的 '2xx' 和含 { id } 的 201。handler 以 201 回复 { id: 1, value: 'v' }。发送了什么？",
    "options": [
      "来自 2xx schema 的 { value: 'v' }",
      "两个属性都有",
      "来自具体 201 schema 的 { id: 1 }",
      "序列化错误"
    ],
    "correctIndex": 2,
    "explanation": "具体状态码键胜过 '2xx' 这类范围键。只序列化 201 约定，因此即使 value 符合范围结构也被舍弃。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "响应 schema 带有 default: { properties: { error: { type: 'boolean', default: true } } }。handler 以状态码 418 发送 { teapot: true }。客户端看到什么？",
    "options": [
      "{ teapot: true }",
      "418 且空响应体",
      "500",
      "按 default schema 形成的错误形态载荷（应用 error 字段）"
    ],
    "correctIndex": 3,
    "explanation": "'default' 响应 schema 承接没有具体条目的状态码，并将其约定（包括默认值）应用于错误响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "error-handling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "setSerializerCompiler 被替换为 data => JSON.stringify(data)。response schema 仅列出 id 时，handler 返回 { id: 1, secret: 's' }。现在发送了什么？",
    "options": [
      "{ \"id\": 1, \"secret\": \"s\" }，因为自定义序列化器忽略 schema 白名单",
      "仍只有 { id: 1 }",
      "什么都不发送；自定义编译器会破坏发送",
      "启动时错误"
    ],
    "correctIndex": 0,
    "explanation": "替换序列化器编译器会全局（或按路由）以你的函数取代 fast-json-stringify，因此不再基于 schema 去除属性。这是有意为之但会泄漏数据的权衡。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "你安装了基于 Joi 的 validatorCompiler。按文档要求，验证失败时返回的函数必须做什么？",
    "options": [
      "抛出 Joi 错误",
      "返回 { error }（成功时返回 { value }），从不抛错，以免 async hooks 因未处理的拒绝而崩溃",
      "自行调用 reply.send()",
      "返回 false"
    ],
    "correctIndex": 1,
    "explanation": "同步自定义验证器遵循 try/catch 内的 { value, error } 约定。从中抛错再叠加 async preValidation hooks 会导致未处理的拒绝。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "async-handlers"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "注册了 fastify.route({ method: ['GET', 'POST'], url: '/items', handler })。哪些请求能到达 handler？",
    "options": [
      "仅 GET",
      "像 fastify.all() 一样所有方法",
      "GET 和 POST；DELETE 落到 not-found",
      "仅 POST"
    ],
    "correctIndex": 2,
    "explanation": "数组形式的 method 将同一 handler 绑定到列出的每个动词。未列出的动词不匹配此路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "已注册 fastify.all('/ping', handler)，随后 PATCH /ping 到达。会发生什么？",
    "options": [
      "404",
      "405 Method Not Allowed",
      "仅自动应答 OPTIONS",
      "handler 运行；all() 覆盖包括 PATCH 在内的每个受支持方法"
    ],
    "correctIndex": 3,
    "explanation": "all() 为完整受支持方法集合注册该 handler，因此 PATCH 与 GET 或 POST 一样能到达它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "调用了 fastify.get('/', { handler }, handler2)，即 handler 被指定了两次。会发生什么？",
    "options": [
      "Fastify 在注册时抛出重复 handler 错误",
      "handler2 悄然胜出",
      "两个 handler 按序运行",
      "服务器启动失败，仅在第一次请求时出现路由错误"
    ],
    "correctIndex": 0,
    "explanation": "同时在选项对象和简写第三个参数中提供 handler，会立即以重复 handler 错误被拒绝。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "插件执行了 fastify.decorate('answer', 42)。以箭头函数编写的路由 handler 试图读取 this.answer。结果如何？",
    "options": [
      "42，因为 this 是实例",
      "undefined/错误，因为箭头函数保留词法 this 而非实例绑定",
      "父级作用域的 decorator 值",
      "启动仍成功并记录一次"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 对函数 handler 将 this 绑定到实例；箭头函数忽略该绑定。使用 this 时应优先参数或函数 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "插件 A（先注册）装饰了 fastify.mongo。插件 B（后注册，未被封装隔离）在其路由中使用 fastify.mongo。插件 C 注册在 A 之前，也试图使用 fastify.mongo。区别是什么？",
    "options": [
      "B 和 C 都以相同方式工作",
      "没有 fastify-plugin 两者都不工作",
      "B 能工作，因为插件按顺序加载；C 失败，因为 C 运行时 A 尚未加载",
      "C 能工作，B 失败"
    ],
    "correctIndex": 2,
    "explanation": "按注册顺序串行加载正是 register(dbPlugin) 后再 register(routesUsingDb) 成为标准模式的原因。较早的插件看不到较晚的 decorations。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "await fastify.register(plugin) 之后，代码为父实例装饰了 'late'。该插件已经加载完成。'late' 在哪里可见？",
    "options": [
      "插件作用域内也可见，因为对象是共享的",
      "哪里都看不见；await 后 decorate 会抛错",
      "仅在插件内之后注册的路由中可见",
      "仅在该点之后的父级/同级作用域中可见；已加载插件的封装上下文不会追溯获得它"
    ],
    "correctIndex": 3,
    "explanation": "await register 会定型封装：之后对父级的更改不会反映到已加载插件的上下文内部。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "带有前缀 '/api' 的插件和路由选项 prefixTrailingSlash: 'no-slash' 注册了 GET /。哪个 URL 能匹配？",
    "options": [
      "不带尾随斜杠的 /api",
      "仅 /api/",
      "/api 和 /api/ 两者",
      "都不匹配"
    ],
    "correctIndex": 0,
    "explanation": "prefixTrailingSlash: 'no-slash' 仅为 '/' 路由注册裸前缀，覆盖了默认的 'both' 行为（同时匹配 /api 和 /api/）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "查询 schema 用简写形式：querystring: { properties: { name: { type: 'string' } } }，或用带 required 的完整形式。GET /?name=ada 通过时，哪项为真？",
    "options": [
      "简写形式无效，启动时抛错",
      "两种形式都能编译；简写只是将参数 schemas 列在 properties 下",
      "只有完整形式允许类型强制转换",
      "required 仅在简写中有效"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 接受在顶层或 properties 下列出参数的简写 querystring/params schemas；完整对象 schema 形式则额外支持 required 等关键字。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "params schema 将 id 声明为 { type: 'integer' }。GET /users/42 到达 handler。此时 req.params.id 是什么？",
    "options": [
      "'42'",
      "undefined",
      "42（数字），在验证期间被强制转换",
      "数组 ['42']"
    ],
    "correctIndex": 2,
    "explanation": "由于 schema 如此声明，Ajv 强制转换将字符串 '42' 转为整数 42，与文档中的 params 示例一致。没有 schema 时它保持为字符串。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "使用了 fastify.register(plugin, (parent) => parent.settings)，其中先前用 fastify-plugin 包装的插件装饰了 settings = { hello: 'world' }。插件收到什么选项？",
    "options": [
      "{} 空对象",
      "整个 Fastify 实例",
      "插件加载失败",
      "{ hello: 'world' }，在注册时从父实例求值得到"
    ],
    "correctIndex": 3,
    "explanation": "register 接受接收最新外部实例的选项函数，使插件能按注册顺序消费先前插件的 decorations。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Fastify 中正确的请求生命周期顺序是什么？",
    "options": [
      "Routing、onRequest、preParsing、Parsing、preValidation、Validation、preHandler、handler、preSerialization、onSend、onResponse",
      "onRequest、Routing、Validation、preParsing、handler、onSend",
      "preHandler、preParsing、onRequest、handler、onResponse、onSend",
      "Routing、preHandler、Validation、preValidation、handler、onRequest"
    ],
    "correctIndex": 0,
    "explanation": "在路由和实例记录器之后，hooks 按 onRequest、preParsing、解析、preValidation、schema 验证、preHandler、handler、preSerialization、onSend 的顺序运行，最后在响应发送后运行 onResponse。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "在 onRequest hook 内，request.body 是什么？",
    "options": [
      "已解析的 JSON 请求体",
      "总是 undefined，因为解析尚未发生",
      "载荷的原始 Buffer",
      "querystring 对象"
    ],
    "correctIndex": 1,
    "explanation": "onRequest 在 preParsing 和解析之前运行，因此那里的 request.body 为 undefined。应改为读取 headers 或原始流；已解析的请求体从 preValidation 开始存在。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "preParsing hook 可以返回什么内容，或传给回调什么内容？",
    "options": [
      "普通对象请求体",
      "reply 对象",
      "替换载荷流，它必须是流",
      "undefined 以跳过解析"
    ],
    "correctIndex": 2,
    "explanation": "preParsing 接收载荷流，并可将其替换为另一个流（例如解压器）。文档建议设置 receivedEncodedLength，以保持 content-length 检查正确。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "schema 验证与 preValidation hook 的相对位置如何？",
    "options": [
      "验证在 preValidation 之前运行",
      "验证与 preValidation 是同一阶段",
      "preValidation 仅在验证失败时运行",
      "preValidation 在 Validation 阶段之前运行，因此它可修改请求体以满足 schema"
    ],
    "correctIndex": 3,
    "explanation": "生命周期图将 preValidation 置于 Validation 之前。这正是 preValidation hook 可以丰富 request.body（例如注入生成的键）并让验证通过的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "为何 preHandler 是需要已验证输入的路由级身份验证的文档推荐位置？",
    "options": [
      "它在验证之后运行，因此 handlers 和后续 hooks 可信任 params、query 和 body 的形状",
      "它在解析之前运行，因此请求体便宜",
      "它是唯一可发送回复的 hook",
      "它替代错误 handler"
    ],
    "correctIndex": 0,
    "explanation": "preHandler 在 schema 验证之后执行，是进行依赖良好输入的身份验证检查的安全位置。preValidation 则适合在验证前注入字段等较早需求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "preSerialization hook 何时会被跳过？",
    "options": [
      "从不；它总是运行",
      "当载荷是字符串、Buffer、流或 null 时",
      "仅在 async handler 中",
      "仅对错误响应"
    ],
    "correctIndex": 1,
    "explanation": "preSerialization 在序列化前转换对象载荷。字符串、Buffer、流和 null 载荷会绕过它，因为它们大体上按原样发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "onSend hook 可以替换为哪些载荷类型？",
    "options": [
      "仅普通对象",
      "任意函数",
      "String、Buffer、流、ReadableStream、Response 或 null",
      "仅对象和数组"
    ],
    "correctIndex": 2,
    "explanation": "onSend 看到已序列化的载荷，并可将其替换为字符串、Buffer、流或 null 以发送空响应体。返回 null 会省略 content-length 头，这与空字符串不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "响应发送后，onResponse hook 还能做什么？",
    "options": [
      "发送第二个响应",
      "重启 handler",
      "更改状态码",
      "发出指标或日志；它不能再向客户端发送数据"
    ],
    "correctIndex": 3,
    "explanation": "onResponse 在发出响应完成后触发，适合统计和外部报告。套接字响应已完成，在那里调用 reply.send() 已为时太晚。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "onError hook 何时运行，应避免什么？",
    "options": [
      "在自定义错误 handler 之前运行；它用于记录日志，不应修改错误，在其中调用 reply.send() 会抛错",
      "在 setErrorHandler 应答之后运行；它可重写响应",
      "仅在服务器启动时",
      "它完全替代 setErrorHandler"
    ],
    "correctIndex": 0,
    "explanation": "onError 在 setErrorHandler 格式化错误之前观察错误。文档警告不要用它更改错误，并指出在其中调用 reply.send() 会抛异常。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "关于 onTimeout hook，哪项为真？",
    "options": [
      "你仍可在其中发送响应",
      "它在请求超时且套接字已挂断时触发，因此不能向客户端发送任何数据",
      "它替代 connectionTimeout",
      "它在 onRequest 之前运行"
    ],
    "correctIndex": 1,
    "explanation": "onTimeout 是用于套接字级超时（connectionTimeout）的监控 hook。它运行时连接已断开，无法挽救响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "onRequestAbort hook 发出什么信号，有何注意事项？",
    "options": [
      "请求已完成；总是可靠",
      "服务器关闭；总是可靠",
      "处理完成前客户端关闭了连接；检测并不完全可靠",
      "验证失败"
    ],
    "correctIndex": 2,
    "explanation": "onRequestAbort 报告处理过程中可能发生的客户端断开。Fastify 文档说明客户端中止检测并不完善，应将其视为清理的提示，而非保证。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "路由级 hooks 在其类别中处于何种位置运行？",
    "options": [
      "总是首先运行",
      "随机交错",
      "它们替代共享 hooks",
      "总是最后，在同类型的共享（实例/插件）hooks 之后"
    ],
    "correctIndex": 3,
    "explanation": "在路由选项中声明的 hooks 会追加到该阶段的共享 hooks 之后。因此路由级 preHandler 在全局和封装的 preHandler hooks 之后运行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "封装如何影响 hooks？",
    "options": [
      "除 onClose 外所有 hooks 都被封装；hook 作用于其上下文和后代，父级 hooks 向下继承",
      "hooks 从不封装",
      "父级 hooks 从不在子上下文中运行",
      "hooks 仅作用于根实例"
    ],
    "correctIndex": 0,
    "explanation": "在插件作用域内通过 addHook() 添加的 hook 会影响该作用域和嵌套作用域中的路由。onClose 是例外：它是全局的，子插件 hooks 先于父级运行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "哪些是应用级（而非请求级）hooks 的集合？",
    "options": [
      "onRequest、preHandler、onSend",
      "onReady、onListen、onClose、preClose、onRoute、onRegister",
      "preSerialization、onError、onTimeout",
      "preParsing、onResponse、onRequestAbort"
    ],
    "correctIndex": 1,
    "explanation": "应用 hooks 围绕启动、路由和关闭触发，而不是单个请求：onReady、onListen、onClose、preClose、onRoute 和 onRegister。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "onReady hooks 内部有什么限制？",
    "options": [
      "它们不能是 async",
      "它们在第一个请求之后运行",
      "它们串行地在监听前运行，且不能更改路由或添加新 hooks",
      "它们接收 request 和 reply"
    ],
    "correctIndex": 2,
    "explanation": "onReady hooks 在服务器接受连接前串行完成，且不得修改路由。在那里预热缓存是典型用法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "onListen hook 何时不运行？",
    "options": [
      "正常 listen() 期间",
      "仅在插件内部",
      "它总在启动时运行",
      "服务器通过 inject() 或 ready() 而非 listen() 启动时"
    ],
    "correctIndex": 3,
    "explanation": "onListen hooks 在套接字开始监听时触发。inject() 和 ready() 从不打开该套接字，因此这些 hooks 被跳过。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "close() 期间 onClose hooks 执行时，服务器处于什么状态？",
    "options": [
      "已停止监听，正在处理的请求已排空，连接已关闭；可安全释放数据库连接池",
      "仍在接受新请求",
      "尚未启动",
      "在等待第一个请求"
    ],
    "correctIndex": 0,
    "explanation": "close() 先停止监听并排空连接，然后才运行 onClose hooks（子插件先行）。因此 onClose 是关闭连接池和文件的安全位置。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "preClose 与 onClose 有何不同？",
    "options": [
      "preClose 相同，但注册顺序更早",
      "preClose 在服务器尚未完全停止且在途工作仍继续时运行；它用于终止如打开的 WebSockets 之类会阻塞 close 的状态",
      "preClose 仅在错误时运行",
      "preClose 替代 close()"
    ],
    "correctIndex": 1,
    "explanation": "preClose 在服务器关闭中但仍在线时触发（新请求可能得到 503）。插件用它强制结束套接字或 SSE 流，使 server.close() 能完成。",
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
    "question": "onRoute hook 接收什么内容？",
    "options": [
      "request 和 reply",
      "仅 Fastify 实例",
      "包含 method、url（含前缀）、routePath（不含前缀）、schema 等的 routeOptions 对象；它可修改选项，如追加 preSerialization hooks",
      "用于异步工作的 done 回调"
    ],
    "correctIndex": 2,
    "explanation": "onRoute 是同步且封装的，在每条路由注册时触发。插件作者用它来检查或增强路由选项，例如追加序列化 hook。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "onRegister 何时触发，何时不触发？",
    "options": [
      "所有插件加载后；总是触发",
      "每个请求时",
      "仅在 close() 时",
      "在新封装上下文代码运行之前触发；对 fastify-plugin 包装的插件不调用，因为没有形成新上下文"
    ],
    "correctIndex": 3,
    "explanation": "onRegister 观察新上下文（实例和选项），以便插件准备作用域状态，例如按上下文切分共享数组。fastify-plugin 因绕过封装而跳过它。",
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
    "question": "如何在 hook 中提前应答请求？",
    "options": [
      "调用 reply.send() 并停止链条（回调 hooks 不调用 done；async hooks 在返回前发送，或为延迟发送返回 reply）",
      "抛出特殊静默错误",
      "设置响应头并继续",
      "手动调用 handler"
    ],
    "correctIndex": 0,
    "explanation": "在 hook 中回复会结束生命周期：回调 hooks 回复时不调用 done，async hooks 必须在解析前发送，延迟发送则必须返回 reply 以避免双重执行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "如果 hook 将 done 回调与 async/返回 Promise 混用，会出什么问题？",
    "options": [
      "没有问题；两者都会被遵循",
      "由于重复调用，hook 链可能执行 handlers 两次",
      "该 hook 被忽略",
      "启动失败"
    ],
    "correctIndex": 1,
    "explanation": "Async hooks 没有 done 参数。仍调用 done（或回调式 hook 返回 Promise）会迷惑生命周期，并可能让链条其余部分运行两次。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "hook 应如何以选定的状态码让一个请求失败？",
    "options": [
      "返回一个状态数字",
      "调用 reply.code(n) 并照常继续",
      "抛错（async）或将错误传给 done()；需要自定义状态码时先调用 reply.code(n)",
      "记录日志并返回 null"
    ],
    "correctIndex": 2,
    "explanation": "Hook 错误会自动流向错误 handler。在 done(new Error(...)) 之前设置 reply.code(400)，错误 handler 便使用 400 而非默认的 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "文档记录的、供 hook 将已处理数据（如已认证用户）传给 handlers 的模式是什么？",
    "options": [
      "修改 request.body",
      "存储在响应头中",
      "从 hook 返回它",
      "在 hook 中附加新的自定义属性，如 request.authenticatedUser，核心属性保持不动（并在 TypeScript 模块增强中声明）"
    ],
    "correctIndex": 3,
    "explanation": "Hooks 常常向 request 对象注入新属性供下游 handlers 使用。文档提醒不要修改核心属性，并展示了对应的 TypeScript 接口增强。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "typescript"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Fastify 封装模型如何建模插件上下文？",
    "options": [
      "register() 创建继承自父级的子上下文（构成 DAG）；decorations 只向后代流动",
      "每个插件共享同一个全局实例",
      "插件在隔离进程中运行",
      "封装仅影响路由，不影响 decorations"
    ],
    "correctIndex": 0,
    "explanation": "每次 register() 都创建一个封装的子实例，从祖先继承 decorations、hooks 和 schemas。子级中的更改永不泄漏到父级或同级。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "如果某个插件在其作用域内装饰了 fastify.cache，哪些代码可以访问 fastify.cache？",
    "options": [
      "父实例和所有同级",
      "仅该插件上下文及其后代",
      "应用中的每条路由",
      "没有任何代码；decorations 是插件函数私有的"
    ],
    "correctIndex": 1,
    "explanation": "Decorations 在封装树中向下可见。父级和同级看不到子级的 decorations，除非插件使用 fastify-plugin 破坏封装。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "父级装饰了一个数组；子插件向其中 push。父级观察到什么？",
    "options": [
      "隔离的副本；push 不可见",
      "启动错误",
      "同一数组引用；更改对父级可见，除非上下文对其切分/复制（例如在 onRegister 中）",
      "只有字符串共享"
    ],
    "correctIndex": 2,
    "explanation": "继承使各上下文共享对象引用。文档展示了在 onRegister 中按上下文切分数组，以得到真正的逐上下文隔离。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "fastify-plugin 可以携带什么元数据（名称、依赖、版本范围），为什么？",
    "options": [
      "什么也不携带；它只设置 skip-override",
      "其路由的前缀",
      "数据库连接字符串",
      "插件名、声明的依赖关系以及支持的 Fastify 版本范围，在加载时验证"
    ],
    "correctIndex": 3,
    "explanation": "用 fastify-plugin 包装可让插件声明名称、所依赖的名称和兼容的 Fastify semver 范围。缺失依赖在启动时快速失败，而不是等到第一个请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "fastify-plugin 的手动（不推荐）等价做法是什么？",
    "options": [
      "在导出前设置 plugin[Symbol.for('skip-override')] = true",
      "设置 fastify.skipEncapsulation = true",
      "将路由包装在插件中",
      "在选项上设置 fp = true"
    ],
    "correctIndex": 0,
    "explanation": "在插件函数上设置 Symbol.for('skip-override') 会告诉 Fastify 跳过创建新上下文。文档推荐 fastify-plugin，因为它还处理版本兼容和未来变化。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "插件依赖如何声明和强制执行？",
    "options": [
      "仅靠 require() 的顺序",
      "fastify-plugin 包装的插件列出依赖名称；若具名插件尚未注册，加载会失败",
      "依赖仅是文档说明",
      "通过路由 schemas"
    ],
    "correctIndex": 1,
    "explanation": "具名插件构成依赖图：依赖 'db' 的插件必须在以该名称注册的插件之后加载，否则启动时报错，而不是之后隐晦地失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "fastify.decorate() 的主要用途是什么？",
    "options": [
      "添加路由",
      "美化 JSON 输出",
      "将可复用的值或服务（如数据库客户端）附加到封装实例，供 handlers 和插件共享",
      "替代 schema 验证"
    ],
    "correctIndex": 2,
    "explanation": "decorate() 将服务和工具变为实例属性，在其作用范围内的任何位置都可使用，避免重复 require 或全局单例。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "在同一作用域内 decorate() 复用已有属性名时会发生什么？",
    "options": [
      "悄然覆盖",
      "仅在子级遮蔽",
      "改为注册一条路由",
      "Fastify 抛出 FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 3,
    "explanation": "重复 decorations 是错误，防止插件间的意外碰撞。如果需要幂等，请先用 hasDecorator() 检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "hasDecorator(name) 和 getDecorator(name) 分别报告什么？",
    "options": [
      "decoration 是否存在（包括继承的）以及其在当前上下文中的当前值",
      "仅本作用域的 decorations",
      "路由 schemas",
      "hooks 数量"
    ],
    "correctIndex": 0,
    "explanation": "hasDecorator 反映封装视图：继承得到的 decorations 计为存在。getDecorator 返回从调用上下文可见的值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "decorateReply() 添加了什么，在哪里可用？",
    "options": [
      "新的 HTTP 方法",
      "decorator 作用域（及其后代）内每个 reply 对象上的方法/属性",
      "请求头",
      "Object.prototype 上的全局辅助函数"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply 扩展了该作用域的 reply 原型，例如 reply.ok(payload) 发送标准信封。封装像其他 decorations 一样限制可见性。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "decorateRequest() 添加了什么，其典型用途是什么？",
    "options": [
      "reply 辅助函数",
      "套接字选项",
      "作用域内 request 对象上的属性，例如由身份验证 preHandler hook 填充的用户字段",
      "schema 编译器"
    ],
    "correctIndex": 2,
    "explanation": "decorateRequest 预声明 request 属性，使 handlers 能依赖它们的存在（通常由 hooks 设置）。request 和 reply decorations 都遵循封装。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "基于 getter 的 decoration 如何表现？",
    "options": [
      "在 decorate 时求值一次",
      "永远无法读取",
      "转化为路由",
      "getter 在每次访问时以实例为 this 运行，因此反映当前 decorated 状态而非过期捕获"
    ],
    "correctIndex": 3,
    "explanation": "传入 { getter() { ... } } 会定义一个属性，其 getter 在访问时计算，并绑定到实例。decorations 之间的依赖关系常用这种方式表达。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "为何在插件内封装 reply decorator，而不在根级装饰？",
    "options": [
      "根级 decorations 处处可见；限定作用域将该辅助函数（及其名称）限制在应使用的路由，并避免碰撞",
      "reply decorators 不能在根级使用",
      "封装使 replies 更快",
      "根级 reply decorations 会破坏 inject()"
    ],
    "correctIndex": 0,
    "explanation": "限定 reply/request decorations 的作用域可保持插件 API 局部化。广泛注册名为 reply.sendData 的辅助函数，有与同级插件预期冲突的风险。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "传入 logger: true 时，Fastify 使用什么记录器？",
    "options": [
      "带美化打印的 console.log",
      "内置 pino 实例，输出结构化 JSON 日志行",
      "默认 Winston",
      "Node 的 util.debuglog"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 将 pino 作为其记录器打包；logger: true 以默认级别启用一个记录器。传入选项对象可配置级别、序列化器、脱敏或 transports。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "逐请求的子记录器在哪里创建，携带什么绑定？",
    "options": [
      "在 onResponse 中，绑定状态码",
      "在 handler 中，仅当用户调用时",
      "在 Instance Logger 生命周期阶段，绑定请求 id（以及该路由的级别/序列化器）",
      "在启动时创建，所有请求共享"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 在生命周期早期创建 request.log 作为带请求 id 绑定的 pino 子记录器，因此 hooks 和 handlers 中的每行日志都能关联到该请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "如何从工厂控制请求 id？",
    "options": [
      "无法控制；id 只能是随机 UUID",
      "通过装饰 request.id",
      "通过路由 schema",
      "requestIdHeader 指定要复用为 id 的传入头，genReqId(request) 可生成自定义 id"
    ],
    "correctIndex": 3,
    "explanation": "requestIdHeader（例如 'request-id'）采用客户端提供的 id，而 genReqId 可确定性地生成 id（计数器、追踪 id）。两者都会出现在日志中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "disableRequestLogging: true 抑制了什么？",
    "options": [
      "自动的传入请求/已完成请求日志行，而手动 req.log 调用仍有效",
      "包括错误在内的所有日志输出",
      "仅错误日志",
      "整个记录器"
    ],
    "correctIndex": 0,
    "explanation": "disableRequestLogging 关闭 Fastify 内置的逐请求行（在高流量时或 onResponse 做自定义指标时有用）。通过 req.log 记录的应用日志照常继续。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "如何使授权头不出现在日志中？",
    "options": [
      "设置 logLevel: 'silent'",
      "在 logger 选项中使用 pino redact 路径，例如 redact: ['req.headers.authorization']",
      "在 schema 中删除 headers",
      "脱敏不可能实现"
    ],
    "correctIndex": 1,
    "explanation": "Logger 选项接受 pino redact 路径；序列化器输出便显示 '[Redacted]'。应在序列化请求对象之前脱敏令牌和机密。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "pino 序列化器在 Fastify 日志中自定义了什么？",
    "options": [
      "HTTP 状态码",
      "路由匹配",
      "req、res 和 err 等对象如何呈现到每一行日志中",
      "schema 编译"
    ],
    "correctIndex": 2,
    "explanation": "序列化器塑造 Fastify 默认记录的 req/res/err 字段。自定义序列化器可修剪 headers，或仅包含选定字段，以控制数据量和敏感性。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "如何在开发环境中用 Fastify 美化打印日志？",
    "options": [
      "这内置于生产默认配置",
      "设置 NODE_ENV=pretty",
      "用 console.log 代替 req.log",
      "仅在开发环境传入 pino transport 选项，如 logger: { transport: { target: 'pino-pretty' } }"
    ],
    "correctIndex": 3,
    "explanation": "由于 Fastify 的记录器是 pino，其选项都会透传，包括 transports。美化 transports 有吞吐代价，因此生产部署向收集器发送原始 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Fastify 开箱提供了哪些请求体解析器？",
    "options": [
      "原生支持 application/json 和 text/plain；其他类型需要自定义解析器或返回 415",
      "JSON、XML、YAML 和表单请求体全部内置",
      "仅 JSON",
      "没有解析器；handlers 读取 request.raw"
    ],
    "correctIndex": 0,
    "explanation": "核心 Fastify 解析 application/json（优化过）和 text/plain（字符串）。其他类型，如 XML 或表单请求体，需要 addContentTypeParser 或插件，否则请求会以 415 失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "自定义内容类型解析器如何注册？",
    "options": [
      "fastify.setBodyParser(type, fn)",
      "fastify.addContentTypeParser(type, [options], parserFn)，其中 parserFn 为回调式或 async (req, payload)",
      "通过装饰 request.body",
      "仅通过路由 schema 的 content 键"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser 将内容类型与解析函数接线。诸如 parseAs（'string' | 'buffer'）和 bodyLimit 之类的选项控制载荷如何到达你的函数。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "自定义解析器何时应使用 parseAs: 'buffer'？",
    "options": [
      "对于 JSON 请求体",
      "从不；buffers 不受支持",
      "当 handler 需要原始字节时，例如二进制上传、签名或 octet-stream 载荷",
      "仅对于 text/plain"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' 将完整载荷的 Buffer 交给解析器，用于校验和、解压或二进制格式。parseAs: 'string' 适合随后再自行解码的文本格式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "addContentTypeParser（或路由/服务器）上的 bodyLimit 选项强制执行了什么？",
    "options": [
      "响应大小",
      "querystring 长度",
      "日志保留期",
      "解析器接受的最大载荷字节数；更大的请求体会以 413 被拒绝"
    ],
    "correctIndex": 3,
    "explanation": "每个解析器都有字节上限（默认为服务器的 bodyLimit）。preParsing 替换流也会通过 receivedEncodedLength 记账针对该上限检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "configuration"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "如果为已经注册的类型（如 application/json）调用 addContentTypeParser，会发生什么？",
    "options": [
      "它抛错；如真需替换，请先用 removeContentTypeParser() 移除现有解析器",
      "它悄然替换解析器",
      "schemas 停止工作",
      "路由也必须声明它"
    ],
    "correctIndex": 0,
    "explanation": "重复注册解析器会抛出 FST_ERR_CTP_ALREADY_PRESENT。替换内置解析器意味着先显式移除它，再加入你的解析器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Fastify() 上的 trustProxy: true 改变了什么？",
    "options": [
      "自动启用 HTTPS",
      "使 request.ip（及 protocol）遵循代理的 X-Forwarded-* 头",
      "信任所有证书",
      "禁用请求头验证"
    ],
    "correctIndex": 1,
    "explanation": "在代理后方时，trustProxy 使 Fastify 从转发头推导 request.ip，而非套接字地址。仅当有受信代理设置这些头时才启用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "对于一个有效的 POST，各个 hook 将标签推入一个数组：onRequest、preParsing、preValidation、preHandler、handler、preSerialization、onSend、onResponse。最终数组的顺序是什么？",
    "options": [
      "preParsing、onRequest、preHandler、preValidation、handler、onSend、preSerialization、onResponse",
      "onRequest、preHandler、preValidation、preParsing、handler、onResponse、onSend、preSerialization",
      "onRequest、preParsing、preValidation、preHandler、handler、preSerialization、onSend、onResponse",
      "handler 在最前面，hook 在后面"
    ],
    "correctIndex": 2,
    "explanation": "这是带 schema 校验的生命周期顺序，其中校验阶段（没有 hook 标签）位于 preValidation 和 preHandler 之间。onResponse 最后运行，即响应已经发送之后。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "一个 POST 的请求体无效（缺少必填字段）。在返回 400 响应之前，会运行哪些 handler/hook？",
    "options": [
      "handler 和 preHandler 运行，然后在 handler 内校验",
      "什么都不运行；校验最先进行",
      "只有 onResponse 运行",
      "onRequest、preParsing 和 preValidation 运行；校验失败，因此 preHandler 和 handler 都不会运行"
    ],
    "correctIndex": 3,
    "explanation": "校验位于生命周期中 preValidation 与 preHandler 之间。校验失败会短路进入错误处理，并以 400 返回，而不会执行 preHandler 或用户 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "onRequest 回调 hook 调用 reply.code(401).send({ error: 'no' })，但从不调用 done()。后续 hook 和 handler 会如何？",
    "options": [
      "链条停止；401 就是响应，解析/preHandler/handler 都不会运行",
      "它们仍会运行，并导致 reply.send 抛出错误",
      "Fastify 会无限等待",
      "handler 会在空请求体的情况下运行"
    ],
    "correctIndex": 0,
    "explanation": "在回调 hook 中直接回复且不调用 done() 会停止生命周期。onRequest 中的认证守卫正是用这种模式在解析之前低成本地拒绝请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "一个 async 的 preHandler 安排了 setTimeout(() => reply.send({ from: 'hook' }), 10)，但什么都不返回。问题出在哪？修复方法是什么？",
    "options": [
      "没有问题；延迟发送总是可行",
      "执行会继续进入 handler，并可能重复发送（FST_ERR_REP_ALREADY_SENT）；修复方法是让 hook 返回 reply",
      "该 hook 必须改成一条 route",
      "在超时前调用 reply.code 设置状态码"
    ],
    "correctIndex": 1,
    "explanation": "这个 async hook 立即 resolve，因此生命周期继续往下走。返回 reply 会告诉 Fastify 等待 promise 链之外发生的发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "async-handlers"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "请求体 schema 要求 importantKey。preValidation hook 设置 request.body = { ...request.body, importantKey: 'generated' }。客户端省略了 importantKey。会发生什么？",
    "options": [
      "返回 400，因为校验已经运行过了",
      "返回 500，因为请求体不可修改",
      "校验通过，因为 preValidation 在校验阶段之前运行",
      "hook 抛出 FST_ERR_HOOK_INVALID_HANDLER"
    ],
    "correctIndex": 2,
    "explanation": "preValidation 可以合法地在 Ajv 检查之前补充解析后的请求体。如果把同样的补充放在 preHandler 中就太晚了：校验已经以 400 失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "preParsing hook 返回由 payload 流喂入的 zlib.createGunzip() 来解压 gzip，并设置 receivedEncodedLength。JSON 解析器随后会收到什么？",
    "options": [
      "未经改动的压缩字节",
      "hook 构造的一个对象",
      "什么都收不到；返回流会跳过解析并导致 415",
      "解压后的流，内容类型解析器将其作为请求体消费"
    ],
    "correctIndex": 3,
    "explanation": "preParsing 会在解析前替换 payload 流。解压、解密等流转换应在这里进行，并保持 receivedEncodedLength 与实际一致以便进行大小检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "一个 async 的 preSerialization hook 返回 { wrapped: payload }。handler 在没有响应 schema 的情况下发送 { id: 1 }。客户端会收到什么 JSON？",
    "options": [
      "{ wrapped: { id: 1 } }",
      "{ id: 1 }",
      "出现错误，hook 不能改变 payload",
      "{ wrapped: undefined }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization 可以在序列化之前替换 payload。包装信封、清理字段等操作都在这里进行，前提是响应 schema（如有）与新形状一致。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "serialization"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "存在同样的包装 preSerialization hook，但 handler 执行 reply.send('plain text')。客户端会收到什么？",
    "options": [
      "{ wrapped: 'plain text' }",
      "'plain text' 保持不变；字符串 payload 不调用 preSerialization",
      "500 错误",
      "总是变成 JSON 引用的 '\"plain text\"'"
    ],
    "correctIndex": 1,
    "explanation": "字符串、Buffer、流和 null 都不会调用 preSerialization。如果必须转换已经序列化的字符串 payload，应改用 onSend。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "onSend hook 对文本响应 'the cat sat' 返回 payload.replace('cat', 'dog')。最终发送的响应体是什么？",
    "options": [
      "'the cat sat' 保持不变",
      "出现错误：onSend 不能返回字符串",
      "'the dog sat'",
      "JSON 对象形式"
    ],
    "correctIndex": 2,
    "explanation": "onSend 对文本 payload 接收序列化后的字符串，并可返回替换后的字符串。因此 onSend 是进行最后一公里文本转换和压缩标记的正确阶段。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "onSend hook 设置 reply.code(304)，并返回 null 作为新的 payload。客户端会观察到什么？",
    "options": [
      "304，并带有原始响应体",
      "200，响应体为文本 'null'",
      "出现 hook 错误",
      "304，响应体为空，且不会根据 payload 设置 content-length 头"
    ],
    "correctIndex": 3,
    "explanation": "返回 null 会清空 payload；Fastify 随后会省略 content-length（与返回 '' 时设置 content-length: 0 不同）。与状态码 304 结合，这正是文档记载的条件响应模式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "onResponse hook 试图通过 reply.send({ late: true }) 向响应体添加指标。会发生什么？",
    "options": [
      "什么都不会发送；响应已经发出，后续的发送会被忽略/抛出已发送错误",
      "响应体会多出一个 late 字段",
      "客户端会收到第二个响应",
      "Fastify 会缓冲并等待 onResponse 完成"
    ],
    "correctIndex": 0,
    "explanation": "onResponse 在发送后运行，用于发出指标等副作用。在这里修改响应按设计是不可能的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "同时存在一个 onError hook（仅记录日志）和一个自定义的 setErrorHandler。handler 抛出了一个状态码为 400 的错误。什么会被运行，顺序如何？",
    "options": [
      "先 setErrorHandler，然后 onError",
      "先由 onError 记录日志，然后由 setErrorHandler 生成响应",
      "只有 onError 运行",
      "谁都不运行；默认 handler 总是优先"
    ],
    "correctIndex": 1,
    "explanation": "onError 是一个可观测性 hook，在（自定义的）错误处理之前执行。由于它不得发送或修改响应，错误处理仍是唯一负责生成响应的部分。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "onError hook 调用 reply.send({ handled: true })，意图自己处理这个错误。Fastify 会怎么做？",
    "options": [
      "发送 { handled: true } 并跳过错误处理",
      "记录一条警告并继续",
      "抛出异常；在 onError 中不能发送响应（应改用 setErrorHandler）",
      "将这次发送转换为错误响应"
    ],
    "correctIndex": 2,
    "explanation": "文档说明在 onError 内调用 reply.send 会抛出异常。错误格式化属于 setErrorHandler（或 route 的 errorHandler），onError 只用于记录日志。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "preHandler 执行 reply.code(403)；done(new Error('forbidden zone'))。客户端会得到什么状态码？",
    "options": [
      "500，这是抛出错误时的默认值",
      "自动返回 401",
      "200，响应体为空",
      "403，因为 done(error) 之前用 reply.code 设置的状态码会被错误处理使用"
    ],
    "correctIndex": 3,
    "explanation": "把错误传给 done 会将其路由到 reply 错误处理，并尊重之前用 reply.code() 设置的状态码。对于 async hook，在设置状态码后抛错可以达到同样的效果。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "全局的 preHandler 推入 'global'，route 选项中定义的 preHandler 推入 'route'。对该 route 而言，观察到的顺序是什么？",
    "options": [
      "global、route（route 级 hook 在其类别中最后运行）",
      "route、global",
      "只有 route 运行",
      "两者按跨范围的注册时间排序"
    ],
    "correctIndex": 0,
    "explanation": "route 级 hook 总是作为其类别中最后一个运行，在共享的实例/插件 hook 之后。因此全局 onRequest 日志会先于 route 特定的守卫。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "在以 /admin 为 prefix 注册的插件内部添加了一个认证 preHandler。根 route /public 的作用域中没有这样的 hook。对两者的请求会发生什么？",
    "options": [
      "两者都会被守卫保护",
      "只有 /admin 的 route 运行认证 hook；由于 hook 是封装的，/public 不受影响",
      "两者都不运行该 hook",
      "/public 会运行它，因为 hook 是全局的"
    ],
    "correctIndex": 1,
    "explanation": "在封装上下文中调用 addHook 只适用于该上下文的 route（及其后代）。上下文外的兄弟/根 route 不会继承这个守卫。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "存在一个根 onRequest 日志 hook，route 位于子插件内部。子 route 会触发根 hook 吗？",
    "options": [
      "不会；子上下文只运行自己的 hook",
      "仅当插件被 fp 包装时才会",
      "会；父级 hook 会继承到后代上下文",
      "仅对 onClose 会"
    ],
    "correctIndex": 2,
    "explanation": "封装是向下继承的：在祖先中注册的 hook 适用于后代 route，除非刻意隔离上下文。反过来（子 hook 影响父级）永不发生。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "db 插件和根实例都注册了推入标签的 onClose hook。执行 close() 时，顺序是什么？",
    "options": [
      "根，然后 db 插件",
      "全应用范围的注册顺序",
      "只有根 hook 运行",
      "先 db 插件（子级），后根；子插件的 onClose hook 在父级之前运行"
    ],
    "correctIndex": 3,
    "explanation": "onClose 是不遵循封装、采用逆上下文顺序的例外：子级先清理，父级后清理，因此 db 连接池会在根级的拆除（其仍可能引用该连接池）之前关闭。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "已打开的 WebSocket 连接会让 server.close() 一直挂住。关闭期间应使用哪个 hook 来终止它们？",
    "options": [
      "preClose，显式关闭活跃的 WebSocket 连接，使 close() 能完成",
      "onResponse",
      "onReady",
      "preSerialization"
    ],
    "correctIndex": 0,
    "explanation": "preClose 在关闭进行中、服务器完全停止前运行。文档中记载的模式是遍历活跃 socket 并关闭它们（例如使用代码 1001），以便 HTTP 关闭能够完成。",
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
    "question": "onRoute hook 为作用域内的每条 route 向 routeOptions.preSerialization 追加一个 preSerialization 包装器。效果是什么？",
    "options": [
      "会抛错；route 选项是只读的",
      "作用域内之后注册的每条 route 都会多出这个 preSerialization hook（原有 hook 通过展开保留）",
      "只有在该 hook 之前注册的 route 会改变",
      "它会替换所有 route handler"
    ],
    "correctIndex": 1,
    "explanation": "onRoute 接收即将注册的 options 对象，并可对其进行修改。展开已有的 preSerialization 数组并追加你的 hook，可以分层叠加行为而不覆盖 route 级 hook。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "根实例装饰了 data = []。onRegister hook 对每个新上下文执行 instance.data = instance.data.slice()。子级推入 'hello'。启动后根数组包含什么？",
    "options": [
      "['hello']",
      "['hello', 'world']",
      "[]；每个上下文都拿到了自己切片的副本，子级的推入不会到达父数组",
      "启动时出错"
    ],
    "correctIndex": 2,
    "explanation": "若不切片，各上下文共享同一个数组引用，推入会泄漏到上级。onRegister 中切片会按上下文切断引用，这是文档记载的封装变通方案。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "插件内部运行了 fastify.decorate('secret', 1)。根 handler 稍后读取 fastify.secret。结果是什么？",
    "options": [
      "得到 1",
      "出现启动错误",
      "根实例读取时抛出 FST_ERR_DEC_NOT_FOUND",
      "得到 undefined；该装饰被封装在插件作用域及其后代中"
    ],
    "correctIndex": 3,
    "explanation": "对仅存在于子作用域的装饰进行普通属性读取会返回 undefined。只有被 fp 包装（不封装）的插件才会把装饰暴露给父级。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "插件 A 装饰了 fastify.shared = 'a'（未使用 fp）。兄弟插件 B 的 handler 读取 fastify.shared。会发生什么？",
    "options": [
      "得到 undefined；兄弟上下文之间彼此隔离，互不共享装饰",
      "'a'，因为兄弟共享父级原型",
      "启动时因依赖错误失败",
      "A 先加载后得到 'a'"
    ],
    "correctIndex": 0,
    "explanation": "兄弟上下文从共同父级继承，而不是相互继承。跨插件共享需要共享祖先的装饰或 fastify-plugin，而不是依赖加载顺序。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "用 fastify-plugin 包装的 db 连接器插件装饰了 fastify.db。之后注册的 routes 插件使用 fastify.db。会发生什么？",
    "options": [
      "得到 undefined，因为封装总是隐藏装饰",
      "可以正常工作；fp 破坏了封装，因此 db 在父级和后续的兄弟上下文中可见",
      "启动失败，因为 fp 插件不能装饰",
      "仅当 routes 先注册时才有效"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin 设置了 skip-override，因此其装饰会落在父实例上，供之后加载的插件和 route 读取。加载顺序仍然重要。",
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
    "question": "两个根作用域插件在加载期间都调用 fastify.decorate('config', ...)（均被 fp 包装）。启动时会发生什么？",
    "options": [
      "第二个悄悄胜出",
      "route 会看到两个值的数组",
      "启动失败，并报 'config' 的 FST_ERR_DEC_ALREADY_PRESENT",
      "直到第一次请求前什么都不会发生"
    ],
    "correctIndex": 2,
    "explanation": "在同一作用域内重复装饰同一个名称是硬错误，会在插件加载期间暴露出来（ready/listen 回调或 await 的拒绝）。它能早期捕获命名空间冲突。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "父级装饰了 'settings'。子插件内部运行 fastify.hasDecorator('settings')。它返回什么？父级对一个仅子级存在的装饰又返回什么？",
    "options": [
      "子级：false；父级对仅子级装饰：true",
      "两者总是 true",
      "两者都是 false",
      "子级：true（继承得到）；父级对仅子级装饰：false"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator 遵循封装继承：后代能看到祖先的装饰，但祖先永远看不到仅后代存在的装饰。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "在根级运行 decorateReply('ok', function (data) { return this.code(200).send({ data }) })。handler 调用 reply.ok(5)。会发送什么？",
    "options": [
      "200，响应体为 { data: 5 }",
      "出错：reply.ok 不是函数",
      "201，响应体为 5",
      "响应体为 undefined"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply 将该函数附加到作用域内的 reply 对象上，并将 this 绑定为 reply。因此 reply.ok(5) 的行为等同于 reply.code(200).send({ data: 5 })。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "在根级运行 decorateRequest('user', null)。认证 preHandler 设置 request.user = { id: 9 }。handler 读取 req.user.id。会得到什么？",
    "options": [
      "null；request 装饰是只读的",
      "9；预声明该属性可让 hook 为作用域内的 handler 填充它",
      "赋值时出错",
      "总是 undefined"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest 预声明该属性（通常默认 null），使 handler 和 TypeScript 都知道它存在，而 hook 按请求填入真实值。",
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
    "question": "运行 fastify.decorate('answer', { getter() { return this.base + 1 } })，然后运行 fastify.decorate('base', 41)。handler 读取 fastify.answer。能看到什么？",
    "options": [
      "启动抛错，因为装饰时 base 还不存在",
      "永远是 undefined",
      "42；getter 在访问时惰性求值，并以实例为 this",
      "41"
    ],
    "correctIndex": 2,
    "explanation": "getter 装饰把求值推迟到访问时刻，并将 this 绑定到实例。正因为如此，依赖型装饰可以在其依赖尚不存在为值时先声明。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "handler 调用 req.log.info({ userId: 9 }, 'login')。启用 logger 时，结构化日志行中会出现什么？",
    "options": [
      "仅文本 'login'",
      "仅 userId，没有消息",
      "什么都没有；req.log 没有 info",
      "一行 JSON，包含 userId: 9、消息 'login'、请求 id 绑定以及 info 级别"
    ],
    "correctIndex": 3,
    "explanation": "pino 将对象参数与 msg、level、time 以及子 logger 绑定（如 reqId）一起合并为结构化字段。日志流水线正是基于这种结构建立索引。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "设置了 genReqId: () => 'test-1'，一个请求到达。它的日志行带什么 id？",
    "options": [
      "每个生成的请求都是 'test-1'",
      "随机 UUID",
      "socket 的远程端口",
      "没有绑定 id"
    ],
    "correctIndex": 0,
    "explanation": "genReqId 替代了 id 的生成方式，因此确定性 id（在测试中很方便）会出现在 request.log 绑定和响应关联中。不设此选项时 Fastify 自行生成 id。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "设置 disableRequestLogging: true 后，handler 记录 req.log.warn('careful') 并正常完成。缺少哪些自动日志行？",
    "options": [
      "所有行，包括 warn 在内",
      "进入请求和完成两行；手动的 warn 仍会记录",
      "只有错误行",
      "没有缺失；该选项不起作用"
    ],
    "correctIndex": 1,
    "explanation": "该选项只禁用 Fastify 内置的每请求日志。通过 request.log 或 fastify.log 的手动日志属于应用输出，仍会继续。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "logger 选项包含 redact: ['req.headers.authorization']。一条带 Authorization: Bearer abc 的请求被记录。该头显示为什么？",
    "options": [
      "'Bearer abc'",
      "该头会从请求中删除",
      "'[Redacted]'",
      "路径错误时启动失败"
    ],
    "correctIndex": 2,
    "explanation": "pino 的脱敏会模糊序列化对象中列出的路径，并将值替换为 '[Redacted]'。它在保护凭据的同时保持日志形状的可用性。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "自定义的 req 序列化器仅返回 { method: req.method, url: req.url }。默认请求日志行中 req 包含什么？",
    "options": [
      "完整的原始 Node 请求对象",
      "根本没有 req 字段",
      "启动时出错",
      "仅 method 和 url，按照自定义序列化器"
    ],
    "correctIndex": 3,
    "explanation": "序列化器决定 req/res/err 如何呈现。精简它们能减少日志量并避免泄漏请求头，代价是你主动舍弃的调试上下文。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "注册插件时传入 logSerializers: { user: (v) => 'user:' + v.name }。插件内的路由记录 req.log.info({ user: { name: 'Ada' } })。该 user 在插件内与根级分别如何渲染？",
    "options": [
      "插件路由渲染为 'user:Ada'；根路由保持默认渲染",
      "两者都使用默认序列化器",
      "根路由也使用插件的序列化器",
      "启动失败"
    ],
    "correctIndex": 0,
    "explanation": "register()/route 选项上的 logSerializers 会将序列化器覆盖限定在该上下文及其后代，与 logLevel 的作用域限定方式一致。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "encapsulation"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "注册了 addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => YAML.parse(body))，并 POST 了一个 YAML 请求体 'name: ada'。req.body 是什么？",
    "options": [
      "原始字符串 'name: ada'",
      "{ name: 'ada' }，即解析器的返回值",
      "undefined",
      "415 错误"
    ],
    "correctIndex": 1,
    "explanation": "async 解析器返回解析后的值，该值成为 request.body。在同一个解析器中混用回调风格（done(err, value)）和 async 风格是常见错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "未注册任何 XML 解析器。一个带 Content-Type: application/xml 的 POST 到达。会发送什么响应？",
    "options": [
      "200，响应体为空",
      "400 校验错误",
      "415 Unsupported Media Type（FST_ERR_CTP_UNSUPPORTED_MEDIA_TYPE）",
      "handler 在 body 为 undefined 时运行"
    ],
    "correctIndex": 2,
    "explanation": "未知的内容类型在解析器层就被拒绝，甚至早于校验和 preParsing 之外的 hook。要接受 XML，请注册一个 XML 解析器（或插件）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "一个 Content-Type: text/plain、请求体为 'hello' 的 POST（无自定义解析器）到达 handler。req.body 是什么？",
    "options": [
      "{ hello: true }",
      "Buffer",
      "undefined",
      "字符串 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "text/plain 原生解析为字符串请求体。文本请求体的校验 schema 在通过 content map 或普通字符串 schema 匹配时描述一个字符串。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "POST 发送 Content-Type: application/json，但 content-length 为 0。handler 中的 req.body 是什么？",
    "options": [
      "空对象 {}；Fastify 将空 JSON 请求体视为 {}",
      "抛出 400 解析错误",
      "undefined",
      "字符串 ''"
    ],
    "correctIndex": 0,
    "explanation": "JSON 解析器对空 payload 特判为 {}，使 handler 能安全地解构。相反，仅空白的请求体是无效 JSON，会出错。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "代码未先移除内置解析器便调用 addContentTypeParser('application/json', ...)。会发生什么？受支持的替换顺序是什么？",
    "options": [
      "它会悄悄覆盖",
      "它抛出 FST_ERR_CTP_ALREADY_PRESENT；先 removeContentTypeParser('application/json')，再添加你的解析器",
      "启动成功但 JSON 解析被禁用",
      "schema 必须显式选择加入"
    ],
    "correctIndex": 1,
    "explanation": "内置解析器和其它解析器一样注册，因此重复会抛错。显式先移除再添加是替换 JSON 解析行为（例如自定义 reviver）的文档记载方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "application/octet-stream 的解析器使用 parseAs: 'buffer'。一个 4 字节的 payload 到达。在解析器函数中，payload 参数是什么样？",
    "options": [
      "字节构成的字符串",
      "按 JSON 解析的对象",
      "长度为 4 的 Buffer，解析器可检查它或将其作为请求体返回",
      "一个可读流分块"
    ],
    "correctIndex": 2,
    "explanation": "parseAs: 'buffer' 会在交给解析器之前将整个 payload 物化为 Buffer。它适合二进制格式和签名校验，在这类场景中流会使长度核算变复杂。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "preParsing hook 返回转换后的流，但从不更新 receivedEncodedLength，客户端发送 content-length 为 100，而新流只产生 60 字节。文档记载的风险是什么？",
    "options": [
      "没有风险；preParsing 后长度被忽略",
      "handler 收到原始流",
      "启动失败",
      "解析器的大小/长度核算与 content-length 期望不符；文档说要在返回的流上附带并更新 receivedEncodedLength"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 用 receivedEncodedLength 将流的字节数与声明的 content length 对齐，以进行 bodyLimit 检查。替换流应携带该属性，并按分块更新它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "content-type-parsers"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "设置了 trustProxy: true，一个请求带有 X-Forwarded-For: 1.2.3.4, 5.6.7.8，并经可信代理转发。req.ip 是什么？",
    "options": [
      "1.2.3.4（转发链中的源客户端）",
      "5.6.7.8（最后一跳）",
      "总是 socket 的远程地址",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "启用 trustProxy 后，Fastify 读取转发链并报告客户端 IP。若在没有可信代理时启用，客户端可用伪造的头 spoof 其 ip。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "配置了 rewriteUrl: (req, url) => url.replace(/^\\/api/, '')，GET /api/users 到达对应 route /users 的请求。会发生什么？",
    "options": [
      "404；rewriteUrl 只影响日志",
      "路由使用重写后的 url，因此 /users 能匹配",
      "handler 看到的 req.url 是重写后的，但路由用原始 url",
      "启动抛错"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl 在路由匹配前转换 URL（剥离网关前缀的常见方法）。它在每请求早期运行，早于 find-my-way 查树。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Factory 的 ajv customOptions 设置 coerceTypes: false。JSON 请求体 { count: '5' } 遇到 schema count: { type: 'integer' }。会发生什么？",
    "options": [
      "handler 收到的 count 是数字 5",
      "handler 收到 '5' 且校验通过",
      "400 校验错误；在没有强制转换时字符串不是整数",
      "启动抛错"
    ],
    "correctIndex": 2,
    "explanation": "禁用强制转换会去掉 Fastify 宽容的转换。查询字符串中的数字通常首当其冲：'5' 保持字符串，若不调整 items/types 就无法通过整数 schema。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "用 logger: { level: 'silent' } 创建 Fastify。handler 调用 req.log.error('boom')，且发生未处理的错误。记录了什么？",
    "options": [
      "error 级别的全部日志",
      "仅错误行",
      "启动失败",
      "什么都没有；silent 抑制 Fastify logger 的全部输出，包括错误"
    ],
    "correctIndex": 3,
    "explanation": "pino 的 'silent' 级别完全禁用 logger。生产环境使用 silent 会让你对未处理错误无从知晓，应只用于测试或刻意将日志路由到别处。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "已注册的插件在加载时抛出错误。代码未用回调调用 after() 或 ready()，仅调用 listen()。启动错误在哪里暴露？",
    "options": [
      "在 listen 回调/await 的拒绝中；插件文档建议在 after/ready 或 listen 回调中处理错误",
      "被吞掉；listen 成功",
      "仅在第一个请求时",
      "在退出时静默崩溃"
    ],
    "correctIndex": 0,
    "explanation": "Avvio 将加载错误汇聚到下一个 after/ready/listen 边界。若只 await listen()，拒绝会携带插件错误；ready(err => ...) 是显式检视它的地方。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "全局 setErrorHandler 发送 { handledBy: 'global' }。一条 route 设置了发送 { handledBy: 'route' } 的 errorHandler。两者 handler 都抛出普通 Error。每个客户端分别看到什么？",
    "options": [
      "两者都看到 'global'",
      "特殊 route 看到 'route'；其它看到 'global'",
      "两者都看到 'route'",
      "两者都看到默认的 500 payload"
    ],
    "correctIndex": 1,
    "explanation": "route 级的 errorHandler 在该 route 的作用域内覆盖默认值和 setErrorHandler。兄弟 route 仍使用封装的全局 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "某 route 设置 handlerTimeout: 50，其 handler 睡眠 200ms 且没有 settle。在约 50ms 时会发生什么？",
    "options": [
      "什么都不发生；该定时器只记录日志",
      "handler 被杀死，socket 挂住",
      "request.signal 中止，并经错误处理发送 503 错误（完成或 hijack 时定时器取消）",
      "Fastify 重启该 handler"
    ],
    "correctIndex": 2,
    "explanation": "handlerTimeout 按 route 限定整个生命周期（可覆盖服务器默认值）。超时时 Fastify 协作式中止 request signal 并路由 503 错误，而不是强行杀死用户代码。",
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
    "question": "子插件设置了自己的 setErrorHandler，发送 { scope: 'child' }；根 handler 发送 { scope: 'root' }。子 route 和根 route 都抛出错误。每个客户端分别看到什么？",
    "options": [
      "两者都是 'child'",
      "两者都是 'root'",
      "两者都是 Fastify 默认值",
      "子 route 看到 'child'；根 route 看到 'root'（错误处理是封装的并带继承）"
    ],
    "correctIndex": 3,
    "explanation": "setErrorHandler 是封装的：route 上下文链中最近的 handler 胜出。子作用域为其 route 覆盖，而父级保留自己的格式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "FastifyInstance 的泛型参数按顺序有哪些？",
    "options": [
      "RawServer、RawRequest、RawReply、Logger、TypeProvider",
      "Logger、TypeProvider、RawServer、RawRequest、RawReply",
      "RawRequest、RawReply、RawServer、TypeProvider、Logger",
      "只有 RawServer 和 Logger 存在"
    ],
    "correctIndex": 0,
    "explanation": "FastifyInstance 由原始 server/request/reply 类型、logger 类型和 type provider 参数化。大多数代码只提供自己定制的那几个，其余让默认值填补。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Fastify 的 Type Provider 做什么工作？",
    "options": [
      "把 TypeScript 编译为 JavaScript",
      "定义 route 泛型如何从 route 选项推导带类型的 params、querystring、body、headers 和 reply payload",
      "提供 HTTP 服务器 socket",
      "管理插件加载顺序"
    ],
    "correctIndex": 1,
    "explanation": "Type provider 接入 validator/serializer 泛型，使 handler 输入和 reply payload 依据 schema 或 schema 构建库定型，而不必处处手写类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "RouteGeneric 核心接口由哪些字段构成？",
    "options": [
      "仅 Method、Url 和 Path",
      "Schema、Handler 和 Hooks",
      "Params、Querystring、Body、Headers 和 Reply",
      "Logger、Server 和 Instance"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric 承载 Fastify 为 handler 定型所用的形状：Params、Querystring、Body、Headers 以及 Reply payload 映射。逐 route 提供它们即可得到完全定型的 request 和 reply 对象。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "如何为使用自定义原始 request/reply（例如 HTTP/2 compat 类型）的 Fastify 应用定型？",
    "options": [
      "在 package.json 中设置 types",
      "通过 route schema",
      "TypeScript 无法定制原始类型",
      "通过 FastifyInstance/Fastify() 泛型为 RawServer、RawRequest 和 RawReply 定型"
    ],
    "correctIndex": 3,
    "explanation": "Fastify() 工厂和 FastifyInstance 泛型接受原始 Node 类型覆盖。这也是 http2 应用获得正确定型的 request/reply 界面的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "如何为每个 FastifyRequest 添加带正确类型的自定义属性？",
    "options": [
      "增强模块：declare module 'fastify' { interface FastifyRequest { user?: User } }",
      "在每个 handler 中将 req 转为 any",
      "把它加入 route schema",
      "使用无类型的 decorateRequest（类型会自动跟随）"
    ],
    "correctIndex": 0,
    "explanation": "通过 declare module 'fastify' 合并接口可扩展 FastifyRequest（FastifyInstance/FastifyReply 同理），使装饰或 hook 注入的属性在全应用范围内都有类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "TypeScript 中哪些类型描述插件函数？",
    "options": [
      "仅 Function",
      "FastifyPluginAsync 和 FastifyPluginCallback，分别针对 server 和 options 泛化",
      "RouteGeneric 也覆盖插件",
      "插件无法定型"
    ],
    "correctIndex": 1,
    "explanation": "FastifyPluginAsync<Server, Options> 为 async 插件定型，FastifyPluginCallback 为带 done 回调的形式定型，因此插件代码内部会对实例和 opts 进行检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "RouteShorthandOptions<Server, Request, Reply, RouteGeneric, ...> 有什么作用？",
    "options": [
      "仅供内部使用",
      "它替代 FastifyInstance",
      "独立地为 route 选项对象（包括 schema）定型，例如导出可复用的带类型 route 定义",
      "它会自动注册 route"
    ],
    "correctIndex": 2,
    "explanation": "将选项导出为 RouteShorthandOptions 后，schema/hook 对象获得与内联 route 相同的上下文定型，能在注册前捕获不匹配。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "在 schema 驱动的 type provider 下，reply.send() 的 payload 检查如何工作？",
    "options": [
      "send() 的 TypeScript 检查被禁用",
      "只有运行时校验检查 payload",
      "Provider 只为 request 定型，从不为 reply 定型",
      "Reply 泛型（来自 provider/schema）为 send() 参数定型，错误的 payload 形状会在编译时失败"
    ],
    "correctIndex": 3,
    "explanation": "使用 JSON-Schema-to-TS 或 Zod 等 provider 时，响应 schema 决定 Reply 泛型的形状。当 201 期望数字 id 时，reply.code(201).send({ id: 'x' }) 可以是编译错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "没有任何泛型时，默认 handler 参数如何定型？",
    "options": [
      "宽松定型（RouteGeneric 默认值），因此在需要精确 request/reply 类型处应显式指定泛型",
      "自动从 schema 完全推断",
      "在所有应用中都是编译错误",
      "在所有情况下都是 any"
    ],
    "correctIndex": 0,
    "explanation": "默认值保证未定型的应用能编译，但带类型的 query/body 访问需要显式 RouteGenerics 或 schema 驱动的 type provider。TypeScript 指南讲解了如何逐 route 接入这些泛型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "@fastify/type-provider-json-schema-to-ts 要求 schema 满足什么条件推断才能生效？它又生成什么？",
    "options": [
      "什么都不要求；宽松 schema 能推断字面量类型",
      "schema 声明为 const 以保留字面量类型；它从 JSON Schemas 推断 request 和 response 类型",
      "它从类型生成 schema（方向相反）",
      "它仅在运行时替代 Ajv"
    ],
    "correctIndex": 1,
    "explanation": "在编译时从 as-const 的 JSON Schemas 推导 TS 类型，省去了手工镜像接口。这些 schema 在运行时仍是 Ajv/fast-json-stringify 的输入，因此文档和类型不会悄悄漂移。",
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
    "question": "与 schema-to-TS 相比，Zod type provider 方法有何独特之处？",
    "options": [
      "两者完全相同",
      "Zod provider 仅能配合 inject() 使用",
      "Zod schema 同时是运行时校验/序列化（通过编译器替换）和推断出的 TypeScript 类型的单一来源",
      "Zod 使 schema 不再必要"
    ],
    "correctIndex": 2,
    "explanation": "基于 Zod 的 provider 从 zod schemas 构建 validator 和 serializer 编译器，并通过 z.infer 从中推断泛型类型，将三部分产物（schema、类型、输出整形）合并为一个定义。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "在 v5 中如何将 type provider 附加到已有的 Fastify 实例链上？",
    "options": [
      "fastify.setTypeProvider(Provider)",
      "导出 FASTIFY_TYPE_PROVIDER 环境变量",
      "Provider 只能在进程启动时通过 CLI 附加",
      "fastify.withTypeProvider<Provider>() 返回带该 provider 类型的实例，供后续 route 使用"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider 替换实例的 TypeProvider 泛型，之后 route 注册使用该 provider 的推断规则。这是 v5 中让某个应用子树选用 schema 驱动 provider 的方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "@fastify/websocket 如何把一条 route 变成 WebSocket 端点？",
    "options": [
      "注册插件并声明 websocket: true 的 route；其 handler 收到 (socket, req) 而不是 (request, reply)",
      "任意 GET route 都会自动升级",
      "WebSocket 需要单独的 HTTP 服务器",
      "客户端用 reply.send() 来升级"
    ],
    "correctIndex": 0,
    "explanation": "websocket:true 的 route 选项会拦截该路径的升级，并以已连接的 socket 和 Fastify request 调用 handler。其它 route 上普通 HTTP 处理仍然可用。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "websocket handler 的 socket 参数代表什么？",
    "options": [
      "HTTP reply 对象",
      "ws 的 WebSocket 连接：on('message')、send()、ping()、close() 和连接事件",
      "Fastify request 装饰",
      "仅原始 TCP socket"
    ],
    "correctIndex": 1,
    "explanation": "handler 得到的是 ws 库的 WebSocket。传入消息以字符串/Buffer 数据和 isBinary 标志到达，你直接在该连接上用 socket.send() 回复。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "@fastify/websocket 暴露了哪些插件级选项来控制连接策略？",
    "options": [
      "仅 prefix",
      "仅 TLS 设置",
      "ws 服务器选项透传（例如 maxPayload、verifyClient、handleProtocols），并有 prefix 等插件选项",
      "根本没有任何选项"
    ],
    "correctIndex": 2,
    "explanation": "该插件转发相关的 ws Server 选项，同时增加 Fastify 特定的选项，如 route 前缀处理。verifyClient 是在 route handler 运行前拒绝握手的 hook。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "服务端通常如何检测失效的 WebSocket 连接？",
    "options": [
      "由 Fastify 自动处理",
      "通过 schema 校验",
      "通过 onResponse hook",
      "手动处理：定期 socket.ping() 并检查 pong/超时，因为 ws 不会替你收割静默死亡的对端"
    ],
    "correctIndex": 3,
    "explanation": "应用按间隔 ping，并终止未回复 pong 的 socket（或依赖代理这么做）。若任其不管，半开连接会一直滞留到写入失败为止。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "app.inject() 与真实 HTTP 请求有何不同？",
    "options": [
      "它使用 light-my-request 在进程内通过完整的 Fastify 生命周期分发模拟请求，不在 socket 上监听",
      "它打开到监听端口的 TCP 连接",
      "它跳过 hook 和校验",
      "它只能在 listen() 后工作"
    ],
    "correctIndex": 0,
    "explanation": "inject() 在没有网络 I/O 的情况下运行路由、解析、hook、校验、handler 和序列化，因此测试又快又封闭，同时仍走真实的流水线。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "inject() 隐式为你执行了哪个启动步骤？",
    "options": [
      "没有；插件必须已加载",
      "它触发插件加载（ready），使已注册的 route 和插件在分发前就绪",
      "它调用 listen(0)",
      "它启动子进程"
    ],
    "correctIndex": 1,
    "explanation": "插件加载在 listen()、inject() 或 ready() 时开始；inject 内部会等待启动完成。在测试设置中显式 await app.ready() 对尽早暴露启动错误仍很有用。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪些 inject() 选项决定模拟请求的形状？",
    "options": [
      "仅 url",
      "仅原始 socket",
      "method、url、payload（序列化为 JSON 的对象）、headers 和 querystring",
      "必须有 port 和 host"
    ],
    "correctIndex": 2,
    "explanation": "inject 接受熟悉的请求形状：method/url、按内容类型自动序列化 payload、headers 和 querystring 对象。响应暴露 statusCode、headers、payload/body 和 json()。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "基于 inject() 的测试推荐的 teardown 模式是什么？",
    "options": [
      "每个测试后 process.exit()",
      "让实例开着；GC 会处理",
      "为清理调用 listen() 到随机端口",
      "在 teardown（如 t.teardown）中 await app.close()，使 onClose 插件清理运行并释放句柄"
    ],
    "correctIndex": 3,
    "explanation": "关闭实例会运行 onClose hook（关闭连接池、定时器、插件打开的 socket）。Node 测试运行器的 teardown 模式可避免套件在文件间泄漏句柄。",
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
    "question": "在容器中，为什么 listen() 通常必须指定 host '0.0.0.0'？",
    "options": [
      "默认绑定 loopback/localhost，在容器网络命名空间外不可达；0.0.0.0 绑定所有 IPv4 接口",
      "否则 Fastify 拒绝容器主机",
      "Docker 要求 HTTPS",
      "0.0.0.0 会禁用日志"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started 提醒示例默认监听 localhost。对于 Docker 或虚拟机，你必须绑定 0.0.0.0（或 ::），否则端口发布映射不到任何可达之处。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "已部署的 Fastify 应用应如何获取 listen 端口？",
    "options": [
      "写死 3000",
      "读取平台提供的 PORT 环境变量（本地回退）并将其解析为数字",
      "总是使用端口 80",
      "让 Fastify 从 schema 中选"
    ],
    "correctIndex": 1,
    "explanation": "PaaS/容器平台会注入 PORT。以合理的本地默认值读取 process.env.PORT，可使同一构建产物无需重新构建即可本地和部署运行。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Node 的 cluster 模块为 Fastify 部署提供了什么，又没有提供什么？",
    "options": [
      "自动在内存中同步的副本",
      "内置负载均衡 UI",
      "多个进程在多个 CPU 间共享一个监听端口；每个 worker 仍是独立内存空间，会话需外部/共享状态",
      "线程级共享堆"
    ],
    "correctIndex": 2,
    "explanation": "Cluster fork 出共享 listen 句柄的 worker，分摊 CPU 密集的事件循环。内存状态仍按进程隔离，因此会话/缓存必须外部化或按粘性处理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Fastify 在 serverless 平台上的通常部署姿势是什么？",
    "options": [
      "每次调用都在固定端口 listen()",
      "文档禁止 serverless",
      "每次调用必须向新服务器重新注册所有插件",
      "只构建一次实例（插件/路由已加载），将平台事件适配为 inject() 式分发，并复用热实例"
    ],
    "correctIndex": 3,
    "explanation": "serverless 指南以避免 listen() 为核心：保存一个已启动的实例供跨调用复用，并将事件桥接进 inject。冷启动要付出插件启动成本，因此注册应保持精简。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "testing-inject"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "在 TLS 终止的反向代理之后，典型的 Fastify 部署形状是什么？",
    "options": [
      "代理终止 TLS 并在内部转发纯 HTTP；应用设置 trustProxy，使 ip/protocol 正确读取 X-Forwarded-*",
      "Fastify 在各处用用户证书终止 TLS",
      "代理和应用轮流共用一个端口",
      "不支持代理"
    ],
    "correctIndex": 0,
    "explanation": "在边缘终止 TLS、内部运行纯 HTTP 是标准拓扑。trustProxy 随后从转发头恢复客户端 ip/protocol，而不是代理这一跳。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Fastify 进程的标准优雅关闭顺序是什么？",
    "options": [
      "收到 SIGTERM 立即 process.exit()",
      "捕获 SIGTERM/SIGINT，await fastify.close()（排空、运行 onClose 清理），然后退出",
      "先杀 worker 再关闭数据库",
      "总是让编排器在宽限期后 SIGKILL"
    ],
    "correctIndex": 1,
    "explanation": "close() 停止接受新连接，完成在途请求，然后运行 onClose hook（子插件在先）。等它 resolve 后再退出可避免丢请求和连接池半关闭。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "服务器选项 forceCloseConnections 在 close() 时做什么？",
    "options": [
      "什么都不做；连接总会滞留",
      "强制 TLS",
      "控制关闭时是强行结束连接（例如空闲的 keep-alive socket），还是等待它们自然排空",
      "全局禁用 keep-alive"
    ],
    "correctIndex": 2,
    "explanation": "没有它时，空闲的 keep-alive socket 可能拖延关闭。强制关闭（视设置全应用或仅空闲）能让关闭迅速完成；在途请求可能被切断，因此要与编排器宽限期审慎配合。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "return503OnClosing: true 在服务器关闭期间做什么？",
    "options": [
      "完全禁用 503 错误",
      "让 close() 挂起",
      "仅影响 WebSocket",
      "在 preClose 窗口中对新请求返回 503，而不是接受它们"
    ],
    "correctIndex": 3,
    "explanation": "关闭期间，服务器可在在途请求完成的同时以 503 拒绝新工作。它与负载均衡器的排空配合，使客户端到别处重试，而不是撞上正在消亡的 socket。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "默认 JSON 错误响应是什么形状？",
    "options": [
      "{ statusCode, error, message }，由错误对象的 statusCode/code/message 派生",
      "纯文本堆栈跟踪",
      "HTML 错误页",
      "总是空响应体"
    ],
    "correctIndex": 0,
    "explanation": "默认 handler 从错误字段构建该 JSON 信封，statusCode 缺失时默认为 500。自定义 handler 通常保留信封而只改消息。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Fastify 内置错误工厂如何暴露？",
    "options": [
      "不暴露；只有字符串存在",
      "通过 fastify.errorCodes，其中条目生成的错误带有 code 和 statusCode 默认值",
      "通过 route schema",
      "通过 process.binding('errors')"
    ],
    "correctIndex": 1,
    "explanation": "Fastify.errorCodes 上的 FST_ERR_* 工厂构建带稳定代码的框架错误。在 setErrorHandler 中按 error.code 匹配是应用对校验、解析器和路由失败做特判的方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "自定义错误处理应避免为意外 5xx 错误回显什么？",
    "options": [
      "状态码",
      "请求 id",
      "泄露实现细节的内部消息和堆栈跟踪；应在服务端记录，并发送通用消息",
      "Content-Type"
    ],
    "correctIndex": 2,
    "explanation": "默认行为已守护 5xx 细节的暴露；自定义 handler 应保持这种姿态：通过 req.log 将完整细节记入日志，向客户端发送通用信封。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "校验错误为自定义错误处理携带了哪些额外字段？",
    "options": [
      "仅一条通用消息",
      "schema 对象",
      "客户端 IP",
      "validation（原始结果）和 validationContext（body/params/querystring/headers），外加代码 FST_ERR_VALIDATION 和 statusCode 400"
    ],
    "correctIndex": 3,
    "explanation": "这些字段使 setErrorHandler 能基于 err.validation 分支，生成本地化或重构的 400 响应（例如通过 ajv-i18n），而不必解析消息字符串。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "fast-json-stringify 如何解析外部 schema 引用？",
    "options": [
      "用 addSchema 注册的共享 schema（$id）在编译时被解析，包括 '#/properties/name' 之类的片段",
      "它按请求通过 HTTP 拉取",
      "不支持外部引用",
      "它从请求头中读取"
    ],
    "correctIndex": 0,
    "explanation": "validator 和 serializer 在 route 编译时都消费实例的共享 schema 注册表。这正是 addSchema 添加的片段能安全地在响应 schema 中复用的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "serializerCompiler 函数接收什么，返回什么？",
    "options": [
      "接收 request/reply 并返回状态码",
      "接收 ({ schema, method, url, httpStatus, contentType }) 并返回将数据序列化为字符串的函数",
      "返回一个 schema",
      "仅在启动时为日志调用"
    ],
    "correctIndex": 1,
    "explanation": "setSerializerCompiler 按实例或 route 替换 fast-json-stringify。该编译器在注册时以 route 上下文被调用，必须返回序列化器函数。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "同一个状态码如何按媒体类型有不同的响应 schema？",
    "options": [
      "不可能；每个代码一个 schema",
      "按类型注册重复 route",
      "在状态 schema 下嵌套按内容类型键控的 content map（例如 application/json 与 application/vnd.v1+json）",
      "仅在 schema $id 中编码类型"
    ],
    "correctIndex": 2,
    "explanation": "响应 schema 支持内容判别，包括 '*/*' 的兜底。所选的序列化器跟随 route/reply 产生的响应内容类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "校验文档为什么警告不要让 $async 的 Ajv schema 在校验期间访问数据库？",
    "options": [
      "async schema 完全不受支持",
      "从 Fastify 无法访问数据库",
      "async 校验会跳过错误格式化",
      "在校验内访问数据库有拒绝服务风险，应放在初始校验后的 preHandler 等 hook 中"
    ],
    "correctIndex": 3,
    "explanation": "$async 校验在每个请求的校验阶段运行；那里无界的查询很容易放大 DoS。文档将异步工作引导到 preHandler 之类的 hook。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "为什么 schema 定义必须视为应用代码，绝不能视为用户输入？",
    "options": [
      "Ajv 和 fast-json-stringify 用 new Function() 编译 schema，因此用户提供的 schema 实际上等于代码执行",
      "schema 仅是 JSON",
      "schema 存放在 cookie 中",
      "校验会缓存用户 schema"
    ],
    "correctIndex": 0,
    "explanation": "编译出的 validator/serializer 是生成函数。接受客户端提供的 schema JSON 会让攻击者将可执行代码走私进进程。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "serialization"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "校验文档标记了可空基本类型的什么强制转换陷阱？",
    "options": [
      "不支持 nullable",
      "使用 anyOf [{type:'null'},{type:'number'}] 可能将 0/false 强制为 null，因为分支按序求值；应优先 { type: 'number', nullable: true }",
      "强制转换从不作用于 anyOf",
      "数字不能可空"
    ],
    "correctIndex": 1,
    "explanation": "启用 coerceTypes 时，Ajv 先试 null 分支并对假值输入成功。nullable 关键字表达意图且无分支顺序的意外。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "当通过 setSchemaErrorFormatter 以函数方式设置时，schemaErrorFormatter 的 this 如何绑定？",
    "options": [
      "绑定到全局对象",
      "绑定到 request",
      "绑定到 Fastify 实例，因此 formatter 可以使用 this.log",
      "绑定到 Ajv 实例"
    ],
    "correctIndex": 2,
    "explanation": "实例级 setter 将 this 绑定到服务器实例（工厂选项中的箭头函数则简单地闭包捕获你的变量）。formatter 通常在其中记录原始错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "在 reply 生命周期中，send(errorInstance) 与抛出错有何共同点？",
    "options": [
      "两者都将 Error 对象序列化为 200 响应体",
      "两者都会让进程崩溃",
      "两者都会跳过日志",
      "两者都经 onError hook 流入错误处理，由其格式化响应"
    ],
    "correctIndex": 3,
    "explanation": "无论由 throw、拒绝、done(err) 还是 reply.send(error) 引发，错误都会汇聚到 onError 然后 setErrorHandler。handler 负责格式化，hook/logger 负责观察，socket 默认绝不会收到原始 Error 的 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "reply.hijack() 在生命周期中改变了什么？",
    "options": [
      "阻止后续 hook/handler 的自动发送，并将响应控制权交给你（例如写入 reply.raw）；使用 reply.raw 时 onResponse hook 仍会运行",
      "将 socket 升级为 TLS",
      "劫持其它 route",
      "禁用日志"
    ],
    "correctIndex": 0,
    "explanation": "hijack 是完全手动响应的逃生门（代理、原始流）。Fastify 跳过其剩余的发送步骤，但对 reply.raw 使用的观察者 onResponse 仍会触发。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "request.signal 是什么？",
    "options": [
      "WebSocket 信号",
      "该请求的 AbortSignal，在客户端断开（以及 handlerTimeout 过期）时触发，供协作取消",
      "schema 编译器句柄",
      "响应 content-length 信号"
    ],
    "correctIndex": 1,
    "explanation": "将 request.signal 传给 fetch/DB 调用，可在客户端离开时停止工作。handlerTimeout 在 route 超出预算时中止同一信号。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Fastify 的 diagnostics-channel 追踪事件用途是什么？",
    "options": [
      "完全替代用户代码中的 hook",
      "schema 编译",
      "供可观测性集成（追踪器/指标）订阅携带 { request, reply, route } payload 的 request handler 开始/结束/async/错误通道",
      "插件依赖解析"
    ],
    "correctIndex": 2,
    "explanation": "node:diagnostics_channel 的发布（tracing:fastify.request.handler:*）为 APM/追踪包供数而无需 patch hook。它们是一个仪表面，不是应用控制流。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "lifecycle-hooks",
      "logging"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Fastify 为什么推荐用 inject() 的测试而非每个测试都起真实服务器？",
    "options": [
      "真实服务器无法测试",
      "inject 跳过插件加载",
      "真实服务器绕过校验",
      "inject 在进程内走完整生命周期、无端口/socket，测试快且可并行安全；仅 socket 级关注点如升级才用真实 listen"
    ],
    "correctIndex": 3,
    "explanation": "测试指南构建应用并 inject 请求，在 statusCode/payload/json 上断言。仅 WebSocket 升级、TLS 或需 socket 的代理行为才保留 listen()。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "你可以在 inject() 的响应对象上断言哪些内容？",
    "options": [
      "statusCode、headers、payload/body 字符串以及解析后的 json()（相关时含原始 Buffer）",
      "仅 statusCode",
      "服务器运行时长",
      "插件加载顺序"
    ],
    "correctIndex": 0,
    "explanation": "light-my-request 的响应对象镜像 HTTP 响应的要点。res.json() 解析是 Fastify 自身测试示例中的标准断言捷径。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Fastify 如何区别处理 hook 中抛出的错误与 handler 中抛出的错误？",
    "options": [
      "hook 错误让进程崩溃；handler 错误被格式化",
      "两者都不会自崩：都经 onError 路由进入错误处理（状态取已预设的 reply.code，否则 error.statusCode 或 500）",
      "hook 错误被吞掉",
      "仅 handler 错误能到达 setErrorHandler"
    ],
    "correctIndex": 1,
    "explanation": "生命周期将每个阶段的错误都汇入同一处理路径；图中 4xx/5xx 分支在 onRequest 中与 handler 中含义相同。这种一致性正是 hook 守卫安全的前提。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "addSchema 和 getSchema 的封装作用域规则是什么？",
    "options": [
      "schema 是全局单例",
      "schema 仅存在于根",
      "两者都遵循封装：子级继承祖先 schema，其自身新增对父级/兄弟不可见",
      "getSchema 在子级忽略作用域"
    ],
    "correctIndex": 2,
    "explanation": "共享 schema 像装饰一样参与上下文树。当兄弟需要共享时，应在根注册通用 schema（或用 fp 破坏封装）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "响应 schema 何时编译？这对吞吐为何重要？",
    "options": [
      "每请求编译，每次重编",
      "仅生产构建",
      "从不；总是跑 JSON.stringify",
      "在 route 注册时；请求复用编译好的 fast-json-stringify 函数，速度与剥离保证都源于此"
    ],
    "correctIndex": 3,
    "explanation": "schema 在 route 注册时编译一次（与 Ajv validator 相同）。预编译既是性能故事，也是 schema 必须是静态应用代码的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Fastify 应用中推荐的插件加载分层是什么？",
    "options": [
      "生态插件，其后你的插件，然后装饰，然后 hook，然后按作用域注册 route/服务",
      "先 route，然后插件，然后 hook",
      "按文件夹字母序",
      "每个应用仅一个插件"
    ],
    "correctIndex": 0,
    "explanation": "Getting Started 为每个封装上下文定下该顺序，使每一层都能依赖前面层提供的装饰和 hook，并使子服务独立重复该模式。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "instance.data.slice() 的 onRegister hook 示例演示了什么？",
    "options": [
      "如何更快注册 route",
      "如何让每个新上下文拥有继承的可变装饰的自己的副本，而不是共享引用",
      "如何禁用封装",
      "如何为 route 添加前缀"
    ],
    "correctIndex": 1,
    "explanation": "在 onRegister 中切片使每个上下文各自拥有一个数组。这是共享引用泄漏（子级推入会出现在父级）的经典修复。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "fastify.get<{ Querystring: { name: string } }>('/hi', (req, reply) => reply.send({ hi: req.query.name }))。TypeScript 对 req.query.name 得出什么结论？handler 若尝试 req.query.age 会坏在哪里？",
    "options": [
      "name 为 any；age 没问题",
      "name 为 unknown；必须转型",
      "name 为 string；req.query.age 是编译错误，因为 age 不在泛型中",
      "两者都是运行时错误"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric.Querystring 为 handler 塑造 req.query 的形状。访问未声明字段会通不过类型检查，这正是指定泛型的意义所在。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "用 TS 写的 handler 在没有任何泛型、也没有 provider 时读取 req.body.title。干净的修复是什么？",
    "options": [
      "永久添加 // @ts-ignore",
      "在每个 handler 内将 req 转为 any",
      "把代码移到 JavaScript",
      "指定 route 泛型，例如 fastify.post<{ Body: { title: string } }>(...)，或采用 schema 驱动的 type provider"
    ],
    "correctIndex": 3,
    "explanation": "默认泛型不会凭空发明 body 形状。在 RouteGeneric 中声明 Body（或经 provider 从 schema 推导），可使 req.body.title 成为经检查的字符串访问。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "加入了 declare module 'fastify' { interface FastifyInstance { db: Db } }，且插件装饰了 fastify.db。在 handler 中 fastify.db 编译为什么？",
    "options": [
      "Db，通过扩展后的 FastifyInstance 接口",
      "any",
      "unknown，需要转型",
      "handler 内编译错误（仅限 this）"
    ],
    "correctIndex": 0,
    "explanation": "模块增强将声明并入框架接口，作用于全应用。插件在正确作用域于运行时装饰后，handler 获得带类型的 fastify.db。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "const app = Fastify().withTypeProvider<ZodTypeProvider>()；然后 app.post('/x', { schema: zodSchema }, handler)。provider 对 handler 改变了什么？",
    "options": [
      "运行时之前什么都不改",
      "handler 的 request/reply 类型从 zod schema 推断，适用于该实例链上的后续 route",
      "所有 route 都变得无类型",
      "实例停止接受插件"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider 重新参数化实例，使 zod provider 的推断适用于其后注册的 route。运行时请求仍经 provider 的编译器校验/序列化。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "使用 JSON-Schema-to-TS provider 时，schema 对象未以 as const 声明而内联传入。会出现什么推断问题？",
    "options": [
      "没有问题；推断不受影响",
      "启动失败",
      "字面量类型变宽（例如 type: 'object' 字符串变宽），削弱或破坏推断类型；文档模式以 const 声明 schema",
      "TypeScript 会剥离 schema"
    ],
    "correctIndex": 2,
    "explanation": "从值推导类型需要保留字面量，因此要 as const。没有它，provider 看到的是变宽的字符串/对象类型，结果泛型精确度大打折扣。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "插件被定型为 const plugin: FastifyPluginAsync<{ prefix?: string }> = async (parts, opts) => { ... }。插件内部的 opts 是什么？",
    "options": [
      "any",
      "FastifyInstance",
      "未转型就无类型，除非转型",
      "{ prefix?: string }，而实例按 Server 泛型默认值定型，除非覆盖"
    ],
    "correctIndex": 3,
    "explanation": "FastifyPluginAsync 的第二个泛型是选项形状，因此 opts.prefix 受检查。不匹配的注册时选项会在 register 调用处编译失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "在 schema 驱动的 provider 下，201 的 reply schema 是 { id: number }。代码执行 reply.code(201).send({ id: '7' })。会发生什么？",
    "options": [
      "TypeScript 报编译错误，因为 send() 对 201 期望 { id: number }",
      "能编译；运行时将 '7' 强制为 7",
      "运行时返回 400",
      "数字仍以字符串发送"
    ],
    "correctIndex": 0,
    "explanation": "provider 推导的 Reply 泛型按状态码为 send() 的 payload 定型。不匹配在编译时被捕获，Ajv/fast-json-stringify 根本看不到该请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "fastify.get('/ws', { websocket: true }, (socket, req) => { socket.send('hi') })。ws 客户端连接。handler 参数以什么顺序/名称到达？",
    "options": [
      "照常 (req, reply)",
      "(socket, req)：ws 连接在先，Fastify request 在后",
      "(reply, socket)",
      "仅一个统计对象"
    ],
    "correctIndex": 1,
    "explanation": "Websocket route 翻转了该 route 的 handler 签名：socket（ws 连接）在先，Fastify request（params/headers/auth 上下文）在后。socket.send('hi') 会排队发送问候帧。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "插件已注册，但 route 省略 websocket: true 且返回 { ok: true }。ws 客户端试图连到该路径。会发生什么？",
    "options": [
      "会升级，handler 得到 socket",
      "Fastify 自动检测升级头并适配",
      "不升级：该 route 是普通 HTTP route，升级握手失败（客户端出错而非连接）",
      "路由器返回 101"
    ],
    "correctIndex": 2,
    "explanation": "只有标记 websocket: true 的 route 才参与升级。没有该标志，请求按普通 HTTP 处理，ws 客户端握手无法完成。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "websocket handler 执行 socket.on('message', (data) => socket.send('echo:' + data.toString()))。客户端发送 'ping'。客户端会收到什么？",
    "options": [
      "什么都收不到；回显需要 route",
      "'ping' 保持不变",
      "400 帧",
      "'echo:ping'"
    ],
    "correctIndex": 3,
    "explanation": "消息事件传递 payload（文本帧在本插件处理下为字符串，二进制时为 Buffer）。handler 的 send() 回复会以同一 socket 上的下一条消息到达。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "一个保有已打开 WebSocket 连接的应用调用 await fastify.close()，但没有 preClose 清理。预期会怎样？",
    "options": [
      "关闭可能等待这些连接而挂住；用 preClose hook 关闭活跃 socket 是文档记载的修复",
      "关闭立即 resolve",
      "Fastify 静悄悄地杀死客户端",
      "连接升级为 SSE"
    ],
    "correctIndex": 0,
    "explanation": "长寿命 socket 会阻碍 server.close() 完成。Hooks 文档的 preClose 示例正是终止活跃 WebSocket（关闭码 1001），以便关闭能完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "没有 listen() 时，测试执行 const res = await app.inject({ method: 'GET', url: '/' })；然后 res.json()。route 返回 { hello: 'world' }。res.json() 给出什么？",
    "options": [
      "字符串 '{\"hello\":\"world\"}'",
      "解析后的 { hello: 'world' }，且 res.statusCode 为 200",
      "undefined",
      "出错，因为没有服务器监听"
    ],
    "correctIndex": 1,
    "explanation": "数据包层面的响应携带 statusCode、headers 和 payload 字符串；.json() 将其解析。由于 inject 在进程内驱动生命周期，它没有 socket 也能工作。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "app.inject({ method: 'POST', url: '/echo', payload: { a: 1 } }) 命中一个返回 req.body 的 handler。对于内容类型/请求体的假设是什么？",
    "options": [
      "payload 原样发送，handler 出错",
      "inject 要求 payload 是字符串",
      "对象 payload 以 application/json 内容类型序列化为 JSON（除非覆盖），因此 handler 回显 { a: 1 }",
      "inject 总是设置 text/plain"
    ],
    "correctIndex": 2,
    "explanation": "inject 镜像真实客户端行为：对象 payload 默认序列化为 JSON。这就是校验测试能仅通过 inject 断言 schema 失败的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "测试向一个有校验的 POST route inject 了无效请求体（缺少必填的 'name'）。测试观察到什么？",
    "options": [
      "statusCode 200 并带有 handler 结果",
      "statusCode 500",
      "inject 抛错而不是返回",
      "statusCode 400 及指出缺失必填属性的消息"
    ],
    "correctIndex": 3,
    "explanation": "校验发生在 inject 驱动的同一生命周期内，因此测试断言的 400 信封（statusCode/error/message）与网络客户端收到的完全一致。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "测试文件创建应用、注册插件后，未经 listen() 或 ready() 立即 inject。是什么让 route 能应答？",
    "options": [
      "inject 在分发前内部触发 ready/插件加载",
      "什么都不让；inject 会让一切 404",
      "测试仍必须调用 listen(0)",
      "route 仅在第一个真实请求后才应答"
    ],
    "correctIndex": 0,
    "explanation": "启动触发点是 listen()、inject() 和 ready()。inject 等待启动完成，因此新构建的应用在插件加载完成后能应答 inject() 调用。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "plugins"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "使用 inject({ url: '/search', querystring: { q: 'a b', page: 2 } })。无 schema 时 handler 看到的 query 是什么？",
    "options": [
      "q 'a b' 在空格处断裂；page 2（数字）",
      "q 'a b'（在线路上进行 URL 编码），page 为字符串 '2'",
      "出错：querystring 选项需要字符串",
      "空 query"
    ],
    "correctIndex": 1,
    "explanation": "inject 将 querystring 对象编码进 URL；在 Fastify 一侧 query 值解析回字符串。声明后是 schema 强制转换将 '2' 变为数字。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "schemas-and-validation"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "preHandler 认证 hook 对缺少 Authorization 返回 401。测试先不带头 inject，再带头 inject。结果序列是什么？",
    "options": [
      "先 200 后 401",
      "两者都是 401，因为 inject 无法设置头",
      "先 401（handler 从不运行），带头后 handler 返回 200",
      "两者都是 200，因为测试中跳过 hook"
    ],
    "correctIndex": 2,
    "explanation": "inject 将 headers 穿过与 socket 请求相同的 hook。拒绝的调用在 preHandler 短路；授权的调用到达 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "服务器启动代码：await fastify.listen({ port: 3000 }).catch(err => { fastify.log.error(err); process.exit(1) })。端口被占用。会发生什么？",
    "options": [
      "进程无头继续运行",
      "Fastify 在另一个端口重试",
      "请求排队直到端口空出",
      "错误被记录，进程以非零码退出，向监管方暴露启动失败"
    ],
    "correctIndex": 3,
    "explanation": "listen() 在绑定错误时拒绝；快速失败（日志 + 退出码）是文档记载的启动模式。Docker/systemd 等监管方随后会重启或告警，而不是什么都不提供。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "error-handling"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "cluster 主进程 fork 出 4 个 worker，每个 worker 都通过共享句柄运行同一 Fastify 应用并监听端口 3000。请求到达。哪项为真？",
    "options": [
      "操作系统将连接分配给各 worker；每个 worker 用自己的内存独立判断请求",
      "所有请求都落到主进程",
      "worker 通过 cluster 共享一个堆",
      "只有第一个 worker 提供服务"
    ],
    "correctIndex": 0,
    "explanation": "Cluster worker 在共享 socket 上接受连接，由操作系统均衡。装饰、缓存和内存存储仍按 worker 隔离，因此正确性不能依赖于哪个 worker 应答。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "SIGTERM handler：await fastify.close(); process.exit(0)。SIGTERM 到达时一个在途请求正处于 handler 中间。它会如何？",
    "options": [
      "立即被丢弃",
      "close() 在 onClose hook 运行前排空在途请求，因此该请求正常完成后再退出",
      "自动在另一个 worker 上重试",
      "socket 被 hijack"
    ],
    "correctIndex": 1,
    "explanation": "优雅关闭停止新连接但让活跃请求完成；之后才运行 onClose hook（连接池拆除）并走完进程退出路径。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "设置了 return503OnClosing: true 且 close() 已开始（preClose 阶段）。一个全新请求到达。预期什么响应？",
    "options": [
      "handler 返回 200",
      "挂起到重启",
      "在现有工作排空期间返回 503",
      "仅在 TCP 层被拒绝"
    ],
    "correctIndex": 2,
    "explanation": "关闭期间新工作以 503 被拒，使客户端/负载均衡器到别处重试，而在途请求仍能完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "启用 forceCloseConnections 后，调用 close() 时有一个空闲 keep-alive socket 滞留。预期的效果是什么？",
    "options": [
      "关闭无限等待该空闲 socket",
      "无论如何都立即中止所有在途请求",
      "未来的启动禁用 keep-alive",
      "空闲连接会迅速关闭，使关闭不会因为 keep-alive 超时而停滞"
    ],
    "correctIndex": 3,
    "explanation": "强制关闭针对的是那些会让 close() 保持打开的滞留（空闲）socket。将它与优雅排空配合可区分空闲 socket 与仍在执行的请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "镜像运行 Fastify 且使用 listen({ port: 3000 })（无 host），Docker 发布 -p 3000:3000。从宿主机 curl localhost:3000 被拒绝连接，但日志显示正在 listening。为什么？",
    "options": [
      "绑定默认在容器内为 loopback；发布映射到达容器接口，因此应用必须绑定 0.0.0.0",
      "Docker 发布已坏掉",
      "Fastify 在容器中需要 root",
      "端口 3000 被保留"
    ],
    "correctIndex": 0,
    "explanation": "在容器内监听 localhost 只接受容器自身的 loopback 流量。绑定 0.0.0.0 会在 Docker 端口发布转发的容器接口上暴露 socket。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "const port = Number(process.env.PORT) || 3000; await fastify.listen({ port, host: '0.0.0.0' })。平台设置 PORT=8080。服务哪个端口？",
    "options": [
      "总是 3000",
      "8080，来自环境变量",
      "随机端口",
      "因 PORT 是字符串启动失败"
    ],
    "correctIndex": 1,
    "explanation": "用 Number() 转换环境字符串得到平台分配的端口；|| 3000 回退仅用于本地。这是 Fastify 部署的标准十二要素 listen 模式。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "handler 用 Object.assign(new Error('nope'), { statusCode: 403 }) 抛错，且只用默认错误处理。客户端收到什么？",
    "options": [
      "500 且 'nope' 被隐藏",
      "200 并序列化该错误",
      "403，message 为 'nope'，在标准错误信封中",
      "403，响应体为空"
    ],
    "correctIndex": 2,
    "explanation": "默认 handler 在 4xx/5xx 范围内尊重 error.statusCode，并对客户端错误使用 error.message。未知错误默认为 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "setErrorHandler 检查 if (error.validation) 并以 422 回复 { message: 'validation failed' }；否则调用 reply.send(error)。客户端先发送无效请求体，然后一条 route 抛出普通 Error。结果是什么状态码？",
    "options": [
      "先 400 后 500",
      "两者都是 422",
      "两者都是 400",
      "校验为 422，普通错误经 send(error) 处理（默认 500）"
    ],
    "correctIndex": 3,
    "explanation": "校验错误可通过 error.validation 区分，因此 handler 将它们重映射为 422，其它错误则委托处理。reply.send(error) 会重新进入错误处理，而不是将 Error 序列化为 200。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "handler 执行 return reply.send(new Error('kaput'))。客户端实际收到什么？",
    "options": [
      "经错误处理的 500 错误响应，而不是 200 发送 Error 对象",
      "200 并返回 {}（Error 属性不可枚举）",
      "500 纯文本堆栈",
      "promise resolve 到客户端"
    ],
    "correctIndex": 0,
    "explanation": "发送 Error 实例是文档记载的触发错误处理的信号：onError 观察，然后错误处理格式化为 500（或该错误的状态码）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "全局 setErrorHandler 以 error.statusCode || 500 为状态发送 { by: 'global' }。一条 route 的 errorHandler 总是发送 418 { by: 'route' }。该 route 抛出 Object.assign(new Error('t'), { statusCode: 403 })。发送什么？",
    "options": [
      "403 { by: 'global' }",
      "418 { by: 'route' }，因为 route 级 errorHandler 对该 route 完全覆盖",
      "500 默认值",
      "403 { by: 'route' }"
    ],
    "correctIndex": 1,
    "explanation": "route 级 errorHandler 只替换该 route 的封装 handler，包括其状态映射。抛出的 statusCode 只有在当前生效的 handler 尊重它时才会被参考。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "onError hook 增加计数器并记录日志；setErrorHandler 以 500 发送 { ok: false }。handler 抛出两次（两个请求）。每请求观察到什么？",
    "options": [
      "计数器在响应写出后递增",
      "错误处理每请求运行两次",
      "每请求：先 onError 运行（计数器/日志），然后自定义 handler 发送 500 信封",
      "onError 只在启动错误时运行"
    ],
    "correctIndex": 2,
    "explanation": "顺序固定：onError 在格式化前观察。因此那里的计数器/日志会精确为每个失败请求反映一次。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "自定义 setErrorHandler 记录校验失败的 error.code。一个无效请求体到达。记录什么代码？",
    "options": [
      "FST_ERR_CTP_INVALID_MEDIA_TYPE",
      "undefined；校验错误没有代码",
      "ERR_VALIDATION_CUSTOM",
      "FST_ERR_VALIDATION，带有 error.statusCode 400 且 error.validationContext 指明出错部分"
    ],
    "correctIndex": 3,
    "explanation": "attachValidation 文档确认校验 Error 携带代码 FST_ERR_VALIDATION、statusCode 400、validation 和 validationContext。按 error.code/validation 匹配是受支持的分支机制。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "200 响应 schema 声明 created: { type: 'string', format: 'date-time' }。handler 返回 { created: new Date(0) }。fast-json-stringify 输出什么？",
    "options": [
      "'1970-01-01T00:00:00.000Z'，按 schema 格式化",
      "原始 Date 对象（无效 JSON）",
      "0",
      "启动时序列化错误"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify 理解 schema 格式，声明 format 时据此序列化 Date。没有 format 时值可能被不同地强制，这正是 schema 固定契约的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "数组的响应 schema 声明 items 的属性仅 { id }。handler 返回 [{ id: 1, secret: 's' }, { id: 2, secret: 't' }]。发送什么？",
    "options": [
      "两个对象原样不动",
      "[{ id: 1 }, { id: 2 }]，secret 按项剥离",
      "500 序列化错误",
      "只有第一项"
    ],
    "correctIndex": 1,
    "explanation": "items schema 在序列化时逐元素应用，因此白名单是递归的。这正是声明嵌套响应契约、而非信任 handler 返回的收益。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "一条 route 设置 serializerCompiler: () => (data) => JSON.stringify(data)，而其 200 schema 仅列出 id。handler 返回 { id: 1, name: 'Ada' }。该 route 发送什么？",
    "options": [
      "仅 { id: 1 }，schema 仍然强制",
      "注册时编译错误",
      "{ id: 1, name: 'Ada' }，因为自定义序列化器绕过了 schema 剥离",
      "空响应体"
    ],
    "correctIndex": 2,
    "explanation": "route 级 serializerCompiler 为该 route 覆盖 fast-json-stringify。schema 本会剥离的属性现在原样经 JSON.stringify 通过。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "200 响应 schema 带有 content: { 'application/json': { schema: { properties: { a } } }, 'application/vnd.v1+json': { schema: { properties: { b } } } }。handler 执行 reply.type('application/vnd.v1+json').send({ a: 1, b: 2 })。发送什么？",
    "options": [
      "{ a: 1 }",
      "a 和 b 两者",
      "406 错误",
      "按 vnd.v1+json schema 为 { b: 2 }"
    ],
    "correctIndex": 3,
    "explanation": "按内容键控的响应 schema 按响应内容类型选择序列化。将 reply.type() 设为该厂商媒体类型会选中匹配契约并剥离其余。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "preSerialization hook 将 payload 包装为 { wrapped: payload }，但 200 响应 schema 声明顶层 { id, name }（无 wrapped）。handler 返回 { id: 1, name: 'Ada' }。客户端收到什么？",
    "options": [
      "缺少 id/name 的对象（序列化器将 schema 应用于被包装的形状，剥离非 schema 键）",
      "{ id: 1, name: 'Ada' } 保持不变",
      "500 错误",
      "{ wrapped: { id: 1, name: 'Ada' } }"
    ],
    "correctIndex": 0,
    "explanation": "preSerialization 在序列化前运行，因此 schema 与 hook 形状必须一致。包装会让 payload 偏离声明契约，序列化器会丢掉不匹配的部分。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Hooks/",
    "topics": [
      "serialization",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "async handler 发送 reply.send({ ok: 1 }) 后抛出 Error('late')。客户端得到什么，'late' 去哪了？",
    "options": [
      "500 替换响应体",
      "已发送的 { ok: 1 } 响应保留；迟到的错误被记录（已发送的响应不能重写）",
      "两个 payload 拼接",
      "进程崩溃"
    ],
    "correctIndex": 1,
    "explanation": "reply.send() 完成后错误处理无法撤回响应。Fastify 记录发送后错误（并对已发送情况发警告），而不是破坏响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "回调插件调用 done(new Error('db down'))。应用使用 fastify.ready((err) => { ... })。ready 回调观察到什么？",
    "options": [
      "err 恒为 null",
      "该错误只在第一个请求时出现",
      "err.message 为 'db down'，因此启动可快速失败而不是半配置地监听",
      "插件出错时 ready 永不触发"
    ],
    "correctIndex": 2,
    "explanation": "Avvio 将插件加载错误递交给 ready()；listen() 是特化的 ready，并以同样方式暴露它们。在那里检查 err 可避免为依赖未加载的 route 提供服务。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "error-handling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "插件在其封装作用域内装饰 reply.shout = () => 'hi'。根 route 调用 reply.shout()。会发生什么？",
    "options": [
      "发送 'hi'",
      "启动以 FST_ERR_DEC_ALREADY_PRESENT 失败",
      "该装饰器在注册时提升到根",
      "运行时 TypeError（作用域外 reply.shout 为 undefined），经错误处理显示为 500"
    ],
    "correctIndex": 3,
    "explanation": "decorateReply 与其它装饰一样遵循封装。根 route 不能依赖子作用域的 reply 助手；应将插件 fp 包装，或在所需祖先层装饰。",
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
    "question": "用 declare module 'fastify' 添加了 FastifyRequest.user，hook 赋值 request.user = { id: 1 }，handler 读取 req.user?.id。在严格 TS 下结果如何？",
    "options": [
      "干净编译；每个 request 上 user 都是带类型的（可选）",
      "编译错误：增强被忽略",
      "赋值时运行时错误",
      "赋值为未声明的属性会被静默允许"
    ],
    "correctIndex": 0,
    "explanation": "增强合并进 request 接口，因此 hook 赋值与 handler 读取都针对同一 User 类型检查。可选标记（?.）反映了尚无 hook 填充的请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "handler 执行 req.log.child({ component: 'auth' }).info('checked')。该子 logger 发出的日志行包含什么？",
    "options": [
      "没有 component 字段",
      "component: 'auth' 合并进子 logger 的每一行，外加 reqId 绑定",
      "单独的日志文件",
      "仅消息"
    ],
    "correctIndex": 1,
    "explanation": "pino 的 child() 为派生 logger 扩展绑定。请求级 logger 已携带 reqId，因此 auth 日志保持可关联，同时获得 component 上下文。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "测试向 Fastify() 传入自定义 loggerInstance: pino({ level: 'silent' })。测试期间请求日志与 handler 的 req.log.error 调用产生什么输出？",
    "options": [
      "照常控制台刷屏",
      "因 loggerInstance 要求 logger: true 启动失败",
      "没有任何日志输出；注入的 silent logger 替换了 Fastify 默认实例",
      "仅错误打印"
    ],
    "correctIndex": 2,
    "explanation": "提供 loggerInstance 会换入你的 pino 实例（子 logger 由其派生）。silent 级别是常见测试设置，可在仍行使日志代码路径的同时保持 TAP 输出干净。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "testing-inject"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "测试需要真实 WebSocket 握手（升级 + 帧）。inject() 做不到。正确做法是什么？",
    "options": [
      "inject 带 websocket: true 头",
      "inject 的 upgrade 选项",
      "Fastify 无法测试 WebSocket route",
      "await app.listen({ port: 0 }) 绑定临时端口，连接真实 ws 客户端，然后关闭应用"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request 模拟 HTTP 请求，而非 socket 升级。临时端口的 listen() 加真实 ws 客户端覆盖升级路径，teardown 中的 close() 释放端口。",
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
    "question": "headers schema 声明 required: ['X-Api-Key'] 且属性 'X-Api-Key'。客户端发送头 'x-api-key: secret'。会发生什么？",
    "options": [
      "校验通过；Fastify 将 schema 头名称规范化为小写以匹配 Node",
      "因大小写不同返回 400",
      "因 required 条目未规范化返回 400",
      "启动因混合大小写抛错"
    ],
    "correctIndex": 0,
    "explanation": "已知名称断言（properties、required、dependencies）在编译前被转小写。只有正则模式如 propertyNames.pattern 必须按小写名称编写。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "请求体 schema 为 { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } }，配合 Fastify 默认 Ajv 选项。POST 发送 { name: 'Ada', admin: true }。handler 看到什么？",
    "options": [
      "400，因为 admin 不允许",
      "{ name: 'Ada' }，admin 被移除（默认 removeAdditional 在 additionalProperties 为 false 时剥离多余字段）",
      "{ name: 'Ada', admin: true } 原样不动",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 基线 Ajv 设置 removeAdditional: true，正好在 additionalProperties 为 false 时生效：多余字段被丢弃而不失败。若想严格拒绝，请设置 removeAdditional: false。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "请求体 schema 属性 role 的 default 为 'user'。POST 省略 role。handler 读到的 req.body.role 是什么？",
    "options": [
      "undefined",
      "400 缺少必填",
      "'user'，由 Ajv useDefaults 在校验期间应用",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 默认 Ajv 配置启用 useDefaults，因此声明的默认值在 preHandler/handler 前生效。同一机制也驱动 querystring 默认值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "params schema 声明 id: { type: 'string', pattern: '^\\d+$' }。GET /users/abc 到达。会发生什么？",
    "options": [
      "handler 在 id 为 'abc' 时运行",
      "404，因为 route 正则将其排除",
      "500 序列化错误",
      "400 校验错误；'abc' 违反数字 pattern"
    ],
    "correctIndex": 3,
    "explanation": "route 匹配（params 是字符串），然后 Ajv 在校验期间强制 pattern 并以 400 短路。route 级正则参数则返回 404——这是可观察的设计选择。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "同时注册了 GET /users/me（返回 { me: true }）和 GET /users/:id（返回 { id }）。GET /users/me 到达。哪个 handler 运行？",
    "options": [
      "静态的 /users/me handler，因为静态段在参数段之前检查",
      "参数的那个；最后注册者胜",
      "两者按序运行",
      "启动时 duplicate-route 错误"
    ],
    "correctIndex": 0,
    "explanation": "find-my-way 在同一树位置无论注册顺序都优先静态而非参数，因此字面量 'me' 永远不会被捕获为 id。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "带 prefix '/api' 的插件注册了 GET /。未设置 prefixTrailingSlash。哪些请求匹配？",
    "options": [
      "仅 /api/",
      "/api 和 /api/ 两者（非以斜杠结尾的 prefix 下，'/' route 默认 'both' 处理）",
      "仅 /api",
      "都不匹配；根 route 需要路径"
    ],
    "correctIndex": 1,
    "explanation": "prefix 不以 '/' 结尾时，'/' route 默认匹配两种拼写。区分重要时可用 prefixTrailingSlash（'slash'/'no-slash'）收窄。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "GET / 有两个版本化 handler：版本 '1.2.0' 返回 { v: '1.2' }，版本 '1.0.0' 返回 { v: '1.0' }。请求发送 Accept-Version: 1.x。返回什么？",
    "options": [
      "{ v: '1.0' }（先注册者）",
      "404",
      "{ v: '1.2' }；多个版本兼容时 Fastify 选择最高者",
      "400"
    ],
    "correctIndex": 2,
    "explanation": "版本约束将 semver 范围与 Accept-Version 头匹配，并偏向兼容的最高声明版本，因此 1.x 解析到 1.2.0 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "子插件（prefix /api）设置 setErrorHandler，对校验错误发送 422 { scope: 'child' }；根 handler 发送 400。无效请求体命中子 POST route。客户端收到什么状态/响应体？",
    "options": [
      "根 handler 的 400",
      "500 默认信封",
      "handler 自动以 attachValidation 语义运行",
      "422 { scope: 'child' }，因为错误处理是封装的，子级 handler 管辖其 route"
    ],
    "correctIndex": 3,
    "explanation": "校验错误流向 route 上下文链中最近的错误处理。因此子级的自定义 handler 为其子树格式化失败，而根 route 保留默认 400。",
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
    "question": "哪个工厂选项能让路由器在通配符路径拼写略有出入时重试，并通过匹配一个参数化同级路由来兜底？",
    "options": [
      "find-my-way 中的通配符匹配是固定的；没有这样的工厂兜底选项",
      "maxParamLength，它限制每条路由捕获片段的长度",
      "仅 ignoreTrailingSlash 就能创建通配符兜底路由",
      "caseSensitive false 会让通配符变成参数化路由"
    ],
    "correctIndex": 0,
    "explanation": "不存在这样的兜底：通配符、参数化和静态匹配都是 find-my-way 中的结构性行为。如果需要兜底，请显式定义参数化路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "路由器选项 maxParamLength 限制什么？",
    "options": [
      "URL 总长度",
      "任何捕获到的参数化片段的长度；超长的匹配将无法匹配该路由",
      "仅查询字符串长度",
      "响应体大小"
    ],
    "correctIndex": 1,
    "explanation": "maxParamLength 限制单个捕获参数。如果片段长于该上限，它就不会匹配那条参数化路由，通常会产生 404。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "reply.sent 用于什么？",
    "options": [
      "计算通过套接字发送的字节数",
      "将回复标记为已发送，使后续发送尝试被忽略或发出警告",
      "仅在 onResponse 之后才被设置为 true",
      "保存 HTTP 状态码"
    ],
    "correctIndex": 2,
    "explanation": "一旦发送过载荷，reply.sent 就变为 true。代码可以检查它来避免第二次 send，否则会触发 Fastify 的“已发送”警告路径。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "reply.getHeader(name) 返回什么？",
    "options": [
      "全部响应头组成的对象",
      "仅通过 reply.header() 设置的响应头",
      "请求中同名的请求头",
      "已设置的响应头的值，不存在时返回 undefined"
    ],
    "correctIndex": 3,
    "explanation": "getHeader 读取之前设置在 reply 上的请求头。它不读取请求头；请求头从 request.headers 读取。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "为什么 Fastify 警告不要让用户输入定义 JSON Schema？",
    "options": [
      "用户可能选出更快的 schema",
      "用户提供的 schema 可能攻击验证器或泄漏数据，因此 schema 必须被视为可信代码",
      "Ajv 无法编译动态 schema",
      "Schema 只能写成字面量"
    ],
    "correctIndex": 1,
    "explanation": "Schema 控制验证工作量，并且可能包含带有拒绝服务潜力的模式或引用。将 schema 定义视为应用代码，绝不要将其视为客户端数据。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "body schema 中的 additionalProperties: false 有什么作用？",
    "options": [
      "在 handler 运行前移除未知属性",
      "拒绝 properties 中未声明的任何属性",
      "允许所有额外属性",
      "对额外属性应用 schema 默认值"
    ],
    "correctIndex": 1,
    "explanation": "当 additionalProperties 为 false 时，如果载荷带有未声明的键，Ajv 验证失败。没有它时，额外键通常会原样传给 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "共享 schema 要能用 { $ref: 'mySchema#/definitions/id' } 引用，必须包含什么？",
    "options": [
      "路由 URL",
      "仅一个 title 字段",
      "$id 为 mySchema，且含可解析该片段的 definitions.id 子 schema",
      "该 schema 必须从 CDN 获取"
    ],
    "correctIndex": 2,
    "explanation": "addSchema 按 $id 注册 schema，# 之后的片段选择诸如 definitions/id 的嵌套子 schema。两部分都必须存在，否则编译失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "为什么要提前用 fast-json-stringify 编译响应 schema？",
    "options": [
      "让堆栈跟踪返回得更快",
      "仅用于验证响应",
      "让客户端选择 schema",
      "编译后的序列化器是只编码已声明字段的快速函数，可提升吞吐并防止泄漏"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify 在启动时为每个 schema 生成专用序列化器。这样避免了每请求解释 schema，并保证未声明字段被省略。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "哪个 hook 在验证之后、紧挨 handler 之前运行？",
    "options": [
      "preHandler，它是 handler 本身之前的最后一个 hook 阶段",
      "onRequest，在解析之前",
      "preParsing，在读取请求体之前",
      "onResponse，在发送之后"
    ],
    "correctIndex": 0,
    "explanation": "生命周期顺序是 onRequest、preParsing、preValidation、验证、preHandler，然后才是 handler。因此 preHandler 是进行需要已验证、已解析输入的鉴权检查的地方。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "preValidation hook 的用途是什么？",
    "options": [
      "它在序列化之后运行",
      "它可以在 schema 验证运行前修改已解析的输入",
      "它替代 handler",
      "它仅记录响应"
    ],
    "correctIndex": 1,
    "explanation": "preValidation hook 在验证前接收已解析的请求，可以修改 body、query、params 或 headers。修改结果随后要接受 schema 检查，因此生成的必填字段可以通关。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "自定义 content-type 解析器遇到 Content-Type 中不支持的 charset 时应怎么做？",
    "options": [
      "静默忽略它",
      "传给 JSON 解析器",
      "拒绝或自行处理，因为内置 JSON 解析器只支持 utf-8 charset",
      "将 body 视为为空"
    ],
    "correctIndex": 2,
    "explanation": "内置 JSON 解析器拒绝 latin1 等非 utf-8 charset。自定义解析器必须为这类请求体自行解码，而不能假设用默认方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "用 register() 加载且未用 fastify-plugin 的插件，封装子作用域规则意味着什么？",
    "options": [
      "它们直接共享根实例对象",
      "默认并行运行",
      "它们不能注册路由",
      "它们得到通过原型链连到父实例的子实例，因此除非子实例修改了继承来的对象，否则装饰保持作用域隔离"
    ],
    "correctIndex": 3,
    "explanation": "每次 register() 都会创建一个继承祖先装饰的封装上下文。修改继承来的对象会向上可见，但重新赋值一个新的装饰则不会。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "什么情况下你会故意在小型工具插件上使用 fastify-plugin？",
    "options": [
      "当其 hooks 和装饰必须应用于整个应用、而不是被封装打破时",
      "当你想要路由前缀时",
      "当插件必须是 async 时",
      "当路由应被隐藏时"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin 跳过创建子作用域的 override，使工具插件直接装饰父实例。这适用于数据库连接器之类的共享基础设施。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "decorateReply 与装饰实例相比增加了什么？",
    "options": [
      "Fastify 实例上的一个方法",
      "作用域内每个 reply 对象上都可用的属性或函数，且 this 绑定到 reply",
      "路由 schema 辅助方法",
      "一个新的 HTTP 方法"
    ],
    "correctIndex": 1,
    "explanation": "decorateReply 扩展作用域内的 reply 原型，因此 handler 可以调用 reply.helper()。在其中，this 是 reply，可以实现 return this.code(200).send(data) 这样的链式调用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "哪个工厂选项设置用于 request.query 的查询字符串解析器？",
    "options": [
      "querystringParser 函数",
      "setQueryParser 只是路由选项",
      "只有 schema 强制转换才解析查询字符串",
      "querystringParser 作为字符串名称"
    ],
    "correctIndex": 0,
    "explanation": "Fastify() 接受 querystringParser 工厂选项来替换默认解析器。这里不适用请求头的大小写键规范化；查询键保持其大小写。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "没有 statusCode 的错误被抛出时，Fastify 如何决定状态码？",
    "options": [
      "始终使用 400",
      "读取消息的第一个数字",
      "传播 Node 套接字错误码",
      "默认 500，而 error.statusCode 或 status 属性会覆盖它"
    ],
    "correctIndex": 3,
    "explanation": "默认错误 handler 在存在且有效时使用 error.statusCode（或 status），否则用 500。5xx 的面向客户端消息默认不暴露。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "自定义 genReqId 函数可以利用什么来为每请求派生 id？",
    "options": [
      "只能是计数器，在启动时调用一次",
      "传给它的原始请求，例如传入的 x-request-id 请求头，从而让 id 与上游追踪 id 对齐",
      "Fastify reply 对象",
      "路由 schema"
    ],
    "correctIndex": 1,
    "explanation": "genReqId 每请求以原始请求为参数调用，因此实现可以复用客户端提供的请求头，也可以生成新 id。返回值成为 request.id 并出现在日志行中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "为什么在大多数 handler 的单元测试中优选 inject() 而不是 listen()？",
    "options": [
      "inject() 跳过验证",
      "inject() 打开真实端口更快",
      "inject() 在进程内完整运行生命周期，无套接字、端口或网络不稳定性",
      "inject() 无法测试错误路径"
    ],
    "correctIndex": 2,
    "explanation": "inject 使用 light-my-request 进行分发，经过路由、hooks、验证和序列化，而不监听。它更快且自包含，不过真实套接字行为仍需要监听服务器测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "路由使用 websocket: true 时，普通 HTTP 行为会怎样？",
    "options": [
      "HTTP GET 返回 handler 的 JSON 载荷",
      "该路由成为 WebSocket 端点；非升级的 HTTP 请求不会以 HTTP 方式运行 (socket, req) handler",
      "两种协议共用 handler 签名",
      "Fastify 对每个请求都回答 101"
    ],
    "correctIndex": 1,
    "explanation": "websocket:true 使 handler 契约变成升级连接的 (socket, req)。普通 HTTP handler 位于没有该选项的单独路由上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "TypeScript 中接口合并对 FastifyReply 允许什么？",
    "options": [
      "替换 reply 类",
      "无声明地添加泛型",
      "仅对实例有效",
      "declare module 'fastify' 增强可与 decorateReply 并行添加带类型的自定义 reply 属性"
    ],
    "correctIndex": 3,
    "explanation": "增强 FastifyReply（与 FastifyInstance 或 FastifyRequest 一样）为 reply 装饰提供编译时类型。运行时仍需要 decorateReply 或插件来安装该值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Fastify 中类型提供者的响应类型有什么用途？",
    "options": [
      "根据路由定义为 reply.send() 载荷（及状态码）提供类型，使不匹配在编译时失败",
      "自动选择 HTTP 状态码",
      "在运行时序列化响应",
      "在每个应用中完全替代 schema"
    ],
    "correctIndex": 0,
    "explanation": "Schema 驱动的提供者从 schema 派生 Reply 泛型，因此 send() 参数会按已声明响应检查。运行时序列化仍遵循 schema 本身。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "某些容器部署中为什么绑定 '::' 而不是 '0.0.0.0'？",
    "options": [
      "Fastify 偏好 IPv6 名称",
      "'::' 监听包括 IPv6 在内的所有接口，并在双栈主机上也能接受 IPv4，而 0.0.0.0 仅支持 IPv4",
      "'::' 会禁用日志",
      "端口发布需要 IPv6"
    ],
    "correctIndex": 1,
    "explanation": "绑定 0.0.0.0 只覆盖 IPv4 接口。绑定 :: 覆盖 IPv6；在双栈系统上还覆盖 IPv4 映射连接，容器通常就期望这种行为。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "close() 解析（resolve）与进程实际退出之间有何区别？",
    "options": [
      "close() 自动终止进程",
      "没区别；close() 会调用 process.exit",
      "close() 完成服务器和插件清理，但进程退出仍是应用的职责（或平台来杀它）",
      "close() 只关闭日志器"
    ],
    "correctIndex": 2,
    "explanation": "fastify.close() 停止接受新连接、排空并运行 onClose hooks，然后解析。你的代码打开的定时器、间隔器或其他句柄仍可能让进程活着，除非清理它们。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "正常代码中为什么路由注册应在 await listen() 之前完成？",
    "options": [
      "之后仍可添加路由，但不会再被匹配",
      "listen 不冻结任何东西",
      "插件在首个请求时懒加载",
      "启动后路由器实际上被冻结；迟到的 register() 调用不会可靠地把路由加到正在监听的服务器上"
    ],
    "correctIndex": 3,
    "explanation": "启动时加载排队的插件并编译路由，之后基数树就在使用中。应先注册一切，再 listen 或 inject，而不是中途添加路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "回调式 (done) hook 返回一个 promise 会导致什么？",
    "options": [
      "Fastify 忽略该 promise 并等待 done，因此混用风格可能挂起或双重完成",
      "Fastify 自动用 promise 代替 done",
      "hook 被强制同步",
      "done 变为可选且不发出警告"
    ],
    "correctIndex": 0,
    "explanation": "hook 必须使用一种完成风格：回调 done、async/await 或返回 promise。混用会导致重复调用或 hook 永不发出完成信号。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "路由器选项 ignoreDuplicateSlashes 有什么作用？",
    "options": [
      "从响应体中移除斜杠",
      "使 URL 中的 // 路由匹配失败",
      "匹配路由时将路径中的重复斜杠视为单个斜杠",
      "仅影响查询字符串解析"
    ],
    "correctIndex": 2,
    "explanation": "启用 ignoreDuplicateSlashes 后，//users 会像 /users 一样匹配，因为匹配时会折叠重复的分隔符。它是工厂时设置的 find-my-way 路由器选项。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "fastify.printRoutes() 用来做什么？",
    "options": [
      "把请求体打印到日志",
      "开始监听所有路由",
      "从文件注册路由",
      "打印路由树，以便检查恰好注册了什么，包括前缀和约束"
    ],
    "correctIndex": 3,
    "explanation": "printRoutes 渲染 find-my-way 树，用于调试前缀或注册错误。它只是诊断输出，不改变路由行为。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "serverFactory 工厂选项让你提供什么？",
    "options": [
      "创建底层 HTTP 服务器的自定义函数（例如 HTTP/2 或 HTTPS 服务器），代替 Node 默认实现",
      "路由 handler 工厂",
      "schema 编译器工厂",
      "仅日志传输工厂"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory 替换 Fastify 构建服务器的方式，这正是接入 HTTP/2 或自定义 TLS 服务器的途径。Fastify 随后将请求 handler 附加到返回的服务器上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "maxRequestsPerSocket 限制底层 Node 服务器的什么？",
    "options": [
      "每插件的路由数",
      "一个 keep-alive 套接字在关闭并必须重开之前服务的请求数",
      "最大并发 handler 数",
      "请求体大小"
    ],
    "correctIndex": 1,
    "explanation": "maxRequestsPerSocket 透传给 HTTP 服务器。限制每套接字请求数可约束长连接 keep-alive，代价是偶尔需要新建连接。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "send() 之前调用 reply.type(contentType) 有什么作用？",
    "options": [
      "按 schema 验证载荷",
      "设置请求头",
      "显式设置响应 Content-Type 并返回 reply 以便链式调用",
      "按状态码选择序列化器"
    ],
    "correctIndex": 2,
    "explanation": "reply.type 为即将发送的响应设置 Content-Type。发送对象通常默认 application/json；type() 可覆盖它，例如改为 text/plain 或厂商媒体类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "handler 发送字符串且未调用 reply.type() 时，Fastify 假定什么 Content-Type？",
    "options": [
      "application/json",
      "application/octet-stream",
      "text/html",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 3,
    "explanation": "字符串默认以 text/plain（带 charset）发送，除非 type() 另行说明，而对象默认 JSON。Buffer 默认 application/octet-stream。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "serialization"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "启用 trustProxy 后，request.hostname 和 request.protocol 反映什么？",
    "options": [
      "存在时派生自 X-Forwarded-Host 和 X-Forwarded-Proto，否则回退到直接连接",
      "仅 Host 请求头，忽略代理",
      "Schema 定义的值",
      "始终是监听地址"
    ],
    "correctIndex": 0,
    "explanation": "在代理之后，hostname 和 protocol 读取转发头，使生成的 URL 使用公共 scheme 和主机。未启用 trustProxy 时它们来自直接套接字和 Host 头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "removeContentTypeParser 和 removeAllContentTypeParsers 做什么？",
    "options": [
      "删除某 content type 的路由",
      "注销自定义或内置解析器（单个媒体类型或全部），这是替换 JSON 等内置解析器的受支持方式",
      "全局禁用请求体解析",
      "移除 schema"
    ],
    "correctIndex": 1,
    "explanation": "为已处理类型添加解析器会抛出错误。请先移除现有解析器再注册替换；removeAllContentTypeParsers 清空注册表以便重建。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "同一作用域内两次 addSchema() 注册相同 $id 会怎样？",
    "options": [
      "第二个静默覆盖第一个",
      "两个 schema 合并",
      "启动/编译失败，因为该 $id 已在该作用域注册",
      "只有使用 $ref 的路由事后才会注意到"
    ],
    "correctIndex": 2,
    "explanation": "同一封装作用域内重复注册 $id 是错误，以免 $ref 解析有歧义。请使用不同的 id，或在祖先作用域只注册一次共享 schema。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "响应 schema 能描述裸字符串或数组载荷、而不是对象吗？",
    "options": [
      "不能，schema 必须是对象",
      "只能发送对象",
      "数组必须包裹在对象中",
      "可以：schema 可在根声明 string、array、number 等类型，数组还可带 items"
    ],
    "correctIndex": 3,
    "explanation": "fast-json-stringify 可编译任何根类型。数组 schema（{ type: 'array', items: {...} }）对每个元素应用白名单，而字符串 schema 会序列化字符串载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "将 ajv customOptions.allErrors 设为 true 会改变什么？",
    "options": [
      "Ajv 报告所有验证错误而不是在首个错误处停止，schemaErrorFormatter 随后可完整使用它们",
      "禁用验证",
      "每个错误都变成 500",
      "响应序列化改变"
    ],
    "correctIndex": 0,
    "explanation": "Fastify 默认 allErrors 为 false，以限制恶意载荷的工作量。启用后会收集每个错误，消息更丰富，但会以遭受拒绝服务为代价，需审慎权衡。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "在 @fastify/websocket 中，转发给 ws 的 maxPayload 选项控制什么？",
    "options": [
      "HTTP 请求体大小",
      "WebSocket 连接上接受的最大消息/帧载荷；过大的消息会关闭连接",
      "套接字数量",
      "仅发出的消息"
    ],
    "correctIndex": 1,
    "explanation": "maxPayload 是 ws 服务器的防护选项，由插件透传。超过它会终止连接，保护服务器不受超大帧影响。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "FastifyPluginCallback 描述什么签名？",
    "options": [
      "(req, reply, done) => void",
      "仅路由，无实例",
      "回调风格的插件函数 (instance, options, done) => void，泛型涵盖 server/options 类型",
      "返回 promise 的 async 函数"
    ],
    "correctIndex": 2,
    "explanation": "FastifyPluginCallback 为 done 回调插件形式提供类型，而 FastifyPluginAsync 为 promise 形式提供类型。使用匹配的类型可检查 done 用法和选项形状。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "路由注册进行到一半调用 withTypeProvider，哪些路由会得到新提供者？",
    "options": [
      "调用之前注册的路由，追溯生效",
      "应用中的所有路由",
      "仅插件内部的路由",
      "该实例链上调用之后注册的路由；更早的路由保留先前类型"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider 返回一个新类型化的实例供后续注册使用。它不会给已用旧提供者注册的路由重新定型，因此应尽早附加。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "已部署的 Fastify 服务中为什么要分离存活与就绪端点？",
    "options": [
      "存活以低成本回答进程是否存活，而就绪还会检查依赖，然后才路由流量",
      "两者都必须访问数据库",
      "就绪返回响应体",
      "编排器只使用就绪端点"
    ],
    "correctIndex": 0,
    "explanation": "存活不应依赖下游系统，否则数据库故障会重启健康的进程。只有依赖可达时就绪才放行流量。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "close() 时 forceCloseConnections: 'idle' 有什么效果？",
    "options": [
      "以 503 拒绝所有新请求",
      "仅强制关闭空闲连接，让在途请求完成",
      "立即杀掉在途请求",
      "永久禁用 keep-alive"
    ],
    "correctIndex": 1,
    "explanation": "'idle' 设置针对会延误停机的空闲 keep-alive 套接字，不中止正在处理的请求。布尔 true 更激进。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "生产环境为什么不鼓励运行 pino 美化打印？",
    "options": [
      "美化输出无法被日志收集器解析",
      "美化模式使用工作线程传输，增加开销且为人类格式化，而不是为聚合管道",
      "它完全禁用 JSON 日志",
      "它改变日志级别"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty 是开发辅助：在工作线程中转换每一行会损害吞吐并破坏机器解析。生产环境应发送原始 JSON 行，需要美化时在消费端进行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "deployment"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "自定义错误 handler 中为什么按 error.code 分支，而不是匹配消息文本？",
    "options": [
      "消息会本地化",
      "消息可能很长",
      "代码总是数值",
      "诸如 FST_ERR_VALIDATION 的代码是稳定标识，而消息是可能变化的人类文本"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 错误带有稳定的 FST_ERR_* 代码。匹配代码能让特殊处理（验证、解析器限额、重复路由）在措辞变化的版本间保持稳健。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "onListen hook 接收什么参数？",
    "options": [
      "服务器正在监听的地址",
      "每条路由",
      "请求对象",
      "仅端口号的对象"
    ],
    "correctIndex": 0,
    "explanation": "onListen hooks 在 listen 后以绑定地址运行。仅用 inject 的测试不会监听，因此 onListen 不会在其中运行，这与其面向套接字的目的相符。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "deployment"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "async hook 中抛错等价于什么？",
    "options": [
      "记录后继续",
      "调用 done(error)：请求失败进入错误 handler，后续 hooks/handler 被跳过",
      "自动发送 200",
      "重试该 hook"
    ],
    "correctIndex": 1,
    "explanation": "被拒绝的 async hook 被视为 done(error)。Fastify 将其路由到错误 handler，因此 async hooks 应故意抛错，而不是吞掉错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "某些插件中为什么用 Symbol 键装饰？",
    "options": [
      "Symbol 更快",
      "Symbol 打印更漂亮",
      "名为 Symbol 的装饰不会与同作用域中其他插件的字符串名装饰冲突",
      "Symbol 跳过封装"
    ],
    "correctIndex": 2,
    "explanation": "重复的字符串名会抛错，因此库使用 Symbol 键来避免与用户装饰冲突。访问使用导出的同一 Symbol 与 getDecorator/hasDecorator。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "父级已有 'token'，子作用域又装饰 'token'。谁看到哪个值？",
    "options": [
      "到处启动都抛错",
      "父级值被删除",
      "两个作用域都看到子级值",
      "子级看到自己遮蔽的值，而父级和同级保留父级值"
    ],
    "correctIndex": 3,
    "explanation": "在后代作用域装饰同名会只在该处遮蔽，不改变祖先。重复检查按作用域进行，因此允许在子级遮蔽。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "不给 serverFactory 时，向 Fastify() 传 https 选项会怎样？",
    "options": [
      "Fastify 用所提供的密钥/证书材料创建 HTTPS 服务器，在进程内终止 TLS",
      "仅验证证书",
      "自动启用 HTTP/2",
      "为代理保存选项"
    ],
    "correctIndex": 0,
    "explanation": "https 工厂选项将 TLS 选项转发给 Node 的 HTTPS 服务器创建。许多部署改为在代理处终止 TLS，内部运行普通 HTTP。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "SIGTERM 启动 close() 后，若 close() 在编排器宽限期内未解析，应用应怎么做？",
    "options": [
      "永远等待",
      "尝试清理后强制退出进程，因为编排器反正会 SIGKILL，有序日志更重要",
      "再注册更多路由",
      "再次调用 listen()"
    ],
    "correctIndex": 1,
    "explanation": "宽限期有限：如果停机挂起（例如句柄泄漏），超时后显式退出可避免失控的 SIGKILL。超时应大于正常排空时间。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "类型提供者本身会改变运行时验证或序列化吗？",
    "options": [
      "会，它总是替代 Ajv",
      "所有提供者都会",
      "不会：有些提供者（如 JSON-Schema-to-TS）仅编译时有效，另一些则在提供者设置中换装验证器/序列化器编译器",
      "它禁用 schema"
    ],
    "correctIndex": 2,
    "explanation": "提供者各不相同：schema-to-TS 只推断类型，运行时仍用 Ajv/fast-json-stringify；zod 风格提供者则安装编译器，让一份定义驱动两者。请确认你的提供者实际装配了什么。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "启用 ignoreDuplicateSlashes 并注册了 GET /users/:id。请求 GET //users//42 到达。会怎样？",
    "options": [
      "404，因为双斜杠永不匹配",
      "启动失败",
      "折叠重复斜杠以便匹配后，handler 以 params.id '42' 运行",
      "handler 以空 id 运行"
    ],
    "correctIndex": 2,
    "explanation": "重复斜杠折叠将 //users//42 规范为单斜杠形状以便匹配。捕获的 id 仍是字符串 '42'。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "handler 执行 reply.type('text/plain').send('hello')。不用 type 调用也会发送字符串。客户端观察到什么？",
    "options": [
      "Content-Type text/plain; charset=utf-8，响应体 hello",
      "Content-Type application/json",
      "415 错误",
      "响应体 hello 且无 Content-Type"
    ],
    "correctIndex": 0,
    "explanation": "type() 显式设置响应 Content-Type 并返回 reply。随后发送字符串会以该媒体类型写出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "handler 调用 reply.send({ a: 1 })，检查 reply.sent（为 true），再调用 reply.send({ b: 2 })。客户端收到什么？",
    "options": [
      "两个对象合并",
      "仅 { a: 1 }；第二次发送作为已发送被忽略/警告",
      "仅 { b: 2 }",
      "双发导致 500"
    ],
    "correctIndex": 1,
    "explanation": "一旦发送，后续 send 不会替换已提交的响应。reply.sent 是再次发送前应检查的守卫。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "body schema 为 { type: 'object', additionalProperties: false, properties: { name: { type: 'string' } } }。POST { name: 'Ada', admin: true } 到达。会怎样？",
    "options": [
      "handler 运行并看到两个字段",
      "handler 运行，admin 被剥离",
      "在 handler 之前报 400 验证错误，因为 admin 不被允许",
      "500 序列化错误"
    ],
    "correctIndex": 2,
    "explanation": "additionalProperties false 让未声明键成为验证失败，不同于默认放行。handler 被跳过，客户端收到 400 封套。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "addSchema 以 $id 'common' 注册 definitions: { id: { type: 'string', pattern: '^\\\\d+$' } }。路由 body 对某字段使用 { $ref: 'common#/definitions/id' }。POST 的 id 为 'abc' 到达。会怎样？",
    "options": [
      "handler 运行；片段被忽略",
      "缺少 $id 导致启动失败",
      "值被强制转为数字",
      "400 验证错误，因为 'abc' 未通过被引用模式"
    ],
    "correctIndex": 3,
    "explanation": "片段选择已注册 common schema 内部的 definitions/id。其模式由 Ajv 强制执行，因此非数字字符串在 handler 前验证失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "200 响应 schema 为 { type: 'array', items: { type: 'object', properties: { id: { type: 'integer' } } } }。handler 返回 [{ id: 1, secret: 's' }, { id: 2 }]。会发送什么？",
    "options": [
      "[{ id: 1 }, { id: 2 }]，每个元素的 secret 都被剥离",
      "含 secret 的全部字段",
      "数组序列化错误",
      "仅第一项"
    ],
    "correctIndex": 0,
    "explanation": "根为数组的 schema 按元素应用 items schema。fast-json-stringify 对每个对象白名单保留 id 并丢弃 secret。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "body schema 要求 token。preValidation hook 在 token 缺失时设 request.body.token = 'generated'。客户端 POST {}（无 token）。会怎样？",
    "options": [
      "在 hook 之前报 400",
      "handler 运行并看到 token 'generated'；preValidation 在验证前运行，满足了必填要求",
      "handler 运行且 token 为 undefined",
      "启动抛错"
    ],
    "correctIndex": 1,
    "explanation": "preValidation 在解析后、schema 验证前执行，因此验证检查的是它的修改。在其生成必填字段是官方文档用例。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "代码调用 removeAllContentTypeParsers() 且不注册替代解析器，随后 Content-Type application/json 的 POST 到达。会怎样？",
    "options": [
      "内置 JSON 解析仍工作",
      "body 被忽略，handler 运行",
      "415 Unsupported Media Type，因为没有解析器匹配该媒体类型",
      "500 解析器崩溃"
    ],
    "correctIndex": 2,
    "explanation": "移除所有解析器后就没有处理 application/json 的了。由于无法解析请求体，Fastify 在路由 handler 前回复 415。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "用 fastify-plugin 包裹的工具插件装饰 fastify.utils。它先注册，然后路由插件在其 handler 中读取 fastify.utils。会怎样？",
    "options": [
      "路由插件抛装饰缺失错误",
      "只有根能看到 utils",
      "启动顺序随机化它",
      "handler 成功读取 fastify.utils，因为跳过 override 使装饰对后续作用域可见"
    ],
    "correctIndex": 3,
    "explanation": "fastify-plugin 打破该插件的封装，顺序加载使装饰后续注册的插件和根路由可用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "根装饰 token 'root'。子插件装饰 token 'child'，其 handler（函数 handler）返回 this.token。根 handler 返回 this.token。各返回什么？",
    "options": [
      "子 'child'、根 'root'（子作用域只遮蔽自身）",
      "两者都 'child'",
      "两者都 'root'",
      "启动因重复装饰失败"
    ],
    "correctIndex": 0,
    "explanation": "在后代作用域以同名装饰会本地遮蔽祖先值。父实例不变，因此根 handler 仍看到 'root'。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "插件用导出的 Symbol 装饰 fastify[SYM] = 7，handler 读取 fastify.getDecorator(SYM)。返回什么？",
    "options": [
      "undefined；Symbol 不能作装饰",
      "7，该作用域的 Symbol 键装饰",
      "启动时重复名错误",
      "仅属性名字符串 'Symbol()'"
    ],
    "correctIndex": 1,
    "explanation": "Symbol 键是一等装饰名，避免与字符串键冲突。用同一 Symbol 调用 getDecorator 可在作用域内取回值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "maxParamLength 设为 3，存在路由 /files/:name。GET /files/abcdef 到达。会怎样？",
    "options": [
      "handler 以截断的 'abc' 运行",
      "handler 以 name 'abcdef' 运行",
      "404，因为捕获片段超过最大长度而该路由不匹配",
      "400 验证错误"
    ],
    "correctIndex": 2,
    "explanation": "maxParamLength 在匹配时限制捕获片段长度。'abcdef' 对 :name 太长，因此 find-my-way 不匹配该路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "async preHandler 执行 await check(); 若 (!ok) 则 throw Object.assign(new Error('denied'), { statusCode: 403 })。失败时会怎样？",
    "options": [
      "handler 仍运行",
      "进程崩溃",
      "请求挂起",
      "在 async hook 中抛错会路由到错误 handler 并以 403 回复；handler 永不运行"
    ],
    "correctIndex": 3,
    "explanation": "被拒绝的 async hook 等价于 done(error)。错误 handler 产生 403 响应，后续生命周期阶段被跳过。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "自定义 setErrorHandler 在 error.code === 'FST_ERR_VALIDATION' 时回复 422，否则 reply.send(error)。先来无效请求体，后来 handler 抛出普通 Error。结果状态分别是什么？",
    "options": [
      "验证 422、普通错误 500",
      "两者都 400",
      "两者都 422",
      "验证 500、普通错误 422"
    ],
    "correctIndex": 0,
    "explanation": "验证失败带有稳定代码 FST_ERR_VALIDATION，因此该分支专门捕获它们。普通错误落入 reply.send(error) 并默认 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "测试应用使用带 pino-pretty 传输的日志器。handler 调用 req.log.info('hi')。测试输出是什么样？",
    "options": [
      "含 pid 和 hostname 的原始 JSON",
      "什么都没有；美化模式静默日志",
      "人类可读的美化行（级别、时间、消息），而非原始 JSON",
      "启动错误"
    ],
    "correctIndex": 2,
    "explanation": "pino-pretty 通过传输把行格式化为人类可读。在开发终端很方便，但不是生产管道期望的原始 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "测试对回显 req.query（无 schema）的 handler 调用 inject({ url: '/search', querystring: { q: 'a b', page: 2 } })。handler 看到什么？",
    "options": [
      "{ q: 'a b', page: 2 }，page 为数字",
      "{ q: 'a b', page: '2' } 均为字符串，空格在传输中编码",
      "{ q: 'a%20b' } 原样",
      "空查询"
    ],
    "correctIndex": 1,
    "explanation": "inject 把 querystring 对象编码进 URL；没有 schema 时 handler 将其解析回字符串。'a b' 在值中保留为解码后的空格。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "request-reply"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "websocket 插件转发 maxPayload: 10。客户端发送 100 字节文本消息。该连接会怎样？",
    "options": [
      "消息被截断到 10 字节并回显",
      "服务器照样回显它",
      "仅记录发送者",
      "超大消息被拒绝，连接被 ws 层关闭"
    ],
    "correctIndex": 3,
    "explanation": "ws 对接收帧强制执行 maxPayload。超过上限会关闭连接，而不是把超大消息交给 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "const plugin: FastifyPluginCallback = (instance, opts, done) => { instance.get('/x', handler); done(); }。handler 读取 opts.prefix。这里的 opts 是什么？",
    "options": [
      "为该插件传给 register() 的选项对象，由插件泛型定型",
      "Fastify 实例本身",
      "永远为空",
      "/x 的路由选项"
    ],
    "correctIndex": 0,
    "explanation": "FastifyPluginCallback 的中间参数是 register() 时提供的插件选项。为其定型可在编译时检查 opts.prefix 之类的访问。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "先注册路由 A，再链式调用 app.withTypeProvider<JsonSchemaToTsProvider>()，然后用 as-const schema 注册路由 B。适用什么类型？",
    "options": [
      "B 得到 schema 推断类型；A 保留其先前（非提供者）类型",
      "两者都追溯推断",
      "两者都得不到提供者类型",
      "A 编译失败"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider 只改变后续注册的实例类型。路由 A 已用先前提供者定型，而 B 受益于新推断。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "GET /health/live 无条件返回 200；GET /health/ready 检查数据库且当前失败。编排器在数据库故障时探测两者。会怎样？",
    "options": [
      "两个端点都失败，Pod 重启",
      "存活继续通过使进程不重启，就绪失败使流量被扣留",
      "就绪从缓存通过",
      "探针被忽略"
    ],
    "correctIndex": 2,
    "explanation": "分离检查正好实现这一点：依赖故障使就绪失败，却不杀死健康进程。重启并不能修好数据库。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "forceCloseConnections 为 'idle'。close() 被调用时有一个在途请求在完成、一个空闲 keep-alive 套接字开着。什么能完成？",
    "options": [
      "close 卡在空闲套接字上",
      "在途请求在响应中途被中止",
      "close 无限等待",
      "空闲套接字被关闭，在途请求完成，之后 close() 解析"
    ],
    "correctIndex": 3,
    "explanation": "'idle' 针对没有活跃请求的套接字，它们通常是 close() 挂起的原因。允许在途工作排空后再完成停机。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "configuration"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "注册应用路由后，开发者调用 console.log(fastify.printRoutes())。输出会显示什么？",
    "options": [
      "带缩进的路由树，列出已注册路径及前缀/方法",
      "仅根 '/' 路由",
      "请求日志",
      "空字符串"
    ],
    "correctIndex": 0,
    "explanation": "printRoutes 渲染路由器树，使前缀和约束错误一目了然。它反映调用时已注册的内容。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "trustProxy: true。请求经代理到达，带 X-Forwarded-Host: api.example.com 和 X-Forwarded-Proto: https。handler 返回 { host: req.hostname, proto: req.protocol }。返回什么？",
    "options": [
      "{ host: '127.0.0.1', proto: 'http' }",
      "{ host: 'api.example.com', proto: 'https' }，来自转发头",
      "{ host: undefined, proto: undefined }",
      "400"
    ],
    "correctIndex": 1,
    "explanation": "启用 trustProxy 时，hostname/protocol 遵循 X-Forwarded-Host/Proto，从而恢复客户端实际使用的公共值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "客户端向使用内置解析器的路由 POST application/json; charset=iso-8859-1 及 JSON 请求体。会怎样？",
    "options": [
      "请求体照样按 UTF-8 解析",
      "handler 以乱码运行",
      "在 handler 前报 415/解析器错误；内置解析器只支持 utf-8 charset",
      "启动失败"
    ],
    "correctIndex": 2,
    "explanation": "内置 JSON 解析器把 charset 限制在 utf-8。非 utf-8 JSON 需要自行解码所声明 charset 的自定义解析器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "ajv customOptions 设 allErrors: true，schemaErrorFormatter 用 '; ' 拼接所有消息。请求体缺少 'name' 且 'age' 类型错误。客户端看到什么？",
    "options": [
      "500 并带两个消息",
      "400 只命名首个错误",
      "空的 400 响应体",
      "400，其消息包含格式化器拼接的两个字段错误"
    ],
    "correctIndex": 3,
    "explanation": "allErrors 使 Ajv 收集每个失败，格式化器接收全部。它返回的消息成为 400 载荷消息，因此两个问题都被报告。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "200 响应 schema 为 { type: 'number' }。handler 返回 42。客户端收到什么响应体？",
    "options": [
      "42，作为 JSON 数字响应体",
      "对象 { value: 42 }",
      "序列化错误",
      "空响应体"
    ],
    "correctIndex": 0,
    "explanation": "根 schema 不必是对象：数字 schema 会序列化裸数字。fast-json-stringify 与其他根类型一样编译它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "onListen hook 向数组 push 'listened'。测试仅用 await app.inject({ url: '/' }) 从未调用 listen()。数组里有什么？",
    "options": [
      "['listened']",
      "[]；onListen 需要真实 listen()，inject 不触发它",
      "['ready']",
      "抛错"
    ],
    "correctIndex": 1,
    "explanation": "onListen 在 listen() 后以绑定地址触发。inject 启动插件和路由但不绑定套接字，因此不会发生 listen 事件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "testing-inject"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "插件已注册，但路由省略 websocket: true 且其 handler 返回 { ok: true }。普通 HTTP GET 到该路径到达。会怎样？",
    "options": [
      "强制升级",
      "501 响应",
      "普通 handler 返回 JSON { ok: true }",
      "使用套接字 handler 签名"
    ],
    "correctIndex": 2,
    "explanation": "没有 websocket: true，该路由是普通 HTTP 路由。只有选择了该选项的路由才得到 (socket, req) handler 和升级拦截。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "路由写为 fastify.post<{ Body: { title: string } }>('/posts', handler)，handler 内读取 req.body.title.toUpperCase()。TypeScript 得出什么？",
    "options": [
      "title 是 any",
      "title 是 unknown",
      "没有 schema 时 handler 不编译",
      "title 是 string，因此 toUpperCase() 按所声明的 Body 泛型通过类型检查"
    ],
    "correctIndex": 3,
    "explanation": "Body 泛型为该路由塑造 FastifyRequest。因此 req.body.title 编译时是 string，与运行时 schema 无关。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "安装了 Zod 类型提供者和编译器后，POST 路由 schema 期望 { count: number }。客户端发送 { count: 'three' }。运行时会怎样？",
    "options": [
      "在 handler 前由提供者的验证器编译器报 400 验证错误",
      "handler 以字符串 count 运行",
      "仅编译时检查，运行时放行",
      "500 序列化错误"
    ],
    "correctIndex": 0,
    "explanation": "Zod 提供者装配运行时编译器，因此无效输入像 Ajv schema 一样在 handler 前验证失败。这与仅编译时提供者不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "容器应用以 host '::' 在端口 3000 上监听并发布 3000。IPv4 客户端 curl 已发布端口。双栈主机上预期什么？",
    "options": [
      "连接被拒绝，因为 :: 仅 IPv6",
      "可达：:: 绑定所有接口，在双栈系统上接受 IPv4 映射连接",
      "Fastify 拒绝 IPv4 客户端",
      "重定向到 IPv6"
    ],
    "correctIndex": 1,
    "explanation": "绑定 :: 监听 IPv6，并在启用双栈的地方也监听 IPv4 映射的 IPv6 地址。这就是 '::' 常被选为容器绑定地址的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "SIGTERM handler：setTimeout(() => process.exit(1), 5000).unref(); await fastify.close()。正常排空需 100ms。会怎样？",
    "options": [
      "进程等满 5 秒后以 1 退出",
      "100ms 时被强制以 0 退出",
      "close 永不解析",
      "close() 在约 100ms 时解析，且已 unref 的定时器之后不会让进程存活"
    ],
    "correctIndex": 3,
    "explanation": "定时器只是防 close 挂起的看门狗；unref 使它自身无法保持事件循环。正常排空完成后进程可迅速退出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/echo', headers: { 'content-type': 'text/plain' }, payload: 'hello' }) 命中返回 { body: req.body } 的 handler。它返回什么？",
    "options": [
      "{ body: 'hello' }",
      "{ body: { hello: true } }",
      "{ body: '' }",
      "415，因为 inject 不能发文本"
    ],
    "correctIndex": 0,
    "explanation": "显式 text/plain 头加字符串载荷时，内置文本解析器将原始字符串作为 body 提供。inject 不强制 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "async handler 执行 setTimeout(() => reply.send({ late: true }), 20); return reply;。客户端等待。会发送什么？",
    "options": [
      "立即的空响应",
      "定时器发送时 { late: true }，因为返回 reply 使 Fastify 等待",
      "undefined 载荷的 500 错误",
      "永远什么都没有"
    ],
    "correctIndex": 1,
    "explanation": "返回（或 await）reply 表示响应将由外部发送，因此 Fastify 不会先自动发送解析值。延迟的 send 随后完成响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "handler 执行 return reply.code(301).redirect('/new')。客户端观察到什么？",
    "options": [
      "200 且响应体 /new",
      "301 执行两次",
      "301 状态带 Location: /new，无有意义响应体",
      "404"
    ],
    "correctIndex": 2,
    "explanation": "redirect 设置 Location 并以给定状态发送重定向响应。在它之前链式 code(301) 保持永久重定向语义。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "querystring schema 声明 verbose: { type: 'boolean' }。GET /?verbose=true 到达 handler。req.query.verbose 是什么？",
    "options": [
      "'true' 字符串",
      "undefined",
      "true 布尔值，由 Ajv 从查询字符串强制转换",
      "数组 [true]"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 默认 Ajv 强制转换在 handler 运行前把 'true' 转为布尔 true（针对布尔类型查询属性）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "同作用域两个插件都调用 addSchema({ $id: 'user', ... }) 而形状不同，随后 await ready()。会怎样？",
    "options": [
      "第二个 schema 静默胜出",
      "路由选用较新形状",
      "两者共存",
      "启动/编译失败，并报该作用域的重复 $id 错误"
    ],
    "correctIndex": 3,
    "explanation": "每作用域 $id 唯一可防止引用歧义。应只注册一次单一形状的共享 schema，而不是每插件重复添加。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "响应 schema 为 { default: { properties: { msg } }, 200: { properties: { id } } }。handler 分别回复 200 { id: 1, msg: 'hi' } 和 201 { id: 2, msg: 'yo' }。各发送什么？",
    "options": [
      "200：{ id: 1 }；201：通过 default schema { msg: 'yo' }",
      "两者都发送全部",
      "两者都发送空",
      "200 用 default，201 用 200 schema"
    ],
    "correctIndex": 0,
    "explanation": "具体 200 schema 对 200 胜出，未匹配状态码如 201 回退到 default。每响应由适用的 schema 白名单过滤。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "application/x-shout 的自定义解析器把字符串 body 解析为 { shout: body.toUpperCase() }。body 为 'hey' 的 POST 到达，handler 返回 req.body。发送什么？",
    "options": [
      "解析器生成的对象 { shout: 'HEY' }",
      "{ shout: 'hey' }",
      "原始字符串 'HEY'",
      "415，因为类型是自定义的"
    ],
    "correctIndex": 1,
    "explanation": "content-type 解析器返回什么就成为 request.body。这里解析器的对象流向 handler 并被序列化回 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "fastify.register(plugin, () => ({ token: fastify.token })) 在 fastify-plugin 插件装饰 token 'abc' 之后运行。插件收到什么 token 值？",
    "options": [
      "undefined，选项是静态的",
      "整个实例",
      "'abc'，在注册时从父级求值",
      "启动失败"
    ],
    "correctIndex": 2,
    "explanation": "register 选项函数接收当前父实例，因此先前插件的装饰可按加载顺序转发为插件选项。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "decorators"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "根装饰 items = []。子插件（无 fp）在加载时向 this.items push 'child'。根 handler 后返回 fastify.items。包含什么？",
    "options": [
      "[] 不变",
      "['child']，通过继承数组被改变",
      "undefined",
      "启动重复错误"
    ],
    "correctIndex": 3,
    "explanation": "封装按引用共享继承对象：push 会改变父级的数组。在子级重新赋新数组则会本地遮蔽。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "根注册 decorateReply('ok', function (data) { return this.code(200).send({ data }) })。async 函数内 handler 执行 return reply.ok(5)。发送什么？",
    "options": [
      "{ data: 5 } 且 200，因为装饰内 this 是 reply",
      "{ data: undefined }",
      "500 this 绑定错误",
      "重定向"
    ],
    "correctIndex": 0,
    "explanation": "decorateReply 函数以 reply.ok() 调用时 this 绑定到 reply。从 async handler 返回其结果（reply）会保留已发送载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "genReqId 返回 'trace-9'。handler 调用 req.log.info({ userId: 9 }, 'login')。日志行上出现什么 reqId？",
    "options": [
      "随机 UUID 代替",
      "'trace-9'，子日志器携带的已生成请求 id",
      "undefined",
      "userId 值"
    ],
    "correctIndex": 1,
    "explanation": "每请求子日志器绑定已生成 id。该请求的行携带 reqId 'trace-9' 及记录的字段。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "注册了路由 /posts/:id?。GET /posts 到达，handler 返回 { id: req.params.id ?? null }。发送什么？",
    "options": [
      "{ id: 'posts' }",
      "{ id: '' }",
      "{ id: null }，因为可选参数缺失",
      "{ id: 0 }"
    ],
    "correctIndex": 2,
    "explanation": "末尾的 ? 使 :id 可选，因此 /posts 以 params.id 为 undefined 匹配。handler 的 ?? 把它变为载荷中的 null。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "handler 抛出 Object.assign(new Error('bad'), { statusCode: 400, validation: [{ instancePath: '/x' }], validationContext: 'body' })。自定义错误 handler 回复 { ctx: error.validationContext, count: error.validation.length }。发送什么？",
    "options": [
      "500 通用",
      "仅 400 默认封套",
      "空响应体",
      "400 带 { ctx: 'body', count: 1 }，来自错误的验证字段"
    ],
    "correctIndex": 3,
    "explanation": "到达 handler 的错误对象保留 validation、validationContext 等自定义字段。handler 可据此分支，而 reply.send 通常保留状态。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "onSend hook 执行 reply.header('x-on-send', 'yes'); return payload;。handler 发送 { ok: true } 且无 onSend 响应 schema。客户端观察到什么？",
    "options": [
      "x-on-send: yes 头加上 JSON 响应体",
      "Fastify 剥离该头",
      "500（头被改了）",
      "只有头，无响应体"
    ],
    "correctIndex": 0,
    "explanation": "onSend 在载荷写出前运行，因此在此设置在 reply 上的头仍会到达客户端。原样返回载荷保持响应体完整。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "request-reply"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "调用 listen({ port: 0 })，启动后读取 fastify.server.address().port。记录什么值？",
    "options": [
      "恰为 0",
      "操作系统分配的临时端口（> 0）",
      "默认 3000",
      "null，因为 address 不可用"
    ],
    "correctIndex": 1,
    "explanation": "端口 0 要求操作系统提供空闲临时端口。server.address().port 随后揭示实际绑定的端口，适合使用真实套接字的测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "const plugin: FastifyPluginAsync<{ prefix?: string }> = async (instance, opts) => { instance.get(opts.prefix ?? '/x', handler) }。调用 register(plugin, {})。注册什么路由？",
    "options": [
      "根 '/'",
      "opts 本身作路径导致启动报错",
      "'/x'，因为 prefix 为 undefined 故适用回退",
      "不注册路由"
    ],
    "correctIndex": 2,
    "explanation": "插件泛型把 opts 定型为 { prefix?: string }，而 {} 使 prefix 为 undefined。因此 ?? 回退注册 /x。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "只有 JSON-Schema-to-TS 提供者（不换运行时编译器）时，忽略 TS 的 JS handler 在仅列 id 的响应 schema 下发送未声明字段。运行时发送什么？",
    "options": [
      "编译错误阻止服务器启动",
      "未声明字段被发送，因为 TS 被绕过",
      "400 验证响应",
      "仅 { id }，因为 schema 序列化在运行时仍剥离未声明字段"
    ],
    "correctIndex": 3,
    "explanation": "该提供者仅编译时有效：运行时仍用 Ajv 和 fast-json-stringify。纯 JS 可绕过类型检查，但响应 schema 仍会白名单过滤输出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "serialization"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "websocket handler 中代码执行 socket.on('pong', () => log('alive')); socket.ping();，客户端自动回 pong。观察到什么？",
    "options": [
      "pong 到达时记录 'alive'",
      "连接立即关闭",
      "404",
      "无，因为 ping 仅 HTTP"
    ],
    "correctIndex": 0,
    "explanation": "ws 客户端自动以 pong 回应 ping 帧。监听 'pong' 是检查半开连接存活的标准方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "fastify.after(callback) 保证什么？",
    "options": [
      "立即运行，在任何插件加载之前",
      "在先前注册的插件加载完成后运行，并接收启动错误（如有）",
      "关闭服务器",
      "注册路由"
    ],
    "correctIndex": 1,
    "explanation": "after() 将回调排入启动序列，位于先前注册插件之后。它是浮现加载错误或在依赖就绪后添加装饰的可靠位置。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "handler 中 reply.callNotFound() 做什么？",
    "options": [
      "手动抛出 404 错误",
      "注册 not-found 路由",
      "调用当前作用域/前缀的 not-found handler，如同没有路由匹配",
      "重定向到 /404"
    ],
    "correctIndex": 2,
    "explanation": "callNotFound 把控制交给封装的 not-found handler，保留作用域特定的 404 响应。它不同于抛出 statusCode 为 404 的错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "reply.removeHeader(name) 做什么？",
    "options": [
      "移除请求头",
      "从路由器移除路由",
      "从响应中删除请求头，通常是先前 hook 设置的那个",
      "清除包括发送时由 Fastify 管理的 Content-Type 在内的全部头"
    ],
    "correctIndex": 2,
    "explanation": "removeHeader 在发送前取消先前设置的响应头。它供需要撤销生命周期中早先添加头部的 hooks/插件使用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Fastify({ http2: true }) 改变什么？",
    "options": [
      "用 Node 的 HTTP/2 兼容服务器（而非 HTTP/1.1 服务器）创建服务器",
      "全局启用 WebSockets",
      "为每条路由开启 HTTP/2 push",
      "仅改文档"
    ],
    "correctIndex": 0,
    "explanation": "http2 工厂选项把底层服务器创建切换到 http2.createServer 兼容模式，同时保持 req/reply handler 契约。h2c 还是 https 的 TLS 仍取决于配套选项。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "除了 true，trustProxy 还可取什么形式？",
    "options": [
      "仅端口号",
      "描述受信代理地址或子网的列表/函数，因此只信任那些跳的 X-Forwarded-* 头",
      "仅应用的主机名字符串",
      "路由前缀"
    ],
    "correctIndex": 1,
    "explanation": "trustProxy 可限定于特定代理/子网，或用函数按地址决定是否信任。无条件信任每一跳会让客户端伪造转发头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "async handler 返回可读流会怎样？",
    "options": [
      "Fastify 拒绝 async handler 中的流",
      "必须先把流转为字符串",
      "Fastify 将流作为响应体管道传输，块到达即发送",
      "仅发送第一块"
    ],
    "correctIndex": 2,
    "explanation": "从 handler 返回流会经 reply 处理发送，实现无缓冲的流式下载。流式开始后出现的错误无法改变已发送的状态/头部。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "自定义 setErrorHandler 本身抛错会怎样？",
    "options": [
      "进程崩溃",
      "Fastify 重试该自定义 handler",
      "原响应不变地发送",
      "Fastify 回退到默认错误 handler 处理由此产生的错误"
    ],
    "correctIndex": 3,
    "explanation": "抛错的错误 handler 不能循环；Fastify 升级到默认 handler。自定义 handler 应保持简单防御，以免掩盖原错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "decorateRequest('state', {}) 用共享对象作默认会有什么陷阱？",
    "options": [
      "每个请求都会看到先前请求所作的改变，因为同一默认对象被共享，除非每请求替换",
      "装饰被冻结",
      "默认会被自动每请求克隆",
      "仅首个请求看得到它"
    ],
    "correctIndex": 0,
    "explanation": "decorateRequest 把给定值安装到原型/请求默认上。{} 这类可变默认值跨请求共享，因此需要隔离时 hooks 应每请求赋新对象。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "在普通 HTTP Fastify 应用上注册 FastifyPluginAsync<Http2Server, Opts> 类型的插件。TypeScript 结果是什么？",
    "options": [
      "编译通过；服务器可互换",
      "实例泛型编译时不匹配；插件期望 HTTP/2 类型的实例",
      "仅运行时崩溃",
      "Opts 被忽略"
    ],
    "correctIndex": 1,
    "explanation": "插件泛型绑定期望的实例类型。在 HTTP 类型应用上注册 HTTP/2 类型插件是类型错误，能在运行时前捕获服务器不匹配。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "fastify-type-provider-zod 风格的 Zod 提供者，类型提供者还伴随哪些运行时部件？",
    "options": [
      "无；仅类型",
      "单独 HTTP 服务器",
      "由 Zod schema 构建的验证器和序列化器编译器，与提供者一起安装",
      "仅 Ajv customOptions"
    ],
    "correctIndex": 2,
    "explanation": "该风格提供 zodValidatorCompiler 和 zodSerializerCompiler 设到应用上，再加 ZodTypeProvider 泛型。它们共同在运行时验证/序列化，在编译时推断类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "@fastify/websocket 转发的 ws handleProtocols 选项决定什么？",
    "options": [
      "路由前缀",
      "TLS 证书",
      "允许的 HTTP 方法",
      "为连接协商哪个 WebSocket 子协议（来自 Sec-WebSocket-Protocol）"
    ],
    "correctIndex": 3,
    "explanation": "handleProtocols 在握手时选择协商的子协议。客户端必须提供服务器接受的协议，或选中值来自该回调/函数。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets",
      "configuration"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Fastify 怎样监听 Unix 域套接字而不是 TCP 端口？",
    "options": [
      "向 listen() 传路径字符串（例如 listen({ path: '/run/app.sock' })）",
      "用端口 'unix'",
      "将 host 设为 'unix'",
      "Unix 套接字只能用 serverFactory"
    ],
    "correctIndex": 0,
    "explanation": "listen 接受 IPC/Unix 套接字路径，常见于本地反向代理之后。此后报告的绑定地址是套接字路径而非 host/port。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "对 inject() 响应（空载荷）调用 .json() 会怎样？",
    "options": [
      "安全地返回 null",
      "抛出 JSON 解析错误，因为无 JSON 文本可解析",
      "返回 {}",
      "返回状态码"
    ],
    "correctIndex": 1,
    "explanation": "light-my-request 的 json() 把载荷字符串按 JSON 解析。空或纯文本响应体会抛错，因此 204/空响应测试应改断言 payload/statusCode。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "logger: false 时 handler 调用 req.log.info('x') 会怎样？",
    "options": [
      "因无日志器而抛错",
      "启动时崩溃",
      "不发出任何东西；Fastify 提供无操作日志接口，使 handler 代码无需分支",
      "以文本写入 stdout"
    ],
    "correctIndex": 2,
    "explanation": "handler 可无条件记录：禁用日志时子日志器丢弃输出。在特定环境启用日志器后，这些调用无需改代码即可生效。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "回调式 onClose hook (instance, done) 中，done 必须何时调用？",
    "options": [
      "从不；返回即可",
      "在 hook 开始同步调用",
      "仅出错时",
      "异步清理完成后，使 close() 等它完成再解析"
    ],
    "correctIndex": 3,
    "explanation": "回调式 onClose hooks 在异步工作（pool.end()、套接字关闭）完成后以 done 表示完成，失败则 done(err)。忘记 done 会卡住停机。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "任意二进制内容为什么用 parseAs: 'buffer' 而不是 'string'？",
    "options": [
      "字符串解码可能损坏在所假设编码中无效的字节；Buffer 可原样保留载荷",
      "Buffer 总被解析为 JSON",
      "字符串解析器收不到请求体",
      "Buffer 跳过 bodyLimit"
    ],
    "correctIndex": 0,
    "explanation": "parseAs 'string' 按 Node 字符串语义解码，对任意字节有损。二进制格式（图像、protobuf、归档文件）应以 Buffer 到达，再由感知格式的代码解码。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "GET 路由上声明的 body schema 会怎样？",
    "options": [
      "改为验证查询字符串",
      "不会作为请求体验证应用，因为 GET 请求不像 POST/PUT/PATCH 那样带已解析请求体",
      "强制发送请求体",
      "变成响应 schema"
    ],
    "correctIndex": 1,
    "explanation": "请求体验证适用于带请求体的方法。GET 上声明 body 不会让 Fastify 解析或验证 GET 载荷，除非忘记方法列表否则只会令人意外。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "子插件 addSchema({ $id: 'childOnly' })。同级插件作用域能用该 $id 做什么？",
    "options": [
      "同级作用域自动继承它",
      "根总可引用它",
      "在那里不可见；同级对 childOnly 的 $ref 会失败，除非祖先注册了它",
      "同级共享子作用域"
    ],
    "correctIndex": 2,
    "explanation": "addSchema 受封装：schema 在注册作用域及其后代可见，不在父级或同级。跨插件复用的共享 schema 应提升到共同祖先。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "多个响应 schema 键都可能适用时，Fastify 用什么优先级？",
    "options": [
      "键的注册顺序",
      "先 'default'，再范围，再精确状态码",
      "范围总是胜过精确状态码",
      "先精确状态码，再范围如 '2xx'，再 'default'"
    ],
    "correctIndex": 3,
    "explanation": "具体性胜出：精确状态码 schema 覆盖范围 schema，范围又覆盖 default。这样团队可广泛塑造常见情况，并对个别状态码特殊处理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "同一路径有两个版本受限 handler：版本 '1.2.0' 与 '1.0.0'。请求发送 Accept-Version: 1.x。选哪个 handler？",
    "options": [
      "满足的最高版本 '1.2.0'",
      "匹配中随机",
      "先注册的（不看版本）",
      "404，因为不支持范围"
    ],
    "correctIndex": 0,
    "explanation": "版本约束匹配来自 Accept-Version 的语义版本范围，优先最佳满足版本。因此 '1.x' 在此落到 1.2.0 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "await fastify.register(plugin) 返回的值等待什么？",
    "options": [
      "首个 HTTP 请求",
      "插件加载完成，因为实例/register 结果在启动序列中是 thenable 的",
      "服务器关闭",
      "什么都不等；register 是同步的"
    ],
    "correctIndex": 1,
    "explanation": "register 返回的实例其 thenable 在排队插件加载完时解析（启动错误时拒绝）。await 它用于在依赖就绪后排定设置代码。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "handler 中 request.routeOptions 和 reply.routeOptions 暴露什么？",
    "options": [
      "请求原始流",
      "仅 schema",
      "当前路由匹配路由的选项对象（url、method、config、schema、handler 元数据）",
      "服务器工厂选项"
    ],
    "correctIndex": 2,
    "explanation": "routeOptions 取代了旧的 context 访问，request 与 reply 都可取。共享 handler 中按此读取单路由配置值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "routing"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "handler 返回的流在发送中途报错。客户端对已在进行中的响应还能改变什么？",
    "options": [
      "Fastify 换上 500 JSON 响应体",
      "状态仍是已发送的那个；流只是中止/报错，头部/状态无法修订",
      "handler 被重跑",
      "追加重定向"
    ],
    "correctIndex": 3,
    "explanation": "块开始流动后状态和头部已提交。中途失败会截断响应体并表现为连接/流错误，因此应在开始流式前验证。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "两次 inject() 调用同一应用实例，第一次改变了已装饰的数组。第二次观察到什么？",
    "options": [
      "改变，因为 inject 复用同一进程内实例和状态",
      "自动新建应用",
      "仅重新注册的路由",
      "因实例只能用一次而报错"
    ],
    "correctIndex": 0,
    "explanation": "inject 在已有实例上进程内分发，既不重启也不克隆状态。共享实例的测试必须考虑跨测试改变，或新建应用。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "encapsulation"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "为什么启动时解析并验证 process.env.PORT，而不是把原始字符串传给 listen()？",
    "options": [
      "listen 实际只接受数字，因此无效 PORT 应以明确的启动错误快速失败，而不是意外绑定",
      "字符串总能工作",
      "PORT 可作路由路径",
      "Fastify 自己读取 PORT"
    ],
    "correctIndex": 1,
    "explanation": "平台以字符串注入 PORT；用 Number() 转换并检查范围能在启动时浮现误配置。listen({ port: 原始字符串 }) 可能产生令人困惑的错误或非预期强制转换。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "params 方面，Fastify 接受哪两种 schema 形状？",
    "options": [
      "仅完整对象 schema",
      "仅 JSON 字符串",
      "完整对象 schema，或直接列出每个参数 schema 的简写映射",
      "仅带 required 的 properties"
    ],
    "correctIndex": 2,
    "explanation": "与 querystring 一样，params 可以是完整 JSON Schema，也可以是顶层列出参数 schema 的简写形式。简写形式仍得到强制转换（如数字 id）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "路由选项把 preHandler 列为函数数组时，它们按什么顺序运行？",
    "options": [
      "逆序",
      "并行",
      "仅第一个运行",
      "按数组顺序顺序运行，在该阶段上下文/全局 preHandlers 之后"
    ],
    "correctIndex": 3,
    "explanation": "路由级 hook 数组在该阶段内按声明顺序运行，遵循封装祖先 hooks。async 时逐个 await。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "onRegister hook 每新插件上下文接收什么？",
    "options": [
      "新封装实例及其 register() 调用的选项",
      "每条路由",
      "仅根实例",
      "HTTP 请求"
    ],
    "correctIndex": 0,
    "explanation": "创建子上下文时触发 onRegister，接收该实例及注册选项。slice-copy 示例用它为每个上下文赋其继承的数组副本。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "encapsulation"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "在子插件作用域内添加的 hook 影响哪些路由？",
    "options": [
      "应用中所有路由",
      "该子作用域及其后代中的路由",
      "到处仅 hook 添加前注册的路由",
      "同级插件路由"
    ],
    "correctIndex": 1,
    "explanation": "addHook 与装饰、schema 一样受封装。祖先 hooks 向下流动，子级的 hooks 不向上或侧向流入同级。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "名称可能已存在时，调用 decorate() 前的安全模式是什么？",
    "options": [
      "在启动时捕获重复错误",
      "先删除旧装饰",
      "无条件装饰两次",
      "用 hasDecorator(name) 守卫，使重入不抛重复装饰错误"
    ],
    "correctIndex": 3,
    "explanation": "同一作用域重复装饰会抛错。检查 hasDecorator（也能看到继承名）能让上下文可能重复工作的插件设置变得幂等。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Fastify({ exposeHeadRoutes: true }) 时，何时自定义 HEAD 路由 handler 优于生成的 GET 孪生？",
    "options": [
      "从不；生成的总是胜出",
      "仅 POST",
      "另一插件在 GET 之后注册时",
      "显式定义 HEAD 路由时，它对 HEAD 请求优先"
    ],
    "correctIndex": 3,
    "explanation": "生成只填补空缺，不覆盖显式 HEAD handler。当其逻辑（如廉价的存在性检查）与 GET 不同时应显式定义 HEAD。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Fastify 自动的“请求完成”日志行上出现哪些字段？",
    "options": [
      "毫秒数 responseTime、reqId 以及带 statusCode 的 res",
      "仅消息",
      "默认请求体和所有请求头",
      "堆栈跟踪"
    ],
    "correctIndex": 0,
    "explanation": "完成行是携带 reqId、res.statusCode 和 responseTime 的结构化 pino 对象。完整 req 序列化默认是 method/url/hostname/version，而非请求体。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "自定义 content-type 解析器抛出普通 Error('cannot parse')。默认错误 handler 下客户端得到什么状态？",
    "options": [
      "自动 400",
      "500，因为抛出的错误无 statusCode，且解析器错误不自动归类为 400",
      "总是 415",
      "204"
    ],
    "correctIndex": 1,
    "explanation": "解析器失败像其他错误一样走错误 handler。要返回客户端错误，应抛出带 statusCode 400 的错误（或 badRequest 等 Fastify 错误工厂）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "响应 schema 属性声明 format: 'email' 且 type 为 string。handler 返回 'not-an-email'。序列化会验证该格式吗？",
    "options": [
      "会，返回 500",
      "会，返回 400",
      "不会：格式影响请求验证；响应序列化对 string 类型原样发送字符串",
      "它把字符串转小写"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify 主要用 format 处理 date-time 等已知序列化，不会按格式语义重新验证发出的字符串。'email' 的强制检查在请求验证处。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "根注册 $id 'shared'。孙级插件路由使用 { $ref: 'shared#' }。会怎样？",
    "options": [
      "启动时 404",
      "孙级看不到祖先",
      "仅根路由能用它",
      "可解析，因为 schema 沿封装树向下继承"
    ],
    "correctIndex": 3,
    "explanation": "共享 schema 向下流动：后代能看到祖先注册及其自身。这就是根注册常用 schema 是通常模式的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "websocket handler 内 socket.readyState === 1（WebSocket.OPEN）意味着什么？",
    "options": [
      "套接字已打开，可发送/接收",
      "套接字正在连接",
      "套接字已关闭",
      "HTTP 升级待定"
    ],
    "correctIndex": 0,
    "explanation": "ws 使用标准 readyState 值：CONNECTING 0、OPEN 1、CLOSING 2、CLOSED 3。发送前检查 OPEN 可避免对关闭中套接字报错。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "执行 const app2 = app.withTypeProvider<Provider>() 后，app2 相对 app 是什么？",
    "options": [
      "相同路由被重新注册",
      "供后续注册使用的、类型不同的实例视图；更早路由不变",
      "新 HTTP 服务器",
      "已关闭的实例"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider 替换返回实例类型上的 TypeProvider 泛型。运行时实例是同一应用，但 TypeScript 只对经新链注册的路由应用提供者。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "typescript",
      "type-providers"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "安装 schema 驱动提供者后，某些路由还能用手写 RouteGenerics 而不用 schema 吗？",
    "options": [
      "不能，提供者禁止泛型",
      "仅 JavaScript",
      "可以：在倾向手写类型之处，每路由仍可用显式泛型",
      "仅 GET 路由"
    ],
    "correctIndex": 2,
    "explanation": "提供者提供默认推断，并不移除显式泛型。支持混用 schema 推断路由与手动泛型定型路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "未启用 trustProxy 的 TLS 终止代理之后，handler 生成绝对 URL 常用什么会坏？",
    "options": [
      "路由停止",
      "响应体验证失败",
      "插件无法加载",
      "req.protocol/hostname 反映内部 http 跳，产生错误 scheme 或错误主机 URL（及可能的重定向循环）"
    ],
    "correctIndex": 3,
    "explanation": "应用看到的是来自代理的明文 HTTP，除非 trustProxy 使其遵循 X-Forwarded-Proto/Host。URL 生成和安全 Cookie 逻辑通常是受害者。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "close() 时，封装的 onClose hooks 按什么顺序运行？",
    "options": [
      "先子上下文，再祖先（插件清理在提供它们的插件完成之前）",
      "先根，再子级",
      "按插件名首字母",
      "随机"
    ],
    "correctIndex": 0,
    "explanation": "拆卸按上下文树回退：叶子插件先清理自己打开的依赖，再父级关闭。该顺序与启动时祖先优先的可用性对应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "preHandler 在验证后修改 request.body。handler 看到什么？",
    "options": [
      "验证自动重跑",
      "已修改的 body，因为验证已在修改前数据上通过且不重复",
      "始终是原 body",
      "序列化错误"
    ],
    "correctIndex": 1,
    "explanation": "验证在 preHandler 之前发生一次。preHandler 中的修改是可信代码的改动，handler 可见，不会再走一遍 schema。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "同一插件函数以不同前缀注册两次。两次注册如何关联？",
    "options": [
      "第二次被忽略",
      "共享一个封装上下文",
      "各得自己封装上下文、独立装饰、各自带前缀的路由",
      "启动因插件重复失败"
    ],
    "correctIndex": 2,
    "explanation": "每次 register() 都创建新子上下文（除非 skip-override）。在 /v1 与 /v2 注册路由插件因此挂载独立副本。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "getDecorator(name) 对仅在祖先作用域装饰的名称返回什么？",
    "options": [
      "undefined；祖先不可见",
      "抛错",
      "仅当前作用域装饰的名称",
      "继承的装饰值，因为查找沿封装链上行"
    ],
    "correctIndex": 3,
    "explanation": "装饰查找沿原型/上下文链向上。子级可读父级装饰，而父级读不到仅子级的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "setErrorHandler 函数接收什么参数？",
    "options": [
      "(error, request, reply)",
      "仅消息字符串",
      "(request, reply)",
      "仅 (error, reply)"
    ],
    "correctIndex": 0,
    "explanation": "handler 收到错误以及当前 request 与 reply，因此可按路由/参数分支、经 request.log 记录、用 reply.code/status 塑造响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "启用日志且 disableRequestLogging 为 false 时，每请求发出哪些自动行？",
    "options": [
      "仅错误",
      "带 responseTime/statusCode 的传入请求行和请求完成行",
      "每 hook 一行",
      "请求体倾泻"
    ],
    "correctIndex": 1,
    "explanation": "默认请求日志发出传入与完成的结构化行。disableRequestLogging 只抑制这些自动行，不抑制显式的 req.log 调用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "inject() 给普通对象载荷且无 Content-Type 头。Fastify 假定什么？",
    "options": [
      "text/plain 字符串",
      "不发送请求体",
      "application/json 且对象被序列化",
      "multipart/form-data"
    ],
    "correctIndex": 2,
    "explanation": "未提供 content type 时 light-my-request 把对象载荷序列化为 JSON 并设 application/json。handler 随后以已解析对象作为 req.body 接收。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "ws handler 中客户端已断开后代码调用 socket.send('x') 且无回调。ws 做什么？",
    "options": [
      "静默永远排队",
      "再次升级连接",
      "返回 Fastify reply",
      "抛错，因为套接字未打开"
    ],
    "correctIndex": 3,
    "explanation": "未提供接收错误的回调时，未打开套接字上的 ws send 会抛错。消息发送代码路径中应用 readyState 守卫或传回调。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "async 插件加载时拒绝且无人捕获 ready()/listen()。失败去哪？",
    "options": [
      "被 await 的启动调用（ready/listen/inject）以该错误拒绝",
      "被记录，启动继续",
      "首条路由返回 500",
      "消失"
    ],
    "correctIndex": 0,
    "explanation": "启动 promise 以插件错误拒绝，因此 await listen()/ready() 会把错误浮现给启动代码。无人处理则按预期启动失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "自定义 serializerCompiler 返回 (data) => JSON.stringify(data)，忽略 schema 参数。什么职责转移到该函数？",
    "options": [
      "它必须自己处理每种载荷形状，因为基于 schema 的选择/剥离不再适用于其路由",
      "无；Fastify 仍剥离字段",
      "仅对错误运行",
      "它禁用路由"
    ],
    "correctIndex": 1,
    "explanation": "覆盖编译器即替换 fast-json-stringify 生成。若函数忽略已编译 schema，Fastify 无法为它白名单或选定响应形状。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "TypeScript 中函数式 Fastify handler 内怎样为 `this` 定型？",
    "options": [
      "在 handler 函数上标注 this: FastifyInstance（箭头函数无法接收它）",
      "this 总是 any",
      "泛型推断自动从 schema 给 this 定型",
      "声明全局 this"
    ],
    "correctIndex": 0,
    "explanation": "函数 handler 运行时绑定到实例；显式的 this 参数标注给该绑定类型。箭头函数忽略绑定，因此不能使用它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "async-handlers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "带 /api 前缀的插件设置发送 { error: 'api missing' } 的自定义 not-found handler。其内部 handler 执行 return reply.callNotFound()。客户端收到什么？",
    "options": [
      "默认根 404 封套",
      "500 错误",
      "空的 204 响应体",
      "作用域内 not-found handler 的 { error: 'api missing' }"
    ],
    "correctIndex": 3,
    "explanation": "callNotFound 调用为当前作用域/前缀解析出的 not-found handler。/api 内是自定义 API handler，而非根默认。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "error-handling"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "hook 设置 reply.header('x-debug', '1')。handler 调用 reply.removeHeader('x-debug').send({ ok: true })。客户端观察到什么？",
    "options": [
      "x-debug: 1 存在",
      "头和响应体都缺失",
      "500",
      "无 x-debug 头，JSON 响应体完好"
    ],
    "correctIndex": 3,
    "explanation": "removeHeader 在 send 前取消响应头。载荷不受影响，因此客户端得到无调试头的响应体。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Fastify({ http2: true }) 服务普通 HTTP/1.1 客户端对正常 GET 路由的请求。会怎样？",
    "options": [
      "因拒绝 HTTP/1.1 而 405",
      "插件必须启用 websocket",
      "强制重定向到 HTTP/2",
      "HTTP/1.1 兼容服务器正常回答请求"
    ],
    "correctIndex": 3,
    "explanation": "Node 的 HTTP/2 兼容 API 在同一服务器上接受 HTTP/1.1 连接（安全 h2 时经 ALPN）。已有 HTTP/1.1 客户端可继续工作。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "trustProxy 限定到代理子网 10.0.0.0/8。直连客户端 203.0.113.9 发送 X-Forwarded-For: 198.51.100.1，handler 返回 req.ip。返回什么？",
    "options": [
      "头中的 198.51.100.1",
      "10.0.0.0 代理地址",
      "undefined",
      "203.0.113.9，因为不受信直连跳的转发头不被遵循"
    ],
    "correctIndex": 3,
    "explanation": "受限 trustProxy 只遵循受信跳的转发头。来自不受信客户端的伪造 X-Forwarded-For 不会替换 req.ip。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "request-reply"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "handler 返回 Readable.from(['ab', 'cd'])。客户端收到什么响应体？",
    "options": [
      "仅 'ab'",
      "JSON 数组 [\"ab\", \"cd\"]",
      "500，因为流需要 reply.send(stream)",
      "拼接的流字节 'abcd'"
    ],
    "correctIndex": 3,
    "explanation": "返回流会把其块作为响应体管道，在此是 'ab' 再 'cd'。流载荷不做 JSON 序列化。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "自定义 setErrorHandler 执行 throw new Error('handler broken')。路由随后抛出普通 Error('route failed')。客户端最终收到什么？",
    "options": [
      "默认错误 handler 回退的 500",
      "自定义 handler 的预期响应体",
      "挂起的连接",
      "200 空响应"
    ],
    "correctIndex": 0,
    "explanation": "自定义错误 handler 自身抛错时 Fastify 升级到默认 handler，产生其标准 500 封套，而不是循环或挂起。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "根设置 decorateRequest('state', {})，hook 执行 request.state.count = (request.state.count ?? 0) + 1 而不替换对象。两次 inject() 调用运行。第二次 handler 看到什么？",
    "options": [
      "state.count 再次 undefined",
      "count 为 2，因为共享默认对象被首请求改变",
      "每次 inject 都重新启动状态",
      "重复装饰错误"
    ],
    "correctIndex": 1,
    "explanation": "{} 默认是同一共享对象，因此改变跨同一实例的请求持续存在。需要隔离时，每请求赋 request.state = {}。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "testing-inject"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "TypeScript 代码：const p: FastifyPluginAsync<Http2Server> = async (i) => { i.get('/', h) }; Fastify().register(p)。h 是普通 handler。会怎样？",
    "options": [
      "因泛型被擦除为 any 而正常运行",
      "套接字自动升级",
      "编译错误：插件期望 HTTP/2 类型的实例，而非默认 HTTP 实例",
      "仅 listen() 失败"
    ],
    "correctIndex": 2,
    "explanation": "插件的实例泛型必须匹配应用的服务器类型。把它注册到默认 HTTP Fastify() 是编译时不匹配，尽管 handler h 本身很普通。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "经 app.withTypeProvider<Provider>() 注册路由 B，再用原始 app 引用以同一 schema 对象注册路由 A。不同之处是什么？",
    "options": [
      "运行时无区别；两路由相同服务",
      "A 得到提供者推断，B 得不到",
      "A 启动失败",
      "A 按旧/默认泛型路径定型，B 用提供者定型，运行时服务相同"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider 影响它返回的类型链。用原始引用添加的路由保留先前类型；运行时行为不受泛型差异影响。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "ws 客户端提供子协议 ['chat', 'v1']，插件 handleProtocols 选 'v1'。客户端连接协商出什么？",
    "options": [
      "子协议 'v1'",
      "'chat'，因为先提供者总是胜出",
      "永远无子协议",
      "无协议头的 HTTP 101"
    ],
    "correctIndex": 0,
    "explanation": "handleProtocols 从客户端提供中决定选中协议。此处返回 'v1'，握手以该子协议完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "await fastify.listen({ path: '/tmp/app.sock' }) 后，启动代码读取 fastify.server.address()。形状是什么？",
    "options": [
      "{ port: 3000, address: '0.0.0.0' }",
      "字符串 '/tmp/app.sock'（IPC 地址），无 port 字段",
      "首请求前为 null",
      "带 family 'ws' 的对象"
    ],
    "correctIndex": 1,
    "explanation": "Unix/IPC 套接字时 Node 的 address() 返回路径字符串。期待 address.port 的代码会得到 undefined，因此基于路径的监听需要单独处理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "测试 inject 一个产生 204 的路由，然后在 try/catch 中对响应调用 res.json()。捕获到什么？",
    "options": [
      "什么都不捕；json() 返回 {}",
      "什么都不捕；json() 返回 null",
      "空载荷引起的 JSON 解析错误",
      "路由 404 错误"
    ],
    "correctIndex": 2,
    "explanation": "204 响应体为空，因此 JSON.parse('') 抛错。空响应测试应断言 statusCode/payload 而不是调用 json()。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "logger: false。handler 执行 req.log.info('x') 并返回 { ok: true }。会怎样？",
    "options": [
      "因 logger 为 false 启动失败",
      "500 响应",
      "stdout 文本行",
      "200 { ok: true }，无日志输出且不崩溃"
    ],
    "correctIndex": 3,
    "explanation": "无操作日志器静默接受调用。handler 代码无需围绕 req.log 使用加环境分支。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "onClose 回调 hook 执行 setTimeout(() => { order.push('cleaned'); done(); }, 20)。代码 await fastify.close() 后 push 'after'。结果顺序是什么？",
    "options": [
      "['cleaned', 'after']",
      "['after', 'cleaned']",
      "仅 ['after']",
      "close 拒绝"
    ],
    "correctIndex": 0,
    "explanation": "close() 等待回调 hooks 调用 done()，因此清理先完成。await close() 之后的代码随后运行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "graceful-shutdown"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "以 parseAs: 'buffer' 注册的解析器收到字节 [0xff, 0x00, 0x41]。handler 返回 { len: req.body.length, first: req.body[0] }。发送什么？",
    "options": [
      "{ len: 0, first: undefined }",
      "{ len: 3, first: 255 }，保留原始字节",
      "{ len: 3, first: '�' } 解码字符串",
      "415"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 解析原样保留任意字节，包括 0x00 和无效 UTF-8 字节。handler 收到长度为 3、首字节 255 的 Buffer。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "GET 路由声明要求 'name' 的 body schema。GET / 请求无响应体到达，handler 返回 { ok: true }。会怎样？",
    "options": [
      "400 响应体应有必填属性 'name'",
      "500",
      "handler 运行并返回 { ok: true }；GET 的 body schema 不应用",
      "启动抛错"
    ],
    "correctIndex": 2,
    "explanation": "对 GET 等无请求体方法的请求体验证被跳过。误置的 body schema 既不解析请求体也不阻挡 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "插件 A（子作用域）addSchema({ $id: 'onlyA', type: 'object' })。同级插件 B 的路由 body 用 { $ref: 'onlyA#' } 且无祖先注册。启动时会怎样？",
    "options": [
      "B 经 A 解析它",
      "默认全局共享",
      "B 的路由被静默跳过验证",
      "Schema 编译失败，因为 onlyA 在 B 的作用域不可见"
    ],
    "correctIndex": 3,
    "explanation": "同级作用域看不到彼此的 schema。在共同祖先注册 onlyA 之前，B 的 $ref 无法解析。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "响应 schema：{ default: { properties: { msg } }, 200: { properties: { id } } }。handler 回复 200 { id: 1, msg: 'a' }。发送什么？",
    "options": [
      "仅 { id: 1 }（精确 200 胜过 default）",
      "default 的 { msg: 'a' }",
      "两个字段",
      "因 default 为空"
    ],
    "correctIndex": 0,
    "explanation": "精确状态码键优先于 default 回退。200 载荷由其具体 schema 白名单过滤为 id。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "两路由共用读取 (req as any).routeOptions.config.label 的 handler，/one 的 config 为 { label: 'one' }，/two 的为 { label: 'two' }。经 inject 的 GET /two 返回什么 label？",
    "options": [
      "'one'",
      "通过 request.routeOptions 得到的匹配路由 config 的 'two'",
      "undefined",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions 是匹配路由的选项，经 request 或 reply 访问都一样。共享 handler 因此回显 /two 路由的 label。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "路由定义 preHandler: [first, second]，各自向数组 push 其名称。全局 preHandler 先 push 'global'。请求观察到什么顺序？",
    "options": [
      "second、first、global",
      "仅 global",
      "['global', 'first', 'second']",
      "并行完成顺序"
    ],
    "correctIndex": 2,
    "explanation": "上下文/全局 preHandlers 在路由级数组之前运行，数组项按所列顺序依次运行。观察到的序列因此是 global、first、second。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "根装饰 data=[]。onRegister hook 每新上下文赋 instance.data = instance.data.slice()。子级向其副本 push 'x'。启动后 root.data 是什么？",
    "options": [
      "['x']",
      "启动失败",
      "push 抛错",
      "[]；每上下文得到自己 slice 的副本"
    ],
    "correctIndex": 3,
    "explanation": "在每个子上下文重新赋 slice 副本会打破共享引用改变。子级的 push 落到其副本，而根数组为空。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "exposeHeadRoutes 为 true（工厂）。还注册了显式 fastify.head('/item', headHandler)，与 GET /item 并存，该 GET handler 在 HEAD 时抛错。HEAD /item 到达。会怎样？",
    "options": [
      "显式 HEAD handler 运行；生成的孪生不覆盖它",
      "GET handler 运行并抛错",
      "404",
      "两个 handler 都运行"
    ],
    "correctIndex": 0,
    "explanation": "显式 HEAD 路由优先于生成的 GET 孪生。生成只在未定义 HEAD handler 处提供。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "启用日志后，测试捕获一次 inject() 请求的日志行。完成行的 responseTime 字段是什么类型？",
    "options": [
      "形如 '3ms' 的字符串",
      "毫秒数",
      "对象 { ms: 3 }",
      "用 inject 时缺失"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 的“请求完成”日志以数字毫秒值携带 responseTime。序列化器可在消费时格式化，但原始字段是数字。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "application/x-bad 自定义解析器抛出无 statusCode 的 new Error('nope')。默认错误 handler 启用。匹配的 POST 到达。客户端得到什么？",
    "options": [
      "自动 400",
      "handler 以空响应体运行",
      "自动 415",
      "经默认错误 handler 的 500"
    ],
    "correctIndex": 3,
    "explanation": "从解析器抛出无状态错误会落入默认错误 handler 为 500。要返回 4xx，需在抛出的错误上附加 statusCode。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "200 响应 schema 声明 email: { type: 'string', format: 'email' }。handler 返回 { email: 'not-an-email' }。发送什么？",
    "options": [
      "500 序列化验证错误",
      "{ email: 'not-an-email' }，因为响应序列化不验证格式语义",
      "给客户端的 400",
      "启动已失败"
    ],
    "correctIndex": 1,
    "explanation": "发出序列化不验证格式地输出字符串。格式检查适用于入站验证，因此无效但仍是字符串的 email 此处放行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "schemas-and-validation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "onRegister hook 向数组 push opts.prefix ?? '(none)'。代码先以 { prefix: '/a' } 注册 pluginA，再无选项注册 pluginB，然后 await ready()。数组里有什么？",
    "options": [
      "注册顺序 ['/a', '(none)']",
      "inject/ready 跳过 onRegister 故为 []",
      "逆序 ['(none)', '/a']",
      "缺 prefix 抛错"
    ],
    "correctIndex": 0,
    "explanation": "onRegister 每封装上下文以该注册选项触发。A 在 B 之前，因此记录 '/a' 随后缺失的前缀。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "plugins"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "插件 A 添加 push 'A' 的 preHandler。同级插件 B 注册无 hook 的路由。请求命中 B 的路由。观察到什么标签？",
    "options": [
      "同级的 ['A']",
      "该阶段 []；A 的 hook 限定在 A 及后代",
      "['A', 'A'] 两次",
      "启动失败"
    ],
    "correctIndex": 1,
    "explanation": "Hooks 不跨同级封装边界。B 的路由永不会收到 A 的 preHandler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "插件用 if (!fastify.hasDecorator('cfg')) fastify.decorate('cfg', { mode: 'x' }) 守卫设置。插件函数在两个子上下文运行。会怎样？",
    "options": [
      "第二上下文抛重复错误",
      "子级看不到 cfg",
      "两上下文最终都以 cfg { mode: 'x' } 可见（守卫避免继承/现有处的重复错误）",
      "启动失败"
    ],
    "correctIndex": 2,
    "explanation": "hasDecorator 能看到继承装饰，因此守卫避免重复装饰已在作用域链存在的名称。每上下文仍可读 cfg。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "params schema 写为简写：params: { id: { type: 'integer' } }。GET /users/42 到达 handler 并返回 { id: req.params.id }。发送什么？",
    "options": [
      "{ id: '42' }",
      "{ id: undefined }",
      "{ id: 'users' }",
      "{ id: 42 }，强制转换后的数字"
    ],
    "correctIndex": 3,
    "explanation": "简写 params schema 的编译与完整 schema 相同，包括 Ajv 强制转换。捕获的 '42' 在 handler 前成为整数 42。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "启用日志。测试捕获 GET /missing?x=1 的自动传入请求行。默认其 req 对象包含哪些字段？",
    "options": [
      "响应体 { x: 1 } 和全部请求头",
      "{ method: 'GET', url: '/missing?x=1', hostname: 'localhost', version: ... } 式请求摘要",
      "仅 statusCode",
      "堆栈跟踪"
    ],
    "correctIndex": 1,
    "explanation": "默认 req 序列化器发出 method、url、hostname、version 及相关摘要字段，不带响应体或完整请求头。这样默认日志精简且更安全。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "自定义解析器抛出 Object.assign(new Error('bad payload'), { statusCode: 400 })。默认错误 handler 下匹配的 POST 到达。客户端收到什么？",
    "options": [
      "500 通用",
      "400，消息 'bad payload'",
      "handler 空响应体运行",
      "强制 415"
    ],
    "correctIndex": 1,
    "explanation": "解析器错误流向错误 handler，后者遵循抛错对象上的 statusCode。附加 400 是解析器产生客户端错误而非 500 的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "error-handling"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "user 的响应 schema 仅含嵌套 profile.properties { name }。handler 返回 { profile: { name: 'Ada', secret: 's' } }。发送什么？",
    "options": [
      "含 secret 的 profile",
      "空 profile",
      "{ profile: { name: 'Ada' } }，嵌套 secret 被剥离",
      "500"
    ],
    "correctIndex": 2,
    "explanation": "Schema 递归应用：嵌套对象 schema 白名单过滤其自身属性。因此 fast-json-stringify 也会丢弃 profile 内部的 secret。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Root addSchema({ $id: 'common', type: 'object', properties: { id: { type: 'string' } } })。孙级路由用 { $ref: 'common#' } 验证其 body。匹配的有效 body 到达。会怎样？",
    "options": [
      "启动失败，缺少 $id",
      "body 跳过验证",
      "500",
      "经继承的根 schema 验证成功，handler 运行"
    ],
    "correctIndex": 3,
    "explanation": "后代作用域继承祖先 schema，因此孙级把 common# 解析到根注册。有效 body 随后通过到 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "ws handler 中：if (socket.readyState === 1) socket.send('x');。套接字已关闭。会怎样？",
    "options": [
      "不发送，被守卫的 send 也不抛错",
      "send 排队等重连",
      "产生 404",
      "进程退出"
    ],
    "correctIndex": 0,
    "explanation": "用 readyState OPEN 守卫可避开 ws 在已关闭发送时的抛错行为。守卫分支在已关闭套接字上只是不发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "声明了 handler(this: FastifyInstance, req, reply) 的函数 handler 读取 this.db，其中 FastifyInstance 已增强 db: Db 且插件装饰了它。TypeScript 说什么、运行什么？",
    "options": [
      "编译错误：this 不能定型",
      "this.db 以 Db 编译，运行时是已装饰的值",
      "this 是请求",
      "Db 是 any 除非强制转换"
    ],
    "correctIndex": 1,
    "explanation": "显式 this 标注加模块增强为装饰访问定型。运行时 Fastify 把函数 handler 绑定到实例，因此 this.db 是插件的装饰。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "安装 schema 驱动提供者后，一条路由用 fastify.get<{ Querystring: { q: string } }>('/manual', handler) 且无路由 schema，handler 读取 req.query.q。会怎样？",
    "options": [
      "启动拒绝混用泛型和提供者",
      "req.query.q 编译错误",
      "q 由显式泛型定型为 string，handler 运行",
      "该路由被跳过"
    ],
    "correctIndex": 2,
    "explanation": "显式 RouteGenerics 与提供者共存可用。该路由的 query 手动定型为 { q: string } 并正常服务。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "HTTPS 终止代理之后（无 trustProxy），handler 返回 { proto: req.protocol }。浏览器请求经代理到达。返回什么？",
    "options": [
      "来自 X-Forwarded-Proto 的 'https'",
      "'wss'",
      "undefined（抛错）",
      "来自代理到应用内部跳的 'http'"
    ],
    "correctIndex": 3,
    "explanation": "没有 trustProxy 时应用看到来自代理的明文 HTTP 跳，因此 protocol 是 http。启用 trustProxy 才是恢复转发 https 值的方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Request/",
    "topics": [
      "deployment",
      "request-reply"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Root 与子插件各注册 push 'root'/'child' 的 onClose。代码 await fastify.close()。观察到什么顺序？",
    "options": [
      "['child', 'root']",
      "['root', 'child']",
      "close 跳过 hooks 故 []",
      "字母序"
    ],
    "correctIndex": 0,
    "explanation": "停机先子后回退封装，因此子清理在父清理前运行。标签因此是 child 后 root。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "body schema enum 仅允许 role 'user'。客户端发送 { role: 'user' }，随后 preHandler 设 request.body.role = 'admin'。handler 返回 req.body.role。发送什么？",
    "options": [
      "'user'（改变被回滚）",
      "'admin'；验证后改变不重验",
      "改变触发 400",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "验证已在客户端的 'user' 上通过。稍后 preHandler 的改变是可信应用代码，以 'admin' 到达 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "schemas-and-validation"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "计数器插件装饰 count = 0（无 fp），其路由运行时在其作用域增 fastify.count。它注册在 /a 与 /b，每路由增后返回其作用域的 count。各首次命中会怎样？",
    "options": [
      "两者经父级改变共享，按命中顺序返回 1 然后 2",
      "启动重复错误",
      "每作用域因每次注册是单独上下文遮蔽该名称，各返回自己的 1",
      "两者返回 undefined"
    ],
    "correctIndex": 2,
    "explanation": "在每封装副本中重新赋值/递增已装饰的基本值会本地遮蔽，而非改变父级基本值。因此每带前缀副本独立计数。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "根装饰 fastify.shared = 'from-root'。子 handler 中代码执行 fastify.getDecorator('shared')。返回什么？",
    "options": [
      "undefined",
      "启动错误",
      "仅子级装饰可解析",
      "经封装链的 'from-root'"
    ],
    "correctIndex": 3,
    "explanation": "getDecorator 沿继承作用域上行，因此子代码读取祖先装饰。反之（父读仅子级名）返回 undefined。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "setErrorHandler((error, req, reply) => reply.code(500).send({ id: req.params.id, failed: true }))。路由 /thing/:id handler 抛错。GET /thing/7 到达。发送什么？",
    "options": [
      "{ id: '7', failed: true } 且 500",
      "{ id: undefined, failed: true }",
      "仅默认封套",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "错误 handler 收到当前请求，包括已匹配参数。因此 handler 可在其自定义 500 载荷中回显 id '7'。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "request-reply"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "inject({ method: 'POST', url: '/len', headers: { 'content-type': 'application/octet-stream' }, payload: Buffer.from([1, 2, 3]) }) 命中返回 { len: req.body.length } 的 handler。发送什么？",
    "options": [
      "415，因为 inject 不能发 Buffer",
      "{ len: 3 }，原始字节作响应体",
      "{ len: 0 }",
      "{ len: 11 }，来自字符串化的 Buffer"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 载荷带 octet-stream 头会以原始字节到达默认 Buffer 处理。因此 handler 看到 3 字节响应体。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "content-type-parsers"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "ws 消息 handler 中代码 try/catch 尝试 socket.send('reply')（客户端已断开）并记录捕获的错误。记录什么？",
    "options": [
      "无；send 静默成功",
      "Fastify 404",
      "send 抛 'WebSocket is not open'，catch 记录它",
      "pong 帧"
    ],
    "correctIndex": 2,
    "explanation": "无回调时 ws 在非打开套接字发送会抛错。因此 try/catch 观察到该错误而非成功发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "async 插件注册加载时抛错。启动代码在 try/catch 中执行 await fastify.ready()。catch 观察到什么？",
    "options": [
      "它从不运行；ready 解析",
      "500 响应对象",
      "首个请求的错误",
      "ready() 拒绝的插件抛错"
    ],
    "correctIndex": 3,
    "explanation": "ready() 以启动失败拒绝，包括 async 插件抛错。启动 catch 块是记录此类失败并转变为进程退出之处。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "响应 schema 只定义 200: { properties: { id } }（无 default）。handler 回复 201 { id: 1, secret: 's' }。发送什么？",
    "options": [
      "{ id: 1, secret: 's' }，因为无 schema 匹配 201，Fastify 回退到普通 JSON 序列化",
      "仅经 200 schema 的 { id: 1 }",
      "500 序列化错误",
      "空响应体"
    ],
    "correctIndex": 0,
    "explanation": "没有匹配的状态 schema（且无 default）时 Fastify 对载荷用 JSON.stringify。仅选中响应 schema 时才应用 schema 白名单。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "preHandler 读取 request.routeOptions.config.audit 并记录。匹配路由的 config 为 { audit: true }，全局 hook 还记录 audit false。该路由请求中 preHandler 看到什么？",
    "options": [
      "来自全局 config 的 false",
      "来自匹配路由 config 对象的 true",
      "undefined，因为 config 仅 reply 可用",
      "500"
    ],
    "correctIndex": 1,
    "explanation": "routeOptions.config 反映匹配路由，经 request 与 reply 都可访问。因此 preHandler 看到本路由的 audit: true。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "process.env.PORT 为 'not-a-number'。启动执行 const port = Number(process.env.PORT); await fastify.listen({ port })。结果是什么？",
    "options": [
      "Fastify 静默回退到 3000",
      "随机在端口 0 监听",
      "启动失败（无效端口 NaN），而非绑定可用端口",
      "从 schema 默认用 3000"
    ],
    "correctIndex": 2,
    "explanation": "Number('not-a-number') 是 NaN，不是有效监听端口，因此启动报错。启动时验证 PORT 能把这转为明确的误配置失败。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Params schema（简写）声明 id integer。GET /users/007 到达，handler 返回 { id: req.params.id }。发送什么？",
    "options": [
      "{ id: '007' }",
      "无前导零的字符串 { id: '7' }",
      "404 模式失败",
      "{ id: 7 } 数字"
    ],
    "correctIndex": 3,
    "explanation": "强制转换在 handler 前把 '007' 解析为整数 7。JSON 序列化随后发出数字 7，丢弃前导零。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "routing"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "ws handler 执行 socket.ping('hb') 并记录每个 'pong' 事件的数据。标准 ws 客户端自动回 pong。记录什么？",
    "options": [
      "pong 载荷中的 'hb'",
      "无；pong 事件不带数据",
      "HTTP 状态码",
      "客户端 IP"
    ],
    "correctIndex": 0,
    "explanation": "ws ping 载荷会在 pong 帧中回显。因此记录 pong 数据会显示服务器发送的 'hb' 心跳载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "如果把完全相同的 method 和 URL 注册两次，例如两个 GET /users handler，会发生什么？",
    "options": [
      "第二个 handler 会静默替换第一个",
      "请求会在两个 handler 之间轮询交替",
      "Fastify 在路由加载时抛出重复路由错误，服务器无法启动",
      "第一个 handler 胜出，第二个被忽略"
    ],
    "correctIndex": 2,
    "explanation": "find-my-way 禁止两个相同的 method+path 组合。ready()/listen() 会以 FST_ERR_DUPLICATED_ROUTE 拒绝，而不是猜测，从而尽早暴露复制粘贴的注册错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "哪个路由声明会被拒绝，因为通配符必须是最后一个片段？",
    "options": [
      "GET /files/*/download",
      "GET /files/*",
      "GET /files/:name",
      "GET /files/:name.:ext"
    ],
    "correctIndex": 0,
    "explanation": "尾部 * 会消耗路径的其余部分，因此后面不能再有任何内容。/files/*/download 在 catch-all 之后放了一个字面片段，这是基数树无法表达的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "查询字符串如何影响 Fastify 的路由匹配？",
    "options": [
      "查询字符串是 URL 键的一部分，必须精确匹配",
      "如果路由没有声明 querystring schema，它会被跳过",
      "查询值可以在同路径路由之间进行选择",
      "只有路径名参与匹配；?a=1 永远不会改变选中的路由"
    ],
    "correctIndex": 3,
    "explanation": "路由仅按路径名匹配。查询参数之后才被解析到 request.query 中，因此 /search?q=a 和 /search?q=b 会命中同一个 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "服务器选项 rewriteUrl 允许你在路由匹配前做什么？",
    "options": [
      "自动重写重定向中的出站 URL",
      "在 find-my-way 匹配前转换原始 URL（例如剥离某个平台前缀）",
      "从 printRoutes() 中隐藏内部路由",
      "匹配后重命名路由参数"
    ],
    "correctIndex": 1,
    "explanation": "rewriteUrl 接收原始 URL 并返回用于匹配的 URL，适用于代理或云平台给所有路径加前缀的场景。它在路由前运行，因此匹配看到的是重写后的值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "同一个路径名可以为 GET 和 POST 注册不同的 handler 吗？",
    "options": [
      "不行，一个路径只能有一个 handler，无论 method 为何",
      "只有在两个 handler 注册在不同插件内时才可以",
      "可以，method 是路由键的一部分，因此 GET /items 和 POST /items 是不同的路由",
      "只能用于 GET 和 HEAD，不能用于 POST"
    ],
    "correctIndex": 2,
    "explanation": "路由按 method 加路径键控。/items 上的不同 method 可以共存，而重复相同的 method 和路径则是 Fastify 拒绝的重复情况。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "为什么文件提供时应谨慎使用 catch-all 通配符，而不是静态文件插件？",
    "options": [
      "通配符 handler 接收原始剩余内容，因此必须手动清理路径穿越序列和编码问题，这与专用静态文件插件不同",
      "通配符无法匹配包含点号的路径",
      "生产模式下禁用通配符匹配",
      "通配符一次只能匹配一个片段"
    ],
    "correctIndex": 0,
    "explanation": "* handler 会得到前缀之后的任何内容，解码后包括 ../ 序列。静态文件插件会处理根目录限制和编码边界情况，而手写的通配符 handler 很容易遗漏这些。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "用 method 数组注册路由，例如 method: ['GET', 'PUT']，实际会创建什么？",
    "options": [
      "一条只匹配列表中第一个 method 的路由",
      "一个错误，因为 method 必须是单个字符串",
      "从第一个 method 到第二个 method 的重定向",
      "一条逻辑路由，每个列出的 method 都注册一份，共享选项和 handler"
    ],
    "correctIndex": 3,
    "explanation": "route() 接受 method 数组，并为每个 method 注册同一声明。它是重复注册的简写，列表中的重复项遵循通常的重复规则。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "在 /users/:id/posts/:postId 中，两个捕获值分别落在哪里？",
    "options": [
      "request.query.id 和 request.query.postId",
      "分别为 request.params.id 和 request.params.postId",
      "request.body.id and request.body.postId",
      "reply.params.id and reply.params.postId"
    ],
    "correctIndex": 1,
    "explanation": "路径中每个命名片段都会按声明名称捕获到 request.params 中，顺序与声明一致，捕获发生在 handler 运行前。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "与普通 :name 相比，热点路由上使用正则约束参数例如 /files/:name(^\\\\d+$) 的主要代价是什么？",
    "options": [
      "带正则约束的参数无法与 schemas 结合",
      "正则参数会被捕获为数字而不是字符串",
      "find-my-way 无法为正则路由建索引，因此匹配会回退到逐个尝试正则，每请求代价更高",
      "存在静态同级路由时，正则路由永远不会被匹配"
    ],
    "correctIndex": 2,
    "explanation": "普通参数可直接在基数树中解析，而正则约束在查找时增加一次测试。在非常热的路径上，这种每请求正则开销会累积起来，这正是文档提醒谨慎的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "对于以默认选项注册的 /hello 路由，下面关于尾随斜杠的说法哪项正确？",
    "options": [
      "只有服务器启用 ignoreTrailingSlash 时，GET /hello/ 才匹配 /hello",
      "GET /hello/ 会自动重定向到 /hello",
      "所有传入 URL 都会先剥离尾随斜杠",
      "两种写法总是匹配同一路由"
    ],
    "correctIndex": 0,
    "explanation": "默认选项下 /hello 和 /hello/ 是不同路径，因此带斜杠的写法会未命中并落到 not-found handler。ignoreTrailingSlash: true 会让路由器把它们视为等价。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "reply.header(name, value) 和 reply.addHeader(name, value) 有什么区别？",
    "options": [
      "header() 追加，而 addHeader() 替换",
      "两者是相同的别名",
      "header() 替换已有响应头值，而 addHeader() 为 Set-Cookie 等多值响应头追加另一个值",
      "addHeader() 仅在任何路由运行前可用"
    ],
    "correctIndex": 2,
    "explanation": "header() 设置当前的单个值，覆盖先前的值。addHeader() 追加，这正是多个 Set-Cookie 响应头能保留而不是互相覆盖的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "reply.getHeaders() 返回什么？",
    "options": [
      "当前设置在 reply 上的响应头的对象快照",
      "仅用 reply.header() 显式设置过的响应头",
      "原始 Node response 对象",
      "代理归一化后的请求头"
    ],
    "correctIndex": 0,
    "explanation": "getHeaders() 暴露在刷新前当前排队在 reply 上的响应头，包括 hooks 添加的。它不包括 Fastify 仅在序列化时添加的响应头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "何时 reply.hasHeader(name) 返回 false，尽管客户端仍会收到该响应头？",
    "options": [
      "调用 send() 之后",
      "响应头由 hook 设置时",
      "响应头仅设置在请求上时",
      "响应头将稍后生成时，例如 send 时计算的 content-length"
    ],
    "correctIndex": 3,
    "explanation": "hasHeader() 只能看到已存储在 reply 上的响应头。Fastify 在 send 时派生的响应头（例如序列化载荷的 content-length）在此前并不存在。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "从未调用 reply.type() 时，reply.send(buffer) 使用什么 Content-Type？",
    "options": [
      "application/json",
      "application/octet-stream，除非你显式设置了类型",
      "text/plain; charset=utf-8",
      "不发送 Content-Type 响应头"
    ],
    "correctIndex": 1,
    "explanation": "Buffer 默认使用 application/octet-stream，因为 Fastify 无法为任意字节推断文本编码。对于 image/png 等类型，请显式调用 reply.type()。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "handler 用 reply.send(obj) 发送普通对象时会自动发生什么？",
    "options": [
      "对象被存储并由客户端转换",
      "Fastify 拒绝对象，要求先用 JSON.stringify",
      "对象被 JSON 序列化，Content-Type 设置为 application/json",
      "对象键成为响应头"
    ],
    "correctIndex": 2,
    "explanation": "普通对象和数组内部按 JSON.stringify 语义序列化，并获得 application/json 的 Content-Type，因此 handler 返回数据即可，无需手写字符串化 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "客户端发送响应头 'X-Custom-Trace: abc'。它在 request.headers 中如何呈现？",
    "options": [
      "因为 Node 会归一化传入响应头名称，所以以小写 request.headers['x-custom-trace'] 呈现",
      "以发送时的原始大小写 'X-Custom-Trace' 呈现",
      "除非 headers schema 声明了它，否则会被丢弃",
      "仅在带原始大小写的 request.raw.headers 中"
    ],
    "correctIndex": 0,
    "explanation": "Node 在 Fastify 看到之前就把传入响应头名称转为小写。因此响应头 schemas 和查找必须使用小写名称，与 request.headers 的键方式一致。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "启用 trustProxy 后，request.ips 比 request.ip 多提供什么信息？",
    "options": [
      "代理解析过的每个 DNS 名称",
      "每一跳的 TLS 证书指纹",
      "代理自身的响应时间",
      "X-Forwarded-For 中转发客户端地址的有序链"
    ],
    "correctIndex": 3,
    "explanation": "request.ip 是受信任的客户端地址，而 request.ips 暴露完整的转发链。该链对审计日志和发现伪造条目很重要。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "在 handler 内，为什么通过 request.log 记录日志能与该请求的访问日志行关联，而 fastify.log 不能？",
    "options": [
      "一个包含已接收所有请求的字符串缓冲区",
      "一个已绑定请求 id/上下文的每请求子 logger，因此 handler 日志能与访问日志关联",
      "原始 stdout 流",
      "与服务器根 logger 相同且未修改的实例"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 为每个请求附加一个携带 reqId 和路由上下文的子 logger。因此通过 request.log 记录日志能把 handler 消息与访问日志行关联起来。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "logging"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "为什么永久迁移时要调用 reply.redirect('/new', 308)，而不是依赖默认状态码？",
    "options": [
      "308 是浏览器唯一会跟随的重定向状态码",
      "重定向无法改变状态码",
      "308 在重定向请求上保留请求 method 和请求体，这与临时默认行为不同",
      "308 会自动把 HTTP 升级为 HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "redirect() 默认为 302。308 是永久且保留 method 的，因此被重定向的 POST 仍是带请求体的 POST，这与历史上的 301/302 行为不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "request.raw 是什么，直接向它写入为什么有问题？",
    "options": [
      "原始 Node IncomingMessage；绕过 reply.send() 会跳过 Fastify 的序列化、hooks 记账和错误处理",
      "已验证并强制转换后的请求对象",
      "为日志记录制作的请求副本",
      "已解析请求体的容器"
    ],
    "correctIndex": 0,
    "explanation": "request.raw 是未经触碰的 Node 请求。当 Fastify 也试图发送时手动结束它会损坏响应或重复发送，因此响应控制应放在 reply 上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "为什么 hook 必须使用 callback（done）风格或 async/await 之一，绝不能两者混用？",
    "options": [
      "异步 hooks 无法读取请求",
      "callback hooks 无法修改 reply",
      "如果 promise 和 callback 同时等待，Fastify 无法判断 hook 何时完成，混用这两种风格是错误",
      "插件代码无法返回 promises"
    ],
    "correctIndex": 2,
    "explanation": "每种 hook 风格都有一个完成信号：callback 或已结算的 promise。同时提供两者会让 Fastify 面对两个相互竞争的信号，因此它拒绝混用风格，而不是冒挂起或双重继续的风险。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "一个 async handler 在第一次 await 前在同步 CPU 循环中耗费 200ms。这段时间其他请求会怎样？",
    "options": [
      "它们等待，因为 Node 在一个线程上运行此代码，循环结束前什么都不会让步",
      "它们会自动在其他线程上被处理",
      "Fastify 会暂停该循环以交错处理请求",
      "该循环会被事件循环拒绝"
    ],
    "correctIndex": 0,
    "explanation": "声明函数为 async 并不会把同步工作并行化。在 await 挂起之前，单线程事件循环被阻塞，每个其他请求都排在 CPU 密集区段后面等待。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "一个 async handler 返回一个可读流，在已发送若干数据块后出错。Fastify 还能改什么？",
    "options": [
      "把状态码改为 500",
      "Content-Type 响应头",
      "用全新的 reply 重启 handler",
      "对已发送的响应什么都改不了；只能记录故障并结束连接"
    ],
    "correctIndex": 3,
    "explanation": "数据块一旦写出，响应头和状态码就已上线路。之后流出错无法改写它们，因此 Fastify 记录故障并终止响应，而不是发送第二个响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "一个 async handler 执行 `await db.query(...)`，然后 `return reply.send({ ok: true })`。为什么这里的额外 return 无害？",
    "options": [
      "async handlers 中禁止 return reply.send()",
      "Reply 是 thenable，Fastify 认出已发送的 reply，而不是再次序列化返回值",
      "这会触发 handler 执行两次",
      "Fastify 总会忽略返回的 reply"
    ],
    "correctIndex": 1,
    "explanation": "由于 reply 已经发送，Fastify 看到 reply.sent，不把解析值当作新的载荷。handler 内的 await 正是延迟发送安全的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "一个 async handler 发送响应后又抛出了错误。客户端观察到什么？",
    "options": [
      "一个替换第一个响应的 500",
      "两个响应拼接在一起",
      "第一个响应不变，因为它已发送；错误走日志处理，而不是作为第二个响应发送",
      "连接挂起直至超时"
    ],
    "correctIndex": 2,
    "explanation": "send() 之后，已提交的响应无法换成错误响应。Fastify 保持第一个 reply 完整，并通过日志/错误 hooks 暴露这个迟到的抛出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "error-handling"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "async 插件函数如何接收它的封装实例？",
    "options": [
      "作为第一个参数，即该作用域的 Fastify 实例",
      "仅通过 this 绑定",
      "通过全局注册表",
      "必须再次调用 fastify() 工厂"
    ],
    "correctIndex": 0,
    "explanation": "插件函数以 (instance, options) 被调用。在箭头函数和 async 函数中 this 是词法作用域或 undefined 而不是该作用域，因此使用参数可靠。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "plugins"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "在 async preHandler hook 中，`return { user }` 起什么作用？",
    "options": [
      "它替换请求体",
      "它把该对象作为响应发送",
      "它把该值存入 request.params",
      "作为载荷什么也不做：hook 继续进入 handler，handler 必须通过请求或 decoration 读取这些数据"
    ],
    "correctIndex": 3,
    "explanation": "只有 handlers 通过返回值产生响应载荷。preHandler 返回数据不会发送它；应通过请求 decoration 或 handler 可读取的变更来传递。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "两个并发 async handlers 共享外层 `let currentUser` 变量，并在 await 前给它赋值。会出现什么 bug？",
    "options": [
      "Fastify 会序列化 handlers，因此不会发生交错",
      "第二个请求可以在其 await 点覆盖 currentUser，于是第一个 handler 恢复后读到错误的用户",
      "在 handlers 外声明的变量会被冻结",
      "async handler 执行只能一次处理一个请求"
    ],
    "correctIndex": 1,
    "explanation": "await 是交错点：请求 A 在 I/O 上等待时，请求 B 运行并修改共享的外层状态。每个请求的数据应放在 request/reply 上，而不是模块级可变变量中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "async handler 如何在客户端断开时停止数据库工作？",
    "options": [
      "调用 reply.close() 取消所有查询",
      "在 reply 上设置较短的 socket 超时",
      "把 request.signal 传给查询/fetch 调用，使请求信号触发时它中止",
      "仅在 finally 块中手动抛 abort 错误"
    ],
    "correctIndex": 2,
    "explanation": "客户端离开时 request.signal 中止。把它转发给支持 AbortSignal 的驱动或 fetch，能让取消传播，而不是为已离开的客户端白费数据库工作。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "为什么要在 async handler 的 finally 块中释放连接？",
    "options": [
      "无论 awaited 工作成功还是抛错 finally 都会运行，因此 Fastify 错误处理接管前清理已完成",
      "finally 块在 handler 函数体之前运行",
      "finally 只在成功时运行",
      "finally 阻止错误到达错误 handler"
    ],
    "correctIndex": 0,
    "explanation": "awaited 的拒绝和成功一样会跳到 finally。在那里释放连接池中的连接可保证两条路径都清理，之后错误仍会传播到 Fastify。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "在请求生命周期中，schema 验证相对于 preHandler hooks 在什么位置运行？",
    "options": [
      "在 handler 之后，作为后置检查",
      "在 onResponse 内，发送之后",
      "解析之后、preHandler hooks 和 handler 之前",
      "仅当 handler 手动调用 validate() 时"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 先解析请求体，再验证 params、querystring、headers 和 body，然后才运行 preHandler 和 handler。因此坏输入永远到达不了应用 hooks。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "请求验证失败时，客户端默认收到什么？",
    "options": [
      "Fastify 错误处理格式化的 400 响应，描述验证失败",
      "带原始 Ajv 错误对象的 500",
      "重定向到 not-found handler",
      "空的 200 响应体"
    ],
    "correctIndex": 0,
    "explanation": "验证失败进入正常的错误路径，statusCode 为 400。默认形状报告 'Bad Request' 并附带一条概括第一个验证问题的消息。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "error-handling"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "一个 headers schema 只声明了 'x-api-key'。请求还带有 host、user-agent 和 accept。默认会发生什么？",
    "options": [
      "验证因未声明的响应头而失败",
      "未声明的响应头从 request.headers 中被剥离",
      "Fastify 拒绝任何不在 schema 中的响应头",
      "请求通过；除非 additionalProperties 为 false，否则允许未声明的响应头"
    ],
    "correctIndex": 3,
    "explanation": "HTTP 请求总是带有路由并不关心的很多响应头，因此 headers schemas 默认允许额外项。仅当真的要禁止它们时才设置 additionalProperties: false。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "一个 body schema 是 { type: 'object', properties: { name: { type: 'string' } } } 且没有 required 列表。一个 POST 发送 {}。会发生什么？",
    "options": [
      "它失败了，因为每个声明的属性都隐式必填",
      "它通过验证，因为 name 未列入 required 时是可选的",
      "它因请求体为空而失败",
      "Fastify 把 name 注入为空字符串"
    ],
    "correctIndex": 1,
    "explanation": "properties 声明形状，required 声明存在性。没有 required 时，缺少某个属性没问题，只有存在但类型错误的属性才会失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "querystring schema 中对 ?sort=price 的 enum 约束（即用 enum ['name', 'price'] 声明 sort）起什么作用？",
    "options": [
      "它在服务端对结果排序",
      "它让 sort 变成可选",
      "它以验证错误拒绝列表集合之外的任何 sort 值",
      "它把 sort 强制转换为第一个 enum 值"
    ],
    "correctIndex": 2,
    "explanation": "enum 把值限制在所列成员内。GET /?sort=date 会在 handler 前验证失败，而 ?sort=price 则继续。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "一个 body 字段声明 format: 'date-time'，客户端发送 'not-a-date'。会发生什么？",
    "options": [
      "验证失败，因为 Fastify 的 Ajv 设置会检查标准字符串格式",
      "format 仅是文档说明，从不检查",
      "该值被强制转换为 Date 对象",
      "该字段被静默丢弃"
    ],
    "correctIndex": 0,
    "explanation": "Fastify 内置格式检查，因此 format 关键字是真正的约束，不是注释。格式错误的 date-time 字符串会像其他任何 schema 违规一样验证失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "何时必须调用 setValidatorCompiler() 才能影响某条路由的验证？",
    "options": [
      "任何时候都可以；已有路由会实时重新编译",
      "只能在 handler 内调用",
      "在 listen() 开始处理之后",
      "路由注册之前，因为 schemas 在注册时就编译成验证器"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 在路由被添加时用当前验证器编译器编译该路由的 schema。之后更换编译器不会追溯性地重新编译已存在的路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "一条路由的 schema 本身是格式错误的 JSON Schema（例如 type: 'nonsense'）。何时暴露出來？",
    "options": [
      "在匹配该路由的第一个请求时",
      "在启动/注册时 Fastify 编译 schema 时，而不是每请求时",
      "永远不会；schemas 被当作注释",
      "仅在生产构建中"
    ],
    "correctIndex": 1,
    "explanation": "Schemas 预先用 Ajv 编译，因此无效 schema 会在 ready() 时快速失败，而不是在第一个请求时爆掉。这让 schema 拼写错误成为部署阻断项，这是期望的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "在 body schema 中 additionalProperties: { type: 'string' } 是什么意思？",
    "options": [
      "额外属性被禁止",
      "额外属性被移除",
      "已声明属性之外的每个属性本身都必须是字符串，从而允许映射式请求体",
      "额外属性可以是任何内容，包括嵌套对象"
    ],
    "correctIndex": 2,
    "explanation": "对象型的 additionalProperties 是给未声明键的 schema：例如字符串值映射。非字符串的额外值随后会验证失败，这与直接禁止额外项的布尔 false 不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "一个大于配置 bodyLimit 的 JSON 请求体到达某条路由（该请求体会满足其 schema）。最先发生什么？",
    "options": [
      "解析器在验证运行前就以 413 Payload Too Large 拒绝它",
      "验证运行并通过，然后请求体被截断",
      "handler 收到部分请求体",
      "Fastify 逐块通过验证流式处理它"
    ],
    "correctIndex": 0,
    "explanation": "大小强制在解析时、schema 验证前发生。超大载荷无论是否符合 schema 都拿到 413，从而保护内存不受无界请求体侵害。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "作用域内没有注册某个 $id 的 schema 时，fastify.getSchema('missing') 返回什么？",
    "options": [
      "一个空对象 {}",
      "它抛出 FST_ERR_MISSING_SCHEMA",
      "undefined",
      "最近添加的 schema"
    ],
    "correctIndex": 2,
    "explanation": "getSchema 是查找，不是验证：未知 id 返回 undefined，调用方可以据此做特性检测。getSchemas() 则返回整个可见注册表。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "一条路由使用 body: { $ref: 'common#' }，但 addSchema('common') 在该路由注册之后才被调用。启动时发生什么？",
    "options": [
      "启动失败，因为路由编译时引用的 schema 未知",
      "Fastify 把编译推迟到第一个请求，那时 schema 已存在",
      "$ref 被当作字面空对象 schema",
      "addSchema 追溯性地修复了该路由"
    ],
    "correctIndex": 0,
    "explanation": "路由 schemas 在注册时编译，并按当时可见的 schemas 解析 $refs。请在引用它们的路由之前注册共享 schemas，否则启动会因未解析的引用失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "共享 schema 能否既被响应 schema 引用，也被请求 schema 引用？",
    "options": [
      "不能，共享 schemas 仅用于请求验证",
      "只能注册两次，每个方向一次",
      "响应 schemas 根本不能包含 $ref",
      "可以：响应中的 { $ref: 'user#' } 为输出的验证和序列化选择相同的形状"
    ],
    "correctIndex": 3,
    "explanation": "响应 schemas 由序列化编译器编译，它以相同方式解析 $refs。因此共享的 user 形状可以同时定义接受的输入和剥离后的输出形状。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "serialization"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "在共享 schema 'order' 内部，一个属性使用 { $ref: 'customer#/definitions/id' }。这要工作必须存在什么？",
    "options": [
      "一条名为 customer 的路由",
      "$id 为 'customer' 且包含 definitions.id 的 schema，并注册在 'order' 可见的作用域中",
      "node_modules 中名为 customer 的包",
      "customer 的 content-type 解析器"
    ],
    "correctIndex": 1,
    "explanation": "嵌套引用像顶层引用一样按 $id 解析。指针 /definitions/id 随后在 customer schema 文档内选中那个子 schema。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "{ $ref: 'common#/properties/email' } 选中了什么？",
    "options": [
      "所有 schemas 中名为 email 的每个属性",
      "在运行时过滤到 email 的整个 'common' schema",
      "注册为 'common' 的 schema 内部 email 属性的子 schema",
      "一个名为 email 的响应头"
    ],
    "correctIndex": 2,
    "explanation": "$id 之后的部分是深入该 schema 文档的 JSON Pointer。/properties/email 只挑出 email 子 schema，供另一个 schema 复用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "一个插件添加了 $id 'pluginOnly'；之后在根实例上注册的路由使用 { $ref: 'pluginOnly#' }。会发生什么？",
    "options": [
      "它失败：封装内的添加内容仅在该插件子树内可见，对父级不可见",
      "它能工作，因为一旦在任何地方添加，所有 schemas 都是全局的",
      "它仅对 GET 路由有效",
      "Fastify 自动把该 schema 复制到根"
    ],
    "correctIndex": 0,
    "explanation": "addSchema 遵守封装：子级继承祖先的 schemas，但祖先永远看不到后代的添加。根路由必须只引用根注册的（或其自身作用域的）schemas。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "同一作用域内两次 addSchema 调用注册了相同的 $id 且内容完全相同。会发生什么？",
    "options": [
      "第二个作为重复被静默忽略",
      "两个都被保留，$ref 变为有歧义",
      "只有第二次调用生效",
      "Fastify 仍抛出重复 schema 错误；$id 唯一性不取决于内容是否不同"
    ],
    "correctIndex": 3,
    "explanation": "注册表按 $id 键控，且 Ajv 禁止在同一注册表中两次添加相同 $id。即使逐字节相同的 schemas 也必须只注册一次并复用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "为什么要只注册一次 'idParams' schema 并让多条路由引用它，而不是复制该形状？",
    "options": [
      "复制的 schemas 反正每条路由都会编译，共享省不了什么",
      "共享注册让不同插件中的路由复用一个定义，无需重复也不会漂移",
      "路由不能声明内联 params schemas",
      "共享会禁用后续路由的验证"
    ],
    "correctIndex": 1,
    "explanation": "通过 $ref 引用的一个已注册定义是单一事实来源：改一次形状，每个引用它的路由都更新，而不是去追踪已分叉的内联副本。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "一个共享 schema 有 definitions: { email: {...} }。路由能直接使用 { $ref: 'email#' } 吗？",
    "options": [
      "能，definitions 按其键自动注册",
      "能，但仅在响应 schemas 中",
      "不能：'email' 是另一个文档内部的子 schema，只能通过 'common#/definitions/email' 这类指针到达",
      "仅当 email 也有自己的 $id 时才可以"
    ],
    "correctIndex": 2,
    "explanation": "definitions 的键不是 $id。它们通过深入所属 schema 的 JSON Pointers 可寻址；如果子 schema 自带 $id 并已注册，也可以独立寻址。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "子插件添加 $id 'childOnly' 后，根实例上的 getSchemas() 返回什么？",
    "options": [
      "仅根上可见的 schemas；子级的添加不在列表中",
      "包括子级在内的所有 schemas",
      "仅插件添加的 schemas",
      "父级和子级的 schemas 都没有"
    ],
    "correctIndex": 0,
    "explanation": "getSchemas() 报告调用作用域可见的注册表。由于封装向上隐藏子级的添加，根列表不包含 'childOnly'。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "一条 200 响应 schema 把 id 声明为 integer，但 handler 返回 { id: 'abc' }。而不是发送被强制转换的值，会发生什么？",
    "options": [
      "字符串被自动强制转换为数字",
      "该属性被丢弃，客户端拿到 {}",
      "fast-json-stringify 序列化失败，Fastify 将其变成 500 错误响应",
      "该请求的 schema 被忽略"
    ],
    "correctIndex": 2,
    "explanation": "编译好的序列化器在写入时检查类型。在声明为 integer 的地方出现字符串会让序列化抛错，Fastify 把它呈现为服务器错误，而不是发出形状无效的 JSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "响应 schema 在 required 中列了 id，但 handler 返回的对象没有 id。结果是什么？",
    "options": [
      "序列化以错误失败，因为编译好的序列化器强制要求 required 属性",
      "id 被序列化为 null",
      "Fastify 用 0 填充 id",
      "该 schema 对这个状态码不再适用"
    ],
    "correctIndex": 0,
    "explanation": "fast-json-stringify 生成的代码在缺少 required 属性时抛错。响应 schemas 是契约：违反契约是服务器 bug（500），不应靠默认值糊过去。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "响应 schema 如何故意保留 properties 中未列出的属性？",
    "options": [
      "无法做到；未列出的属性总是被剥离",
      "从路由上移除该 schema",
      "把路由 config 标记为 passthrough: true",
      "设置 additionalProperties: true，选择退出默认的额外项剥离"
    ],
    "correctIndex": 3,
    "explanation": "默认序列化只输出已声明的属性，这正是密钥不进入响应的原因。additionalProperties: true 是希望完整对象透传时的显式逃生舱。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "一条路由如何用一个用 addSchema 注册的共享 schema 作为其 200 响应形状？",
    "options": [
      "把共享 schema 复制进 handler",
      "用 response: { 200: { $ref: 'user#' } }，由序列化编译器像请求 $ref 一样解析",
      "在 handler 中调用 serialize('user#')",
      "只有请求 schemas 能使用 $ref"
    ],
    "correctIndex": 1,
    "explanation": "响应 schemas 对同一个共享注册表解析 $refs。引用 'user#' 让一个定义同时服务于输入验证和输出整形。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "响应 schemas 只定义了 default（properties { ok }）和 200（properties { id }）。一个 handler 回复 201 { id: 5, ok: true, extra: 1 }。客户端收到什么？",
    "options": [
      "只收到 { id: 5 }，因为 2xx 回退到 200",
      "全部收到，未过滤",
      "只收到 { ok: true }，因为 default schema 适用于没有确切键的状态码",
      "序列化错误，因为 201 没有 schema"
    ],
    "correctIndex": 2,
    "explanation": "默认响应 schema 是任何没有具体条目的状态码的回退。在 201 时适用默认形状，因此只有 ok 留下来。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "默认序列化编译器除 schema 外还收到什么额外信息？",
    "options": [
      "描述序列化上下文的编译器选项，例如这条路由的 HTTP 状态码和内容类型",
      "原始请求头",
      "已认证的用户",
      "仅载荷数据"
    ],
    "correctIndex": 0,
    "explanation": "setSerializerCompiler 风格的函数以 (schema, options) 被调用，其中 options 标识正在编译的状态码/内容类型。这就是按状态码和按媒体类型选取序列化器的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "在响应属性 schema 上添加 example: 'Ada' 对序列化输出有什么影响？",
    "options": [
      "当 handler 返回 undefined 时发送该示例",
      "它改变属性顺序",
      "它使该属性变成必填",
      "对输出没有影响：example 是文档注释，序列化器会忽略"
    ],
    "correctIndex": 3,
    "explanation": "example 这类注释为工具记录形状；fast-json-stringify 只建模 type、properties、required 和格式。改示例永远不会改变发送的字节。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "一个 handler 返回 { b: 1, a: 2 }，schema 按 a、b 的顺序声明 properties。JSON 请求体按什么顺序列出它们？",
    "options": [
      "handler 的插入顺序：b、a",
      "schema 声明顺序：a、b，因为生成的序列化器遍历 schema",
      "路由器按字母顺序",
      "每请求随机"
    ],
    "correctIndex": 1,
    "explanation": "fast-json-stringify 从 schema 生成序列化器，按 schema 顺序输出属性。handler 对象自身的键顺序不控制输出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "启用 exposeHeadRoute 后，自动生成的 HEAD 路由与 GET 路由的响应 schema 是什么关系？",
    "options": [
      "它绕过 schemas 并运行默认序列化器",
      "HEAD 路由不能有 schemas",
      "它复用 GET schema 计算 content-length 等响应头，然后不发送响应体",
      "它应用 404 响应 schema"
    ],
    "correctIndex": 2,
    "explanation": "HEAD 孪生路由共享 GET 声明，因此序列化仍运行，以计算本应发送的响应体大小。Node 随后丢弃响应体字节，留下与 GET 响应相同的响应头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "routing"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "何时必须调用 setSerializerCompiler() 才能影响路由？",
    "options": [
      "路由注册之前，因为序列化器在注册时编译",
      "在每个 handler 的 reply.send 之前调用",
      "listen() 之后，追溯性地",
      "仅在生产模式"
    ],
    "correctIndex": 0,
    "explanation": "与验证一样，序列化在路由被添加时逐条编译。之后安装自定义序列化编译器，先前路由仍留在旧编译器上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "一个 onRequest hook 以 401 拒绝缺少鉴权响应头的请求，而同一请求还带有格式错误的 JSON。哪个错误胜出，为什么？",
    "options": [
      "400，因为解析总是先运行",
      "请求挂起，因为 hook 从未调用 done",
      "401，因为 onRequest 在请求体解析之前运行，所以格式错误的请求体从未被解析",
      "500，因为在 onRequest 中提前回复不合法"
    ],
    "correctIndex": 2,
    "explanation": "onRequest 是第一个 hook，位于解析和验证的上游。在那里发送 401 会在坏 JSON 请求体被触碰前短路生命周期。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "onRoute hook 何时运行，它能改什么？",
    "options": [
      "在路由注册时，它收到路由选项并可在路由编译前修改它们（例如追加一个 hook）",
      "在每个请求上，替换 handler",
      "仅在 close() 时，用于列出路由",
      "仅对验证失败的路由"
    ],
    "correctIndex": 0,
    "explanation": "onRoute 每条路由在注册时触发一次，收到 routeOptions。在那里的修改（添加 hooks、标记 config）被烘焙进已编译的路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "在未在任何地方配置请求/handler 超时的服务器上，onTimeout hook 会怎样？",
    "options": [
      "它在每个请求后作为完成信号触发",
      "当 handler 返回 undefined 时触发",
      "它替换 onResponse",
      "它永不触发，因为没有东西为它武装超时供其观察"
    ],
    "correctIndex": 3,
    "explanation": "onTimeout 纯是反应式的：它报告过期，而不创造过期。没有服务器超时或路由 handlerTimeout，就没有任何事件到达它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "onSend hook 也能看到错误 handler 产生的响应吗？",
    "options": [
      "不能，onSend 只对成功的 handler 载荷运行",
      "能：错误响应走同一发送路径，因此 onSend 也能在错误上盖响应头",
      "仅对 400 验证错误",
      "仅当 handler 抛出字符串时"
    ],
    "correctIndex": 1,
    "explanation": "错误 handler 一旦产生载荷，它就像任何其他响应一样发送，途经 onSend。团队依赖此为错误响应也添加关联响应头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "一个 preHandler 发送提前的 429 回复，handler 从未运行。哪个 hook 对该请求仍可靠地运行？",
    "options": [
      "preSerialization，包裹 handler 载荷",
      "preValidation，在 handler 之后",
      "onResponse，在响应完成后，因此日志/指标 hooks 仍记录该请求",
      "onRoute，每请求"
    ],
    "correctIndex": 2,
    "explanation": "短路跳过了下游请求 hooks 和 handler，但响应完成 hook 仍触发。这就是访问日志应放在 onResponse 而不是 handler 之后的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "MyAuth 在同一实例上用 addHook('preHandler', myAuth) 添加了两次（例如经由两条汇合的插件路径）。它每请求运行几次？",
    "options": [
      "两次；hooks 是一个列表，同一函数注册两次会追加两项",
      "一次；Fastify 会对相同函数去重",
      "零次；重复会相互抵消",
      "仅对第二次 add 之后注册的路由"
    ],
    "correctIndex": 0,
    "explanation": "Hook 存储是有序列表，没有去重。同一函数注册两次合法地运行两次，这也是有意叠加的工作方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "一个 async onReady hook 被拒绝。启动会发生什么？",
    "options": [
      "它被吞掉，因为 onReady 仅供参考",
      "仅发往后来注册路由的请求失败",
      "服务器照样监听并以 warn 级别记录",
      "该拒绝使 ready()/listen() 失败：启动无法成功完成"
    ],
    "correctIndex": 3,
    "explanation": "onReady hooks 在加载期间被 await。拒绝会像插件加载失败一样中止 ready 序列，因此 listen() 拒绝，而不是从半初始化的应用对外服务。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "为什么一条路由的有效超时可以比服务器范围的设置更短？",
    "options": [
      "超时是全局的，不能按路由变化",
      "路由选项覆盖服务器默认值，因此每路由的 handlerTimeout 适用于该路由的 handler",
      "只有 onResponse 能设置超时",
      "Fastify 忽略 1000ms 以下的超时"
    ],
    "correctIndex": 1,
    "explanation": "handlerTimeout 是叠在服务器配置之上的路由选项。慢报告路由可以允许更久，而快速 ping 路由快速超时，两者都由 onTimeout 观察。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "一个全局 preHandler 对有效路由请求调用 reply.code(403).send({ error: 'no' })。该载荷之后还会发生什么？",
    "options": [
      "它被丢弃并被 404 替换",
      "它甚至完全绕过序列化与错误处理",
      "handler 被跳过，但该提前载荷在出去的路上仍途经序列化/onSend",
      "handler 照样运行，可能覆盖它"
    ],
    "correctIndex": 2,
    "explanation": "在 hook 中发送会结束请求生命周期的推进，但载荷仍走正常发送路径，因此序列化与 onSend hooks 适用于该提前回复。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "代码用 Fastify 未定义的名字调用 addHook('whenever', fn) 会发生什么？",
    "options": [
      "Fastify 在注册时抛出无效 hook 错误，而不是静默忽略这个拼写错误",
      "它被存储并在 onClose 之后运行",
      "它默认落到 preHandler",
      "它仅在开发模式运行"
    ],
    "correctIndex": 0,
    "explanation": "hook 名会对照 Fastify 已知的生命周期/应用 hooks 校验，未知名称立即抛错，把拼写错误变成响亮的启动失败，而不是静默失效的 hook。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "浏览器表单向没有额外插件的原版 Fastify 应用 POST Content-Type: application/x-www-form-urlencoded。会发生什么？",
    "options": [
      "Fastify core 自动把它解析成对象",
      "它被当作 JSON 解析",
      "它返回 415 Unsupported Media Type，因为表单 urlencoded 需要 @fastify/formbody 插件",
      "req.body 是原始查询字符串对象"
    ],
    "correctIndex": 2,
    "explanation": "Core 只自带 JSON 和 text/plain 解析器。表单请求体需要注册 @fastify/formbody；没有匹配的解析器时 Fastify 返回 415。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "在没有请求体的 GET handler 中，request.body 是什么？",
    "options": [
      "undefined，因为没有解析器运行",
      "空对象 {}",
      "空字符串 ''",
      "null"
    ],
    "correctIndex": 0,
    "explanation": "只有存在请求体时才解析。无请求体 method 的 handlers 不能假定有对象；除非解析器填充了它，否则 request.body 保持 undefined。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "路由注册之后（但 listen 之前）还能调用 addContentTypeParser 吗？",
    "options": [
      "不能，解析器在第一次路由注册时冻结",
      "只能在插件内部",
      "只能在实例上还没有任何路由之前",
      "可以：解析器查找在每请求时发生，因此延迟注册仍适用于匹配的内容类型"
    ],
    "correctIndex": 3,
    "explanation": "与 schema 编译不同，内容类型解析器在请求到达时解析。因此在定义路由（仍在对外服务前）后注册解析器仍有效。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "一个插件在其封装作用域内为 application/json 注册了自己的解析器。同级插件使用默认 JSON 解析器会怎样？",
    "options": [
      "该覆盖全局替换了解析器",
      "同级仍使用继承的默认解析器；该覆盖仅作用于那个插件子树",
      "根实例失去了它的 JSON 解析器",
      "Fastify 抛错，因为 JSON 已在某处注册过"
    ],
    "correctIndex": 1,
    "explanation": "内容类型解析器像 schemas 和 hooks 一样参与封装。作用域内的覆盖只影响该子树中的路由，从而实现按插件不同的解析变体。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "encapsulation"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "一个 async 自定义解析器返回 { shout: body.toUpperCase() }。什么成为 request.body？",
    "options": [
      "原始字符串，因为解析器不能改变类型",
      "该对象的序列化 JSON 字符串",
      "恰好是返回的值，它成为验证和 handler 使用的 req.body",
      "什么也不成为；返回值被丢弃"
    ],
    "correctIndex": 2,
    "explanation": "解析器解析到的任何值都会赋给 request.body。验证和 handlers 随后使用该值，这就是解析器把奇异格式归一化为普通对象的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "使用 parseAs: 'string' 时，字节如何解码成请求体字符串？",
    "options": [
      "使用 Content-Type 响应头中的字符集，默认为 UTF-8",
      "总是按 latin1",
      "无论响应头如何都按 UTF-16",
      "不解码；仍然传递 Buffer"
    ],
    "correctIndex": 0,
    "explanation": "字符串解析遵循声明的字符集（默认 utf-8）。在该字符集中无效的二进制数据应放在 parseAs: 'buffer' 的解析器中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "客户端以不寻常的大小写发送 Content-Type: Application/JSON（和有效 JSON 请求体）。内置解析器会怎样？",
    "options": [
      "415，因为媒体类型大小写敏感",
      "400 JSON 无效",
      "请求体按 text/plain 解析",
      "它被解析为 JSON；媒体类型匹配对类型大小写不敏感"
    ],
    "correctIndex": 3,
    "explanation": "媒体类型是大小写不敏感的 token，Fastify 的解析器查找会归一化大小写。'Application/JSON' 解析到同一个内置 JSON 解析器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "完全省略 parseAs 时，自定义解析器收到什么？",
    "options": [
      "已解析的 JSON 对象",
      "原始载荷流，供自行消费数据块的流式解析器使用",
      "空字符串",
      "仅 Content-Type 响应头"
    ],
    "correctIndex": 1,
    "explanation": "没有 parseAs 时，Fastify 把传入流交给解析器，而不是缓冲它。流式解析器（大上传、解压）用此避免把整个请求体留在内存中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "一个 POST 以 Content-Type: application/json 发送请求体 '{oops'。内置解析器产出什么？",
    "options": [
      "req.body = { oops: true } 猜解析",
      "415 Unsupported Media Type",
      "JSON 解析器的 400 错误，在验证或 handler 之前",
      "空对象请求体"
    ],
    "correctIndex": 2,
    "explanation": "内置 JSON 解析器运行 JSON.parse 语义，并把语法失败转成 400。格式错误的 JSON 永远到不了 schema 验证，更到不了 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "一个解析器函数如何用单次注册服务多个相关媒体类型？",
    "options": [
      "向 addContentTypeParser 传入内容类型数组，在每个类型下注册同一解析器",
      "无法做到；一次调用恰好注册一个类型",
      "只能通过通配符路由",
      "按每个类型注册一次路由"
    ],
    "correctIndex": 0,
    "explanation": "addContentTypeParser 接受媒体类型字符串或数组，共用一个解析器和选项。这是覆盖 text/csv 和 text/tab-separated-values 一类家族的整洁方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "在 register(plugin, { prefix: '/v1', dbUrl: 'postgres://...' }) 中，每个选项会发生什么？",
    "options": [
      "两者都除 prefix 外被忽略",
      "两者都自动成为 decorations",
      "fastify-plugin 消费 prefix 做路由/封装命名空间，并把其余选项对象传给插件函数",
      "prefix 作为选项传给插件"
    ],
    "correctIndex": 2,
    "explanation": "register 对 prefix 特殊对待：它为插件的路由和上下文加命名空间。插件函数仍收到它的选项对象，从中读取 dbUrl 等自身配置。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "一个 callback 风格插件 (instance, opts, done) 完成了异步工作却忘了调用 done()。启动时发生什么？",
    "options": [
      "启动挂起：avvio 等待缺失的 done 信号，因此 ready()/listen() 永不解析",
      "Fastify 超时后自动调用 done",
      "该插件被静默跳过",
      "对 callback 插件来说 done 是可选的"
    ],
    "correctIndex": 0,
    "explanation": "有了显式 callback 参数，done() 是唯一的完成信号。忘了它会让加载队列永远停滞，这就是为什么首选 async/await 插件（promise 作信号）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "路由插件 B 需要连接器插件 A 的 db decoration。需要什么注册顺序？",
    "options": [
      "任意顺序；avvio 按依赖名重新排序",
      "B 在先，因为路由延迟加载",
      "它们必须合并为一个插件",
      "A 在 B 之前，因为插件按顺序加载，B 加载时读取该 decoration"
    ],
    "correctIndex": 3,
    "explanation": "Avvio 按注册顺序加载插件，因此只有 A 先注册，A 用 fastify-plugin 创建的 decoration 在 B 加载时才存在。依赖声明无法替你重排加载。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "一个 fastify-plugin 包装的插件声明 dependencies: ['db']，但没有名为 db 的插件注册过。会发生什么？",
    "options": [
      "该检查仅是文档说明",
      "加载以缺失依赖错误失败，而不是运行该插件",
      "Fastify 注入一个空的 db decoration",
      "该插件照样加载，db 在第一次请求时解析"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin 元数据由 avvio 强制：声明的依赖必须已加载，否则加载以指出缺失项的依赖错误中止。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "register 上的 prefix 选项对插件内声明的路由起什么作用？",
    "options": [
      "它仅在日志中重命名插件",
      "它必须在每条路由上重复",
      "它被加到该插件封装上下文中每条路由路径之前",
      "它把路由禁用到 ready 为止"
    ],
    "correctIndex": 2,
    "explanation": "prefix 为插件上下文中所有路由加命名空间：prefix /v1 下的插件路由 /users 服务 /v1/users。这是标准的版本控制/组合机制。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "routing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "除 decorations 外，用 fastify-plugin 包装还与父作用域共享什么？",
    "options": [
      "插件内做出的 hooks 等添加不会被封装走；它们在父上下文中生效",
      "只有插件名",
      "什么都不共享；只有 decorate() 调用逃逸",
      "只有路由前缀"
    ],
    "correctIndex": 0,
    "explanation": "fastify-plugin 设置 skip-override，因此插件完全在父上下文中运行。它添加的 hooks 因此影响父级和同级路由，而不只是它自己——这是为横切插件设计的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "fastify.after(cb) 对在 after() 调用前注册的插件保障了 cb 的什么？",
    "options": [
      "cb 在那些插件加载前运行",
      "cb 仅在 listen() 开始后运行",
      "cb 被注册为请求 hook",
      "cb 在先前注册的插件加载完成之后运行（并先收到任何加载错误）"
    ],
    "correctIndex": 3,
    "explanation": "after() 在加载序列中入队一个 callback：cb 运行时，它之前注册的一切都已加载（或出错并作为 cb 的第一个参数传入）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "一个插件在其自身函数内注册子插件。子插件相对于父级完成何时加载？",
    "options": [
      "整个服务器关闭之后",
      "作为加载树的一部分：父级在嵌套注册落定前不完成",
      "永不，嵌套 register 被忽略",
      "仅在第一个请求时"
    ],
    "correctIndex": 1,
    "explanation": "Avvio 构建插件树：插件函数内做出的注册是子级，必须在父级被视为加载完成、ready() 能解析之前落定。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "不用 fastify-plugin 包、手动打破封装的做法要在插件函数上设置什么？",
    "options": [
      "fn.encapsulated = false",
      "一次全局 decorate 调用",
      "fn[Symbol.for('skip-override')] = true，即 avvio 检查的标记",
      "register 中 options.breakEncapsulation = true"
    ],
    "correctIndex": 2,
    "explanation": "fastify-plugin 的做法是给函数打上 Symbol.for('skip-override') = true，让 avvio 在父上下文运行它；手动设置该 symbol 是文档劝阻的等效手动方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "一个 async 插件函数 (instance, opts) 抛错。avvio 如何得知加载失败？",
    "options": [
      "它让加载 promise 被拒绝，使 ready()/listen() 失败",
      "它把该插件重试三次",
      "它替你以通用消息调用 done(new Error())",
      "什么也不发生；async 插件中的抛出被吞掉"
    ],
    "correctIndex": 0,
    "explanation": "对返回 promise 的插件，拒绝就是失败信号：avvio 使加载序列失败，ready()/listen() 以该错误拒绝，除非 after()/ready 回调处理了它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Fastify 中什么会创建一个新的封装上下文？",
    "options": [
      "每一次路由注册",
      "调用 listen()",
      "每次 register() 调用（除非 skip-override），给插件它自己的原型链实例",
      "创建第二个 Fastify 服务器"
    ],
    "correctIndex": 2,
    "explanation": "每个非 fp 插件运行在原型链接到父级的子实例上。在那里添加的 decorations、hooks、schemas 和 parsers 只活在该上下文及其后代中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "一个子插件读取根上定义的 decoration。查找如何工作？",
    "options": [
      "通过实例原型链：子实例继承父上下文",
      "在注册时复制根 decorations",
      "通过按名称的全局注册表查找",
      "除非重新声明该根 decoration，否则失败"
    ],
    "correctIndex": 0,
    "explanation": "封装实例用 Object.create(parent) 创建，因此属性查找向上走祖先链。在子级赋值会遮蔽而不触碰父级。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "一个子作用域在 onRegister hook 中赋值 instance.cache = []（文档中的模式）。这改变了什么？",
    "options": [
      "它删除了父级 decoration",
      "它让 cache 变为全局",
      "它注册了一条路由",
      "它用遮蔽隔离了一个可变数组，使子级内部的 push 不泄漏到父级"
    ],
    "correctIndex": 3,
    "explanation": "在子实例上重新赋值会创建遮蔽继承数组的自有属性。随后 push 进入子级的副本，这就是文档中的 onRegister 隔离模式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "为什么子插件向继承来的数组 decoration 中 push 仍能在根上看到？",
    "options": [
      "因为数组在 register 时被复制",
      "因为子级通过原型链共享同一个数组对象，因此尽管赋值会遮蔽，变更是共享的",
      "因为 push 触发全局事件",
      "实际上不能；push 向上不可见"
    ],
    "correctIndex": 1,
    "explanation": "继承共享对象引用：在有人赋值前 child.items === parent.items。变更（push）在同一个数组可达的任何地方都可见；而赋值会改为遮蔽。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "一个插件在其作用域内用 addHook 添加 hook。它影响哪些路由？",
    "options": [
      "整个应用的所有路由",
      "仅 hook 之前注册的路由",
      "仅该插件及其后代中的路由，从不影响父级或同级路由",
      "仅根路由"
    ],
    "correctIndex": 2,
    "explanation": "Hooks 按封装上下文存储并向下继承。因此插件中添加的 hook 只包裹该子树的路由，父级和同级不受触碰。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "对封装而言，fastify-plugin（fp）和普通插件的实际区别是什么？",
    "options": [
      "普通插件被封装；fp 插件在父上下文运行并与之共享一切",
      "fp 插件加载更快",
      "fp 插件不能注册路由",
      "fp 只适用于 TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "fp 包装设置 skip-override，让 avvio 在父实例运行插件：它的 decorations、hooks 和 parsers 变成全应用可见，而不是限于子上下文。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "在子插件内读取 fastify.someMissingDecoration（任何地方都没 decorate 过）得到什么？",
    "options": [
      "一个有用的 '你是不是想说' 错误",
      "根实例本身",
      "一个新创建的空对象",
      "undefined，像任何缺失属性一样，除非某 getter 抛错"
    ],
    "correctIndex": 3,
    "explanation": "Decorations 是原型链实例上的普通属性。任何地方都没命名的属性读到 undefined；Fastify 不为普通实例读取发明有用的错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "插件何时应故意用 fp 打破封装？",
    "options": [
      "拥有自身路由的路由插件",
      "必须为整个应用 decorate 共享服务/hooks 的小型工具",
      "每个插件都用，作默认",
      "永不；fp 已被弃用"
    ],
    "correctIndex": 1,
    "explanation": "作为全应用基础设施的工具（db 连接池、鉴权 decorators、全局 hooks）属于 fp 插件。路由/功能插件应保持封装，使其状态不能泄漏。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "孙插件读取其祖父（根）添加的 decoration。会发生什么？",
    "options": [
      "它在一层之外不可见",
      "只有根 handler 能读",
      "它经由祖先链解析，因为每个上下文都继承其父级",
      "它要求每一层重新注册"
    ],
    "correctIndex": 2,
    "explanation": "原型继承可传递：孙实例链到子级再到根，因此根 decorations 在任何深度都能解析，除非在更靠近叶子的地方被遮蔽。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "两个同级插件各自用自己的存储 decorate 'cache'。每个同级的 handler 看到什么？",
    "options": [
      "其自身作用域的 cache decoration",
      "第一个同级的 cache",
      "一个合并的 cache",
      "启动时错误"
    ],
    "correctIndex": 0,
    "explanation": "同级有各自继承同一父级的上下文，因此同名的 decorations 可以共存。每个 handler 从自己的作用域链读取该 decoration。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "插件能调用 fastify.decorate('listen', fn) 用自己的助手遮蔽这个名称吗？",
    "options": [
      "能，decorations 总是能遮蔽内置项",
      "只能在根实例上",
      "不能，'listen' 已被 Fastify 自己的 API 占用，因此 decoration 大声失败而不是毁掉实例",
      "仅当值是函数时"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 公共 API 属性已存在于实例上。decorate() 检查已有属性并抛错，而不是让插件覆盖 listen/register/route。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "decorateRequest('attempt', fn) 中 fn 是函数。在 handler 内 request.attempt 是什么？",
    "options": [
      "函数本身，原样存储；Fastify 不会调用 decorated 值",
      "fn 的返回值，每请求调用一次",
      "未赋值则为 undefined",
      "fn 绑定到请求的副本"
    ],
    "correctIndex": 0,
    "explanation": "Decoration 存储给定的确切值。函数 decoration 是 handlers 可自行调用的类方法属性；Fastify 从不每请求自动调用它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "一个基于 getter 的实例 decoration 包装了昂贵的配置构建。getter 何时运行？",
    "options": [
      "一次，在 decorate() 时，结果被缓存",
      "仅在 ready() 期间",
      "永不；getters 被当作普通函数存储",
      "每次属性访问时，因此缓存是 getter 作者的责任"
    ],
    "correctIndex": 3,
    "explanation": "getter decorations 定义访问器，因此每次读取都会重新运行 getter。若构建值昂贵，请在 getter 内自己缓存。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "一个插件在其封装作用域内调用 decorateRequest('tenant', null)。后来根路由 handler 读取 req.tenant。会发生什么？",
    "options": [
      "从一开始就读取到 null",
      "Decoration 活在作用域化的 request 原型上，因此该作用域外的请求没有此属性（undefined）",
      "抛错，因为根上下文从未定义该属性",
      "读取到插件的 tenant 对象"
    ],
    "correctIndex": 1,
    "explanation": "request decorations 像 instance decorations 一样作用域化：它们落到该上下文的 request 原型链上。根上下文的请求根本没有该属性。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "为什么 Symbol 键的 decorations 不出现在 Object.keys(fastify) 中？",
    "options": [
      "Fastify 在 ready() 后删除它们",
      "Object.keys 只列出 listen 后设置的字符串键",
      "按 JavaScript 设计，Symbols 对序列化和枚举隐藏，避免键列表中的冲突",
      "Symbols 需要先有匹配的 getDecorator 调用"
    ],
    "correctIndex": 2,
    "explanation": "Object.keys 只返回自有可枚举字符串键。Symbol decorations 仍是通过同一 symbol 可达的真实属性，这就是库用它们做防撞命名空间的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "代码在 listen() 解析后 decorate fastify.metrics，期望已加载的插件开始使用它。哪里出问题？",
    "options": [
      "已加载插件在加载时捕获了实例形状，不会自发重新读取它们从未引用的 decoration；仅每请求读取它的代码能看到",
      "没问题；延迟 decoration 追溯更新已加载插件",
      "listen 后 decorate 总是抛错",
      "该上下文被冻结且 decorate 抛出 FST_ERR_DEC_ALREADY_PRESENT"
    ],
    "correctIndex": 0,
    "explanation": "插件在加载时和 handlers 运行时读取 decorations。之后添加 decoration 只帮助未来的每请求读取，对已闭包旧形状的插件代码没有帮助。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "在根注册 decorateReply('fail', fn)，自定义错误 handler 想用 reply.fail()。那里可用吗？",
    "options": [
      "不可用，错误一旦发生 reply decorations 就消失",
      "仅当 fail 也 decorate 在 request 上时可用",
      "仅对 4xx 错误可用",
      "可用；根 reply decorations 存在于每个 reply 上，包括被错误 handlers 处理的那些"
    ],
    "correctIndex": 3,
    "explanation": "根 reply decorations 坐在共享的 reply 原型上，因此任何 reply 对象——handler、hook 或错误 handler——都携带它们。错误 handlers 常用这类助手。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "decorateReply('meta', { trace: true })（普通对象，非函数）。reply.meta 给 handler 什么？",
    "options": [
      "一个发送 meta 的函数",
      "每个 reply 上相同的对象值，共享除非 handlers 重新赋值 reply.meta",
      "undefined，因为 reply decorations 必须是函数",
      "每请求一份新副本"
    ],
    "correctIndex": 1,
    "explanation": "reply decorations 不必是函数；任何值都挂到 reply 原型上。因此可变对象默认值在 handlers 赋值自己的之前跨 replies 共享。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "fastify.decorate('util', function () { return this.label })，之后 const u = fastify.util; u()。在严格模式模块代码中，util 内的 this 是什么？",
    "options": [
      "fastify 实例，decoration 时自动绑定",
      "插件作用域",
      "undefined，因为提取方法会按普通 JavaScript 规则丢弃接收者绑定",
      "当前请求"
    ],
    "correctIndex": 2,
    "explanation": "Decorate 把函数未绑定地存储。以 fastify.util() 调用时 this 是实例，但脱离调用会丢失它——这是 Fastify 不覆盖的标准 JS 方法语义。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "另一个 fp 插件可能已添加 'cfg' 时，插件在 decorate('cfg', ...) 前应做什么？",
    "options": [
      "先检查 hasDecorator('cfg')，然后复用或故意失败，因为同一作用域的重复 decoration 会抛错",
      "为保险调两次 decorate",
      "用 try/catch 包裹并忽略所有错误",
      "总是把名字改成 'cfg2'"
    ],
    "correctIndex": 0,
    "explanation": "同作用域重复 decoration 是错误，因此合作型插件用 hasDecorator 防护。复用或抛错是有意的契约，而不是启动时才发现的意外。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "factory 选项 keepAliveTimeout 控制什么？",
    "options": [
      "handler 执行超时",
      "JSON 请求体大小限制",
      "服务器关闭空闲 keep-alive socket 之前保持它打开多久",
      "日志缓冲多久"
    ],
    "correctIndex": 2,
    "explanation": "keepAliveTimeout 传给底层 Node 服务器：空闲的 keep-alive 连接在这么多毫秒后关闭，释放客户端不再使用的 sockets。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Fastify server factory 选项 connectionTimeout 起什么作用？",
    "options": [
      "它为尚未发送完整请求就的连接设置 socket 不活跃超时",
      "它限制重定向",
      "它设置数据库连接池超时",
      "它是保留的，会被忽略"
    ],
    "correctIndex": 0,
    "explanation": "connectionTimeout 向 Node 服务器转发超时，因此从不完成发送 headers/请求的停滞 sockets 会被回收，而不是累积。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "fastify.initialConfig 是什么？",
    "options": [
      "一份可实时变更的 options 可写副本",
      "仅 logger 选项",
      "目前已注册的路由",
      "实例创建时的冻结、已解析配置"
    ],
    "correctIndex": 3,
    "explanation": "initialConfig 是 Fastify 对应用默认值后有效 factory 选项的快照。它是实例构建方式的只读证据，适合诊断端点。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "requestIdHeader factory 选项命名什么？",
    "options": [
      "Fastify 会剥离的一个响应头",
      "一个响应头，其值当存在于传入请求时 Fastify 复用为请求 id，而不是生成一个新的",
      "携带客户端 IP 的响应头",
      "仅 inject() 使用"
    ],
    "correctIndex": 1,
    "explanation": "设置 requestIdHeader（例如 'x-request-id'）后，传入的同名响应头成为 request.id 并进入日志。响应头缺失时 genReqId 仍负责生成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "logger 可以是 true、false 或选项对象。对象形式做什么？",
    "options": [
      "它存储配置供稍后使用",
      "它仅必须是 pino 实例",
      "把 pino 选项（level、transport、serializers…）传给 Fastify 创建的 logger",
      "它照样禁用日志"
    ],
    "correctIndex": 2,
    "explanation": "logger: { level: 'debug', transport: ... } 在 Fastify 构造 logger 时转发给 pino。true 表示默认，false 表示空操作 logger，对象表示你的 pino 配置。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "应用为什么传 serverFactory 而不是 https 选项？",
    "options": [
      "serverFactory 让你提供预建的 Node http/https/http2 服务器（自定义 agents、共享 sockets）供 Fastify 使用",
      "否则 https 无法配合 Fastify",
      "serverFactory 禁用路由",
      "它仅用于测试"
    ],
    "correctIndex": 0,
    "explanation": "serverFactory 是自持监听 socket 的逃生舱——例如让一个服务器在 Fastify 和另一框架间共享，或应用自定义服务器设置。Fastify 随后在你的服务器上 decorate 请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "trustProxy 也可以是数字。trustProxy: 2 是什么意思？",
    "options": [
      "总共允许两个代理",
      "信任端口 2 上的代理",
      "每秒采样一次转发响应头",
      "从 X-Forwarded-For 解析客户端地址时，信任离得最近的两个代理跳"
    ],
    "correctIndex": 3,
    "explanation": "数字 trustProxy 信任离服务器最近的那么多跳，从右侧走 X-Forwarded-For。对负载均衡后面已知深度的代理链，这是精确选项。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "一条路由需要 10MB 上传，而服务器默认 bodyLimit 是 1MB。作用域化的修复是什么？",
    "options": [
      "为每条路由全局提高 bodyLimit",
      "在该路由选项上设置 bodyLimit: 10MB (10485760)，只在那里覆盖 factory 默认",
      "禁用该路由的验证",
      "用流调用 reply.send"
    ],
    "correctIndex": 1,
    "explanation": "bodyLimit 既是 factory 选项也是路由选项，路由优先。作用域化提高把内存暴露限于需要它的那一个端点。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "content-type-parsers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "同时给 Fastify() 传 https 选项和 http2: true 会发生什么？",
    "options": [
      "Fastify 忽略 https 并提供明文 h2c",
      "它抛错，因为 http2 和 https 互斥",
      "它拒绝没有 TLS 的明文 HTTP/2，并用你的证书选项提供安全 HTTP/2",
      "它启动两个服务器"
    ],
    "correctIndex": 2,
    "explanation": "http2: true 与 https 选项一起创建由那些凭据担保的 HTTP/2 服务器（h2）。明文 HTTP 客户端不能用那个 socket，这与无 TLS 的 http2 变体 h2c 不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "给 close() 传 forceCloseConnections: 'idle' 做什么？",
    "options": [
      "关闭空闲 keep-alive 连接，使 close() 不被它们拖住，而在途请求完成",
      "立刻杀死所有 sockets，包括活跃请求",
      "强制断开数据库",
      "仅影响 inject()"
    ],
    "correctIndex": 0,
    "explanation": "没有它，close() 可能卡在空闲 keep-alive sockets 上。'idle' 形式主动结束这些空闲连接，同时让正在处理的请求完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "graceful-shutdown"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "一个 onReady 应用 hook 在启动时抛错。既然没有请求，该错误去哪里？",
    "options": [
      "到默认 HTTP 错误 handler 成为 500 响应",
      "到某条路由的 errorHandler",
      "它使 ready()/listen() 失败，因为应用 hook 错误是启动失败，不是请求错误",
      "它被转成 404"
    ],
    "correctIndex": 2,
    "explanation": "onReady 之类的应用 hooks 在任何请求/reply 周期之外运行。它们的失败中止加载，而不是产生 HTTP 响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "一个 handler 抛错，错误上附带 statusCode: 200。默认错误 handler 发送什么状态？",
    "options": [
      "500，因为只认错误范围状态码（4xx/5xx）；其他一律回退 500",
      "200，字面上采纳 statusCode",
      "201，下一个成功码",
      "400，验证默认"
    ],
    "correctIndex": 0,
    "explanation": "Fastify 只信任错误范围内的 statusCode。无意义的 200 被丢弃改为 500，确保失败永不发出成功码。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "路由级 errorHandler 会捕获同一前缀上未匹配路径的框架 404 吗？",
    "options": [
      "会，所有错误包括路由未命中",
      "仅当路由抛错时",
      "仅对 POST",
      "不会，未匹配路由去 not-found handler，它与路由 error handlers 是不同路径"
    ],
    "correctIndex": 3,
    "explanation": "路由 error handlers 包裹该路由的 hooks 和 handler。不匹配任何路由的请求从不进入它们；它们由 setNotFoundHandler 回答。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "自定义 not-found handler 自身抛错。接下来发生什么？",
    "options": [
      "Fastify 循环回 not-found handler",
      "新错误像其他生命周期错误一样去适用的错误 handler",
      "连接被静默丢弃",
      "原始 404 响应体不变发送"
    ],
    "correctIndex": 1,
    "explanation": "not-found handler 抛出的错误进入正常错误处理。作用域错误 handler（或默认的）随后格式化该失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "一个错误对象携带 headers: { 'www-authenticate': 'Bearer' }。默认错误 handler 如何处理它们？",
    "options": [
      "完全忽略自定义错误属性",
      "把它们变成请求头",
      "把 error.headers 连同错误响应体一起复制到响应上",
      "把它们作为响应体发送"
    ],
    "correctIndex": 2,
    "explanation": "默认错误 handler 在发送 JSON 错误前把 error.headers 应用到 reply。这就是 401 错误能携带 WWW-Authenticate 挑战的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "async handler 被 await 的数据库调用以 statusCode 503 错误拒绝。这与同步抛错有何不同？",
    "options": [
      "没有不同：拒绝和抛错都进入相同错误处理路径",
      "拒绝会让请求挂起",
      "只有同步抛错到达错误 handlers",
      "拒绝总是变成 400"
    ],
    "correctIndex": 0,
    "explanation": "Async/await 在这里统一了两者：被拒绝的 promise 像抛出的错误一样交付 Fastify。handlers 可互换地用两种风格。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "自定义错误 handler 收到它想用默认格式化处理的验证错误时应该做什么？",
    "options": [
      "抛一个通用 Error",
      "先剥掉 error.validation",
      "把错误对象当作普通载荷返回",
      "用 reply.send(error) 重新发送原错误，让默认格式化生效"
    ],
    "correctIndex": 3,
    "explanation": "reply.send(error) 把错误交回 Fastify 默认错误序列化，保留验证详情等字段。这是文档给出的脱离自定义处理的逃生舱。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "setNotFoundHandler 在 handler 前接受选项对象。那里的 preHandler 选项是干什么的？",
    "options": [
      "它替换 handler",
      "它在 not-found handler 前运行，使鉴权/日志等全局 hooks 也覆盖该作用域的未匹配路由",
      "它验证 404 响应体",
      "它仅对 HEAD 有效"
    ],
    "correctIndex": 1,
    "explanation": "未匹配路由否则会绕过路由 hooks。setNotFoundHandler({ preHandler, handler }) 让作用域 hooks 也对 404 运行，保持日志/鉴权一致。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "存在两个作用域错误 handlers（根和插件）。一条插件路由抛错。哪个格式化错误？",
    "options": [
      "总是根 handler",
      "两者按顺序运行",
      "最近外层作用域的 handler：插件的，因为错误处理遵循封装",
      "默认 handler"
    ],
    "correctIndex": 2,
    "explanation": "错误 handlers 像其他封装状态一样级联。最近有 setErrorHandler 的作用域胜出，因此插件可以为其子树本地化错误形状。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "一个 async 自定义 setErrorHandler 在回复前 await 一次查找。支持吗？",
    "options": [
      "支持；错误 handlers 可以是发送后才解析的 async 函数，像其他 handlers 一样",
      "不支持，错误 handlers 必须同步",
      "仅当它还调用 done 时",
      "仅对 5xx 错误"
    ],
    "correctIndex": 0,
    "explanation": "错误 handlers 收到 (error, request, reply) 且可以是 async。Fastify 像等 handlers 一样等它们，因此发送前的富化查找受支持。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "默认（非 pretty）pino logger 下，Fastify 每行日志是什么格式？",
    "options": [
      "带级别前缀的自由文本",
      "XML 记录",
      "每行一个 JSON 对象，可被日志处理器解析",
      "仅写入 Fastify 轮转的文件"
    ],
    "correctIndex": 2,
    "explanation": "Pino 输出 NDJSON：每行一个自包含 JSON 对象。这种格式是故意设计的，流水线无需正则抓取即可解析、过滤和索引字段。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "在启动时（不在任何请求内），如何获得带永久上下文的 logger？",
    "options": [
      "fastify.log.child({ component: 'workers' })，服务器 logger 的 pino 子级",
      "request.log.channel()",
      "reply.log.bind()",
      "logger.context('workers')"
    ],
    "correctIndex": 0,
    "explanation": "fastify.log 是服务器 logger；child() 为后台/启动代码派生带额外绑定的 loggers。请求 handlers 改用每请求的 request.log。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "配置了 logger: { level: 'warn' }。一个 handler 调用 req.log.info('boot details')。会出现什么？",
    "options": [
      "info 行出现，因为 handlers 绕过级别",
      "日志调用处抛错",
      "仅在 pretty 模式出现",
      "该调用什么也不出现；info 低于 warn 阈值，被过滤掉"
    ],
    "correctIndex": 3,
    "explanation": "级别在输出时过滤：低于配置级别的调用在写入前被 pino 丢弃。warn 保留 warn/error/fatal 并丢弃 info/debug/trace。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "谁负责把 Fastify 日志输出轮转或发往文件/聚合器？",
    "options": [
      "Fastify 通过内置轮转子命令",
      "应用/运维方：Fastify 写流，轮转/发送是平台的责任",
      "无人；stdout 关闭后日志就蒸发",
      "pino-pretty 自动完成"
    ],
    "correctIndex": 1,
    "explanation": "Fastify/pino 只把行写入配置的流（默认 stdout）。文件轮转、保留和发送属于部署平台或外部代理。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "记录 { err } 时，pino 的默认 'err' 序列化器在错误日志行上放什么？",
    "options": [
      "仅 err.message",
      "不可序列化的原始 Error 对象",
      "错误的 type、message 和 stack 字段",
      "什么都不放；err 默认被脱敏"
    ],
    "correctIndex": 2,
    "explanation": "Pino 的标准 err 序列化器把 Error 展开为 { type, message, stack }，这就是 req.log.error({ err }, 'failed') 给出结构化、可搜索故障细节的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "补全关联链：上游服务发送 x-request-id 'abc'，应用设置 requestIdHeader: 'x-request-id' 且不动 genReqId。Fastify 日志携带什么 id？",
    "options": [
      "'abc'，从传入响应头采纳",
      "一个新生成的数字 id",
      "undefined",
      "'abc' 仅出现在传入日志行中"
    ],
    "correctIndex": 0,
    "explanation": "requestIdHeader 让 Fastify 把传入 id（存在时）采纳为 request.id，该 id 绑定进该请求每行子 logger 日志，端到端可追踪。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "一个 handler 需要它发出的所有日志上有一个一次性结构化字段，又不想改每个调用。pino 原生方式是什么？",
    "options": [
      "reply.header('log-tenant', t)",
      "fastify.setLogField",
      "写入 process.env.LOG_TENANT",
      "req.log.child({ tenant: t }).info(...) 记录该 handler 的日志，从请求 logger 派生"
    ],
    "correctIndex": 3,
    "explanation": "request.log 本身就是 pino 子级；child() 给派生 logger 增加绑定。在 handler 周围传递那个子级，会把 tenant（或类似字段）盖到它发出的每行上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "启用了 logger，但某条路由设置 logLevel: 'silent'。该路由请求的自动日志还会有什么？",
    "options": [
      "什么都有，hooks 覆盖路由级别",
      "自动的 incoming/completed 行和 handler 日志一起被抑制，因为请求 logger 继承了 silent 级别",
      "只有错误",
      "只有 completed 行"
    ],
    "correctIndex": 1,
    "explanation": "每请求子 logger 以路由的 logLevel 创建，因此自动行和 req.log 调用共用它。silent 把该路由完全静默。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "传入一个缺少 child() 的裸 console.log 风格 loggerInstance 有什么不对？",
    "options": [
      "没问题；Fastify 只调用 .info",
      "Fastify 会自动包装它",
      "Fastify 需要 pino 形状的 logger（级别加 child()）来构建每请求 loggers；不完整的实例会毁掉请求日志",
      "它仅在生产中失败"
    ],
    "correctIndex": 2,
    "explanation": "Fastify 通过 logger.child(...) 派生每请求 loggers，因此自定义 loggerInstance 必须实现 pino 接口面（级别方法和 child）。裸 console 形状的对象在请求流动时就会失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "仅测试用的 pretty 传输与生产 JSON：生产环境 pretty 打印增加什么运维风险？",
    "options": [
      "Pretty 输出破坏结构化解析/索引，并在规模下每行付出 CPU 格式化成本",
      "没有风险；纯粹是外观",
      "Pretty 模式不能输出错误",
      "生产环境 Fastify 拒绝用 transport 启动"
    ],
    "correctIndex": 0,
    "explanation": "Pretty 打印花 CPU 重排日志行，并破坏日志流水线解析的一行一个 JSON 对象契约。仅本地开发用；生产发原生 NDJSON。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "inject() 测试如何控制 handler 经 request.ip 看到的客户端 IP？",
    "options": [
      "无法控制；IP 总是 127.0.0.1",
      "只有真实 listen() socket 才行",
      "通过 inject 选项 remoteAddress，它被 light-my-request 用作模拟 socket 地址",
      "通过设置 Host 响应头"
    ],
    "correctIndex": 2,
    "explanation": "inject 选项含 remoteAddress，它成为假 socket 的远程地址。基于 IP 的逻辑（trustProxy、白名单）测试用它，而不是打开真实连接。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "app.close() 已运行 onClose hooks 关掉数据库连接池之后调用 inject()。一个 handler 随后查询那个池。测试观察到什么？",
    "options": [
      "路由仍分派，但 handler 在真正已关闭的池上失败；inject 不会复活已关闭资源",
      "inject 正常工作，因为测试中 close 被忽略",
      "路由器的 400",
      "应用静默重开"
    ],
    "correctIndex": 0,
    "explanation": "inject 绕过的是监听，不是应用状态。生命周期 hooks 关闭的资源保持关闭，因此测试必须在 close() 前 inject，或重开 handlers 需要的东西。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "与真实网络客户端相比，inject() 没有演练什么？",
    "options": [
      "路由与验证",
      "Hooks",
      "错误 handlers",
      "真实的 TCP/TLS/HTTP 帧格式与 socket 行为，它们留在模拟请求之外"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request 在进程内伪造请求/响应对。协议级行为——TLS 协商、HTTP/2 framing、真实 socket 错误——仍需要监听服务器和真实客户端才能测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "一个测试需要验证主机约束路由。它在 inject() 下如何设置 Host？",
    "options": [
      "无法；主机路由需要 DNS",
      "inject({ url, headers: { host: 'api.example.com' } })",
      "通过 querystring 选项",
      "先调用 listen(0)"
    ],
    "correctIndex": 1,
    "explanation": "Host 从请求头到达路由器，inject 允许测试设置任意响应头。因此主机约束路由无需 sockets 或 DNS 就能测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "routing"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "在 inject() 测试中，响应对象在 HTTP 层为断言暴露什么？",
    "options": [
      "仅已解析的响应体",
      "原始 socket",
      "statusCode、headers、payload/body，以及 .json()、.cookies() 等检查模拟响应的助手",
      "request.signal"
    ],
    "correctIndex": 2,
    "explanation": "inject 响应镜像真实 HTTP 响应的可观察面：状态码、响应头和带 json() 解析的响应体文本。断言针对客户端所见的同一契约。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "为什么纯 inject() 测试套件能通过，而生产 listen() 却因 onListen hook 失败？",
    "options": [
      "onListen 在 inject 下从不运行（没有监听 socket），所以它的错误在真实 listen 前隐藏",
      "inject 运行两次 onListen",
      "生产中 listen 失败被吞掉",
      "测试用 --production 运行"
    ],
    "correctIndex": 0,
    "explanation": "inject 隐含触发 ready() 但从不绑定端口，因此 onListen 在测试中休眠。必须对 listen 错误大声失败的代码至少需要一次真实 listen() 冒烟测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "在 inject url 里嵌入 '?page=2' 与传 querystring: { page: 2 } 有什么区别？",
    "options": [
      "选项形式绕过了 querystring 解析器",
      "url 形式被 inject 拒绝",
      "只有选项形式支持数组",
      "没有可观察的区别：两者最终都成为 handler 的同一已解析查询"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request 在分派前把选项合并进 URL。两种写法到达 request.query 的方式相同，因此测试用哪种读起来顺手即可。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "一个测试在同一应用实例上用 Promise.all 并行两次调用 await app.inject(...)。两个模拟请求之间共享什么？",
    "options": [
      "每次 inject 得到全新的 app",
      "Decorations、插件和任何可变应用状态共享；只有 request/reply 对象是每次调用专属",
      "什么都不共享，inject 克隆实例",
      "载荷对象被合并"
    ],
    "correctIndex": 1,
    "explanation": "inject 在同一实例上并发分派。每请求对象保持分离，但 decorated 状态（计数器、缓存）是共同的——正是像并发真实请求一样。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "测试如何断言某条路由在 inject() 下发送了特定响应头？",
    "options": [
      "通过 request 对象",
      "inject 不暴露响应头",
      "res.headers['x-custom']",
      "仅 res.raw.headers"
    ],
    "correctIndex": 2,
    "explanation": "inject 响应把小写响应头暴露为普通对象，因此 res.headers['x-custom'] 是断言点——与读取真实客户端响应的响应头是同一种形状。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "基于 inject() 的测试文件中最安全的 teardown 顺序是什么？",
    "options": [
      "断言完成后在 afterAll/afterEach 中调用 app.close()，使 onClose 清理确定性运行",
      "先生成测试，仅在进程退出时关闭",
      "永不关闭；inject 永远不需要 teardown",
      "在第一次 inject 之前 close()"
    ],
    "correctIndex": 0,
    "explanation": "inject 不需要监听 socket，但插件可能持有 timers、连接池或文件。在 teardown 中确定性 close() 会运行 onClose handlers，并防止测试运行器跨文件泄漏。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "@fastify/websocket 插件选项 wildcard: true 启用什么？",
    "options": [
      "自动重连",
      "二进制帧",
      "在通配符路由如 /* 上处理 WebSocket",
      "客户端证书"
    ],
    "correctIndex": 2,
    "explanation": "启用 wildcard 后，以 * 结尾的路由也可以是 websocket 端点，因此一条 catch-all 路由可以升级任何匹配路径。没有它，通配符路由仍是普通 HTTP 路由。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "@fastify/websocket 在 fastify.close() 时经其 preClose 插件选项终止客户端 sockets 之前，什么运行？",
    "options": [
      "插件的 preClose 回调，可在 sockets 被拆毁前通知客户端或短暂等待",
      "每条路由 handler 再运行一次",
      "同一端口上的新 HTTP 监听器",
      "负载均衡健康检查"
    ],
    "correctIndex": 0,
    "explanation": "插件的 preClose hook 是优雅窗口：应用可广播关停通知或排空，然后插件关闭已追踪的客户端 sockets，使 close() 不卡在打开的 websockets 上。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "一个 ws 客户端连到普通 HTTP 路由（没有 websocket: true）。客户端观察到什么？",
    "options": [
      "响应体作为普通文本消息",
      "成功升级为 HTTP 响应",
      "什么都不发生；尝试静默成功",
      "握手失败：服务器回复普通 HTTP 而不是 101 升级，在客户端表现为错误"
    ],
    "correctIndex": 3,
    "explanation": "只有声明 websocket: true 的路由才执行升级。命中普通路由会返回它的 HTTP 响应，这不满足 ws 握手要求并使客户端出错。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "在服务器 'message' handler 中，用 ws 库时文本帧的 data 参数是什么类型？",
    "options": [
      "总是 JavaScript 字符串",
      "帧字节的 Buffer，handlers 通常用 toString() 解码",
      "已解析的 JSON 对象",
      "仅浏览器中的 ArrayBuffer"
    ],
    "correctIndex": 1,
    "explanation": "ws 以 Buffer 数据交付 message 载荷。文本 handlers 在比较或回显前用 data.toString() 解码，而二进制 handlers 直接处理字节。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "无参数 socket.close() 向对端发送什么？",
    "options": [
      "TCP RST 数据包",
      "什么都不发，直到客户端超时",
      "带正常关闭码 1000 的 close 帧",
      "HTTP 503 响应"
    ],
    "correctIndex": 2,
    "explanation": "裸 socket.close() 执行带码 1000（正常关闭）的标准关闭握手。传入码和原因可定制对端看到的 close 帧。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "一个 handler 用 Set 追踪 sockets 以便广播。哪个事件是从追踪 Set 中移除 socket 的清理点？",
    "options": [
      "socket 的 'close' 事件，在那里从追踪 Set 删除该项",
      "'open'",
      "'message' 接收",
      "'pong'"
    ],
    "correctIndex": 0,
    "explanation": "追踪映射必须在 sockets 关闭时丢弃它们，否则广播会继续写向死 sockets。'close' 事件是可靠的移除触发器。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "websocket 路由 handler 在设置刚升级的 socket 时同步抛错，会发生什么？",
    "options": [
      "Fastify 经 websocket 发送 JSON 500",
      "客户端收到抛出的值作为文本消息",
      "socket 保持打开且没有 handler",
      "错误路由到插件的 websocket 错误处理，而不是变成 HTTP 500（升级已发生）"
    ],
    "correctIndex": 3,
    "explanation": "升级之后没有 HTTP 响应可重塑。@fastify/websocket 把 handler 错误转发给它配置的 errorHandler（默认关闭 socket），而不是 HTTP 错误路径。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "error-handling"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "为什么发送大广播载荷前要检查 socket.bufferedAmount？",
    "options": [
      "它返回客户端 IP",
      "它统计排队的出站字节，发出背压信号，使服务器能控制发送节奏而不是无界缓冲",
      "它在服务器上总是零",
      "它测量 RTT"
    ],
    "correctIndex": 1,
    "explanation": "bufferedAmount 报告 ws 已接受但尚未刷出的字节。它增长时跳过或分块发送是慢客户端的标准背压防御。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "一个 websocket 连接经负载均衡连到两个 Fastify 副本且无状态共享。副本 A 的广播无法到达连到副本 B 的客户端。缺少什么部署要素？",
    "options": [
      "更大的 maxPayload",
      "二进制模式",
      "粘性会话或共享 pub/sub 频道，使广播跨副本扇出",
      "HTTP/2"
    ],
    "correctIndex": 2,
    "explanation": "每个副本只拥有自己的 sockets。跨副本广播需要粘性路由（只帮助单客户端亲和）或 pub/sub 骨干——sockets 本身不会复制。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "deployment"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "服务器通常如何区分半死 websocket（对端消失且没有 close 帧）和活的 websocket？",
    "options": [
      "ping 并终止在心跳窗口内不以 pong 回答的 sockets",
      "靠下一次 send() 抛错",
      "每秒检查 readyState",
      "半死 sockets 无法区分，静默泄漏"
    ],
    "correctIndex": 0,
    "explanation": "TCP 可能留下半开连接，直到写入才可觉察。带终止期限的应用层 ping/pong 心跳可靠地回收它们。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "带显式泛型 fastify.get<{ Params: { id: string }; Reply: { ok: boolean } }> 时，reply.send({ ok: 'yes' }) 在编译时做什么？",
    "options": [
      "与类型无关；Reply 仅是文档",
      "Fastify 运行时把 'yes' 强制为 boolean",
      "它是类型错误：该字符串不满足声明的 Reply 载荷类型",
      "只有 IDE 警告；tsc 忽略 Reply"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric 的 Reply 成员在使用显式泛型时为 send() 载荷定型。不匹配会编译失败，尽管运行时序列化仍由 schema 驱动。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "TypeScript 泛型不能部分提供。要只覆盖 FastifyInstance 的 Logger 类型，必须提供什么？",
    "options": [
      "前面所有泛型参数也要，因为参数从第一个起按位置填充",
      "仅 { Logger: MyLogger } 作为选项对象",
      "第二份类型参数列表",
      "什么都不用；支持命名泛型"
    ],
    "correctIndex": 0,
    "explanation": "Type 参数是按位置的，没有命名参数语法。提供第四个参数意味着写出 Server、Request、Reply，然后是你的 Logger 类型——或给整个实例化起别名。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "如何为 decorated 方法定型，使 handlers 得到可调用、签名正确的 fastify.metrics()？",
    "options": [
      "在 handlers 中把 fastify 转为 any",
      "声明全局函数 metrics",
      "在调用点用 // @ts-ignore",
      "为 FastifyInstance 接口扩充方法签名，如 metrics(): Metrics"
    ],
    "correctIndex": 3,
    "explanation": "接口合并给 FastifyInstance 增加成员，扩充中的方法签名同时为 decoration 点和每个 handler 调用定型。这是文档化为自定义实例 API 定型的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "一个只含 declare module 'fastify' { ... } 扩充的 .d.ts 文件被纳入项目但从未在任何地方导入。会发生什么？",
    "options": [
      "扩充总是生效，导入与否都一样",
      "它被忽略或报错：该文件必须作为模块（或被引用）进入编译，否则扩充不合并",
      "Fastify 运行时加载它",
      "它仅在测试中生效"
    ],
    "correctIndex": 1,
    "explanation": "模块扩充仅当扩充文件被纳入程序时合并。编译外的孤儿 .d.ts 文件是 '我的 decoration 是 any/unknown' 的常见原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "对 HTTP/2 compat 服务器，哪个 FastifyInstance 泛型槽位接 Http2ServerRequest/Http2ServerResponse？",
    "options": [
      "Logger 槽位",
      "TypeProvider 槽位",
      "Request 槽位（第三个泛型），Server 槽位放 Http2Server",
      "泛型无法表达原始类型"
    ],
    "correctIndex": 2,
    "explanation": "FastifyInstance<Server, Request, Reply, ...> 镜像 Node 的原始类型：Server 是服务器类，Request/Reply 是原始 req/res。HTTP/2 compat 正占用这些槽位。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "没有泛型也没有类型提供者时，handler 中 req.body 的静态类型是什么？",
    "options": [
      "unknown，因此属性访问需要收窄或显式 Body 泛型",
      "从 schema 完全推断的 { [key: string]: any }",
      "运行时 JSON schema 给的 any",
      "string"
    ],
    "correctIndex": 0,
    "explanation": "没有泛型或提供者时没有请求体形状的事实来源，因此 Fastify 保守地定型。在 RouteGeneric 声明 Body（或用 schema 提供者）正是解锁类型访问的关键。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "注册方没有提供 Options 的插件被定型为 FastifyPluginAsync<Server, Options>。插件内 opts 是什么？",
    "options": [
      "string",
      "静默地 any",
      "定型为 undefined",
      "Options 泛型的默认值（空对象类型），因此在给出 Options 前读取 opts.myFlag 是编译错误"
    ],
    "correctIndex": 3,
    "explanation": "插件泛型把 Options 默认为空记录类型。访问未声明的选项会编译失败，这正是要点：注册代码提供真实的 Options 类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "用显式 RouteGenerics 为 handler 定型有什么运行时效果？",
    "options": [
      "它自动安装验证",
      "没有；泛型仅编译时，运行时验证仍来自路由 schema",
      "它跳过 schema 编译",
      "它把序列化改成泛型形状"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript 泛型只塑造编辑器/编译器视图。无论 handlers 定型多精确，Fastify 运行时都用 Ajv schemas 验证请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "schemas-and-validation"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "RouteShorthandOptions 从 RouteGeneric 的 Headers 成员得到什么？",
    "options": [
      "运行时响应头解析",
      "自动 401 响应",
      "handler 中定型化的 req.headers，且声明的响应头为类型所要求",
      "响应头序列化"
    ],
    "correctIndex": 2,
    "explanation": "RouteGeneric 中的 Headers 流入该路由的请求定型。声明 { Headers: { 'x-token': string } } 使 req.headers['x-token'] 成为受检字符串访问。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "为什么保留 FastifyBaseLogger 作 Logger 泛型的默认，而不是直接用 pino.Logger？",
    "options": [
      "Fastify 的基础 logger 接口是实例要求的最小面，因此自定义 loggers 只需满足该契约",
      "pino.Logger 不能用",
      "BaseLogger 禁用日志",
      "它运行时更快"
    ],
    "correctIndex": 0,
    "explanation": "FastifyBaseLogger 描述框架实际对 loggers 的调用。按这个小契约定型实例，允许 pino 或兼容 loggers，而应用类型不耦合 pino 内部。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "logging"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "应用调用 withTypeProvider<ZodTypeProvider>() 但从不安装 Zod 验证器/序列化器编译器。哪里不一致？",
    "options": [
      "没有不一致；类型提供者自己安装编译器",
      "Fastify 没有匹配编译器拒绝启动",
      "类型描述 Zod 解析的形状，而运行时仍用默认 JSON-schema 编译器验证（或在 Zod schemas 上失败），因此编译时与运行时契约分叉",
      "只有 reply 定型受影响"
    ],
    "correctIndex": 2,
    "explanation": "withTypeProvider 只重参数化类型。运行时行为来自你另行设置的编译器；只装一个不装另一个会得到对请求实际如何通过说谎的类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "在插件内的子封装实例上调用 withTypeProvider<Provider>()。哪些路由能看到该提供者？",
    "options": [
      "调用之后通过该子实例（及其后代）注册的路由",
      "所有路由，追溯性地，全应用",
      "仅调用之前注册的路由",
      "没有路由；提供者仅限根"
    ],
    "correctIndex": 0,
    "explanation": "提供者是实例视图上的类型参数，而封装作用域化实例视图。经子级注册的路由得到提供者的推断；父级注册的路由保持父级的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "encapsulation"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "使用 schema 驱动类型提供者时，不同状态码的 reply.send() 重载如何选？",
    "options": [
      "仅按运行时状态，类型随机跟随",
      "类型总是用 200 schema",
      "用提供者时 reply.send 无类型",
      "按状态码的响应 schemas：code(201).send 对 201 schema 推断的类型检查"
    ],
    "correctIndex": 3,
    "explanation": "schema 驱动提供者从响应 schema 映射派生按状态码的 reply 类型。因此发送 201 载荷在编译时对照 201 形状检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "定型化的插件函数能否对应用的类型提供者泛型化，使其路由在插件内推断 schemas？",
    "options": [
      "不能，插件无法携带提供者",
      "能：经 FastifyPluginAsync 穿入提供者（和 server）泛型，使插件的实例视图保留 schema 推断",
      "仅靠转 any",
      "提供者只在根文件有效"
    ],
    "correctIndex": 1,
    "explanation": "插件类型对与实例相同的参数泛型化。经 FastifyPluginAsync 穿入 TypeProvider 参数，为插件内注册的路由保留 schema 驱动推断。",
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
    "question": "一个 Zod schema 变换输入：z.string().transform(Number)。用 Zod 类型提供者时，handler 看到的 req.body 定型为什么？",
    "options": [
      "输入类型 string",
      "总是原始输入的 z.infer",
      "变换后的 Zod 输出类型，此处 number，与 handler 解析后收到的匹配",
      "any"
    ],
    "correctIndex": 2,
    "explanation": "Zod 提供者从解析输出推断，因此 transforms 和默认值反映到 handler 类型中。这种一致性是优于手写泛型的头号优势。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "附加类型提供者会改变 inject() 测试响应运行时含什么吗？",
    "options": [
      "不会；提供者仅是类型层，测试载荷不受触碰",
      "它运行时增加定型化的 .json()",
      "它按 schemas 验证测试载荷",
      "它改变状态码"
    ],
    "correctIndex": 0,
    "explanation": "类型提供者从不执行。inject() 响应是普通运行时对象；提供者只改变编译器对 handlers 和 replies 的信念。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "testing-inject"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "一个 Zod 对象 schema 用 .strict()。客户端发送额外字段。装了 Zod 编译器时发生什么？",
    "options": [
      "额外字段被 Ajv 默认静默剥离",
      "该字段透传给 handler",
      "Fastify 把它合并进 querystring",
      "验证失败，因为 strict 对象在 Zod 运行时验证中拒绝未知键"
    ],
    "correctIndex": 3,
    "explanation": "用 Zod 编译器时运行 schema 自己的语义：.strict() 使未知键成为验证错误。removeAdditional 之类 JSON-schema 默认不适用于 Zod 解析的请求体。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "一个实例能否通过链式调用一次携带两个类型提供者（某些路由用 Zod，另一些用 JsonSchemaToTs）？",
    "options": [
      "能，最后一个 withTypeProvider 自动按路由胜出",
      "不能：一个实例只有一个 TypeProvider 槽位；混用意味着独立实例/视图或显式按路由泛型",
      "能，提供者组合成联合",
      "仅用 fastify-plugin 时才行"
    ],
    "correctIndex": 1,
    "explanation": "TypeProvider 是实例类型上的单个泛型槽位，因此一个视图恰好一个提供者。混用风格需要独立实例或在例外路由上手动 RouteGenerics。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "要作为 withTypeProvider<Provider>() 传入，类型必须满足什么？",
    "options": [
      "任意对象类型",
      "一个 Zod schema",
      "Fastify TypeProvider 接口（验证器/序列化器编译器签名），否则编译失败",
      "一个插件函数"
    ],
    "correctIndex": 2,
    "explanation": "该泛型受 TypeProvider 接口约束。缺少编译器成员的手写提供者类型在 withTypeProvider 调用处被 tsc 拒绝。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "用 JSON-Schema-to-TS 提供者时，一条路由 schema 建一次作共享 const 复用。为什么文档模式坚持内联 schemas 用 as const？",
    "options": [
      "它阻止字面量 widening（例如 'id' widening 到 string），保留推断需要的字面量类型",
      "as const 启用路由的运行时冻结",
      "Ajv 要求它",
      "它加速序列化"
    ],
    "correctIndex": 0,
    "explanation": "没有 as const，TypeScript 把 schema 对象中的字面量 widening 到 string/number，毁掉 json-schema-to-ts 需要的信息。只读字面量 schemas 推断精确的联合和形状。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "容器中 Node 是 PID 1 且应用没装 SIGTERM handler。编排器发送 SIGTERM 停容器。会发生什么？",
    "options": [
      "Node 默认处理它：优雅关闭自动运行",
      "Docker 拦截 SIGTERM 并调用 fastify.close()",
      "PID 1 忽略没有 handler 的信号，因此编排器在宽限期后升级 SIGKILL，除非应用处理 SIGTERM（或 init 转发它）",
      "进程立即以 0 退出并丢弃连接"
    ],
    "correctIndex": 2,
    "explanation": "内核仅当 handler 存在时才把信号投递给 PID 1。容器化的 Node 应用必须装调用 close() 的 SIGTERM/SIGINT handlers，或运行在转发信号的 init 之下。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "一个无状态 HTTP Fastify 服务在负载均衡后扩到五个副本。无代码改动下正确性要求什么为真？",
    "options": [
      "Handlers 不能依赖进程内状态；共享状态应放在外部存储",
      "会话必须粘性",
      "所有副本必须共享一个端口",
      "普通 HTTP 也需要 WebSocket 式亲和"
    ],
    "correctIndex": 0,
    "explanation": "轮询副本路由打破任何进程内会话/缓存假定。无状态 handlers（状态在 Redis/DB）可自由扩容；pinning 仅对天生绑定连接的传输需要。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "滚动部署期间，新实例何时应开始接收流量？",
    "options": [
      "进程一启动就立刻",
      "旧实例被杀之后",
      "Fastify 不需要 readiness",
      "仅在 readiness 通过后（路由已接线、连接池已预热），使负载均衡从不把请求发给半启动的应用"
    ],
    "correctIndex": 3,
    "explanation": "Readiness 在启动工作（插件加载、连接池预热）完成前挡住流量。这种与 liveness 的分离正是滚动部署无丢弃的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "部署应把机密（数据库 URL、API 密钥）烤进容器镜像吗？",
    "options": [
      "应；镜像是私有的",
      "不应：运行时经环境/平台机密存储注入机密，使镜像保持可推广且机密可轮转",
      "仅当端口非标准时才应",
      "Fastify 自动从镜像读机密"
    ],
    "correctIndex": 1,
    "explanation": "烤进去的机密经镜像仓库泄漏，且不重建镜像无法轮转。运行时注入让一张镜像跨不同凭据的环境推广。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "一个 Fastify 部署在启动时验证完整环境，一个必填变量缺失。正确行为是什么？",
    "options": [
      "记录警告并用默认继续",
      "等第一个请求暴露它",
      "在 listen() 前快速失败，因为错配置对外服务会产生令人困惑的运行时失败，而不是清晰的部署错误",
      "从上一个请求读取它"
    ],
    "correctIndex": 2,
    "explanation": "在 listen() 快速失败把配置漂移转成立即、可读的部署失败。用临时默认继续会把同一问题推迟到生产流量中。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "容器健康检查通常应如何到达 Fastify 应用？",
    "options": [
      "打到其网络命名空间内的应用自身回环/接口，例如容器内 curl localhost:3000/healthz",
      "经公共负载均衡 URL",
      "自宿主机 localhost 转发端口",
      "经该服务的 DNS 名"
    ],
    "correctIndex": 0,
    "explanation": "容器内探针运行在应用的网络命名空间，因此即便发布的端口是宿主机概念，回环也有效。经负载均衡探测测的是负载均衡，不是本实例。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Node cluster 模块与多容器副本：在一台机器内 cluster 买到什么？",
    "options": [
      "自动 TLS 终止",
      "workers 间共享内存状态",
      "数据库连接池",
      "多个进程共享一个监听端口，在一个入口点后用满该宿主机所有 CPU"
    ],
    "correctIndex": 3,
    "explanation": "Cluster fork 出共享监听句柄的 workers，吃满一台宿主机的所有核。Workers 持有各自的堆，因此跨 worker 状态仍不共享。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "负载均衡下正确的 preStop/关停顺序：先 readiness 还是先 SIGTERM？",
    "options": [
      "先 SIGTERM，close 后再 readiness",
      "先让 readiness 失败使负载均衡排空新流量，再处理 SIGTERM 和 close()",
      "按定义同时",
      "顺序不重要"
    ],
    "correctIndex": 1,
    "explanation": "Readiness 失败让负载均衡停新流量，而在途工作排空。此窗口之后才应让 SIGTERM 触发的 close() 拆掉服务器。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Serverless 平台与 Fastify：通常姿态是什么？",
    "options": [
      "运行 listen() 并在调用间保持进程存活",
      "每请求开一个端口",
      "跨调用复用预热的应用实例，经 inject 式分派回答，因为 serverless 运行时不给你长期监听 socket",
      "需要 cluster workers"
    ],
    "correctIndex": 2,
    "explanation": "Serverless 运行时在没有持久 socket 时冻结/解冻进程。保持预热实例并经 inject 式处理分派事件是标准形状。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "平台设置了 PORT，但镜像 CMD 硬编码 listen({ port: 3000 })。结果？",
    "options": [
      "请求打到平台端口得到连接拒绝：硬编码端口忽略分配的 PORT，因此启动必须读 process.env.PORT",
      "平台覆盖代码",
      "Fastify 合并两个端口",
      "PORT 只是给 Docker 的建议"
    ],
    "correctIndex": 0,
    "explanation": "平台分配动态 PORT 并把外部流量路由到那里。硬编码端口绑定死地址，因此启动必须从环境读 PORT。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Fastify 关停时，进程对 SIGINT（Ctrl-C / docker stop 第二信号）与 SIGTERM 应分别做什么？",
    "options": [
      "SIGINT 必须立即杀死，SIGTERM 仅优雅",
      "Node 默认忽略 SIGTERM",
      "两者应触发同一 handler：await close() 一次然后退出；排空期间第二个信号升级为强制退出",
      "只有 SIGINT 运行 onClose hooks"
    ],
    "correctIndex": 2,
    "explanation": "本地 Ctrl-C 工厂产生 SIGINT，编排器产生 SIGTERM，但排空逻辑相同。为两者注册一个 handler，重复信号时升级，开发和生产都覆盖。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "某请求 handler 在途时调用 close() 且未启用 forceCloseConnections。该请求会怎样？",
    "options": [
      "允许它完成并在 close() 解析前刷出响应",
      "立即中止它",
      "在新 socket 上重试它",
      "Fastify 无论如何永远等"
    ],
    "correctIndex": 0,
    "explanation": "优雅关闭停止接受新连接，但让在途 handlers 完成。这正是 forceCloseConnections 为速度放弃的行为。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "关闭阶段，return503OnClosing 对已有 keep-alive socket 上新到的请求做什么？",
    "options": [
      "正常处理它",
      "返回 404",
      "排队到重启",
      "返回 503，使客户端/重试改去另一实例，而不是在将死的服务器上开始新工作"
    ],
    "correctIndex": 3,
    "explanation": "排空中的服务器应以可重试状态快速拒绝新工作。return503OnClosing 把此应用于迟到者，而在途请求正常完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "onClose hook 清掉了 timers 和连接池句柄，但 close() 解析后进程仍不退出。可能原因是什么？",
    "options": [
      "close() 静默失败",
      "其他某个句柄（interval、socket、watcher）保持事件循环存活，因为 close() 解析不调用 process.exit()",
      "Fastify 重开了监听器",
      "Timers 按设计不朽"
    ],
    "correctIndex": 1,
    "explanation": "close() 拆掉 Fastify 自己的服务器和 hooks；在别处创建的任意 Node 句柄仍钉住事件循环。应用必须在 onClose 清掉它们，或在 close 后显式退出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "hooks 完成前，close() 对监听 socket 做的第一件事是什么？",
    "options": [
      "开始接受额外连接以更快排空",
      "立即销毁在途 sockets",
      "停止接受新连接，使现有工作和清理 hooks 完成期间没有新工作到达",
      "再运行一次 onListen"
    ],
    "correctIndex": 2,
    "explanation": "Server.close() 语义先停新接受。然后在途请求完成、应用 onClose 清理运行，按此因果顺序。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "close() 未解析，第二个 SIGTERM 到达。标准升级是什么？",
    "options": [
      "立即退出进程，接受丢弃工作，而不是拖过宽限期等 SIGKILL",
      "忽略它；编排器从不发两个",
      "从零重启 close()",
      "在同一端口重新监听"
    ],
    "correctIndex": 0,
    "explanation": "第二个信号是运维在说别等了。不干净退出胜过被 SIGKILL 在排空中间杀掉，而那正是宽限计时器否则保证的命运。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "对一个仍需服务器不接受新东西但资源完全打开的 hook，preClose 与 onClose 在时机上有何不同？",
    "options": [
      "preClose 在进程退出后运行",
      "preClose 仅用于测试",
      "时机没有差别",
      "preClose 在关闭序列正式开始前运行，使它成为消费者尚完好时让生产者静默的地方"
    ],
    "correctIndex": 3,
    "explanation": "preClose 在关停序列开始时触发，在 onClose 拆毁之前。生产者可在那里停掉，而 onClose 将释放的资源仍可用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "一个 onClose hook 抛错/被拒绝。其余关停会怎样？",
    "options": [
      "错误被吞掉，close 干净解析",
      "close() 以该错误拒绝，暴露清理失败而不是隐藏它",
      "服务器重开",
      "仅那个 hook 被重试"
    ],
    "correctIndex": 1,
    "explanation": "onClose hooks 在 close 期间被 await；拒绝大声使 close() 失败。静默解析会谎称已排空，尽管连接池或文件还开着。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Node cluster 部署中，编排器关停时哪一方排空？",
    "options": [
      "只有主进程；workers 被杀且不完成请求",
      "负载均衡替它们关 sockets",
      "每个 worker 收到信号并运行自己的 close()，在退出前排空其在途请求",
      "Workers 不能处理信号"
    ],
    "correctIndex": 2,
    "explanation": "Cluster workers 是共享端口的独立服务器。信号处理必须存在于 worker 代码中，使每个在主进程拆掉整组前排空自己的连接。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "连着两次调用 await fastify.close()（例如测试 teardown 与信号 handler 各一次），在文档生命周期下行为如何？",
    "options": [
      "两次调用都完成关停序列；第二次发现服务器已关闭，无需重跑整套拆毁即解析",
      "第二次调用让进程出错",
      "它重开服务器",
      "它永远挂起"
    ],
    "correctIndex": 0,
    "explanation": "close() 在服务器层幂等：关闭后，重复调用不重新执行拆毁地落定。信号 handlers 与测试 teardowns 都可安全调用它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```js\nfastify.get('/users', h1)\nfastify.get('/users', h2)\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "h2 静默替换 h1",
      "请求在 h1/h2 间交替",
      "ready() 解析，h1 胜出",
      "ready() 以重复路由错误拒绝；两条注册从不同时共存"
    ],
    "correctIndex": 3,
    "explanation": "相同的 method+path 注册在路由加载时被拒绝。ready() 暴露 FST_ERR_DUPLICATED_ROUTE，而不是静默选一个胜出者。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```js\nfastify.route({ method: ['GET', 'POST'], url: '/items', handler })\n```\n一个 PUT /items 请求到达。结果是什么？",
    "options": [
      "handler 也对 PUT 运行",
      "404 Not Found，因为该路径没有 PUT 路由",
      "路由器给出带 allow 列表的 405 Method Not Allowed",
      "重定向到 GET /items"
    ],
    "correctIndex": 1,
    "explanation": "method 数组恰好注册所列方法。PUT 没有路由，因此 find-my-way 对该 method+path 组合报告未找到。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```js\nFastify({ rewriteUrl: (req, url) => url.replace(/^\\/api/, '') })\nfastify.get('/users/:id', (req) => ({ id: req.params.id }))\n```\nGET /api/users/42 到达。发送什么？",
    "options": [
      "404，rewriteUrl 在路由之后运行",
      "字面 id 'api'",
      "id 为 42，因为前缀在匹配前被剥离",
      "{ id: 'users' }"
    ],
    "correctIndex": 2,
    "explanation": "rewriteUrl 在 find-my-way 匹配前转换 URL。/api/users/42 变成 /users/42，因此参数路由捕获 id 42。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "configuration"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```js\nfastify.get('/search', (req) => ({ q: req.query.q }))\n```\nGET /search?q=fastify&r=1 到达。发送什么？",
    "options": [
      "{ q: 'fastify' }；路由匹配了 /search，查询被单独解析",
      "404，因为查询字符串改变了路径",
      "{ q: 'fastify&r=1' }",
      "错误，因为没有 querystring schema"
    ],
    "correctIndex": 0,
    "explanation": "查询字符串从不参与路径匹配。handler 在 request.query 中收到已解析的它们，额外参数就在那里。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "request-reply"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```js\nfastify.get('/files/:name', h1)\nfastify.get('/files/*', h2)\n```\nGET /files/reports/q1.pdf 到达。哪个 handler 运行，捕获什么？",
    "options": [
      "h1，name 为 'reports/q1.pdf'",
      "都不运行；404",
      "h1，name 为 'reports'",
      "h2，params['*'] = 'reports/q1.pdf'，因为 :name 不能跨斜杠"
    ],
    "correctIndex": 3,
    "explanation": "单个片段参数不能跨越 '/'。两片段的剩余部分只匹配通配符路由，它把整个剩余捕获到 params['*'] 中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```js\nfastify.get('/codes/:code(^\\\\d+$)', (req) => ({ code: req.params.code, type: typeof req.params.code }))\n```\nGET /codes/007 到达。发送什么？",
    "options": [
      "{ code: 7, type: 'number' }，由路由强制转换",
      "{ code: '007', type: 'string' }；没有 schema 时 params 保持字符串",
      "404，前导零被拒绝",
      "错误：正则参数不能读取"
    ],
    "correctIndex": 1,
    "explanation": "路由器捕获是文本的；正则仅把关匹配。转数字之后发生，仅当 params schema 声明 integer 时（Ajv coerceTypes）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "schemas-and-validation"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```js\nfastify.register(plugin, { prefix: '/v1' })\n// plugin registers GET /users\n```\nGET /v1users 到达。会发生什么？",
    "options": [
      "它匹配 /users，前缀已拼接",
      "它重定向到 /v1/users",
      "404：前缀用斜杠拼接，因此路径是 /v1/users，不是 /v1users",
      "它匹配并剥离 '/v1'"
    ],
    "correctIndex": 2,
    "explanation": "前缀拼接会插入分隔斜杠。/v1users 是不同路径片段，完全未命中该路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing",
      "plugins"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```js\nfastify.get('/hello', { exposeHeadRoute: true }, (req, reply) => reply.send('hello-body'))\n```\n发出 HEAD /hello 请求。客户端观察到什么？",
    "options": [
      "镜像 GET 的响应头（包括 content-length）且响应体为空",
      "经 HEAD 发送同样的响应体 'hello-body'",
      "404，没有 HEAD 路由存在",
      "405 Method Not Allowed"
    ],
    "correctIndex": 0,
    "explanation": "自动 HEAD 孪生路由运行序列化以计算响应头，然后 Node 对 HEAD 抑制响应体字节。客户端看到类 GET 的响应头和无载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```js\nfastify.get('/hello', handler) // default factory options\n```\nGET /hello/?x=1 到达。会发生什么？",
    "options": [
      "匹配，默认忽略尾随斜杠",
      "只匹配查询变体",
      "301 重定向到 /hello",
      "404 Not Found：默认选项把 /hello/ 当作不同路径，查询在所不问"
    ],
    "correctIndex": 3,
    "explanation": "默认 ignoreTrailingSlash 关闭时，/hello/ 未命中 /hello 路由。查询字符串救不了路径名不匹配。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```js\nfastify.get('/thing', (req, reply) => reply.send({ ok: true }))\n```\n一个 OPTIONS /thing 请求到达且没有注册 CORS 插件。结果是什么？",
    "options": [
      "200，带路由器生成的 allow 响应头",
      "404 Not Found，因为没有 OPTIONS 路由存在，也没有任何东西生成 preflight 应答",
      "GET handler 运行",
      "204 No Content 自动 preflight"
    ],
    "correctIndex": 1,
    "explanation": "Core Fastify 不合成 OPTIONS 应答；那来自 @fastify/cors 等插件拦截 preflight。未匹配的 method+path 是普通 404。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```js\nreply.addHeader('set-cookie', 'a=1')\nreply.addHeader('set-cookie', 'b=2')\nreply.send({ ok: true })\n```\n客户端收到哪些 Set-Cookie 响应头？",
    "options": [
      "仅 b=2，最后一个胜出",
      "一个合并的响应头 'a=1, b=2'",
      "没有，cookies 需要 reply.cookie()",
      "两个 Set-Cookie 响应头，a=1 和 b=2，因为 addHeader 追加值"
    ],
    "correctIndex": 3,
    "explanation": "addHeader 追加而非替换，这正是多个 cookies 需要的。客户端收到两个不同的 Set-Cookie 响应头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```js\nreply.header('x-mode', 'first')\nreply.header('x-mode', 'second')\nreply.send({ ok: true })\n```\nx-mode 里客户端看到什么？",
    "options": [
      "两个值组成的数组",
      "仅 second，因为 header() 替换先前的值",
      "first，因为第一个响应头胜出",
      "没有 x-mode 响应头"
    ],
    "correctIndex": 1,
    "explanation": "header() 设置单个值，覆盖同一名称的任何先前值。只有最后一次赋值到达客户端。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```js\nfastify.addHook('onSend', async (req, reply, payload) => {\n  return { seen: reply.getHeaders()['x-build'] }\n})\n// handler: reply.header('x-build', '42').send({}) \n```\nhook 返回的对象包含什么？",
    "options": [
      "seen: undefined，响应头在 onSend 时已消失",
      "seen: 数字 42",
      "seen: '42'，因为 getHeaders() 在刷出前暴露排队的响应头",
      "错误：getHeaders 仅限 handler"
    ],
    "correctIndex": 2,
    "explanation": "onSend 在响应头刷向 socket 之前运行，因此 getHeaders() 仍报告 handler 设置的值。hook 可检查它们，甚至依赖它们。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```js\nfastify.get('/bin', (req, reply) => reply.send(Buffer.from([0x01, 0x02])))\n```\n客户端收到什么 Content-Type 和响应体？",
    "options": [
      "application/octet-stream，带两个原始字节",
      "application/json，带 {}",
      "text/plain，原始字节当文本",
      "404，Buffers 需要流"
    ],
    "correctIndex": 0,
    "explanation": "Buffers 默认 application/octet-stream 并逐字节发送。除非类型/schema 另行驱动，否则不对其运行序列化器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```js\nfastify.get('/obj', (req, reply) => reply.send({ id: 3 }))\nconst res = await app.inject({ url: '/obj' })\n```\nres.headers['content-type'] 是什么？",
    "options": [
      "text/plain; charset=utf-8（字符串默认）",
      "调用 reply.type 前不存在",
      "application/octet-stream",
      "application/json; charset=utf-8，为对象载荷自动设置"
    ],
    "correctIndex": 3,
    "explanation": "发送普通对象触发带 application/json 内容类型的 JSON 序列化。对象载荷 handlers 从不手动设置它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```js\nfastify.get('/probe', (req, reply) => {\n  const before = reply.hasHeader('content-length')\n  reply.send({ ok: true })\n  return { before }\n})\n```\n（假设该 return 仅为检查逻辑而到达。）`before` 是什么？",
    "options": [
      "true，对象 content-length 已预计算",
      "false：它仅在 send() 期间计算并附加，在探测之后",
      "它在 send 前抛错",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "hasHeader() 只看到已排队的响应头。content-length 在 send() 内的序列化时派生，因此发送前探测正确报告缺失。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```js\nfastify.get('/echo', (req) => ({ trace: req.headers['x-custom-trace'] }))\n```\n客户端发送响应头 'X-Custom-Trace: t-9'。inject 下回什么？",
    "options": [
      "{ trace: undefined }，响应头大小写必须精确匹配",
      "404，混合大小写响应头被丢弃",
      "{ trace: 't-9' }，因为响应头名称被归一化为小写",
      "{ trace: 'X-Custom-Trace' }"
    ],
    "correctIndex": 2,
    "explanation": "Node 在 Fastify 构建 request.headers 前把传入响应头名称转小写。因此 handlers 和 schemas 读取小写键。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```js\nFastify({ trustProxy: true })\n// handler returns { ip: req.ip, ips: req.ips }\n```\n请求经代理到达，X-Forwarded-For: 203.0.113.7, 198.51.100.2。返回什么？",
    "options": [
      "ip = '203.0.113.7, 198.51.100.2' 作为单个字符串",
      "ip = 最近的代理 198.51.100.2，ips 长度为 1",
      "ip = 203.0.113.7（原始客户端），ips = ['203.0.113.7', '198.51.100.2']",
      "两者都 undefined，无明确 trustProxy 响应头支持"
    ],
    "correctIndex": 0,
    "explanation": "启用 trustProxy 时，request.ip 是第一个（原始）转发地址，request.ips 按序保留整条链。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply",
      "configuration"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```js\nfastify.post('/old', (req, reply) => reply.redirect('/new', 308))\nfastify.post('/new', (req) => ({ method: req.method, body: req.body }))\n```\n带 JSON 请求体的 POST /old 被遵守 308 的客户端跟随。/new 观察到什么？",
    "options": [
      "无请求体的 GET（307/302 式降级）",
      "/new 处 404",
      "重定向循环被 Fastify 拒绝",
      "带完好原始 JSON 请求体的 POST，因为 308 保留 method 和请求体"
    ],
    "correctIndex": 3,
    "explanation": "308 保留 method：客户端在 /new 重放 POST 及其请求体。默认 302 历史上会变 GET，丢失载荷。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```js\nfastify.get('/xml', (req, reply) => reply.type('application/xml').send('<user><id>1</id></user>'))\n```\n客户端收到什么 Content-Type？",
    "options": [
      "application/json，因为 Fastify 对字符串强制 JSON",
      "reply.type() 在 send 前设置的 application/xml",
      "text/html（另一字符串默认）",
      "字符串载荷没有内容类型"
    ],
    "correctIndex": 1,
    "explanation": "reply.type() 设置随后 send() 使用的内容类型，覆盖默认值。字符串响应体本身不变地透传。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Reply/",
    "topics": [
      "request-reply"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.get('/x', async (req) => {\n  order.push('start')\n  await new Promise(r => setImmediate(r))\n  order.push('end')\n  return { ok: true }\n})\nawait Promise.all([app.inject({ url: '/x' }), app.inject({ url: '/x' })])\nconsole.log(order.join(','))\n```\n打印什么？",
    "options": [
      "start,end,start,end（请求严格一次一个运行）",
      "end,end,start,start",
      "仅 start,end；第二个请求被去重",
      "start,start,end,end：两个 handlers 都在 await 处挂起并交错"
    ],
    "correctIndex": 3,
    "explanation": "Await 让出事件循环，因此第二个 handler 在任一恢复 push end 前就启动（并也挂起）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```js\nfastify.get('/slow', async (req, reply) => {\n  const user = await fakeDb.find(1) // resolves after a delay\n  return reply.send({ user })\n})\n```\n查找解析后客户端收到什么？",
    "options": [
      "handler 入口立即的空 200",
      "{ user } 在延迟之后序列化一次",
      "挂起，因为 await 后 reply.send 不合法",
      "500，awaited 发送是双重发送"
    ],
    "correctIndex": 1,
    "explanation": "await 正是要点：Fastify 等待 async handler 落定。它的 reply.send 然后提交恰好一个带所载用户的响应。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', async (req, reply, done) => {\n  await audit(req)\n  done()\n})\n```\n这个混用 async/callback hook 会怎样？",
    "options": [
      "完美工作；两种信号都被采纳",
      "done() 被忽略，promise 单独驱动，静默地",
      "Fastify 以错误拒绝该混用 hook 风格，而不是正常运行请求",
      "它仅在生产中失败"
    ],
    "correctIndex": 2,
    "explanation": "hook 必须恰好用一种方式发出完成信号。同时提供 promise 与 callback 会被拒绝，而不是让两个信号竞速。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```js\nlet cleaned = false\nfastify.get('/pay', async () => {\n  try { await chargeCard() } finally { cleaned = true }\n})\n// chargeCard() rejects;\n```\n客户端拿到什么，之后 cleaned 是什么？",
    "options": [
      "错误路径的 500，且 cleaned === true，因为 finally 在拒绝路径也运行了",
      "200 且 cleaned 仍为 false（finally 仅成功）",
      "拒绝被 finally 吞掉",
      "挂起到超时"
    ],
    "correctIndex": 0,
    "explanation": "finally 在拒绝时和成功时一样执行，因此清理运行；拒绝随后继续到 Fastify 错误处理，产生 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```js\nconst { Readable } = require('stream')\nfastify.get('/stream', () => {\n  return new Readable({ read() { this.push('ab'); this.destroy(new Error('boom')) } })\n})\n```\n客户端观察到什么？",
    "options": [
      "干净的 500 JSON 错误替换一切",
      "空的 200 且无字节",
      "Fastify 重试整条流",
      "已发送 200 下的部分响应体 'ab'，然后流错误被记录、连接终止"
    ],
    "correctIndex": 3,
    "explanation": "响应头与第一块在流失败前已在 200 下刷出。服务器只剩下记录与终止。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```js\nfastify.get('/report', async (req) => {\n  try { return await buildReport(req.signal) } catch (e) { log('stopped'); throw e }\n})\n```\n真实 socket 上报告进行中客户端断开。buildReport 内部发生什么？",
    "options": [
      "无论怎样都跑到完成",
      "signal 已中止，因此感知信号的工作停下，而不是为已离开的客户端运行",
      "没有变化；signals 仅服务器关闭时触发",
      "Fastify 自动取消 handler"
    ],
    "correctIndex": 1,
    "explanation": "客户端断开时 request.signal 中止。接收它的工作（fetch、感知信号的驱动）及时取消，而不是为无人完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```js\nlet current\nfastify.get('/me/:id', async (req) => {\n  current = req.params.id\n  await tick()\n  return { id: current }\n})\n```\n请求 /me/1 和 /me/2 并发经过 tick()。请求 1 能返回什么？",
    "options": [
      "总是 { id: '1' }",
      "路由器的错误",
      "{ id: '2' }：请求 2 在请求 1 挂起时覆盖了共享变量",
      "总是 { id: undefined }"
    ],
    "correctIndex": 2,
    "explanation": "共享外层状态是竞态：谁在对方恢复前最后写入谁赢，因此请求 1 可能读到请求 2 的 id。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```js\nfastify.decorate('settings', { region: 'eu' })\nfastify.get('/region', function (req, reply) { reply.send({ region: this.settings.region }) })\n```\n发送什么？",
    "options": [
      "{ region: 'eu' }，因为函数 handler 的 this 是实例",
      "在 undefined 上读取 this.settings 的 500",
      "{ region: undefined }",
      "404，函数 handlers 不受支持"
    ],
    "correctIndex": 0,
    "explanation": "非箭头 handlers 以封装实例为 this 被调用。因此 decorations 在函数 handlers 中可经 this.settings 到达。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "decorators"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```js\nfastify.get('/once', async (req, reply) => {\n  await reply.send({ done: true })\n  return\n})\n```\n客户端收到什么？",
    "options": [
      "{ done: true } 拼接两次",
      "覆盖发送的空 200",
      "作为响应的已发送 500 错误",
      "{ done: true } 恰好一次；await thenable reply 并返回 undefined 不会发送第二载荷"
    ],
    "correctIndex": 3,
    "explanation": "await reply 在其发送后解析；之后返回 undefined 对 Fastify 是空操作，它看到 reply.sent 不再发送。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "request-reply"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', async (req) => { return { user: { id: 7 } } })\nfastify.get('/me', (req) => ({ user: req.user ?? null }))\n```\n发送什么？",
    "options": [
      "来自 hook 返回的 { user: { id: 7 } }",
      "{ user: null }，因为 hook 的返回值不是载荷且没有东西赋值 req.user",
      "401 需要鉴权",
      "async hook 的 500"
    ],
    "correctIndex": 1,
    "explanation": "只有 handlers 把返回值变成载荷。Hooks 通过赋值请求属性（如 req.user = ...）供后续阶段读取。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Routes/",
    "topics": [
      "async-handlers",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```js\nfastify.get('/items', {\n  schema: { querystring: { type: 'object', properties: { sort: { type: 'string', enum: ['name', 'price'] } } } }\n}, (req) => ({ sort: req.query.sort }))\n```\nGET /items?sort=date 到达。会发生什么？",
    "options": [
      "handler 以 sort=date 运行",
      "sort 被强制为 'name'",
      "404，因为查询改变了路由",
      "400 验证错误；handler 从不运行"
    ],
    "correctIndex": 3,
    "explanation": "enum 限制允许的值，date 不在其中。验证在 preHandler/handler 前以 400 失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```js\n// POST /events body schema: { type: 'object', required: ['at'], properties: { at: { type: 'string', format: 'date-time' } } }\n```\n客户端 POST { \"at\": \"next-tuesday\" }。会发生什么？",
    "options": [
      "handler 原样收到该字符串",
      "400 验证错误：'at' 不是有效的 date-time",
      "格式检查把它强制为 Date",
      "201 已创建，格式仅供参考"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 的 Ajv 设置强制标准格式。非 date-time 字符串违反格式约束，在 handler 前返回 400。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```js\n// GET /secure headers schema requires x-api-key (property declared, no additionalProperties: false)\n// handler returns { ok: true }\n```\n带 x-api-key 及 host/user-agent/accept 的请求到达。会发生什么？",
    "options": [
      "因未声明响应头而 400",
      "未声明响应头在 handler 前被剥离",
      "handler 运行并返回 { ok: true }；额外响应头默认允许",
      "headers schema 的 500"
    ],
    "correctIndex": 2,
    "explanation": "headers schemas 允许未声明响应头，除非设置 additionalProperties: false，因为真实请求总是带有路由关心字段之外的标准响应头。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```js\n// POST /maybe body schema: { type: 'object', properties: { note: { type: 'string' } } } (no required)\n// handler returns { note: req.body.note ?? null }\n```\n客户端 POST {}。发送什么？",
    "options": [
      "{ note: null }；空对象通过，因为 note 不是必填",
      "400 缺少 note",
      "400 不允许空请求体",
      "{ note: '' }，由默认注入"
    ],
    "correctIndex": 0,
    "explanation": "没有 required 的 properties 使字段可选。空对象有效，handler 看到 note 为 undefined。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```js\n// POST /tags body schema: { type: 'object', properties: { name: { type: 'string' } }, additionalProperties: { type: 'string' } }\n```\n客户端 POST { \"name\": \"a\", \"tag\": 42 }。会发生什么？",
    "options": [
      "tag 以数字透传通过",
      "tag 被剥离，handler 运行",
      "name 把 tag 强制为 '42'",
      "400 验证错误：额外属性必须是字符串，42 不是"
    ],
    "correctIndex": 3,
    "explanation": "作为 schema 的 additionalProperties 按它验证每个未声明属性。tag=42 违反字符串约束，因此验证失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```js\nfastify.get('/a', { schema: { querystring: qSchema } }, handlerA)\nfastify.setValidatorCompiler(myCompiler)\nfastify.get('/b', { schema: { querystring: qSchema } }, handlerB)\n```\n哪条路由使用 myCompiler？",
    "options": [
      "两条 /a 和 /b 都用，实时重编译",
      "仅 /b：/a 在注册时已用先前的编译器编译",
      "都不是，setValidatorCompiler 仅限根",
      "仅 /a"
    ],
    "correctIndex": 1,
    "explanation": "Schemas 在路由注册时编译。在两次注册之间安装编译器仅影响之后编译的路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "configuration"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```js\nfastify.get('/bad', { schema: { querystring: { type: 'nonsense' } } }, handler)\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "发往 /bad 的第一个请求返回 500",
      "schema 被忽略，请求通过",
      "ready() 在启动时拒绝，因为 Ajv 无法编译那个虚构的 schema 类型",
      "ready() 解析；类型延迟检查"
    ],
    "correctIndex": 2,
    "explanation": "路由 schemas 在加载期间编译，因此无效 schema 类型在 ready() 快速失败。请求时失败是为坏数据保留的，不是坏 schemas。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```js\nFastify({ bodyLimit: 16 })\n// POST /small accepts JSON matching its schema, but the body is 100 bytes\n```\n超大（schema 有效）请求体得到什么响应？",
    "options": [
      "解析器的 413 Payload Too Large，在验证之前",
      "handler 运行；限制仅供参考",
      "关于大小的 400 验证错误",
      "截断的请求体到达 handler"
    ],
    "correctIndex": 0,
    "explanation": "bodyLimit 在解析时、schema 检查的上游强制。即使 schema 完美的 JSON 超过字节限制也会以 413 被拒绝。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation",
      "content-type-parsers"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```js\nfastify.post('/checked', { attachValidation: true, schema: { body: { type: 'object', required: ['name'] } } },\n  (req) => ({ err: req.validationError }))\n```\n一个有效 POST { \"name\": \"Ada\" } 到达。发送什么？",
    "options": [
      "{ err: 'validation passed' }",
      "尽管有效仍 400",
      "{ err: undefined property missing }",
      "{ err: null }；attachValidation 在验证成功时暴露 null"
    ],
    "correctIndex": 3,
    "explanation": "用 attachValidation 时，验证成功使 validationError 为 null，handler 正常运行。只有失败才附加错误对象，而不是自动回复 400。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```js\n// POST /multi body schema requires name:string and age:integer; default Ajv options (allErrors not enabled)\n```\n客户端 POST { \"age\": \"old\" }（缺 name，age 类型错）。默认 400 消息包含什么？",
    "options": [
      "两个问题拼在一条消息里",
      "仅第一个找到的问题（例如缺少必填 name），因为 allErrors 默认关闭",
      "没有消息，只有代码",
      "两个问题分别作为两个 400 响应"
    ],
    "correctIndex": 1,
    "explanation": "没有 allErrors: true 时，Ajv 在第一个失败停下，Fastify 默认格式化器报告那一个。收集每个违规需要启用 allErrors 并用拼接的格式化器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "schemas-and-validation"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```js\nfastify.get('/probe', (req) => ({ found: fastify.getSchema('nope') !== undefined }))\n```\n没有注册 schema 'nope' 时，GET /probe 发送什么？",
    "options": [
      "500，getSchema 对缺失 id 抛错",
      "一个空 schema {}",
      "来自最后一个 schema 的 { found: true }",
      "{ found: false }，因为 getSchema 对未知 id 返回 undefined"
    ],
    "correctIndex": 3,
    "explanation": "getSchema 是普通查找，缺失时返回 undefined。Handlers 可用它做特性检查，无需 try/catch。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```js\nfastify.post('/x', { schema: { body: { $ref: 'common#' } } }, handler)\nfastify.addSchema({ $id: 'common', type: 'object' })\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "它有效；编译推迟到第一个请求",
      "ready() 拒绝：路由编译时 $ref 无法解析",
      "addSchema 追溯修复该路由",
      "ready() 解析且请求体验证被跳过"
    ],
    "correctIndex": 1,
    "explanation": "路由 schemas 在注册时按当前可见 schemas 编译。之后注册共享 schema 对该路由来说太晚了。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'user', type: 'object', properties: { id: { type: 'integer' }, name: { type: 'string' } } })\nfastify.get('/me', { schema: { response: { 200: { $ref: 'user#' } } } },\n  () => ({ id: 1, name: 'Ada', passwordHash: 'x' }))\n```\n客户端收到什么？",
    "options": [
      "全部，包括 passwordHash",
      "500，因为响应 $ref 不受支持",
      "{ id: 1, name: 'Ada' }；共享 schema 整形输出并剥离机密",
      "仅 { name: 'Ada' }"
    ],
    "correctIndex": 2,
    "explanation": "序列化编译器解析共享 $ref，因此输出整形恰如内联一样遵循 'user' 定义。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "serialization"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'customer', definitions: { id: { type: 'string', pattern: '^C\\\\d+$' } } })\nfastify.addSchema({ $id: 'order', type: 'object', properties: { customerId: { $ref: 'customer#/definitions/id' } } })\n// POST /orders body: { $ref: 'order#' }\n```\n一个 POST 发送 { \"customerId\": \"X9\" }。会发生什么？",
    "options": [
      "400 验证错误：customerId 必须匹配 ^C\\\\d+$",
      "handler 运行；definitions 不强制",
      "启动时 500",
      "customerId 被强制为 X9"
    ],
    "correctIndex": 0,
    "explanation": "嵌套引用把 definitions.id 子 schema 拉进 order 的 customerId 属性，连同 pattern 一起。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'common', type: 'object', properties: { email: { type: 'string', pattern: '^[^@]+@[^@]+$' } } })\n// POST /signup body property email: { $ref: 'common#/properties/email' }\n```\n一个 POST 发送 { \"email\": \"not-an-email\" }。会发生什么？",
    "options": [
      "handler 运行；深入 properties 的 $ref 仅是文档",
      "注册时启动失败",
      "email 被自动纠正",
      "来自被引用的 email 子 schema 的 400 验证错误"
    ],
    "correctIndex": 3,
    "explanation": "JSON Pointer 片段选中 email 子 schema，其 pattern 随后像内联 schema 一样验证该字段。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.addSchema({ $id: 'pluginOnly', type: 'object' })\n})\nfastify.post('/root', { schema: { body: { $ref: 'pluginOnly#' } } }, handler)\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "有效，因为 schemas 一旦添加就是全局的",
      "启动失败：根作用域看不到插件封装的 schema",
      "ready() 解析且根验证使用它",
      "该路由被静默跳过"
    ],
    "correctIndex": 1,
    "explanation": "封装单向：子级继承祖先，从不反之。根路由对插件局部 schema 的 $ref 无法解析，加载失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```js\nconst s = { $id: 'cfg', type: 'object' }\nfastify.addSchema(s)\nfastify.addSchema(s) // identical object, second time\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "第二次调用是空操作",
      "ready() 解析，带两份副本",
      "ready() 以重复 schema 错误拒绝；内容相同不豁免 $id",
      "仅记录警告"
    ],
    "correctIndex": 2,
    "explanation": "注册表在作用域内按 $id 键控。Ajv/Fastify 即使 schemas 逐字节相同也拒绝第二次注册。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'idParams', type: 'object', properties: { id: { type: 'integer' } }, required: ['id'] })\n// GET /users/:id and GET /guides/:id both use params: { $ref: 'idParams#' }\n```\nGET /guides/abc 到达。会发生什么？",
    "options": [
      "guides 路由上的 400 验证错误，来自共享 params schema",
      "handler 以 id='abc' 运行",
      "路由器的 500",
      "id 强制为 0"
    ],
    "correctIndex": 0,
    "explanation": "两条路由引用同一已注册 params 形状，因此 integer 约束也适用于 /guides/:id。'abc' 在 handler 前验证失败。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "schemas-and-validation"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'common', definitions: { email: { type: 'string', pattern: '^[^@]+@' } } })\nfastify.post('/x', { schema: { body: { $ref: 'email#' } } }, handler)\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "有效：definitions 的键成为 schema id",
      "请求体验证被跳过",
      "使用整个 common schema",
      "ready() 拒绝，因为 'email' 不是已注册 $id；只能经 common#/definitions/email 到达"
    ],
    "correctIndex": 3,
    "explanation": "definitions 的键活在 schema 文档内，需要 JSON Pointer 路径；把键当 $id 会使引用在编译时悬空。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => { instance.addSchema({ $id: 'childOnly', type: 'object' }) })\nfastify.get('/keys', () => Object.keys(fastify.getSchemas()))\n```\n没有添加根 schemas 时，GET /keys 发送什么？",
    "options": [
      "['childOnly']",
      "[ ]（空数组）：子级的 schema 从根作用域不可见",
      "1",
      "错误：getSchemas 仅限子级"
    ],
    "correctIndex": 1,
    "explanation": "getSchemas() 报告调用方可见的注册表。封装子级的添加不出现在父级列表中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "shared-schemas",
      "encapsulation"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```js\nfastify.get('/n', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 'abc' }))\n```\n客户端收到什么？",
    "options": [
      "{ id: 'abc' } 透传",
      "{ id: 0 } 强制转换",
      "400 验证式错误",
      "500 错误：fast-json-stringify 对类型不匹配抛错，而不是强制转换"
    ],
    "correctIndex": 3,
    "explanation": "编译好的序列化器在写入时强制声明的类型。integer 属性出现字符串会抛错，Fastify 把这个序列化失败转成 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```js\nfastify.get('/n', { schema: { response: { 200: { type: 'object', required: ['id'], properties: { id: { type: 'integer' }, name: { type: 'string' } } } } } },\n  () => ({ name: 'Ada' }))\n```\n会发生什么？",
    "options": [
      "{ name: 'Ada' } 无 id 发送",
      "500 序列化错误：必填属性 id 不在载荷中",
      "id 填充为 null",
      "给客户端 400"
    ],
    "correctIndex": 1,
    "explanation": "fast-json-stringify 生成的代码在缺少必填响应属性时抛错。缺失的必填输出字段是服务器错误，不是可选遗漏。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```js\nfastify.get('/open', { schema: { response: { 200: { type: 'object', additionalProperties: true, properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, nickname: 'ada' }))\n```\n客户端收到什么？",
    "options": [
      "仅 { id: 1 }",
      "500：additionalProperties 仅限请求",
      "{ id: 1, nickname: 'ada' }，因为 additionalProperties: true 保留未列出的字段",
      "仅 { nickname: 'ada' }"
    ],
    "correctIndex": 2,
    "explanation": "默认序列化剥离未声明属性，但显式 additionalProperties: true 为此 schema 选择退出。未列出字段随后透传。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```js\nfastify.addSchema({ $id: 'created', type: 'object', properties: { id: { type: 'integer' } } })\nfastify.post('/make', { schema: { response: { 201: { $ref: 'created#' } } } },\n  (req, reply) => reply.code(201).send({ id: 9, debug: true }))\n```\n客户端收到什么？",
    "options": [
      "仅 { id: 9 }，由共享的 201 schema 整形",
      "{ id: 9, debug: true }",
      "500，响应 $ref 无效",
      "201 空响应体"
    ],
    "correctIndex": 0,
    "explanation": "201 响应 schema 解析共享定义并剥离未声明的 debug。按状态码的 $ref schemas 行为恰如内联。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "shared-schemas"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```js\n// response schemas: { default: { properties: { ok: { type: 'boolean' } } }, 200: { properties: { id: { type: 'integer' } } } }\nfastify.get('/s', (req, reply) => reply.code(201).send({ id: 5, ok: true }))\n```\n在 201 时客户端收到什么？",
    "options": [
      "经 200 schema 的 { id: 5 }",
      "两个字段都有",
      "序列化错误",
      "经 default schema 的 { ok: true }，因为 201 没有确切键"
    ],
    "correctIndex": 3,
    "explanation": "没有确切的 201 条目（也没有 2xx 范围键）时，适用默认响应 schema。只有它声明的 ok 属性留下来。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```js\nfastify.setSerializerCompiler(() => (data) => JSON.stringify(data))\nfastify.get('/leak', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, secret: 's' }))\n```\n客户端收到什么？",
    "options": [
      "仅 { id: 1 }，下游仍强制 schema",
      "{ id: 1, secret: 's' }：自定义编译器忽略了 schema，因此没什么剥离 secret",
      "500",
      "空响应体"
    ],
    "correctIndex": 1,
    "explanation": "替换序列化编译器就替换全部整形。只做 JSON.stringify 的编译器会发送 handler 的完整对象，机密包括在内。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```js\n// 200 schema properties declared in order: a, then b\nfastify.get('/order', { schema: { response: { 200: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' } } } } } },\n  () => ({ b: 1, a: 2 }))\n```\n发送的确切响应体文本是什么？",
    "options": [
      "{\"b\":1,\"a\":2}，handler 插入顺序",
      "每请求随机",
      "{\"a\":2,\"b\":1}，schema 声明顺序",
      "按反字母序排序"
    ],
    "correctIndex": 2,
    "explanation": "fast-json-stringify 按遍历 schema 输出属性，而不是返回的对象。Schema 的 a、b 顺序胜过 handler 的 b、a 插入顺序。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```js\nfastify.get('/doc', { exposeHeadRoute: true, schema: { response: { 200: { type: 'object', properties: { title: { type: 'string' } } } } } },\n  () => ({ title: 'Hi' }))\n```\n发出 HEAD /doc 请求。它携带什么响应体和 content-length？",
    "options": [
      "响应体无条件为空，但 content-length 等于 GET 响应体的长度（{\"title\":\"Hi\"} 的序列化大小）",
      "响应体 {\"title\":\"Hi\"}，带其长度",
      "404，HEAD 孪生忽略 schemas",
      "content-length 对 HEAD 总是 0"
    ],
    "correctIndex": 0,
    "explanation": "HEAD 孪生经 GET schema 序列化以计算响应头，然后抑制字节。因此 content-length 与 GET 本应发送的匹配。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "routing"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```js\nfastify.get('/first', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 1, secret: 's' }))\nfastify.setSerializerCompiler(() => (data) => JSON.stringify(data))\nfastify.get('/second', { schema: { response: { 200: { type: 'object', properties: { id: { type: 'integer' } } } } } },\n  () => ({ id: 2, secret: 's' }))\n```\n两条路由各发送什么？",
    "options": [
      "/first 泄漏 secret，/second 剥离它",
      "两条都剥离 secret",
      "两条都泄漏 secret",
      "/first 只发送 { id: 1 }；/second 经迟到的自定义编译器泄漏 secret"
    ],
    "correctIndex": 3,
    "explanation": "序列化器在注册时逐条编译。/first 捕获了默认编译器；之后注册的 /second 得到透传编译器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization",
      "configuration"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```js\nfastify.get('/ex', { schema: { response: { 200: { type: 'object', properties: { name: { type: 'string', example: 'Ada' } } } } } },\n  () => ({}))\n```\n客户端收到什么？",
    "options": [
      "来自 example 的 { name: 'Ada' }",
      "空对象 {}：example 仅是文档，不填充任何内容",
      "name 的 required 式失败 500",
      "{ name: '' }"
    ],
    "correctIndex": 1,
    "explanation": "example 之类的注释从不喂给序列化器。name 缺失且非必填时，输出就是空对象。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/",
    "topics": [
      "serialization"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```js\nfastify.addHook('onRequest', (req, reply, done) => {\n  if (!req.headers.authorization) reply.code(401).send({ error: 'unauth' })\n  else done()\n})\nfastify.post('/x', handler)\n```\n一个无 Authorization 且 JSON 请求体格式错误的 POST /x 到达。返回什么状态？",
    "options": [
      "JSON 解析的 400",
      "hook 的 500",
      "handler 的 201",
      "onRequest hook 的 401；解析从未发生"
    ],
    "correctIndex": 3,
    "explanation": "onRequest 在解析之前，因此提前的 401 在格式错误的请求体被触碰前短路。坏 JSON 无关紧要。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```js\nfastify.addHook('onRoute', (routeOptions) => {\n  routeOptions.preSerialization = async (req, reply, payload) => ({ wrapped: payload })\n})\nfastify.get('/a', () => ({ id: 1 }))\nfastify.get('/b', () => ({ id: 2 }))\n```\nGET /a 和 GET /b 发送什么？",
    "options": [
      "未包装的对象；onRoute 每请求运行，太晚",
      "{ wrapped: { id: 1 } } 和 { wrapped: { id: 2 } }，因为 onRoute 在注册时修改了每条路由的选项",
      "两条都 500",
      "仅 hook 前注册的路由有 { wrapped: ... }"
    ],
    "correctIndex": 1,
    "explanation": "onRoute 在注册时以可变选项对象触发。在那里追加 preSerialization hook 把包装烘焙进之后定义的每条路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "routing"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```js\nlet timeouts = 0\nfastify.addHook('onTimeout', () => { timeouts++ })\nfastify.get('/fast', () => ({ ok: true }))\n```\n正常 GET /fast 之后（任何地方都没配置超时），timeouts 是多少？",
    "options": [
      "1，onTimeout 每请求触发",
      "它在注册时抛错",
      "0：没有武装超时，onTimeout 从不触发",
      "2（请求 + 响应）"
    ],
    "correctIndex": 2,
    "explanation": "onTimeout 只对已配置的超时反应。没有服务器超时也没有 handlerTimeout 的普通快请求不产生超时事件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```js\nfastify.addHook('onSend', (req, reply, payload, done) => { reply.header('x-build', '7'); done() })\nfastify.get('/boom', () => { throw Object.assign(new Error('no'), { statusCode: 403 }) })\n```\n403 错误响应携带哪些响应头？",
    "options": [
      "x-build: 7，因为错误响应出去时途经 onSend",
      "onSend 没有任何响应头；它只看成功",
      "x-build 仅在 200",
      "该 hook 让响应出错"
    ],
    "correctIndex": 0,
    "explanation": "错误 handler 的载荷与 handler 载荷走同一发送路径，包括 onSend。因此盖响应头 hooks 也适用于错误。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "error-handling"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```js\nconst seen = []\nfastify.addHook('onResponse', (req, reply, done) => { seen.push(req.url); done() })\nfastify.addHook('preHandler', (req, reply, done) => { reply.code(429).send({ error: 'slow down' }) })\nfastify.get('/limited', handler)\n```\nGET /limited 之后，seen 是什么？",
    "options": [
      "[]，因为 handler 从未运行",
      "onResponse 的异常",
      "['/limited', '/limited'] 两次",
      "['/limited']，因为 onResponse 对提前回复仍触发"
    ],
    "correctIndex": 3,
    "explanation": "提前回复跳过下游 hooks 和 handler，但响应完成 hooks 仍运行。因此 onResponse 中的日志能捕获被短路的请求。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```js\nlet calls = 0\nconst count = () => { calls++ }\nfastify.addHook('preHandler', count)\nfastify.addHook('preHandler', count)\nfastify.get('/c', () => ({ calls }))\n```\nGET /c 返回什么？",
    "options": [
      "{ calls: 1 } 已去重",
      "{ calls: 2 }；同一函数注册两次运行两次",
      "{ calls: 0 }",
      "启动抛 duplicate hook"
    ],
    "correctIndex": 1,
    "explanation": "Hooks 是没有去重的有序列表。同一函数追加两次每请求执行两次。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```js\nfastify.addHook('onReady', async () => { throw new Error('warmup failed') })\nawait fastify.listen({ port: 0 })\n```\n会发生什么？",
    "options": [
      "服务器监听；onReady 错误只是警告",
      "仅第一个请求失败",
      "listen() 以 'warmup failed' 拒绝，服务器不开始对外服务",
      "错误被重试直至成功"
    ],
    "correctIndex": 2,
    "explanation": "onReady hooks 作为加载的一部分被 await。拒绝中止启动，因此 listen() 拒绝，而不是从半预热的应用对外服务。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```js\nconst slow = async () => { await sleep(120); return { done: true } }\nfastify.get('/impatient', { handlerTimeout: 50 }, slow)\nfastify.get('/patient', slow)\n```\nGET /impatient 和 GET /patient 到达。哪里不同？",
    "options": [
      "/impatient 超时（约 50ms，onTimeout 触发），而 /patient 正常完成",
      "两条都在 50ms 超时",
      "两条都成功；handlerTimeout 对 async handlers 被忽略",
      "/patient 超时，/impatient 不超时"
    ],
    "correctIndex": 0,
    "explanation": "handlerTimeout 是叠在服务器默认之上的按路由覆盖。同一慢 handler 在一条路由被切断，在另一条允许完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks",
      "configuration"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```js\nfastify.addHook('preHandler', (req, reply, done) => { reply.code(403).send({ error: 'no' }) })\nfastify.addHook('onSend', (req, reply, payload, done) => { reply.header('x-checked', '1'); done() })\nfastify.get('/guarded', handler)\n```\nGET /guarded 返回什么？",
    "options": [
      "403 且无 x-checked；onSend 对 hook 回复被跳过",
      "handler 的 200",
      "双重发送的 500",
      "403 带 x-checked: 1，因为提前载荷仍途经 onSend"
    ],
    "correctIndex": 3,
    "explanation": "从 hook 发送结束生命周期推进，但不结束发送路径：序列化和 onSend 仍处理提前回复。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```js\nfastify.addHook('whenever', () => {})\nawait fastify.ready()\n```\n会发生什么？",
    "options": [
      "ready() 解析；未知 hooks 被存储供稍后",
      "启动对未知名称 'whenever' 抛出无效 hook 错误",
      "它静默变成 preHandler",
      "它在 close() 时运行"
    ],
    "correctIndex": 1,
    "explanation": "hook 名对照 Fastify 已知集合校验。'whenever' 之类拼写错误在注册时大声失败，而不是变成静默失效的 hook。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Lifecycle/",
    "topics": [
      "lifecycle-hooks"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```js\nfastify.post('/form', (req) => ({ body: req.body }))\n```\nContent-Type application/x-www-form-urlencoded、请求体 'a=1' 的 POST /form 到达（无表单插件）。会发生什么？",
    "options": [
      "handler 以 body { a: '1' } 运行",
      "400 JSON 无效",
      "请求体以原始字符串 'a=1' 到达",
      "415 Unsupported Media Type；该类型没有注册解析器"
    ],
    "correctIndex": 3,
    "explanation": "Core 默认只注册 JSON 和 text/plain 解析器。Form-urlencoded 需要 @fastify/formbody；未匹配类型得到 415。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```js\nfastify.get('/nobody', (req) => ({ t: typeof req.body }))\n```\n无请求体的 GET /nobody 到达。发送什么？",
    "options": [
      "{ t: 'object' }",
      "{ t: 'undefined' }；无请求体请求没有解析器运行",
      "{ t: 'string' }",
      "{ t: 'null' }"
    ],
    "correctIndex": 1,
    "explanation": "只有存在请求体时才运行解析器。普通 GET 时 request.body 保持 undefined，typeof 正好报告这一点。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```js\nfastify.post('/yaml', (req) => ({ v: req.body.v }))\nfastify.addContentTypeParser('application/yaml', { parseAs: 'string' }, async (req, body) => ({ v: body.trim() }))\n```\nlisten() 之前一个 POST /yaml（'application/yaml'，请求体 'x'）到达。发送什么？",
    "options": [
      "415，解析器注册太晚",
      "解析器的 500",
      "{ v: 'x' }；解析器查找是每请求的，因此延迟注册仍适用",
      "{ v: undefined }"
    ],
    "correctIndex": 2,
    "explanation": "与 schema 编译不同，解析器解析是每请求的。路由之后、对外服务之前注册仍然有效。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```js\n// root: default JSON parser. Plugin (prefix /p) removes and replaces application/json with a parser wrapping { wrapped: parsed }.\n// POST /root-echo and POST /p/echo handlers both return req.body\n```\nPOST /p/echo 带 {\"a\":1} 到达。其 handler 看到什么？",
    "options": [
      "插件作用域内的 { wrapped: { a: 1 } }，而根路由保留默认解析器",
      "{ a: 1 } 不变，覆盖不能作用域化",
      "插件内 415",
      "两条路由都被包装"
    ],
    "correctIndex": 0,
    "explanation": "内容类型解析器遵守封装：插件的替换解析器只管其子树。根路由继续用继承的默认。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers",
      "encapsulation"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('application/x-pair', { parseAs: 'string' }, async (req, body) => {\n  const [k, v] = body.split(':')\n  return { [k]: v }\n})\nfastify.post('/pair', (req) => req.body)\n```\n一个请求体 'lang:en' 的 POST /pair 到达。发送什么？",
    "options": [
      "'lang:en' 原始字符串",
      "400，parsers 必须返回字符串",
      "415 不支持的自定义类型",
      "{ lang: 'en' }，解析器的返回值成为 req.body"
    ],
    "correctIndex": 3,
    "explanation": "async 解析器解析到的任何值原样赋给 request.body。验证和 handler 随后处理该对象。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('text/plain', { parseAs: 'string' }, async (req, body) => ({ body }))\nfastify.post('/echo', (req) => req.body)\n```\n一个 POST 以 Content-Type text/plain; charset=iso-8859-1 发送单字节 0xE9。回显什么？",
    "options": [
      "UTF-8 解码出的替换字符",
      "é (U+00E9)，按声明的 ISO-8859-1 字符集解码",
      "Buffer",
      "400 不支持的字符集"
    ],
    "correctIndex": 1,
    "explanation": "字符串解析器按 charset 参数解码（默认 UTF-8）。0xE9 在 ISO-8859-1 中是 é，因此 handler 收到那个字符。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```js\nfastify.post('/j', (req) => ({ a: req.body.a }))\n```\n一个 POST /j 以 Content-Type 'Application/JSON' 发送请求体 {\"a\":5}。发送什么？",
    "options": [
      "415，媒体类型大小写敏感",
      "400 JSON 无效",
      "{ a: 5 }；媒体类型匹配大小写不敏感",
      "请求体为原始字符串"
    ],
    "correctIndex": 2,
    "explanation": "MIME 类型 token 大小写不敏感，Fastify 在解析器查找时归一化。Application/JSON 解析到内置 JSON 解析器。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser('application/x-stream', async (req, payload) => {\n  const chunks = []\n  for await (const c of payload) chunks.push(c)\n  return { text: Buffer.concat(chunks).toString().toUpperCase() }\n})\nfastify.post('/up', (req) => req.body)\n```\n没有 parseAs，一个 POST /up 发送 'hey'。回什么？",
    "options": [
      "{ text: 'HEY' }；解析器收到原始流并消费它",
      "415，parseAs 是强制的",
      "Fastify 转小写的 { text: 'hey' }",
      "挂起的请求"
    ],
    "correctIndex": 0,
    "explanation": "省略 parseAs 会把传入流交给解析器。流式解析器自行读取数据块，返回归一化值作 req.body。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```js\nfastify.post('/j', handler)\n```\n一个 POST /j 以 Content-Type application/json 发送请求体 '{oops'。会发生什么？",
    "options": [
      "handler 以 body undefined 运行",
      "415 不支持的媒体类型",
      "500 未处理",
      "JSON 解析器在验证/handler 前的 400"
    ],
    "correctIndex": 3,
    "explanation": "内置 JSON 解析器把语法错误转成 400 响应。格式错误的 JSON 从不到达 schema 验证或 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```js\nfastify.addContentTypeParser(['text/csv', 'text/tsv'], { parseAs: 'string' }, async (req, body) => ({ rows: body.trim().split('\\n').length }))\nfastify.post('/rows', (req) => req.body)\n```\n一个 Content-Type text/tsv、两行内容的 POST /rows 到达。发送什么？",
    "options": [
      "text/tsv 的 415；仅注册了 text/csv",
      "{ rows: 2 }；数组注册使两种类型共用一个解析器",
      "JSON 解析器的 400",
      "{ rows: 1 }"
    ],
    "correctIndex": 1,
    "explanation": "addContentTypeParser 接受共用一个解析器的媒体类型数组。因此 text/tsv 在这里恰如 text/csv 一样解析。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/ContentTypeParser/",
    "topics": [
      "content-type-parsers"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```js\nfastify.register((instance, opts, done) => { /* async work done, done never called */ })\nconst result = await Promise.race([fastify.ready().then(() => 'ready'), sleep(200).then(() => 'timeout')])\n```\nresult 是什么？",
    "options": [
      "'ready'：avvio 自动对缺失 done 超时",
      "ready() 在默认 1s 超时后解析",
      "插件被跳过，其路由 404",
      "'timeout'：callback 插件从未发出完成信号，ready() 永不解析"
    ],
    "correctIndex": 3,
    "explanation": "Callback 风格插件仅经 done() 发出完成。忘了它会让加载队列无限停滞；没有自动超时救援。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```js\nconst needsDb = fp(async (instance) => { instance.get('/db', () => ({ ok: !!instance.db })) }, { name: 'needsDb', dependencies: ['db'] })\nfastify.register(needsDb)\nawait fastify.ready().catch(e => e.message)\n```\n没有名为 'db' 的插件注册过。ready() 做什么？",
    "options": [
      "解析；dependencies 仅供参考",
      "以指名 'db' 的缺失依赖错误拒绝",
      "ready() 解析且 instance.db 为 undefined",
      "Fastify 自动注册空的 db 插件"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin 元数据被强制：插件加载时声明的依赖必须已注册。缺失时以依赖错误中止加载。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => { instance.get('/users', () => ({ list: true })) }, { prefix: '/v1' })\n```\nGET /v1/users 和 GET /users 经 inject()。会发生什么？",
    "options": [
      "两者都 200",
      "两种写法都 200，prefix 是装饰",
      "/v1/users 200，/users 404：prefix 给插件路由加了命名空间",
      "GET /users 返回 301 到 /v1/users"
    ],
    "correctIndex": 2,
    "explanation": "prefix 加到插件上下文每条路由之前。无前缀写法是不同的路径，会未命中。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```js\nconst stamp = fp(async (instance) => { instance.addHook('onRequest', (req, reply, done) => { reply.header('x-stamp', '1'); done() }) })\nfastify.register(stamp)\nfastify.get('/root-route', () => ({ ok: true }))\n```\nGET /root-route 响应头包含 x-stamp 吗？",
    "options": [
      "包含：fp 插件在父上下文运行，因此它们的 hooks 适用于根路由",
      "不包含：hooks 总是限于其插件",
      "x-stamp 仅出现在插件路由上，而插件路由没有",
      "该 hook 在根路由上抛错"
    ],
    "correctIndex": 0,
    "explanation": "skip-override 使插件完全成为父上下文的一部分——包括 hooks。这是横切插件的预期机制。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.register(async (child) => { child.get('/inner', () => ({ where: 'inner' })) })\n})\nawait fastify.ready()\nconst res = await fastify.inject({ url: '/inner' })\n```\nready() 之后 res 含什么？",
    "options": [
      "404；嵌套路由需要自己的 listen",
      "404，直到第一个请求触发延迟加载",
      "/inner 只存在于插件前缀内",
      "{ where: 'inner' } 带 200：嵌套注册作为加载树一部分在 ready() 前落定"
    ],
    "correctIndex": 3,
    "explanation": "Avvio 深度优先加载插件树：父级在内部注册落定前不完成。因此 ready() 保证 /inner 存在。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.register(async () => { order.push('plugin') })\nfastify.after(() => { order.push('after') })\nfastify.register(async () => { order.push('later') })\nawait fastify.ready()\nconsole.log(order.join(','))\n```\n打印什么？",
    "options": [
      "after,plugin,later",
      "plugin,after,later",
      "later,plugin,after",
      "plugin,later,after"
    ],
    "correctIndex": 1,
    "explanation": "after() 把其回调入队加载序列，因此它在其前注册的一切之后、后续注册加载之前运行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```js\nasync function greet(instance, opts) { instance.get('/hello', () => ({ msg: opts.msg })) }\nfastify.register(greet, { prefix: '/en', msg: 'hi' })\nfastify.register(greet, { prefix: '/fr', msg: 'salut' })\nawait fastify.ready()\n```\nGET /en/hello 和 GET /fr/hello 经 inject()。发送什么？",
    "options": [
      "启动抛 duplicate plugin",
      "只有第二次注册胜出",
      "两者都 200，各带自己的 msg（两个独立封装实例）",
      "两者都返回第一个 msg hi"
    ],
    "correctIndex": 2,
    "explanation": "每次 register() 创建带自己选项的新封装上下文。同一插件函数在不同前缀下表现为两个独立插件。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance, opts) => { instance.get('/token', () => ({ token: opts.token })) }, { token: 'abc' })\n```\nGET /token 经 inject()。发送什么？",
    "options": [
      "来自选项对象的 { token: 'abc' }",
      "{ token: undefined }；opts 是仅 register 用的元数据",
      "来自 register 元数据的 { token: 'prefix' }",
      "500：选项对象被禁止"
    ],
    "correctIndex": 0,
    "explanation": "传给 register() 的选项作为插件函数的第二个参数交付。没有任何东西自动 decorate；插件决定暴露什么。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```js\nfastify.register(async () => { throw new Error('db down') })\nfastify.ready((err) => { console.log('ready err:', err && err.message) })\n```\n回调收到什么？",
    "options": [
      "err === null 且服务器被标记 ready",
      "没有回调触发；ready 挂起",
      "错误反而以未处理拒绝抛出",
      "消息为 'db down' 的 err：async 插件的拒绝交付给 ready 的回调"
    ],
    "correctIndex": 3,
    "explanation": "ready(cb) 把任何加载失败作为第一个参数收到。async 插件的拒绝落到那里，而不是让进程未捕获崩溃。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```js\nfunction manual(instance, opts, done) { instance.decorate('sharedUtil', () => 'u'); done() }\nmanual[Symbol.for('skip-override')] = true\nfastify.register(manual)\nfastify.get('/u', function (req, reply) { reply.send({ v: this.sharedUtil() }) })\n```\nGET /u 经 inject()。会发生什么？",
    "options": [
      "500：没有 fastify-plugin 时 sharedUtil 在根不可见",
      "{ v: 'u' }：手动 skip-override 标记让插件在根上下文运行",
      "静默的 { v: undefined }",
      "启动重复 decoration 错误"
    ],
    "correctIndex": 1,
    "explanation": "Symbol.for('skip-override') 戳记正是 fastify-plugin 设置的。Avvio 看到它并在父上下文运行 manual()，包括 decorations。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Plugins/",
    "topics": [
      "plugins",
      "encapsulation"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```js\nfastify.decorate('env', 'prod')\nfastify.register(async (instance) => {\n  instance.get('/env', () => ({ env: instance.env }))\n})\n```\nGET /env 经 inject()。发送什么？",
    "options": [
      "{ env: undefined }",
      "500：子级不能读根 decorations",
      "{ env: 'child' }",
      "{ env: 'prod' }，经原型链继承"
    ],
    "correctIndex": 3,
    "explanation": "封装实例继承其父级，因此读取向上走到根 decorations。只有赋值会遮蔽；普通读取解析继承值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```js\nfastify.decorate('mode', 'root')\nfastify.register(async (instance) => {\n  instance.decorate('mode', 'child')\n  instance.get('/mode', () => ({ mode: instance.mode }))\n})\nfastify.get('/mode', () => ({ mode: fastify.mode }))\n```\n两条 /mode 路由都经 inject()。发送什么？",
    "options": [
      "子路由 'root'，根路由 'child'",
      "插件路由 'child'，根路由 'root'：子级的 decoration 只在其作用域内遮蔽",
      "两者都是 'root'",
      "两者都是 'child'"
    ],
    "correctIndex": 1,
    "explanation": "子级 decorate() 创建遮蔽继承值的自有属性。父实例保留其原始值不变。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```js\nfastify.decorate('data', [])\nfastify.register(async (instance) => {\n  instance.decorate('data', []) // own copy in child scope\n  instance.get('/push', () => { instance.data.push('child'); return { root: fastify.data.length } })\n})\n```\nGET /push 经 inject()。报告的根长度是多少？",
    "options": [
      "1：push 经继承向上泄漏",
      "500 重复 decoration",
      "0：子级用自己的数组遮蔽了 data，因此其 push 不触碰根数组",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "在子级赋值（这里经 decorate）创建自有属性。变更那个自有数组会让父级数组保持原样。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```js\nasync function storePlugin(instance, opts) { instance.decorate('cache', opts.name); instance.get('/who', () => ({ cache: instance.cache })) }\nfastify.register(storePlugin, { prefix: '/a', name: 'A' })\nfastify.register(storePlugin, { prefix: '/b', name: 'B' })\n```\nGET /a/who 和 GET /b/who 经 inject()。发送什么？",
    "options": [
      "先 A 后 B：同级作用域各持有独立同名 decorations",
      "两者都是 A（第一次注册胜出）",
      "两者都是 B",
      "启动重复 decoration 错误"
    ],
    "correctIndex": 0,
    "explanation": "同级是独立上下文，因此同名 decoration 可以共存。每条路由从自己的作用域链读取该 decoration。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```js\nconst hits = []\nfastify.register(async (instance) => {\n  instance.addHook('preHandler', (req, reply, done) => { hits.push('plugin'); done() })\n  instance.get('/inside', () => ({ ok: true }))\n})\nfastify.get('/outside', () => ({ ok: true }))\n```\nGET /inside 然后 GET /outside 之后，hits 是什么？",
    "options": [
      "['plugin', 'plugin']",
      "[]：作用域 hooks 永不运行",
      "['plugin', 'outside'] 标签",
      "仅 ['plugin']：outside 请求不触发插件作用域 hook"
    ],
    "correctIndex": 3,
    "explanation": "Hooks 活在添加它的上下文，只向下继承。插件 hook 只包裹其自身路由，从不包裹父级或同级路由。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```js\nconst util = fp(async (instance) => { instance.decorate('util', () => 'shared') })\nfastify.register(util)\nfastify.register(async (instance) => { instance.get('/sibling', function (req, reply) { reply.send({ v: this.util() }) }) })\n```\nGET /sibling 经 inject()。发送什么？",
    "options": [
      "500：同级作用域从不看 decorations",
      "{ v: 'shared' }：fp 插件 decorate 了两个同级共同继承的父上下文",
      "{ v: undefined }",
      "404：/sibling 被封装走了"
    ],
    "correctIndex": 1,
    "explanation": "fastify-plugin 为 util 插件打破封装，decorate 共享父级。同级路由随后可经其自身继承链读取它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "plugins"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```js\nfastify.decorate('version', 'v3')\nfastify.register(async (a) => { a.register(async (b) => { b.get('/from-grandchild', () => ({ v: b.version })) }) })\n```\nGET /from-grandchild 经 inject()。发送什么？",
    "options": [
      "{ v: undefined }：继承止于一层",
      "启动时 500",
      "{ v: 'v3' }：原型继承跨代传递",
      "{ v: 'v3' } 仅 listen 之后"
    ],
    "correctIndex": 2,
    "explanation": "每上下文原型链接其父级，父级链接其父级。因此根 decorations 在任何深度都能解析，除非更靠近叶子处被遮蔽。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.addSchema({ $id: 'local', type: 'object', properties: { n: { type: 'integer' } } })\n  instance.post('/local-route', { schema: { body: { $ref: 'local#' } } }, (req) => ({ n: req.body.n }))\n})\n```\nPOST /local-route 带 { \"n\": 4 } 到达。会发生什么？",
    "options": [
      "{ n: 4 } 带 200：schema 在其自身作用域内可见",
      "400 启动式失败：局部 schemas 不能被 $ref",
      "请求时 500",
      "415 缺少解析器"
    ],
    "correctIndex": 0,
    "explanation": "作用域内注册的 schema 对该作用域及其后代可见。插件自身路由引用 'local#' 正常编译并验证。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "shared-schemas"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.decorateRequest('tenant', null)\n  instance.get('/t', (req) => ({ t: req.tenant }))\n})\nfastify.get('/root-t', (req) => ({ t: req.tenant ?? 'none' }))\n```\nGET /root-t 经 inject()。发送什么？",
    "options": [
      "来自插件 decoration 的 { t: null }",
      "根上读取 req.tenant 的 500",
      "{ t: undefined } 原样序列化",
      "{ t: 'none' }：request decoration 只存在于插件作用域的 request 原型上"
    ],
    "correctIndex": 3,
    "explanation": "封装插件内 decorateRequest 落到该上下文的 request 原型上。根上下文请求从未获得该属性，因此 ?? 回退触发。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```js\nconst SYM = Symbol('cfg')\nfastify.decorate(SYM, 'root-cfg')\nfastify.register(async (instance) => { instance.get('/sym', () => ({ v: instance.getDecorator(SYM) })) })\n```\nGET /sym 经 inject()。发送什么？",
    "options": [
      "500：getDecorator 需要字符串键",
      "{ v: 'root-cfg' }：子级经 getDecorator 读取祖先的 Symbol decoration",
      "仅子级作用域里 { v: undefined }",
      "启动冲突错误"
    ],
    "correctIndex": 1,
    "explanation": "Symbol decorations 像字符串一样继承，getDecorator 接受 symbols。孙作用域把 SYM 解析为根的值。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Encapsulation/",
    "topics": [
      "encapsulation",
      "decorators"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```js\ntry { fastify.decorate('listen', () => {}) ; console.log('ok') } catch (e) { console.log('threw') }\n```\n打印什么？",
    "options": [
      "ok：decorations 可遮蔽任何东西",
      "ok，但 listen 被替换",
      "什么也不打印：进程退出",
      "threw：'listen' 已存在于实例上，因此 decorate 拒绝它"
    ],
    "correctIndex": 3,
    "explanation": "Fastify 自己的 API 在实例上占用 listen 之类名称。decorate() 检查已有属性并抛错，而不是覆盖核心方法。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```js\nfastify.decorateRequest('attempt', function () { return (this.count = (this.count ?? 0) + 1) })\nfastify.get('/a', (req) => ({ n: req.attempt() }))\n```\nGET /a 到达。发送什么？",
    "options": [
      "{ n: undefined }：decorations 只是值",
      "{ n: 1 }：存储的函数可在请求上调用且未被自动调用",
      "500：请求函数需要 reply 上下文",
      "{ n: function } 序列化"
    ],
    "correctIndex": 1,
    "explanation": "decorateRequest 原样存储值。Handler 显式调用它；内部的 this 是请求，因为它被以 req.attempt() 调用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```js\nlet calls = 0\nfastify.decorate('seq', { get() { return ++calls } })\nfastify.get('/s', () => ({ a: fastify.seq, b: fastify.seq }))\n```\nGET /s 到达。发送什么？",
    "options": [
      "{ a: 1, b: 1 }，decoration 时缓存",
      "500：decorate 不支持 getters",
      "{ a: 1, b: 2 }：getter 每次访问重新运行",
      "{ a: undefined, b: undefined }"
    ],
    "correctIndex": 2,
    "explanation": "getter decorations 定义访问器属性，因此每次读取都再次执行 getter。Fastify 不替你记忆化。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```js\nfastify.register(async (instance) => {\n  instance.decorateRequest('user', null)\n  instance.get('/me', (req) => ({ user: req.user }))\n})\nfastify.get('/root-me', (req) => ({ user: req.user ?? 'anon' }))\n```\nGET /root-me 到达。发送什么？",
    "options": [
      "{ user: 'anon' }：插件作用域 request decoration 在根不存在",
      "从插件继承的 { user: null }",
      "启动时 500",
      "{ user: undefined } 原样序列化"
    ],
    "correctIndex": 0,
    "explanation": "request decorations 限于定义它们的上下文。根请求没有 user 属性，因此 ?? 'anon' 回退适用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "encapsulation"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```js\nconst SYM = Symbol('hidden')\nfastify.decorate(SYM, 42)\nfastify.get('/keys', () => ({ list: Object.keys(fastify), sym: fastify.getDecorator(SYM) }))\n```\nGET /keys 到达。发送什么？",
    "options": [
      "list 包含每个 decoration 包括 symbol 的值，sym 为 42",
      "sym undefined；getDecorator 拒绝 symbols",
      "启动时 Symbol decoration 抛错",
      "list 不含 Symbol 键（Object.keys 仅字符串），sym 为 42"
    ],
    "correctIndex": 3,
    "explanation": "Object.keys 只枚举字符串键，因此 Symbol decorations 从不出现在这里——却仍可经同一 symbol 完美读取。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```js\nfastify.decorateReply('fail', function (msg) { return this.code(400).send({ error: msg }) })\nfastify.setErrorHandler((error, req, reply) => reply.fail(error.message))\nfastify.get('/x', () => { throw new Error('bad input') })\n```\nGET /x 到达。发送什么？",
    "options": [
      "500 默认错误形状；reply decorations 在错误上消失",
      "经错误 handler 内根 reply decoration 的 400 { error: 'bad input' }",
      "带 200 的 { error: 'bad input' }",
      "fail decoration 在错误处理中抛错"
    ],
    "correctIndex": 1,
    "explanation": "根 reply decorations 活在共享 reply 原型上，因此错误 handler 的 replies 也携带它们。自定义 handler 可用 reply.fail() 回答。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "error-handling"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```js\nfastify.decorateReply('meta', { count: 0 })\nfastify.addHook('preHandler', async (req) => { req.reply.meta.count++ })\nfastify.get('/m', (req, reply) => ({ count: reply.meta.count }))\n```\n两个连续 GET /m 请求到达。counts 是什么？",
    "options": [
      "先 1 后 1：每个 reply 得到新副本",
      "先 0 后 0：hooks 不能变更 reply decorations",
      "先 1 后 2：对象默认值跨 replies 共享，直到重新赋值",
      "500：meta 只读"
    ],
    "correctIndex": 2,
    "explanation": "普通对象 decoration 是 reply 原型上一个共享引用。变更它会跨请求保留，与重新给 reply.meta 赋值不同。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "request-reply"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```js\nfastify.decorate('util', function () { return this.label })\nfastify.decorate('label', 'L')\nfastify.get('/u', () => { const u = fastify.util; return { v: u() } })\n```\nGET /u 到达（严格模式模块）。会发生什么？",
    "options": [
      "500：脱离调用丢失 this（严格模式为 undefined），因此 this.label 抛错",
      "{ v: 'L' }；提取保留绑定",
      "{ v: undefined }",
      "404 路由未找到"
    ],
    "correctIndex": 0,
    "explanation": "Fastify 未绑定地存储 decorations。以 fastify.util() 调用时 this 会是实例，但提取的 const u 裸调用没有接收者。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```js\nconst plugin = fp(async (instance) => {\n  if (!instance.hasDecorator('cfg')) instance.decorate('cfg', { mode: 'x' })\n  instance.get('/cfg', () => instance.cfg)\n})\nfastify.register(plugin)\nfastify.register(plugin)\nawait fastify.ready()\n```\n启动时和 GET /cfg 时发生什么？",
    "options": [
      "ready() 在第二次加载时因重复 decoration 拒绝",
      "只有第一条 /cfg 路由存在且 500",
      "启动警告但 mode 为 undefined",
      "ready() 解析；防护使第二次注册复用 'cfg'，/cfg 发送 { mode: 'x' }"
    ],
    "correctIndex": 3,
    "explanation": "hasDecorator 防护合作型插件避免重复注册。第二次加载发现 cfg 存在，跳过重新 decorate，而不是抛错。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators",
      "plugins"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```js\nfastify.decorate('answer', 42)\nfastify.get('/a', function (req, reply) { const a = this.answer; reply.send({ a }) })\n```\nGET /a 到达。发送什么？",
    "options": [
      "500：handlers 中没有 this",
      "{ a: 42 }：函数 handler 的 this 是携带该 decoration 的实例",
      "{ a: undefined }",
      "404"
    ],
    "correctIndex": 1,
    "explanation": "普通函数 handlers 以封装实例为 this 被调用，因此以实例为主题的 decorations 可直接读取。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Decorators/",
    "topics": [
      "decorators"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ keepAliveTimeout: 10 })\napp.get('/ping', () => ({ ok: true }))\nawait app.listen({ port: 3000 })\n```\n一个 keep-alive 客户端发送 GET /ping，等 100ms，然后在同一 agent 上再发送 GET /ping。socket 会怎样？",
    "options": [
      "两次请求复用一个 socket（10 对 sockets 被忽略）",
      "服务器进程 10ms 后退出",
      "第二个请求挂起",
      "空闲 socket 在约 10ms 后关闭；第二个请求打开新连接"
    ],
    "correctIndex": 3,
    "explanation": "keepAliveTimeout 界定空闲 keep-alive sockets 保留多久。长于 10ms 的间隔超过它，因此服务器关闭空闲 socket，客户端重连。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ requestIdHeader: 'x-request-id' })\napp.get('/id', (req) => ({ id: req.id }))\n```\n一个客户端带响应头 x-request-id: trace-42 发送 GET /id。发送什么？",
    "options": [
      "生成 { id: 1 }，没有 genReqId 时响应头被忽略",
      "{ id: 'trace-42' }：传入响应头被采纳为请求 id",
      "{ id: undefined }",
      "400 缺少生成的 id"
    ],
    "correctIndex": 1,
    "explanation": "requestIdHeader 命名的正是 Fastify 复用作 request.id 的传入响应头。采纳的值也进入该请求的日志行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ logger: true, bodyLimit: 2048 })\napp.get('/cfg', () => ({ limit: app.initialConfig.bodyLimit, logger: app.initialConfig.logger }))\n```\nGET /cfg 经 inject()。发送什么？",
    "options": [
      "仅默认 { limit: 1048576, logger: undefined }",
      "500：initialConfig 是内部的",
      "来自冻结已解析选项的 { limit: 2048, logger: true }",
      "空对象"
    ],
    "correctIndex": 2,
    "explanation": "initialConfig 快照默认值合并后的有效 factory 选项。你显式的值原样出现在那里供检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ trustProxy: 1 })\napp.get('/ip', (req) => ({ ip: req.ip }))\n```\n一个受信任代理追加：X-Forwarded-For: 198.51.100.9, 203.0.113.1（左侧伪造，真实客户端）经该代理到达。req.ip 是什么？",
    "options": [
      "203.0.113.1：信任最近的一跳，它紧邻左侧的地址就是客户端",
      "198.51.100.9：总是取最左条目",
      "代理本身的地址",
      "没有 CIDR 列表则 undefined"
    ],
    "correctIndex": 0,
    "explanation": "trustProxy: 1 只信任最近的一跳，因此客户端是它紧邻左侧的条目。更左侧的伪造条目不被采信。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ bodyLimit: 16 })\napp.post('/small', (req) => ({ ok: true }))\napp.post('/big', { bodyLimit: 1000 }, (req) => ({ len: JSON.stringify(req.body).length }))\n```\n一个 100 字节 JSON 请求体 POST 到 /big，然后同一请求体 POST 到 /small。会发生什么（按顺序）？",
    "options": [
      "先 413 后 200",
      "两者都 413",
      "两者都 200",
      "先 200 后 413：路由级 bodyLimit 仅对 /big 覆盖 factory 默认"
    ],
    "correctIndex": 3,
    "explanation": "路由选项叠在 factory 选项之上。/big 提高的限制容纳载荷，而 /small 保持严格的 16 字节上限并拒绝它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "content-type-parsers"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ http2: true, https: { key, cert } })\nawait app.listen({ port: 443 })\n```\n一个明文 HTTP/1.1 客户端（无 ALPN/h2）连接并发送 'GET / HTTP/1.1'。会发生什么？",
    "options": [
      "经 HTTP/1.1 兼容正常对外服务",
      "TLS 握手失败：该 socket 只说安全 HTTP/2，明文在 TLS 层被拒绝",
      "Fastify 自动降级 HTTP/1.1",
      "该请求回答 404"
    ],
    "correctIndex": 1,
    "explanation": "http2 与 https 一起创建 h2（安全 HTTP/2）服务器。明文客户端无法在该端口完成必需的 TLS 协商。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```js\nconst { createServer } = require('https')\nconst server = createServer(/* tls options */)\nconst app = Fastify({ serverFactory: (handler) => server })\napp.get('/', () => ({ ok: true }))\nawait app.listen({ port: 8443 })\n```\n真正监听的 HTTP 服务器在哪里？",
    "options": [
      "Fastify 内部新建的服务器，忽略 factory 结果",
      "factory 结果被忽略并记录警告",
      "factory 返回的恰好那个 https 服务器：Fastify 把它的 handler 挂到你的服务器上",
      "只有第一个请求用你的服务器"
    ],
    "correctIndex": 2,
    "explanation": "serverFactory 把你的预建服务器交给 Fastify，而不是让它构造。共享或预配置 socket 是受支持的用例。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ forceCloseConnections: 'idle' })\nawait app.listen({ port: 0 })\n// a keep-alive client holds an idle socket open, no requests in flight\nawait app.close()\n```\n会发生什么？",
    "options": [
      "close() 迅速解析：没有在途请求时空闲 keep-alive sockets 被主动关闭",
      "close() 挂起到客户端自行断开",
      "close() 因连接打开而抛错",
      "空闲 socket 被升级为 websocket"
    ],
    "correctIndex": 0,
    "explanation": "'idle' 形式在 close 时结束空闲 keep-alive 连接，使关停不被安静 sockets 劫持。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "graceful-shutdown"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ connectionTimeout: 1000 })\nawait app.listen({ port: 3000 })\n```\n一个原始 socket 连接后 2 秒什么都不发。服务器对它做什么？",
    "options": [
      "无限期保持打开（对 slow-loris 友好）",
      "向它发送 408 JSON 响应",
      "以未处理错误崩溃",
      "在不活跃超时后关闭空闲 socket，而不是永远占用槽位"
    ],
    "correctIndex": 3,
    "explanation": "connectionTimeout 向 Node 服务器转发不活跃超时。从不产生请求的 sockets 被回收，而不是累积。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { level: 'warn', stream: { write: (s) => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info('hello'); req.log.warn('careful'); return { ok: true } })\nawait app.inject({ url: '/x' })\n```\n哪些 handler 日志行到达流？",
    "options": [
      "info 和 warn 都有",
      "仅 warn 行；info 低于配置级别被过滤",
      "都没有；自定义流抑制日志",
      "仅 info"
    ],
    "correctIndex": 1,
    "explanation": "对象 logger 形式把 level/stream 传给 pino。warn 保留 warn 及以上，因此 info 调用在写入前被丢弃。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "configuration",
      "logging"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```js\nfastify.get('/weird', () => { throw Object.assign(new Error('odd'), { statusCode: 200 }) })\n```\n客户端收到什么状态？",
    "options": [
      "带错误消息的 200",
      "201",
      "400",
      "500：4xx/5xx 之外的 statusCode 被丢弃改为 500"
    ],
    "correctIndex": 3,
    "explanation": "只采纳错误范围状态码。错误上附带的 200 被忽略，发送默认 500。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```js\nfastify.get('/exists', { errorHandler: (e, req, reply) => reply.code(418).send({ by: 'route' }) }, () => ({ ok: true }))\n```\nGET /does-not-exist 到达。发送什么？",
    "options": [
      "418 { by: 'route' }",
      "not-found 路径的 404；路由 error handlers 从不看未匹配路由",
      "500",
      "200 { ok: true }"
    ],
    "correctIndex": 1,
    "explanation": "路由级 error handlers 只包裹那条路由的生命周期。未匹配路径去 not-found handler，完全是另一条路径。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```js\nfastify.setNotFoundHandler(() => { throw Object.assign(new Error('nf broke'), { statusCode: 502 }) })\nfastify.setErrorHandler((error, req, reply) => reply.code(error.statusCode).send({ handled: error.message }))\n```\nGET /nowhere 到达。发送什么？",
    "options": [
      "带 not-found 消息的 404",
      "挂起（not-found handler 出错）",
      "错误 handler 的 502 { handled: 'nf broke' }",
      "500 默认形状"
    ],
    "correctIndex": 2,
    "explanation": "not-found handler 抛出的错误进入正常错误处理。作用域错误 handler 格式化 502。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```js\nfastify.get('/login', () => { throw Object.assign(new Error('auth required'), { statusCode: 401, headers: { 'www-authenticate': 'Bearer' } }) })\nconst res = await app.inject({ url: '/login' })\n```\nres 携带什么？",
    "options": [
      "401 及默认 handler 从 error.headers 复制的 www-authenticate: Bearer",
      "401 且无 www-authenticate 响应头",
      "401，响应体里是 headers 对象",
      "500"
    ],
    "correctIndex": 0,
    "explanation": "默认错误 handler 把 error.headers 应用到响应。这就是抛出的错误能携带 WWW-Authenticate 等挑战响应头的方式。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```js\nfastify.get('/down', async () => { await Promise.reject(Object.assign(new Error('upstream down'), { statusCode: 503 })) })\n```\n客户端收到什么？",
    "options": [
      "挂起的请求（拒绝不是抛错）",
      "200 空",
      "400",
      "503 带消息 'upstream down'：拒绝与抛错进入相同错误路径"
    ],
    "correctIndex": 3,
    "explanation": "Async/await 统一了拒绝与抛错：Fastify 把两者都交付错误 handler，并采纳错误的 statusCode。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler((error, req, reply) => {\n  if (error.code === 'FST_ERR_VALIDATION') return reply.send(error)\n  return reply.code(500).send({ custom: true })\n})\n// POST /v with a body schema requiring name; client sends {}\n```\n客户端收到什么？",
    "options": [
      "{ custom: true } 500",
      "默认验证格式化（400 带验证详情），因为 reply.send(error) 委托回去",
      "空的 200",
      "抛错循环错误"
    ],
    "correctIndex": 1,
    "explanation": "自定义 handler 内 reply.send(error) 重新进入默认错误序列化，保留验证字段与 400 状态。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "schemas-and-validation"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```js\nfastify.setNotFoundHandler({\n  preHandler: (req, reply, done) => { if (!req.headers.authorization) reply.code(401).send({ error: 'auth' }); else done() }\n}, (req, reply) => reply.code(404).send({ error: 'missing' }))\n```\n无 Authorization 的 GET /nowhere 到达。发送什么？",
    "options": [
      "404 { error: 'missing' }",
      "500",
      "401 { error: 'auth' }：not-found 的 preHandler 在 404 handler 前运行",
      "401 然后 404 拼接"
    ],
    "correctIndex": 2,
    "explanation": "setNotFoundHandler 的选项对象形式把 preHandlers 也挂到未匹配路由。鉴权因此守护不存在的路径。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler((e, req, reply) => reply.code(500).send({ scope: 'root' }))\nfastify.register(async (instance) => {\n  instance.setErrorHandler((e, req, reply) => reply.code(e.statusCode || 500).send({ scope: 'plugin' }))\n  instance.get('/fail', () => { throw Object.assign(new Error('no'), { statusCode: 403 }) })\n})\n```\nGET /fail 到达。发送什么？",
    "options": [
      "403 { scope: 'plugin' }：最近的外层错误 handler 胜出",
      "500 { scope: 'root' }",
      "两个 handlers 都运行，先插件后根",
      "404"
    ],
    "correctIndex": 0,
    "explanation": "错误处理遵循封装：最近有 handler 的作用域格式化错误。插件的 handler 看到其路由的 403。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "encapsulation"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```js\nfastify.setErrorHandler(async (error, req, reply) => {\n  const ref = await lookupRef(error.code)\n  reply.code(500).send({ ref })\n})\nfastify.get('/x', () => { throw Object.assign(new Error('z'), { code: 'E_Z' }) })\n```\nGET /x 到达且 lookupRef 解析为 'R1'。发送什么？",
    "options": [
      "立刻用原始错误的 500（async handlers 不受支持）",
      "挂起：错误 handlers 不能 await",
      "404",
      "awaited 查找之后的 500 { ref: 'R1' }"
    ],
    "correctIndex": 3,
    "explanation": "错误 handlers 可以是 async 函数。Fastify 像等 handlers 一样等它们，因此按编写的回复前富化有效。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "async-handlers"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```js\nfastify.addHook('onReady', () => { throw new Error('cache cold') })\nawait fastify.listen({ port: 3000 }).catch(e => console.log('listen failed:', e.message))\n```\n打印什么，服务器对外服务吗？",
    "options": [
      "服务器对外服务；onReady 错误在第一个请求变 500",
      "'listen failed: cache cold' 且不对外服务：应用 hook 失败中止启动",
      "什么也不打印；错误被吞掉",
      "端口打开但路由 404"
    ],
    "correctIndex": 1,
    "explanation": "onReady 在任何请求之外运行，因此其抛错不能变成 HTTP 响应。listen() 拒绝，进程应退出而不是半就绪对外服务。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Errors/",
    "topics": [
      "error-handling",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: (s) => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info({ userId: 9 }, 'login'); return { ok: true } })\nawait app.inject({ url: '/x' })\nconst parsed = lines.map(l => JSON.parse(l))\n```\nlogin 行的 parsed 包含什么？",
    "options": [
      "纯文本，JSON.parse 抛错",
      "仅字符串 'login'",
      "没有 login 行；handler 日志被丢弃",
      "带 level、msg 'login'、userId 9 和 reqId 的对象：每行一个 JSON 对象"
    ],
    "correctIndex": 3,
    "explanation": "默认 pino 输出是 NDJSON：每行是携带绑定加所记录字段的自包含 JSON 对象。流水线逐行独立解析。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ logger: true })\nconst bootLog = app.log.child({ component: 'bootstrap' })\nbootLog.info('warming caches')\n```\n发出的行除 level/msg 外包含什么？",
    "options": [
      "仅消息",
      "component: 'bootstrap' 绑定在该子级的每行上",
      "请求的 reqId",
      "路由路径"
    ],
    "correctIndex": 1,
    "explanation": "child() 派生带永久绑定的 pino logger。启动/后台代码用 fastify.log.child(...)，因为还没有请求 logger。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { level: 'warn', stream: { write: s => lines.push(s) } } })\napp.get('/x', (req) => { req.log.info('details'); req.log.warn('heads up'); return {} })\nawait app.inject({ url: '/x' })\n```\nhandler 的两行里哪些在 `lines` 中？",
    "options": [
      "两行都有",
      "仅 'details'",
      "仅 'heads up'；info 低于 warn 被过滤",
      "都没有；自定义流什么都得不到"
    ],
    "correctIndex": 2,
    "explanation": "级别过滤在 pino 内输出时发生。level 为 warn 时，info 调用在写入前被丢弃，warn 通过。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```js\nconst { createWriteStream } = require('fs')\nconst app = Fastify({ logger: { stream: createWriteStream('/tmp/app.log', { flags: 'a' }) } })\n```\n这种设置中谁打开/轮转 /tmp/app.log？",
    "options": [
      "应用/平台：Fastify 只是把行写给给定流；轮转是外部的",
      "Fastify 自己每天轮转它",
      "pino-pretty",
      "无人：流被忽略"
    ],
    "correctIndex": 0,
    "explanation": "Fastify/pino 写给你提供的任何流，不拥有任何文件生命周期。轮转与保留属于该流周边的平台（logrotate、agents）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: s => lines.push(JSON.parse(s)) } } })\napp.get('/x', (req) => { req.log.error({ err: new Error('io failed') }, 'write failed'); return {} })\nawait app.inject({ url: '/x' })\n```\n错误行的 err 字段是什么形状？",
    "options": [
      "err 仅为 'io failed' 字符串",
      "err 完全缺失",
      "err: {} 空",
      "err: { type, message, stack }，来自 pino 默认错误序列化器"
    ],
    "correctIndex": 3,
    "explanation": "Pino 的标准 err 序列化器把 Error 对象展开为 type/message/stack。因此记录 { err } 捕获可搜索的故障结构。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "error-handling"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ requestIdHeader: 'x-request-id', logger: { stream: { write: s => lines.push(JSON.parse(s)) } } })\napp.get('/x', (req) => { req.log.info('inside'); return {} })\nawait app.inject({ url: '/x', headers: { 'x-request-id': 'trace-7' } })\n```\nhandler 的日志行携带什么 reqId？",
    "options": [
      "与响应头无关的自增数字",
      "该请求每行都从传入响应头采纳的 'trace-7'",
      "undefined",
      "仅传入请求行，不含 handler 行"
    ],
    "correctIndex": 1,
    "explanation": "设置 requestIdHeader 后，传入值成为 request.id，每请求子 logger 把它绑定进该请求的每行。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging",
      "configuration"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```js\napp.get('/t', (req) => { req.log.child({ tenant: 'acme' }).info('queried'); return {} })\n```\n'queried' 行携带哪些字段（除 level/msg/reqId 外）？",
    "options": [
      "没有额外；child() 只给 logger 改名",
      "tenant: 'acme' 加每个子级新 reqId",
      "来自子级绑定的 tenant: 'acme'",
      "仅消息文本"
    ],
    "correctIndex": 2,
    "explanation": "请求 logger 上的 child() 把额外绑定盖到派生 loggers 上。Handler 代码可传递那个子级，让 tenant 上下文留在其行上。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```js\nconst lines = []\nconst app = Fastify({ logger: { stream: { write: s => lines.push(s) } } })\napp.get('/loud', (req) => { req.log.info('loud'); return {} })\napp.get('/quiet', { logLevel: 'silent' }, (req) => { req.log.info('quiet'); return {} })\nawait app.inject({ url: '/loud' }); lines.length = 0\nawait app.inject({ url: '/quiet' })\n```\n/quiet 请求总共产生多少行？",
    "options": [
      "零行：silent 路由级别静默该请求的自动与 handler 日志",
      "通常的 incoming+completed 行，仅抑制 handler info",
      "恰好一行错误行",
      "两行（仅 incoming）"
    ],
    "correctIndex": 0,
    "explanation": "请求子 logger 继承路由的 logLevel，因此 silent 同时抑制该路由的自动 incoming/completed 行与 handler 调用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```js\nconst fakeLogger = { info() {}, warn() {}, error() {} } // no child()\nconst app = Fastify({ loggerInstance: fakeLogger })\napp.get('/x', () => ({ ok: true }))\nawait app.inject({ url: '/x' })\n```\n什么坏掉（任何地方没有 try/catch）？",
    "options": [
      "什么都不坏；Fastify 只调用 info/warn/error",
      "启动仅在 TS 中以类型错误拒绝",
      "日志自动回退 console",
      "请求处理失败，因为 Fastify 调用 logger.child() 构建每请求 logger，而它缺失"
    ],
    "correctIndex": 3,
    "explanation": "自定义 loggerInstance 必须实现包括 child() 的 pino 接口面。Fastify 经它派生每请求 loggers，因此裸对象运行时毁掉请求日志。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```js\n// logger configured with a pino-pretty transport (development obviousness)\napp.get('/x', (req) => { req.log.info('hi'); return {} })\n// a log shipper does JSON.parse on every captured line\n```\n发送器在 'hi' 行上遇到什么？",
    "options": [
      "干净的 JSON 对象",
      "SyntaxError：pretty 行是人读文本，不是 NDJSON，因此严格解析器在生产流水线中噎住",
      "被静默跳过的空行",
      "该行在写入前被 pino 丢弃"
    ],
    "correctIndex": 1,
    "explanation": "Pretty 打印用难机读的人读文本换掉 NDJSON。让它远离生产，保护逐行 JSON.parse 的日志流水线。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Logging/",
    "topics": [
      "logging"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```js\napp.get('/ip', (req) => ({ ip: req.ip }))\nconst res = await app.inject({ url: '/ip', remoteAddress: '203.0.113.55' })\n```\nres.json() 包含什么？",
    "options": [
      "inject 下总是 { ip: '127.0.0.1' }",
      "{ ip: undefined }",
      "404",
      "来自模拟远程地址的 { ip: '203.0.113.55' }"
    ],
    "correctIndex": 3,
    "explanation": "light-my-request 的 remoteAddress 选项成为 request.ip 背后的假 socket 地址。因此基于 IP 的逻辑无需真实 sockets 即可测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```js\nlet pool\napp.register(async (instance) => {\n  pool = fakePool()\n  instance.addHook('onClose', async () => pool.close())\n  instance.get('/q', () => pool.query())\n})\nawait app.close()\nconst res = await app.inject({ url: '/q' })\n```\nhandler 调用已关闭的连接池。测试观察到什么？",
    "options": [
      "200：inject 忽略 close()",
      "handler 已关闭池失败的 500；inject 分派但不复活已关闭资源",
      "close 后 404",
      "app 自动重开"
    ],
    "correctIndex": 1,
    "explanation": "inject 绕过监听，不是生命周期状态。onClose 已运行，因此使用已关闭资源的 handlers 恰如生产关停后一样失败。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```js\napp.get('/hosted', { constraints: { host: 'api.example.com' } }, () => ({ hosted: true }))\nconst a = await app.inject({ url: '/hosted', headers: { host: 'api.example.com' } })\nconst b = await app.inject({ url: '/hosted', headers: { host: 'other.example.com' } })\n```\na.statusCode 和 b.statusCode 是什么？",
    "options": [
      "200 和 200",
      "404 和 200（反了）",
      "200 和 404：主机约束读取注入的 Host 响应头",
      "两者都 500"
    ],
    "correctIndex": 2,
    "explanation": "主机路由消费 Host 响应头，inject 可自由设置它。无需 DNS 或 sockets 就能演练约束匹配。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "routing"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```js\napp.get('/obj', (req, reply) => reply.header('x-custom', 'v1').send({ id: 1 }))\nconst res = await app.inject({ url: '/obj' })\n```\n哪条断言读取自定义响应头？",
    "options": [
      "res.headers['x-custom'] === 'v1'",
      "res.body['x-custom']",
      "res.request.headers['x-custom']",
      "inject 响应不暴露响应头"
    ],
    "correctIndex": 0,
    "explanation": "inject 响应把小写响应头作为普通对象暴露，与状态码和载荷并列。res.headers['x-custom'] 是断言点。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```js\nlet ready = 0, listened = 0\napp.addHook('onReady', () => { ready++ })\napp.addHook('onListen', () => { listened++ })\nawait app.inject({ url: '/x' })\nconsole.log(ready, listened)\n```\n打印什么？",
    "options": [
      "1 1",
      "0 0",
      "0 1",
      "1 0：inject 隐含触发 ready() 但从不监听"
    ],
    "correctIndex": 3,
    "explanation": "inject 替你执行 ready 步骤，完全跳过 socket 绑定。onReady 触发；onListen（需要真实监听端口）不触发。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```js\napp.get('/items', (req) => ({ method: req.method }))\nconst res = await app.inject({ url: '/items' })\n```\nhandler 看到什么 method，返回什么状态？",
    "options": [
      "默认 POST，404",
      "默认 GET，200 带 { method: 'GET' }",
      "默认 PUT，405",
      "method 未定义，500"
    ],
    "correctIndex": 1,
    "explanation": "没有 method 的 inject({ url }) 默认为 GET，符合 HTTP 简写期望。路由正常回答。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```js\napp.get('/s', (req) => ({ q: req.query.q, n: req.query.n }))\nconst a = await app.inject({ url: '/s?q=x&n=2' })\nconst b = await app.inject({ url: '/s', querystring: { q: 'x', n: 2 } })\n```\na 和 b 的 handlers 观察到什么？",
    "options": [
      "a 看到值，b 看到未解析的原始选项对象",
      "两者都 400：两种查询写法冲突",
      "两 handler 都看到 { q: 'x', n: '2' }：url 与 querystring 选项在解析后汇合",
      "b 失败，inject 选项不能加查询"
    ],
    "correctIndex": 2,
    "explanation": "light-my-request 在分派前把 querystring 选项合并进请求 URL。两种写法到达 request.query 的方式相同（值是字符串）。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```js\napp.decorate('counter', 0)\napp.get('/inc', function (req, reply) { this.counter++; reply.send({ n: this.counter }) })\nconst [r1, r2] = await Promise.all([app.inject({ url: '/inc' }), app.inject({ url: '/inc' })])\n```\nr1.json().n 和 r2.json().n 是什么（作为集合）？",
    "options": [
      "{1, 2}：两个模拟请求共用同一实例 decoration",
      "{1, 1}：每次 inject 得到新的 app 副本",
      "{0, 0}",
      "一个拒绝，counters 不能共享"
    ],
    "correctIndex": 0,
    "explanation": "并行 injects 在同一 app 实例上并发分派。Decorated 可变状态在它们之间共享，正如并发真实请求一样。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "decorators"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```js\n// app configured with a mismatched/expired TLS certificate for its https listener\nconst res = await app.inject({ url: '/secure' })\nconsole.log(res.statusCode) // 200, route works\n```\n这个绿色的 inject() 结果没有证明什么？",
    "options": [
      "路由工作",
      "Hooks 运行",
      "验证工作",
      "真实 TLS 客户端能握手：inject 从不执行加密，因此坏证书在真实 socket 测试前静默通过"
    ],
    "correctIndex": 3,
    "explanation": "inject 在进程内模拟请求，不涉及任何 TLS 栈。证书有效性至少需要一次真实 listen()+client 冒烟测试。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "deployment"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```js\nlet cleaned = false\napp.addHook('onClose', async () => { cleaned = true })\n// ... inject assertions done ...\nafterAll(async () => { await app.close() })\n// later assertion outside the suite:\nconsole.log(cleaned)\n```\n套件 teardown 后打印什么？",
    "options": [
      "false：基于 inject 的应用从不需要 close()",
      "true：teardown 中的 close() 确定性运行了 onClose hook",
      "进程在打印前挂起",
      "错误：inject 后 close 不合法"
    ],
    "correctIndex": 1,
    "explanation": "即使没有 listen()，app.close() 也运行生命周期清理 hooks。在 afterAll 调用它使跨测试文件的资源 teardown 确定。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Testing/",
    "topics": [
      "testing-inject",
      "graceful-shutdown"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```js\nawait fastify.register(websocket)\nfastify.get('/chat/*', { websocket: true }, (socket, req) => socket.send(req.params['*']))\n```\n一个 ws 客户端连到 /chat/room-1。它收到什么？",
    "options": [
      "404 握手失败；通配符 ws 路由不受支持",
      "总是 Hello",
      "完整 URL /chat/room-1",
      "room-1：通配符路由升级，params['*'] 命名房间"
    ],
    "correctIndex": 3,
    "explanation": "websocket 插件的 wildcard 支持下，catch-all 路由升级，handler 仍收到请求 params。params['*'] 是 /chat/ 之后的房间后缀。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```js\nawait fastify.register(websocket, {\n  preClose: async (done) => { broadcast('server shutting down'); await sleep(500); done() }\n})\nawait fastify.close()\n```\n一个已连接客户端在 socket 关闭前观察到什么？",
    "options": [
      "无警告的突然 TCP 丢弃",
      "文本 'server shutting down' 后接正常关闭，因为 preClose 在终止前运行",
      "HTTP 503 帧",
      "什么都没有；preClose 仅 listen 时运行"
    ],
    "correctIndex": 1,
    "explanation": "插件的 preClose 选项在 close 时 sockets 被拆毁前被调用。在那里广播给客户端一个优雅的提前告知窗口。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "graceful-shutdown"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```js\nfastify.get('/plain', () => ({ ok: true }))\nconst ws = new WebSocket('ws://localhost:3000/plain')\nws.on('error', (e) => console.log('ws error'))\n```\n打印什么？",
    "options": [
      "什么都不打印；任何 GET 路由升级都成功",
      "带消息的 'open'",
      "'ws error'：普通 HTTP 200 响应使升级握手失败",
      "客户端收到 { ok: true } 作为帧"
    ],
    "correctIndex": 2,
    "explanation": "只有 websocket: true 的路由执行 101 升级。普通 JSON 响应破坏握手契约，表现为客户端错误事件。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```js\nfastify.get('/bin', { websocket: true }, (socket) => {\n  socket.on('message', (data) => socket.send(JSON.stringify({ len: data.length, first: data[0] })))\n})\n```\n一个客户端发送字节 [0x41, 0x42, 0x43] 的二进制帧。它收到什么？",
    "options": [
      "{ len: 3, first: 65 }：message 数据以帧字节的 Buffer 到达",
      "{ len: 'ABC', first: 'A' } 字符串",
      "错误：二进制帧需要插件",
      "什么都没有；二进制被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "ws 在普通 handler 代码中无论文本/二进制都以 Buffers 交付帧载荷。因此索引 data[0] 得到首字节值 65。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```js\nfastify.get('/bye', { websocket: true }, (socket) => { socket.send('hi'); socket.close() })\n```\n客户端的 'close' 事件报告什么码？",
    "options": [
      "1006 异常关闭",
      "1011 服务器错误",
      "1003 不支持的数据",
      "1000 正常关闭，裸 socket.close() 的默认"
    ],
    "correctIndex": 3,
    "explanation": "无参数 socket.close() 发送正常关闭 close 帧（1000）。因此对端 close 事件报告码 1000。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```js\nconst clients = new Set()\nfastify.get('/feed', { websocket: true }, (socket) => {\n  clients.add(socket)\n  socket.on('close', () => clients.delete(socket))\n})\n```\n唯一的客户端正常断开后，clients.size 是多少？",
    "options": [
      "1：已关闭 sockets 留到 GC",
      "0：close handler 把 socket 从追踪 Set 中移除",
      "删除已关闭 socket 时抛错",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "'close' 事件是追踪 Set 的清理触发器。在那里删除使广播从不写向死 sockets。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```js\nfastify.get('/fragile', { websocket: true }, (socket) => { throw new Error('setup failed') })\n```\n一个客户端完成到 /fragile 的升级。它的连接会怎样？",
    "options": [
      "保持打开且没有 handler 附着",
      "客户端自动收到 JSON 500 文本帧",
      "插件的 websocket 错误处理关闭终止的 socket；升级后不可能有 HTTP 500",
      "Fastify 循环重启 handler"
    ],
    "correctIndex": 2,
    "explanation": "升级后没有 HTTP 响应可重塑。ws handler 中的错误去插件的错误处理，它终止那个 socket。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets",
      "error-handling"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```js\nfunction broadcast(msg) {\n  for (const s of clients) if (s.bufferedAmount < 65536) s.send(msg)\n}\n```\n一个很慢的客户端 bufferedAmount 为 200000。broadcast 对它做什么？",
    "options": [
      "本轮跳过它，用 bufferedAmount 作背压信号",
      "照样发送，排队更多字节",
      "立即终止它",
      "抛错并中止整个广播"
    ],
    "correctIndex": 0,
    "explanation": "bufferedAmount 是 ws 的出站队列深度。用它门控发送是避免慢消费者后无界缓冲的标准方式。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```js\nconst timer = setInterval(() => socket.ping(), 30000)\nsocket.on('pong', () => socket._alive = true)\n// each tick before pinging: if (!socket._alive) return socket.terminate(); socket._alive = false\n```\n一个客户端消失（网线被拔）且从不回 pong。最终会发生什么？",
    "options": [
      "socket 永远泄漏打开；什么都检测不到它",
      "客户端立即可到 close 帧",
      "Fastify 在不活跃时关闭所有 sockets",
      "心跳检查在一个错过的 pong 窗口后终止死 socket"
    ],
    "correctIndex": 3,
    "explanation": "半开连接在写入失败前对 TCP 不可见。带沉默即终止规则的 ping/pong 心跳是服务器回收它们的方式。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```js\nfastify.get('/raw', { websocket: true }, (socket) => { socket.send(Buffer.from([0xde, 0xad])) })\n```\n一个 ws 客户端收到该消息。它的字节是什么？",
    "options": [
      "按 UTF-8 解码的文本 'Þ­'",
      "以 Buffer 交付客户端 handler 的二进制帧载荷 [0xde, 0xad]",
      "JSON 错误",
      "什么都没有；服务器无法发送 Buffers"
    ],
    "correctIndex": 1,
    "explanation": "发送 Buffer 产生二进制帧。接收的 ws 客户端拿到恰好的字节作 Buffer 数据，而不是文本解码的字符。",
    "docUrl": "https://github.com/fastify/fastify-websocket",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nfastify.get<{ Reply: { ok: boolean } }>('/x', (req, reply) => reply.send({ ok: 'yes' }))\n```\ntsc 报告什么？",
    "options": [
      "没有错误；Reply 在编译时被忽略",
      "仅运行时 500",
      "它强制为 boolean",
      "类型错误：string 不可赋给所声明的 boolean 载荷"
    ],
    "correctIndex": 3,
    "explanation": "显式 Reply 泛型为 send() 载荷定型。在声明 boolean 处给字符串会编译失败，尽管运行时序列化是 schema 驱动的。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\ntype App = FastifyInstance<Server, Request, Reply, MyLogger>\nconst app: App = Fastify()\n```\n一个开发者改写 FastifyInstance<Logger = MyLogger>，希望只设置 Logger。tsc 说什么？",
    "options": [
      "接受：泛型可命名",
      "错误：type 参数是按位置的；没有命名泛型语法，因此必须提供更早的槽位",
      "接受并填入默认值",
      "运行时错误"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript 泛型按位置填充，没有命名参数。到达第四槽位需要写出前三者（或给预建实例化起别名）。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\ndeclare module 'fastify' {\n  interface FastifyInstance { metrics(): Metrics }\n}\n// plugin: instance.decorate('metrics', () => collect())\napp.get('/m', function (req, reply) { reply.send({ at: this.metrics().at }) })\n```\n在 handler 中 this.metrics() 定型为什么？",
    "options": [
      "any（扩充在 handlers 中被忽略）",
      "错误：方法不能扩充",
      "Metrics，经合并的 FastifyInstance 接口",
      "unknown"
    ],
    "correctIndex": 2,
    "explanation": "接口合并把 metrics() 签名加到各处的 FastifyInstance，包括以 this 定型的 handler。Decoration 与每个调用点共用同一已声明契约。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "decorators"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\n// types/fastify-augment.d.ts exists in the repo but tsconfig include excludes it,\n// and no source file imports it. Handler reads fastify.db typed via that augmentation.\n```\ntsc 在 fastify.db 访问处报告什么？",
    "options": [
      "Property 'db' 不存在：该扩充文件在程序之外，因此从未合并",
      "没有任何报告；.d.ts 文件总是合并",
      "运行时错误",
      "严格模式下 db 静默变成 any"
    ],
    "correctIndex": 0,
    "explanation": "模块扩充仅对纳入编译的文件合并。被排除且未引用的 .d.ts 是经典的 '属性不存在' 幻影错误原因。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nimport type { Http2Server, Http2ServerRequest, Http2ServerResponse } from 'node:http2'\nconst app: FastifyInstance<Http2Server, Http2ServerRequest, Http2ServerResponse> = Fastify({ http2: true })\napp.get('/', (req) => ({ url: req.raw.url }))\n```\nhandler 中 req.raw 的类型是什么？",
    "options": [
      "http.ServerRequest（普通 HTTP/1 类型）",
      "any",
      "编译错误：http2 compat 类型不受支持",
      "经 Request 泛型槽位的 Http2ServerRequest"
    ],
    "correctIndex": 3,
    "explanation": "FastifyInstance 第二、三个泛型是原始请求/响应类型。提供 http2 compat 类型使 req.raw/reply.raw 定型正确。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nfastify.post('/p', (req, reply) => reply.send({ title: req.body.title }))\n```\n没有泛型，没有提供者。tsc 对 req.body.title 做什么？",
    "options": [
      "从使用推断 { title: string }",
      "报错：req.body 是 unknown，属性访问需要收窄或显式 Body 泛型",
      "title 处处编译为 any",
      "改为运行时抛错"
    ],
    "correctIndex": 1,
    "explanation": "没有 Body 泛型或 schema 提供者时没有已声明的请求体形状，因此 Fastify 保守地把 body 定型为 unknown。类型化访问必须来自泛型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nconst plugin: FastifyPluginAsync = async (instance, opts) => { instance.get('/x', () => opts.prefix) }\n```\n任何地方都没有提供 Options 泛型。tsc 对 opts.prefix 报告什么？",
    "options": [
      "编译通过；opts 是 any",
      "opts 静默为 string | undefined",
      "Property 'prefix' 在默认空选项类型上不存在",
      "运行时 undefined 是类型错误"
    ],
    "correctIndex": 2,
    "explanation": "插件泛型把 Options 默认为空记录类型。访问未声明选项是编译错误，直到注册方提供真实 Options 类型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "plugins"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nfastify.post<{ Body: { count: number } }>('/n', (req) => ({ got: req.body.count }))\n// no schema declared on the route\nconst res = await app.inject({ method: 'POST', url: '/n', payload: { count: 'three' } })\n```\n运行时 handler 收到什么？",
    "options": [
      "{ got: 'three' }：字符串载荷在运行时直通；泛型把 count 定型为 number 却从未验证它",
      "400：泛型验证请求体",
      "服务器把 'three' 强制为 NaN",
      "仅编译时：inject 从不运行"
    ],
    "correctIndex": 0,
    "explanation": "RouteGenerics 仅编译时。路由没有 schema 时，没有东西验证请求体，因此类型误报的字符串到达声称 number 的 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "schemas-and-validation"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nfastify.get<{ Headers: { 'x-token': string } }>('/h', (req) => ({ token: req.headers['x-token'] }))\n```\nreq.headers['x-token'] 定型为什么？",
    "options": [
      "any",
      "路由器强制的 string | undefined",
      "编译错误：Headers 不是 RouteGeneric 字段",
      "string，来自 RouteGeneric 的 Headers 成员"
    ],
    "correctIndex": 3,
    "explanation": "RouteGeneric.Headers 流入该路由请求的 headers 类型。已声明响应头在 handler 中成为受检字符串访问。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconst app: FastifyInstance<Server, Request, Reply, MyLogger> = Fastify({ loggerInstance: myLogger })\n```\n要编译通过，MyLogger 必须满足什么？",
    "options": [
      "恰好是 pino.Logger 类实例",
      "结构上实现 FastifyBaseLogger（Fastify 调用的级别/child 面）",
      "扩展 http.Server",
      "什么都不用；logger 泛型不检查"
    ],
    "correctIndex": 1,
    "explanation": "FastifyBaseLogger 是框架调用的最小结构契约（级别加 child）。任何满足它的 logger，无论 pino 与否，都能作为实例 Logger 通过类型检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/TypeScript/",
    "topics": [
      "typescript",
      "logging"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```ts\nconst app = Fastify().withTypeProvider<ZodTypeProvider>()\napp.post('/n', { schema: { body: z.object({ count: z.number() }) } }, (req) => ({ got: req.body.count }))\n// NOTE: no Zod validator/serializer compilers were installed\nconst res = await app.inject({ method: 'POST', url: '/n', payload: { count: 'three' } })\n```\n客户端收到什么？",
    "options": [
      "400 Zod 验证错误",
      "启动拒绝该 Zod schema",
      "Ajv 对 Zod schema 的 500",
      "200 { got: 'three' }：类型声称 number，但没有运行时编译器时没有东西验证该 Zod schema"
    ],
    "correctIndex": 3,
    "explanation": "withTypeProvider 仅是类型层。没有装匹配的运行时编译器时，默认 JSON-schema 路径无法强制 Zod schema，因此误类型载荷到达 handler。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```ts\n// root app has NO provider. Inside a plugin:\ninstance.register(async (child) => {\n  const scoped = child.withTypeProvider<JsonSchemaToTsProvider>()\n  scoped.get('/in', { schema: { querystring: { q: { type: 'string' } } as const } }, (req) => ({ q: req.query.q }))\n})\n```\n/in 内 req.query.q 是什么类型，根实例上注册的路由得到什么？",
    "options": [
      "两者都推断；提供者是全局的",
      "/in 内经作用域提供者为 string；根路由保持默认无类型视图",
      "两者都无类型：作用域提供者活不过封装",
      "根路由追溯性地获得推断"
    ],
    "correctIndex": 1,
    "explanation": "提供者随实例视图穿过封装。经作用域视图注册的路由推断 schema 类型；父级自身路由不受影响。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "encapsulation"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```ts\n// schema-driven provider installed; response schemas: 200 -> { id: number }, 201 -> { id: number, location: string }\napp.post('/make', schema, (req, reply) => reply.code(201).send({ id: 1 }))\n```\ntsc 报告什么？",
    "options": [
      "没有错误；缺失字段仅是运行时问题",
      "它对所有发送推断 200 schema",
      "类型错误：201 载荷按 201 响应 schema 缺少必填 location",
      "改为运行时 500"
    ],
    "correctIndex": 2,
    "explanation": "schema 驱动提供者派生按状态码的 reply 类型。发送 201 载荷在编译时对照 201 schema 的推断形状检查。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```ts\nconst plugin: FastifyPluginAsync<Server, IncomingMessage, ServerResponse, FastifyBaseLogger, ZodTypeProvider> =\n  async (instance) => { instance.post('/p', { schema }, (req) => req.body) }\n```\n为什么把 ZodTypeProvider 穿进插件类型？",
    "options": [
      "使插件内路由保留 Zod schema 推断，而不是回退到 unknown 请求体",
      "插件无法携带提供者",
      "它改变插件加载顺序",
      "它运行时安装 Zod 编译器"
    ],
    "correctIndex": 0,
    "explanation": "插件泛型镜像实例泛型，包括 TypeProvider。穿入它为插件内注册的路由保留 schema 驱动推断。",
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
    "question": "```ts\n// Zod provider + compilers installed. Body schema: z.object({ qty: z.string().transform(Number) })\napp.post('/order', { schema: { body } }, (req) => ({ qtyType: typeof req.body.qty, qty: req.body.qty }))\n```\n一个 POST 发送 { \"qty\": \"42\" }。回什么？",
    "options": [
      "{ qtyType: 'string', qty: '42' }",
      "400：string 通过不了 number 验证",
      "transformer 的 500",
      "{ qtyType: 'number', qty: 42 }：提供者定型解析输出，Zod 编译器运行时变换"
    ],
    "correctIndex": 3,
    "explanation": "Zod 提供者推断输出类型，Zod 编译器在解析时应用 transforms。这里 handler 类型与运行时值在 number 上一致。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```ts\n// schema-driven provider installed app-wide\napp.get<{ Querystring: { debug: string } }>('/manual', { schema: { querystring: { /* schema says q: string */ } } },\n  (req) => ({ debug: req.query.debug }))\n```\nhandler 看到其 query 的哪种定型？",
    "options": [
      "仅 schema 推断的 { q }",
      "手动 { debug: string } 泛型对该路由胜出；handler 的 req.query.debug 通过类型检查",
      "编译错误：两者必须一致",
      "两者自动合并"
    ],
    "correctIndex": 1,
    "explanation": "路由上的显式 RouteGenerics 对该路由优先于提供者推断。即使在装了提供者的实例上，手动逃生舱仍可用。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```ts\ntype Bad = { compilerMagic: 42 }\nconst app = Fastify().withTypeProvider<Bad>()\n```\ntsc 报告什么？",
    "options": [
      "编译通过；任何类型都能作提供者",
      "启动时运行时错误",
      "错误：Bad 不满足 TypeProvider 接口（缺少验证器/序列化器编译器成员）",
      "Bad 静默变成 any"
    ],
    "correctIndex": 2,
    "explanation": "提供者泛型受 TypeProvider 接口约束。缺少编译器签名的形状在 withTypeProvider 调用处被拒绝。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "typescript"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```ts\nconst querystring = { type: 'object', properties: { mode: { type: 'string', enum: ['a', 'b'] } } } as const\napp.get('/m', { schema: { querystring } }, (req) => ({ mode: req.query.mode }))\n```\n用 JsonSchemaToTs 提供者时，req.query.mode 定型为什么？",
    "options": [
      "'a' | 'b'，as const 保留字面量",
      "string（已 widening）",
      "any",
      "number"
    ],
    "correctIndex": 0,
    "explanation": "as const 阻止字面量 widening，因此 enum 值保留字面量类型。json-schema-to-ts 随后给 handler 推断精确的 'a' | 'b' 联合。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```ts\n// Zod provider + compilers installed. Body: z.object({ name: z.string() }).strict()\napp.post('/s', { schema: { body } }, (req) => ({ ok: true }))\n```\n一个 POST 发送 { \"name\": \"Ada\", \"admin\": true }。会发生什么？",
    "options": [
      "handler 运行；额外键按 Ajv 式剥离",
      "200，admin 合并进 req.body",
      "编译器的 500",
      "400：strict Zod 对象在运行时验证中拒绝未知键"
    ],
    "correctIndex": 3,
    "explanation": "用 Zod 编译器时运行 schema 自身语义：.strict() 使未知键成为验证失败，而不是被 Ajv 默认剥离。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers",
      "schemas-and-validation"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```ts\nconst app = Fastify()\nconst withA = app.withTypeProvider<ProviderA>()\nconst withB = withA.withTypeProvider<ProviderB>()\nwithB.get('/b-route', { schema: schemaB }, handlerB)\nwithA.get('/a-route', { schema: schemaA }, handlerA)\n```\n哪个提供者为每条路由 handler 定型？",
    "options": [
      "两条路由都用 ProviderB（最后一次调用是全局的）",
      "/b-route 用 ProviderB，/a-route 保留 ProviderA：每次 withTypeProvider 返回同一实例的独立定型视图",
      "两条路由都无类型，直到 listen()",
      "withA 追溯变成 ProviderB"
    ],
    "correctIndex": 1,
    "explanation": "withTypeProvider 不改原视图；它返回同一运行时实例的新定型别名。早先视图保留其自身提供者定型。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Type-Providers/",
    "topics": [
      "type-providers"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```js\n// Dockerfile: CMD [\"node\", \"server.js\"] — server.js calls listen() and installs NO signal handlers\n// orchestrator sends SIGTERM to stop the container (PID 1 is node)\n```\n在途请求会怎样？",
    "options": [
      "优雅排空；Node 默认处理 PID-1 的 SIGTERM",
      "Docker 替应用调用 fastify.close()",
      "进程立即以 0 退出并刷出响应",
      "PID 1 没有 handler，因此 SIGTERM 被忽略，直到宽限期过期、SIGKILL 丢弃一切"
    ],
    "correctIndex": 3,
    "explanation": "身为 PID 1，Node 只接收它有 handlers 的信号。没有 SIGTERM 处理（或转发它的 init）时，编排器升级 SIGKILL，在途工作丢失。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```js\nlet sessionCount = 0 // module-level in-memory counter\napp.get('/count', () => ({ n: ++sessionCount }))\n```\n这镜像在轮询负载均衡后以 5 副本运行。连续 GET /count 返回什么模式？",
    "options": [
      "全局严格递增 1,2,3,...",
      "各副本独立计数（1,1,1,... 交错），因为计数器是每进程内存",
      "全部 500",
      "负载均衡序列化到一个副本"
    ],
    "correctIndex": 1,
    "explanation": "副本进程内不共享任何东西。每进程计数器按副本重置且不可预测交错，这正是共享状态必须放在外部存储的原因。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```js\n// GET /readyz returns 503 until warmupDone flips true 3s after boot; /healthz always 200\n// new instance boots during a rolling deploy\n```\n负载均衡何时开始向它发送生产流量？",
    "options": [
      "进程启动立刻",
      "旧实例死后",
      "仅在 /readyz 变 200 后；仅 liveness 不准入流量",
      "负载均衡忽略 readiness 门"
    ],
    "correctIndex": 2,
    "explanation": "Liveness 说 '别杀我'，readiness 说 '给我流量'。分离两者使半启动实例在发布期不进轮转。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```js\n// Dockerfile bakes DATABASE_URL=postgres://prod-secret into an ENV layer\n// the team must rotate that credential next week\n```\n轮转它必须做什么？",
    "options": [
      "重建并重新发布镜像，因为烤进去的值在制品内不可变",
      "运行时用新 env 值重启",
      "什么都不用，ENV 层实时更新",
      "调用 fastify.reloadConfig()"
    ],
    "correctIndex": 0,
    "explanation": "烤进镜像层的值构建时固定。轮转需要新镜像（旧机密仍在仓库历史中），这与运行时注入机密不同。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```js\nconst required = ['DATABASE_URL', 'SESSION_SECRET']\nfor (const k of required) if (!process.env[k]) { console.error('missing ' + k); process.exit(1) }\nawait fastify.listen({ port: 3000 })\n```\n部署环境未设置 SESSION_SECRET。会发生什么？",
    "options": [
      "应用用默认启动，后续每请求失败",
      "Fastify 自动生成机密",
      "请求返回 503 直到设置它",
      "进程在 listen() 前以 1 退出并有清晰日志；部署立即被标记失败"
    ],
    "correctIndex": 3,
    "explanation": "快速失败的启动验证把配置漂移转成立即、可读的部署失败，而不是流量到达后每请求神秘错误。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```yaml\n# container HEALTHCHECK defined as: CMD curl -f http://localhost:3000/healthz\n```\n那个 curl 在哪里执行，能到达应用吗？",
    "options": [
      "自宿主机，经发布的端口，总是",
      "它在容器网络命名空间内对回环运行，到达监听 0.0.0.0 的应用",
      "经公共负载均衡",
      "它无法从内部到达应用"
    ],
    "correctIndex": 1,
    "explanation": "Docker 健康检查在容器命名空间执行，因此 localhost 就是应用本身。尽管发布的端口是宿主机侧发布的概念，它仍有效。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```js\n// cluster primary forks 4 workers, each with its own Fastify app, all listen(3000) on the shared handle\n```\n十个连续请求到达共享端口。哪些 workers 能服务它们？",
    "options": [
      "只有 worker 0，直到它死",
      "主进程本身服务它们",
      "四个 workers 任意，操作系统在共享监听 socket 上分发",
      "请求排队直到某 worker 空闲，一次一个"
    ],
    "correctIndex": 2,
    "explanation": "Cluster workers 共享一个监听 socket；内核把每个连接交给一个 worker。这正是要点：单端口后多核对外服务。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```js\n// preStop hook implementation in the app:\nprocess.on('SIGTERM', async () => { readiness.set(false); await sleep(5000); await fastify.close(); process.exit(0) })\n```\n为什么在 close() 前翻 readiness 为 false 并等待？",
    "options": [
      "让负载均衡停发新流量并在 socket 关闭前排空现有路由表",
      "无意义地拖延关停",
      "Fastify 要求 close 前睡 5s",
      "翻 readiness 会重启服务器"
    ],
    "correctIndex": 0,
    "explanation": "先让 readiness 失败把实例移出轮转，而在途工作继续。紧接着关闭会与负载均衡传播竞速并丢弃迟到者。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "graceful-shutdown"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```js\n// serverless entrypoint: module-level `const app = buildApp()`; exported handler does app.inject(event)\n```\n每次调用发生什么 socket 活动？",
    "options": [
      "listen() 为每个事件开新端口",
      "Cluster 每事件 fork",
      "进程内每事件终止 TLS",
      "没有：预热实例经 inject 式分派回答，没有监听 socket"
    ],
    "correctIndex": 3,
    "explanation": "Serverless 运行时在事件间冻结进程，不提供持久监听 socket。经 inject 式分派复用预热应用是那里 Fastify 的标准姿态。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```js\nawait fastify.listen({ port: 3000, host: '0.0.0.0' })\n```\n托管平台分配 PORT=8080，仅向 8080 路由外部流量。结果？",
    "options": [
      "平台流量经翻译到达应用的 3000",
      "8080 连接拒绝：应用从未在那里监听，硬编码端口忽略分配的 PORT",
      "Fastify 双监听两个端口",
      "PORT 只是建议文档"
    ],
    "correctIndex": 1,
    "explanation": "平台路由到它经 PORT 分配的端口。启动必须读 process.env.PORT 而非硬编码，否则外部流量打在关闭的端口上。",
    "docUrl": "https://fastify.dev/docs/latest/Guides/Getting-Started/",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```js\nlet closing = false\nasync function shutdown() { if (closing) process.exit(1); closing = true; await fastify.close(); process.exit(0) }\nprocess.on('SIGTERM', shutdown)\nprocess.on('SIGINT', shutdown)\n```\n开发中开发者在请求中途按 Ctrl-C（SIGINT）。会发生什么？",
    "options": [
      "SIGINT 立即杀死，忽略 close()",
      "什么都不发生：SIGINT 只在带 TTY 的终端中有效",
      "两次关停并发运行",
      "与 SIGTERM 相同的优雅路径：在途完成、close() 解析、退出 0"
    ],
    "correctIndex": 3,
    "explanation": "为两个信号注册同一 handler 使本地与生产的排空行为相同。closing 旗标使第二个信号升级为强制退出，而不是双重关闭。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```js\n// handler sleeps 200ms then returns { done: true }; another task calls await fastify.close() at t=50ms\n```\n在途客户端收到什么？",
    "options": [
      "t=50ms 处截断的响应",
      "完整 { done: true } 响应；force-close 关闭时 close() 等待在途 handlers",
      "503",
      "连接重置"
    ],
    "correctIndex": 1,
    "explanation": "优雅关闭停新接受，但让运行中的 handlers 完成并刷出。只有 forceCloseConnections 才放弃那种完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```js\nconst app = Fastify({ return503OnClosing: true })\napp.get('/slow', async () => { await sleep(300); return { ok: true } })\n// t=0 close() begins; t=50 a NEW request arrives on an existing keep-alive socket\n```\n/slow 完成期间，新请求得到什么？",
    "options": [
      "排在 /slow 后的 200",
      "404",
      "立刻 503，而在途 /slow 仍正常完成",
      "挂起到重启"
    ],
    "correctIndex": 2,
    "explanation": "return503OnClosing 在排空期以可重试状态快速拒绝新工作。在途请求不受影响并完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```js\nconst timer = setInterval(() => heartbeat(), 1000) // never cleared, no unref\nprocess.on('SIGTERM', async () => { await fastify.close(); /* no process.exit */ })\n```\nclose() 解析。进程会自行退出吗？",
    "options": [
      "不会：活跃 interval 保持事件循环存活，直到在 onClose 清掉或进程显式退出",
      "会，立即",
      "Fastify 在 close 时清掉所有用户 timers",
      "interval 在 close 后被 GC"
    ],
    "correctIndex": 0,
    "explanation": "close() 解析 Fastify 自身的拆毁；它不会清空事件循环中的应用句柄。未清 timers 钉住进程，直到被清理或退出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```js\nconst closing = fastify.close()\n// immediately afterwards, a brand-new TCP connection tries GET /ping\n```\n新连接会怎样？",
    "options": [
      "被接受并对外服务",
      "排队到 close 完成，然后对外服务",
      "新 socket 上 503",
      "连接拒绝：close() 先停止监听 socket 接受新连接"
    ],
    "correctIndex": 3,
    "explanation": "服务器关闭语义在排空/清理完成前关掉监听器。新连接被拒绝，而现有连接完成。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```js\nprocess.on('SIGTERM', async () => { await fastify.close(); process.exit(0) })\n// a wedged handler makes close() take >30s; at t=35s a second SIGTERM arrives (same handler again)\n```\n可观察结果是什么？",
    "options": [
      "close() 并发调用两次且都干净解析",
      "handler 重新进入：第二次 close/exit 与第一次竞速，第一仍排空时有突然终止风险",
      "第二个信号被 Node 排队",
      "什么都没有；重复信号只投递一次"
    ],
    "correctIndex": 1,
    "explanation": "没有 closing 守卫时，第二个信号与第一次排空并发重新调用 handler。标准模式追踪关停状态，使重复信号改为升级强制退出。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```js\nconst order = []\nfastify.addHook('preClose', async () => { order.push('stop-producers') })\nfastify.addHook('onClose', async () => { order.push('release-pool') })\nawait fastify.close()\nconsole.log(order.join('>'))\n```\n打印什么？",
    "options": [
      "release-pool>stop-producers",
      "仅 stop-producers（close 跳过 onClose）",
      "stop-producers>release-pool",
      "仅 release-pool"
    ],
    "correctIndex": 2,
    "explanation": "preClose 在关停序列开始时运行，使生产者可在资源完好时停下；onClose 随后执行最终释放。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```js\nfastify.addHook('onClose', async () => { throw new Error('pool release failed') })\nawait fastify.close().catch(e => console.log('close failed:', e.message))\n```\n打印什么，监听 socket 还开着吗？",
    "options": [
      "'close failed: pool release failed' 且 socket 已关闭：尽管服务器已停监听，close() 仍拒绝",
      "什么都不打印；hook 错误被吞掉",
      "服务器重开以重试 hook",
      "进程以 0 干净退出"
    ],
    "correctIndex": 0,
    "explanation": "onClose hooks 被 await，因此其拒绝使 close() 拒绝。监听器已关，但失败被报告而不是隐藏。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```js\n// cluster: primary forks 2 workers; each worker's server.js registers the SIGTERM->close handler\n```\n编排器 SIGTERM 进程组。两个 workers 上的在途请求会怎样？",
    "options": [
      "Workers 立即被 SIGKILL；主进程替它们排空",
      "请求迁移到主进程",
      "只有 worker 0 收到信号",
      "每个 worker 经其 close() 排空自身在途请求，然后退出"
    ],
    "correctIndex": 3,
    "explanation": "Cluster workers 是共享端口的独立服务器。信号处理必须活在 worker 代码中，使每个在退出前排空自己的连接。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown",
      "deployment"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```js\nprocess.on('SIGTERM', async () => { await fastify.close(); process.exit(0) })\n// afterAll teardown: await fastify.close() again (already closed by the signal path in a test harness race)\n```\n第二次 await fastify.close() 做什么？",
    "options": [
      "抛 ERR_SERVER_NOT_RUNNING 毁掉 teardown",
      "作为已关闭服务器解析，不重跑拆毁",
      "重开监听器",
      "永远挂起"
    ],
    "correctIndex": 1,
    "explanation": "Fastify 的 close 关闭后可安全重复：后续调用不重新执行关停地落定。信号 handlers 与测试 teardowns 都可调用它。",
    "docUrl": "https://fastify.dev/docs/latest/Reference/Server/",
    "topics": [
      "graceful-shutdown"
    ]
  }
];
