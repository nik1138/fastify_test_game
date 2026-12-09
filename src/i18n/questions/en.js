// Sample question bank (8 questions). Replace it with your own content.
//
// Every question needs: id (unique), type ('theoretical' | 'practical'),
// question, four options, correctIndex, explanation, docUrl and 1-3 topics
// from topics.json. A game should ship at least 25 questions.
export const questions = [
  {
    id: 1,
    type: 'theoretical',
    question: 'Which value is returned by typeof null in JavaScript?',
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctIndex: 2,
    explanation:
      "typeof null returns the string 'object'. It is a long-standing JavaScript quirk that cannot be fixed without breaking existing code.",
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof',
    topics: ['fundamentals'],
  },
  {
    id: 2,
    type: 'theoretical',
    question: 'What does Array.prototype.map return?',
    options: [
      'The original array, mutated in place',
      'A new array with each element transformed',
      'The first matching element',
      'A boolean',
    ],
    correctIndex: 1,
    explanation:
      'map builds a new array from the callback results and leaves the original array untouched. Use forEach when you only need side effects.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
    topics: ['fundamentals'],
  },
  {
    id: 3,
    type: 'theoretical',
    question: 'What does an async function always return?',
    options: [
      'The resolved value directly',
      'A Promise',
      'undefined',
      'A callback',
    ],
    correctIndex: 1,
    explanation:
      'An async function wraps its return value in a Promise. A thrown error becomes a rejected Promise, which is why callers can use await or .catch().',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function',
    topics: ['async'],
  },
  {
    id: 4,
    type: 'practical',
    question: 'What is logged, in order, by this code?\nPromise.resolve(1).then((v) => console.log(v));\nconsole.log(2);',
    options: ['1 then 2', '2 then 1', '1 then 1', '2 then 2'],
    correctIndex: 1,
    explanation:
      'The then callback runs as a microtask after the current synchronous code, so 2 is logged first and the resolved 1 second.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then',
    topics: ['async'],
  },
  {
    id: 5,
    type: 'practical',
    question: 'Which file declares this project dependencies and npm scripts?',
    options: ['vite.config.js', 'package.json', 'index.html', 'topics.json'],
    correctIndex: 1,
    explanation:
      'package.json holds the dependency list and the dev/build/preview/test scripts. package-lock.json pins the exact installed versions.',
    docUrl: 'https://docs.npmjs.com/cli/v10/configuring-npm/package-json',
    topics: ['tooling'],
  },
  {
    id: 6,
    type: 'practical',
    question: 'Which command runs the engine tests in this template?',
    options: ['npm run build', 'npm test', 'npm run preview', 'npm run dev'],
    correctIndex: 1,
    explanation:
      'npm test runs node --test, which executes src/game/engine.test.js with Node built-in test runner. npm run build only compiles the app.',
    docUrl: 'https://nodejs.org/api/test.html',
    topics: ['tooling'],
  },
  {
    id: 7,
    type: 'practical',
    question: 'Which HTTP status code means the requested resource was not found?',
    options: ['200', '301', '404', '500'],
    correctIndex: 2,
    explanation:
      '404 Not Found means the server could not find the resource. 200 is success, 301 is a permanent redirect and 500 is a server error.',
    docUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404',
    topics: ['fundamentals'],
  },
  {
    id: 8,
    type: 'theoretical',
    question: 'What is package-lock.json for?',
    options: [
      'Storing UI translations',
      'Pinning exact dependency versions for reproducible installs',
      'Configuring the Vite dev server',
      'Listing question topics',
    ],
    correctIndex: 1,
    explanation:
      'The lock file records the exact dependency tree, so npm ci installs the same versions everywhere. Never edit it by hand; let npm update it.',
    docLinks: [
      {
        url: 'https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json',
        label: 'package-lock.json',
      },
      {
        url: 'https://docs.npmjs.com/cli/v10/configuring-npm/package-json',
        label: 'package.json',
      },
    ],
    topics: ['tooling'],
  },
];
