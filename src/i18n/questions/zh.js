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
    "question": "TypeScript 中函数式 Fastify handler 内怎样为 this 定型？",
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
  }
];
