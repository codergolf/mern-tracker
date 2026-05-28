// ═══════════════════════════════════════════════════
// STATIC DATASETS & CONFIGURATION
// ═══════════════════════════════════════════════════

const DEF = [
  {
    "id": "webfund",
    "name": "Web Fundamentals",
    "icon": "🌐",
    "color": "#0ea5e9",
    "desc": "How the internet works — before writing any code.",
    "sections": [
      {
        "id": "wf_s1",
        "title": "How The Internet Works",
        "topics": [
          {
            "id": "wf1",
            "name": "What is the Internet?",
            "level": "must",
            "desc": "Networks of computers connected globally — packets, routers, ISPs.",
            "subs": [
              "Internet vs World Wide Web (different things!)",
              "IP addresses — every device has one",
              "Packets — data split into small chunks",
              "Routers — direct packets to destination",
              "ISP (Internet Service Provider)",
              "Bandwidth and latency basics"
            ]
          },
          {
            "id": "wf2",
            "name": "DNS — Domain Name System",
            "level": "must",
            "desc": "How domain names (google.com) map to IP addresses.",
            "subs": [
              "DNS is like a phone book for the internet",
              "Domain name → IP address lookup",
              "DNS resolver, root server, TLD server",
              "What happens when you type a URL",
              "TTL — Time To Live in DNS cache",
              "Why DNS matters for developers"
            ]
          },
          {
            "id": "wf3",
            "name": "HTTP & HTTPS",
            "level": "must",
            "desc": "The protocol browsers and servers use to communicate.",
            "subs": [
              "HTTP = HyperText Transfer Protocol",
              "Request-Response model",
              "HTTP methods: GET POST PUT DELETE",
              "Status codes: 200 201 301 404 500",
              "Headers — metadata about the request/response",
              "HTTPS = HTTP + TLS encryption",
              "SSL/TLS certificates — how HTTPS works",
              "HTTP/1.1 vs HTTP/2 vs HTTP/3 differences"
            ]
          },
          {
            "id": "wf4",
            "name": "How Browsers Work",
            "level": "must",
            "desc": "What happens from URL to rendered page.",
            "subs": [
              "URL parsing and DNS lookup",
              "TCP connection (3-way handshake)",
              "Browser sends HTTP request",
              "Server sends back HTML",
              "Browser parses HTML → DOM tree",
              "CSS parsed → CSSOM tree",
              "JavaScript parsed and executed",
              "Render tree → Layout → Paint → Composite",
              "Critical rendering path",
              "DevTools: Elements, Network, Console tabs"
            ]
          },
          {
            "id": "wf5",
            "name": "Client vs Server",
            "level": "must",
            "desc": "The fundamental architecture of web applications.",
            "subs": [
              "Client = browser (your computer)",
              "Server = computer hosting the website",
              "Client-side code runs in browser (JS, HTML, CSS)",
              "Server-side code runs on server (Node.js)",
              "Request → Server processes → Response",
              "Static vs dynamic websites",
              "CDN — Content Delivery Network",
              "What is an API?"
            ]
          }
        ]
      },
      {
        "id": "wf_s2",
        "title": "Dev Basics",
        "topics": [
          {
            "id": "wf6",
            "name": "Command Line basics",
            "level": "must",
            "desc": "Navigate and run commands in terminal.",
            "subs": [
              "pwd — print working directory",
              "ls / dir — list files",
              "cd — change directory",
              "mkdir — create folder",
              "touch / New-Item — create file",
              "cp mv rm — copy move delete",
              "| pipe operator",
              "sudo / admin mode"
            ]
          },
          {
            "id": "wf7",
            "name": "How websites are hosted",
            "level": "must",
            "desc": "From local file to live on the internet.",
            "subs": [
              "Local development (localhost)",
              "Web hosting types: shared, VPS, cloud",
              "Domain registration",
              "Pointing domain to server (DNS A record)",
              "Deployment basics (Vercel, Netlify, Railway)",
              "What is a port? (3000, 8080, 443)",
              "Environment: dev vs staging vs production"
            ]
          },
          {
            "id": "wf8",
            "name": "Text editors & VS Code",
            "level": "must",
            "desc": "Tools every developer uses daily.",
            "subs": [
              "VS Code — most popular editor",
              "Extensions: Prettier, ESLint, GitLens",
              "Emmet for fast HTML/CSS",
              "Multiple cursors",
              "Integrated terminal",
              "File explorer and search",
              "Keyboard shortcuts (save, format, find)"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "html",
    "name": "HTML5",
    "icon": "🏗️",
    "color": "#e34c26",
    "desc": "Foundation of every web page.",
    "sections": [
      {
        "id": "s_h1",
        "title": "Basics",
        "topics": [
          {
            "id": "h1",
            "name": "Document structure",
            "level": "must",
            "desc": "DOCTYPE, html, head, body — what each does.",
            "subs": [
              "DOCTYPE declaration",
              "html lang attribute",
              "head vs body difference",
              "Nesting rules",
              "HTML comments"
            ]
          },
          {
            "id": "h2",
            "name": "Semantic elements",
            "level": "must",
            "desc": "header, nav, main, section, article, aside, footer.",
            "subs": [
              "header element",
              "nav element",
              "main — one per page",
              "section vs article",
              "aside element",
              "footer element",
              "div vs semantic"
            ]
          },
          {
            "id": "h3",
            "name": "Headings & lists",
            "level": "must",
            "desc": "h1–h6, ul, ol, li, dl.",
            "subs": [
              "h1 to h6 — one h1 per page",
              "p for paragraphs",
              "ul vs ol",
              "li element",
              "dl dt dd",
              "strong vs b, em vs i"
            ]
          },
          {
            "id": "h4",
            "name": "Links and images",
            "level": "must",
            "desc": "Anchors, images, accessibility.",
            "subs": [
              "href: relative, absolute, anchor",
              "target=_blank + rel=noopener",
              "img src and alt always required",
              "alt='' for decorative images",
              "loading=lazy attribute",
              "width/height prevent layout shift",
              "figure + figcaption"
            ]
          },
          {
            "id": "h5",
            "name": "Tables",
            "level": "must",
            "desc": "Semantic table structure — not for layout.",
            "subs": [
              "table thead tbody tfoot",
              "tr th td",
              "colspan and rowspan",
              "caption element",
              "Never use tables for page layout"
            ]
          }
        ]
      },
      {
        "id": "s_h2",
        "title": "Forms",
        "topics": [
          {
            "id": "h6",
            "name": "Form basics",
            "level": "must",
            "desc": "form, action, method, label, fieldset.",
            "subs": [
              "form action and method",
              "GET vs POST",
              "label for=id association",
              "fieldset and legend",
              "novalidate attribute"
            ]
          },
          {
            "id": "h7",
            "name": "Input types",
            "level": "must",
            "desc": "All input types you must know.",
            "subs": [
              "text email password number",
              "date datetime-local",
              "checkbox vs radio",
              "file range hidden",
              "select and option",
              "textarea",
              "button types: submit button reset"
            ]
          },
          {
            "id": "h8",
            "name": "Validation attributes",
            "level": "must",
            "desc": "Browser-level form validation.",
            "subs": [
              "required",
              "minlength maxlength",
              "min max for numbers",
              "pattern regex",
              "setCustomValidity() in JS"
            ]
          }
        ]
      },
      {
        "id": "s_h3",
        "title": "Advanced",
        "topics": [
          {
            "id": "h9",
            "name": "Meta tags & SEO",
            "level": "must",
            "desc": "charset, viewport, og tags.",
            "subs": [
              "meta charset=UTF-8",
              "meta viewport",
              "meta description",
              "og:title og:image og:description",
              "twitter:card tags",
              "title tag",
              "link rel=canonical",
              "link rel=icon"
            ]
          },
          {
            "id": "h10",
            "name": "Accessibility (a11y)",
            "level": "must",
            "desc": "Make sites usable for everyone.",
            "subs": [
              "alt text on all images",
              "button not div for clicks",
              "aria-label for icon buttons",
              "aria-labelledby",
              "role attribute",
              "tabindex 0 and -1",
              "Focus visible styles — never remove outline",
              "Color contrast 4.5:1 minimum",
              "Test keyboard-only navigation"
            ]
          },
          {
            "id": "h11",
            "name": "Canvas element",
            "level": "imp",
            "desc": "Foundation of your Pictionary project.",
            "subs": [
              "canvas width height in HTML not CSS",
              "getContext('2d')",
              "fillRect strokeRect clearRect",
              "arc() for circles",
              "beginPath moveTo lineTo stroke fill",
              "devicePixelRatio for sharp canvas",
              "Canvas vs SVG differences"
            ]
          },
          {
            "id": "h12",
            "name": "data- attributes",
            "level": "imp",
            "desc": "Store custom data on HTML elements.",
            "subs": [
              "data-* syntax",
              "dataset.myKey in JS",
              "kebab-case to camelCase",
              "Use cases: store IDs",
              "Not for sensitive data"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "css",
    "name": "CSS3",
    "icon": "🎨",
    "color": "#264de4",
    "desc": "Styling, layout, animation.",
    "sections": [
      {
        "id": "s_c1",
        "title": "Core Concepts",
        "topics": [
          {
            "id": "c1",
            "name": "Selectors & specificity",
            "level": "must",
            "desc": "Target elements, resolve conflicts.",
            "subs": [
              "Element .class #id selectors",
              "Attribute selectors [type=text]",
              ":hover :focus :nth-child ::before ::after",
              "Descendant vs child combinator",
              "Specificity: inline > ID > class > element",
              "!important — avoid, breaks cascade"
            ]
          },
          {
            "id": "c2",
            "name": "Box model",
            "level": "must",
            "desc": "Content, padding, border, margin.",
            "subs": [
              "Content padding border margin",
              "box-sizing: border-box — ALWAYS use",
              "* { box-sizing: border-box } global reset",
              "Margin collapse behavior",
              "Negative margins",
              "outline vs border"
            ]
          },
          {
            "id": "c3",
            "name": "Display & positioning",
            "level": "must",
            "desc": "Control element flow.",
            "subs": [
              "block inline inline-block",
              "display: none vs visibility: hidden",
              "position: static relative absolute fixed sticky",
              "z-index and stacking contexts",
              "overflow: hidden scroll auto"
            ]
          },
          {
            "id": "c4",
            "name": "CSS Variables",
            "level": "must",
            "desc": "Custom properties for theming.",
            "subs": [
              "--variable-name: value",
              "var(--name) var(--name, fallback)",
              "Scope: :root global vs local",
              "Update with JS setProperty",
              "Dark mode with CSS variables"
            ]
          }
        ]
      },
      {
        "id": "s_c2",
        "title": "Layout",
        "topics": [
          {
            "id": "c5",
            "name": "Flexbox — complete",
            "level": "must",
            "desc": "1D layout system.",
            "subs": [
              "display: flex on container",
              "flex-direction row column",
              "justify-content: center space-between space-around",
              "align-items: center stretch flex-start",
              "flex-wrap gap",
              "flex-grow: 1 flex-shrink: 0",
              "flex shorthand flex: 1",
              "align-self on child",
              "order property"
            ]
          },
          {
            "id": "c6",
            "name": "CSS Grid — complete",
            "level": "must",
            "desc": "2D layout system.",
            "subs": [
              "display: grid on container",
              "grid-template-columns: repeat(3, 1fr)",
              "fr unit — fraction of space",
              "auto-fill vs auto-fit",
              "minmax() for responsive",
              "gap shorthand",
              "grid-column: span 2",
              "Named grid areas"
            ]
          },
          {
            "id": "c7",
            "name": "Responsive design",
            "level": "must",
            "desc": "Mobile-first approach.",
            "subs": [
              "Mobile-first with min-width queries",
              "Common breakpoints: 640 768 1024 1280",
              "clamp(min, preferred, max)",
              "Fluid images: max-width: 100%",
              "Viewport units: vw vh dvh",
              "Container queries"
            ]
          }
        ]
      },
      {
        "id": "s_c3",
        "title": "Animations",
        "topics": [
          {
            "id": "c8",
            "name": "Transitions & transforms",
            "level": "must",
            "desc": "Smooth state changes.",
            "subs": [
              "transition: property duration timing",
              "Animate transform and opacity only (GPU)",
              "transform: translate scale rotate",
              "transform-origin pivot point",
              "will-change: transform hint",
              "Avoid animating width/height/top/left"
            ]
          },
          {
            "id": "c9",
            "name": "Keyframe animations",
            "level": "must",
            "desc": "Multi-step animations.",
            "subs": [
              "@keyframes name { from {} to {} }",
              "Percentage steps 0% 50% 100%",
              "animation shorthand",
              "animation-fill-mode: forwards",
              "animation-iteration-count: infinite",
              "prefers-reduced-motion media query"
            ]
          }
        ]
      },
      {
        "id": "s_c4",
        "title": "Modern CSS",
        "topics": [
          {
            "id": "c10",
            "name": "Tailwind CSS",
            "level": "must",
            "desc": "Utility-first — 2026 industry standard.",
            "subs": [
              "Utility classes in HTML",
              "Responsive: sm: md: lg: xl:",
              "hover: focus: active: states",
              "dark: prefix for dark mode",
              "group: and peer: modifiers",
              "@apply for component classes",
              "tailwind.config.js customization",
              "Arbitrary values: w-[137px]"
            ]
          },
          {
            "id": "c11",
            "name": "CSS Modules",
            "level": "imp",
            "desc": "Scoped CSS in React/Next.js.",
            "subs": [
              "import styles from './Btn.module.css'",
              "className={styles.button}",
              "Auto-unique class names",
              "composes keyword",
              ":global() for non-scoped"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "js",
    "name": "JavaScript",
    "icon": "⚡",
    "color": "#d4b800",
    "desc": "Most important skill — learn it deeply.",
    "sections": [
      {
        "id": "s_j1",
        "title": "Fundamentals",
        "topics": [
          {
            "id": "j1",
            "name": "var, let, const + hoisting",
            "level": "must",
            "desc": "Scope and hoisting — top interview topic.",
            "subs": [
              "var: function scope, hoisted as undefined",
              "let: block scope, Temporal Dead Zone",
              "const: block scope, no reassign",
              "TDZ: accessing let/const before declaration = ReferenceError",
              "Function declarations fully hoisted",
              "Function expressions NOT hoisted",
              "Best practice: always const, let when needed, never var"
            ]
          },
          {
            "id": "j2",
            "name": "Data types & coercion",
            "level": "must",
            "desc": "7 primitives, reference types, equality.",
            "subs": [
              "Primitives: string number boolean null undefined symbol bigint",
              "Reference types: object array function",
              "typeof null === 'object' — famous bug",
              "=== strict equality — always use",
              "null == undefined is true",
              "NaN !== NaN — use Number.isNaN()",
              "Falsy: 0 '' null undefined NaN false"
            ]
          },
          {
            "id": "j3",
            "name": "Functions — all types",
            "level": "must",
            "desc": "Declaration, expression, arrow, IIFE.",
            "subs": [
              "Function declaration: hoisted",
              "Function expression: not hoisted",
              "Arrow function: no own 'this'",
              "Arrow: implicit return for single expressions",
              "Default parameters",
              "Rest parameters ...args",
              "IIFE pattern",
              "Pure functions concept"
            ]
          },
          {
            "id": "j4",
            "name": "Scope & closures",
            "level": "must",
            "desc": "Closures power React hooks — must know.",
            "subs": [
              "Lexical scope: where defined not called",
              "Scope chain lookup",
              "Closure: function remembers surrounding scope",
              "Counter example with closure",
              "Memoize example with closure",
              "React stale closure bug",
              "var in loops bug — use let",
              "Module pattern with IIFE + closure"
            ]
          },
          {
            "id": "j5",
            "name": "this keyword",
            "level": "must",
            "desc": "Context changes based on call site.",
            "subs": [
              "Global: this = window/global",
              "Object method: this = the object",
              "Arrow: no own this, inherits lexical",
              "Constructor: this = new object",
              "call(thisArg) apply(thisArg, [args]) bind(thisArg)",
              "Event handler: this = element",
              "Class method as callback loses this"
            ]
          },
          {
            "id": "j6",
            "name": "Prototypes",
            "level": "must",
            "desc": "How JS inheritance works behind classes.",
            "subs": [
              "Every object has [[Prototype]]",
              "Object.getPrototypeOf(obj)",
              "Prototype chain lookup",
              "hasOwnProperty vs in operator",
              "Object.create(proto)",
              "Classes are syntactic sugar over prototypes"
            ]
          }
        ]
      },
      {
        "id": "s_j2",
        "title": "ES6+ Syntax",
        "topics": [
          {
            "id": "j7",
            "name": "Destructuring",
            "level": "must",
            "desc": "Extract values cleanly.",
            "subs": [
              "Object: const { name, age } = person",
              "Array: const [first, second] = arr",
              "Rename: const { name: fullName } = obj",
              "Default: const { name = 'Unknown' } = obj",
              "Nested destructuring",
              "Rest: const { a, ...rest } = obj",
              "Function params destructuring"
            ]
          },
          {
            "id": "j8",
            "name": "Spread & rest",
            "level": "must",
            "desc": "... operator for spreading and collecting.",
            "subs": [
              "Spread array into args: Math.max(...nums)",
              "Copy array: [...original]",
              "Merge arrays: [...a, ...b]",
              "Copy object: { ...original }",
              "Override: { ...user, name: 'New' }",
              "Rest params: function f(first, ...rest)",
              "Shallow copy only — nested refs"
            ]
          },
          {
            "id": "j9",
            "name": "Optional chaining & nullish coalescing",
            "level": "must",
            "desc": "Safe property access.",
            "subs": [
              "?. for property: user?.profile?.name",
              "?. for methods: obj?.method()",
              "?. for arrays: arr?.[0]",
              "Returns undefined if chain breaks",
              "?? — null/undefined only (not 0 or '')",
              "?? vs || difference",
              "??= assignment operator"
            ]
          },
          {
            "id": "j10",
            "name": "Modules: import/export",
            "level": "must",
            "desc": "ES modules standard.",
            "subs": [
              "Named export/import",
              "Default export/import",
              "Re-exports",
              "Dynamic import() for code splitting",
              "Barrel files: index.js pattern",
              "Tree shaking with named exports"
            ]
          },
          {
            "id": "j11",
            "name": "Classes",
            "level": "must",
            "desc": "OOP syntax — sugar over prototypes.",
            "subs": [
              "class + constructor",
              "Instance and static methods",
              "extends for inheritance",
              "super() before this in constructor",
              "Getters and setters",
              "Private fields with #",
              "Class fields"
            ]
          }
        ]
      },
      {
        "id": "s_j3",
        "title": "Arrays & Objects",
        "topics": [
          {
            "id": "j12",
            "name": "Array methods — master all",
            "level": "must",
            "desc": "Used every single day.",
            "subs": [
              "map — transform, new array",
              "filter — keep matching, new array",
              "reduce — accumulate to single value",
              "forEach — iterate, no return value",
              "find / findIndex",
              "some / every",
              "flat / flatMap",
              "sort with comparator (a,b) => a-b",
              "includes / indexOf",
              "slice (no mutation) vs splice (mutates)",
              "Array.from() Array.isArray()"
            ]
          },
          {
            "id": "j13",
            "name": "Object methods",
            "level": "must",
            "desc": "Built-in Object statics.",
            "subs": [
              "Object.keys() values() entries()",
              "Object.assign() — shallow merge",
              "Spread preferred: {...a, ...b}",
              "Object.freeze() — immutable",
              "Object.create(proto)",
              "Object.fromEntries()"
            ]
          }
        ]
      },
      {
        "id": "s_j4",
        "title": "Async JavaScript",
        "topics": [
          {
            "id": "j14",
            "name": "Event loop deep dive",
            "level": "must",
            "desc": "How async works — most misunderstood.",
            "subs": [
              "Single thread + non-blocking I/O",
              "Call stack — sync code",
              "Microtask queue — Promise.then (priority)",
              "Macrotask queue — setTimeout",
              "Event loop: stack empty → microtasks → macrotask",
              "Why Promise.then before setTimeout(fn,0)",
              "process.nextTick in Node (highest priority)"
            ]
          },
          {
            "id": "j15",
            "name": "Promises",
            "level": "must",
            "desc": "Foundation of modern async JS.",
            "subs": [
              "3 states: pending fulfilled rejected",
              "then() catch() finally()",
              "Promise.all — all must resolve",
              "Promise.race — first settles",
              "Promise.allSettled — all finish",
              "Promise.any — first success",
              "Promise.resolve() Promise.reject()"
            ]
          },
          {
            "id": "j16",
            "name": "Async/await",
            "level": "must",
            "desc": "Cleaner async code.",
            "subs": [
              "async function returns Promise",
              "await pauses that function",
              "try/catch for errors",
              "Sequential vs parallel (Promise.all)",
              "Common mistake: missing await",
              "forEach doesn't await — use for...of"
            ]
          },
          {
            "id": "j17",
            "name": "Fetch API",
            "level": "must",
            "desc": "HTTP requests in browser.",
            "subs": [
              "fetch(url) returns Promise<Response>",
              "response.json() also a Promise",
              "fetch only rejects on network error",
              "Always check response.ok",
              "POST with headers + body",
              "AbortController for cancellation",
              "Timeout with AbortController"
            ]
          }
        ]
      },
      {
        "id": "s_j5",
        "title": "DOM & Patterns",
        "topics": [
          {
            "id": "j18",
            "name": "DOM manipulation",
            "level": "must",
            "desc": "Read and modify the page.",
            "subs": [
              "querySelector / querySelectorAll",
              "getElementById — fastest",
              "textContent safe vs innerHTML (XSS risk)",
              "createElement + appendChild",
              "insertAdjacentHTML",
              "element.remove()",
              "classList add/remove/toggle/contains",
              "dataset.myKey access"
            ]
          },
          {
            "id": "j19",
            "name": "Event handling",
            "level": "must",
            "desc": "Respond to user interactions.",
            "subs": [
              "addEventListener(event, handler)",
              "Event: type target currentTarget",
              "Bubbling: child → parent",
              "Capturing: parent → child",
              "stopPropagation preventDefault",
              "removeEventListener — same reference",
              "{ once: true } option",
              "Event delegation pattern"
            ]
          },
          {
            "id": "j20",
            "name": "Debounce & throttle from scratch",
            "level": "must",
            "desc": "Most common JS interview question.",
            "subs": [
              "Debounce: clearTimeout + setTimeout pattern",
              "Throttle: lastCalled timestamp pattern",
              "Use debounce for: search input resize",
              "Use throttle for: scroll mousemove",
              "Write both from scratch in interviews",
              "Leading vs trailing edge variants"
            ]
          },
          {
            "id": "j21",
            "name": "Interview implementations",
            "level": "must",
            "desc": "Write from scratch — all frequently tested.",
            "subs": [
              "debounce(fn, delay)",
              "throttle(fn, interval)",
              "memoize(fn) with Map cache",
              "curry(fn)(1)(2)(3)",
              "deepClone with structuredClone",
              "Promise.all implementation",
              "EventEmitter: on off emit",
              "compose(...fns)(x)"
            ]
          }
        ]
      },
      {
        "id": "s_j_proj",
        "title": "🏆 JS Milestone Project",
        "topics": [
          {
            "id": "jp_js",
            "name": "Project: Interactive Finance Tracker (Vanilla JS)",
            "level": "must",
            "desc": "Build a large Vanilla JS Single Page Application (SPA) to manage personal expenses, visualize monthly spending, and persist data using localStorage.",
            "subs": [
              "Implement core budget logic (add/delete income and expense logs)",
              "Create dynamic charts using Chart.js or HTML Canvas representation",
              "Filter transactions by category, date range, or amount range",
              "Save and load transaction history using browser localStorage",
              "Implement custom currency conversion using a free exchange rate API",
              "Add interactive theme switching (dark/light mode) from scratch",
              "Implement search and autocomplete for transaction descriptions"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ts",
    "name": "TypeScript",
    "icon": "🔷",
    "color": "#3178c6",
    "desc": "You know this — go deeper.",
    "sections": [
      {
        "id": "s_t1",
        "title": "Core Types",
        "topics": [
          {
            "id": "t1",
            "name": "Types & annotations",
            "level": "must",
            "desc": "Typing everything you work with.",
            "subs": [
              "string number boolean",
              "null undefined with strictNullChecks",
              "any — avoid in production",
              "unknown — safe: must narrow first",
              "never — exhaustive checks",
              "void — returns nothing",
              "Type inference — TS guesses",
              "Literal types: 'GET' | 'POST'"
            ]
          },
          {
            "id": "t2",
            "name": "Interfaces vs Type aliases",
            "level": "must",
            "desc": "Both define shapes — know differences.",
            "subs": [
              "interface: extendable, declaration merging",
              "type: unions intersections primitives tuples",
              "extends for interfaces",
              "& intersection for types",
              "When to use each"
            ]
          },
          {
            "id": "t3",
            "name": "Union, intersection & generics",
            "level": "must",
            "desc": "Combine and reuse types.",
            "subs": [
              "Union: string | number",
              "Discriminated unions pattern",
              "Intersection: TypeA & TypeB",
              "Generic function <T>",
              "Generic constraints <T extends object>",
              "Multiple type params <T, U>",
              "keyof and typeof"
            ]
          },
          {
            "id": "t4",
            "name": "Utility types",
            "level": "must",
            "desc": "Built-in type transformers.",
            "subs": [
              "Partial<T> Required<T> Readonly<T>",
              "Pick<T, K> Omit<T, K>",
              "Record<K, V>",
              "ReturnType<T> Parameters<T>",
              "Awaited<T> NonNullable<T>"
            ]
          },
          {
            "id": "t5",
            "name": "Type guards & tsconfig",
            "level": "must",
            "desc": "Runtime narrowing and compiler config.",
            "subs": [
              "typeof instanceof in guards",
              "Custom: function isUser(x): x is User",
              "strict: true always",
              "noImplicitAny strictNullChecks",
              "paths for import aliases",
              "target: ES2020"
            ]
          },
          {
            "id": "t6",
            "name": "TS with React",
            "level": "must",
            "desc": "Real-world React TypeScript patterns.",
            "subs": [
              "Props interface definition",
              "ReactNode vs JSX.Element",
              "PropsWithChildren<P>",
              "useState<Type>()",
              "useRef<HTMLDivElement>(null)",
              "Action union for useReducer",
              "React.ChangeEvent<HTMLInputElement>",
              "Generic components"
            ]
          }
        ]
      },
      {
        "id": "s_t_proj",
        "title": "🏆 TS Milestone Project",
        "topics": [
          {
            "id": "jp_ts",
            "name": "Project: Task Management Kanban Board (TS)",
            "level": "must",
            "desc": "Build an interactive, type-safe Kanban board with drag-and-drop support, task categorization, and priority tracking.",
            "subs": [
              "Define rigid interfaces and types for Tasks, Columns, and Logs",
              "Implement custom Drag and Drop API handlers natively in TypeScript",
              "Add task search, tag filtering, and ascending/descending sorting",
              "Implement inline editing for task details with strict type safety",
              "Persist board state to localStorage with robust type guard parsing",
              "Create custom TypeScript decorators or generic helper functions for logging",
              "Build interactive sub-task progress bars for each ticket"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "react",
    "name": "React 18",
    "icon": "⚛️",
    "color": "#61dafb",
    "desc": "Master every hook and pattern.",
    "sections": [
      {
        "id": "s_r1",
        "title": "Core",
        "topics": [
          {
            "id": "r1",
            "name": "JSX & reconciliation",
            "level": "must",
            "desc": "How React renders and updates the DOM.",
            "subs": [
              "JSX compiles to React.createElement",
              "Keys must be stable and unique",
              "Conditional: ternary vs &&",
              "Watch 0 with && (use !!count &&)",
              "Fragments <></>",
              "StrictMode double-invokes in dev",
              "ReactDOM.createRoot — React 18 API",
              "Automatic batching in React 18"
            ]
          }
        ]
      },
      {
        "id": "s_r2",
        "title": "Hooks",
        "topics": [
          {
            "id": "r3",
            "name": "useState",
            "level": "must",
            "desc": "Local component state.",
            "subs": [
              "const [state, setState] = useState(init)",
              "Functional update: setState(prev => prev+1)",
              "Object state: always spread {...prev, key:val}",
              "Array: [...prev, newItem] or .filter()",
              "Lazy init: useState(() => expensive())",
              "Never mutate state directly"
            ]
          },
          {
            "id": "r4",
            "name": "useEffect",
            "level": "must",
            "desc": "Side effects — fetch, subscriptions, timers.",
            "subs": [
              "No deps: runs every render",
              "Empty []: runs once on mount",
              "[deps]: runs when deps change",
              "Cleanup: return () => {}",
              "Async inside: create inner async fn",
              "AbortController in cleanup",
              "Stale closure: missing dependency",
              "Runs AFTER paint — not for measurements",
              "StrictMode: runs twice in dev"
            ]
          },
          {
            "id": "r5",
            "name": "useRef",
            "level": "must",
            "desc": "Mutable value without re-render.",
            "subs": [
              "ref.current — no re-render on change",
              "DOM ref: <div ref={myRef}>",
              "focus management via ref",
              "Store timer ID in ref",
              "Store previous value",
              "forwardRef to pass ref to child",
              "useImperativeHandle for custom API"
            ]
          },
          {
            "id": "r6",
            "name": "useContext",
            "level": "must",
            "desc": "Share state without prop drilling.",
            "subs": [
              "createContext(defaultValue)",
              "Provider: <Ctx.Provider value={val}>",
              "useContext(Ctx) in consumer",
              "ALL consumers re-render on change",
              "Split contexts for performance",
              "Memoize provider value with useMemo",
              "Combine with useState/useReducer"
            ]
          },
          {
            "id": "r7",
            "name": "useReducer",
            "level": "must",
            "desc": "Complex state with dispatch/actions.",
            "subs": [
              "const [state, dispatch] = useReducer(reducer, init)",
              "reducer(state, action) must be pure",
              "Action: { type: 'INCREMENT', payload: 1 }",
              "TypeScript: union type for actions",
              "dispatch({ type: 'ADD' })",
              "useReducer + Context = global state",
              "Better than useState for complex transitions"
            ]
          },
          {
            "id": "r8",
            "name": "useMemo & useCallback",
            "level": "must",
            "desc": "Memoize values and functions.",
            "subs": [
              "useMemo for expensive calculations",
              "useCallback for stable function refs",
              "React.memo skips re-render if props same",
              "React.memo + useCallback together",
              "Profile FIRST, optimize second",
              "Premature optimization hurts readability"
            ]
          },
          {
            "id": "r9",
            "name": "Custom hooks",
            "level": "must",
            "desc": "Extract reusable stateful logic.",
            "subs": [
              "Must start with 'use'",
              "Can call other hooks inside",
              "useFetch(url) implementation",
              "useLocalStorage(key, init)",
              "useDebounce(value, delay)",
              "useOnClickOutside(ref, cb)",
              "usePrevious(value)"
            ]
          }
        ]
      },
      {
        "id": "s_r3",
        "title": "State & Libraries",
        "topics": [
          {
            "id": "r10",
            "name": "Zustand",
            "level": "must",
            "desc": "Simple state management — 2026 standard.",
            "subs": [
              "create((set,get) => ({...}))",
              "Access: useStore(state => state.count)",
              "Update: set(s => ({count: s.count+1}))",
              "Async actions inside store",
              "devtools() middleware",
              "persist() for localStorage",
              "Multiple stores > one big store"
            ]
          },
          {
            "id": "r11",
            "name": "TanStack Query",
            "level": "must",
            "desc": "Server state — replaces manual fetch code.",
            "subs": [
              "QueryClientProvider + QueryClient",
              "useQuery({ queryKey, queryFn })",
              "data isLoading isError from useQuery",
              "staleTime and gcTime options",
              "useMutation({ mutationFn })",
              "invalidateQueries after mutation",
              "Optimistic updates pattern",
              "useInfiniteQuery for pagination"
            ]
          },
          {
            "id": "r12",
            "name": "React Hook Form + Zod",
            "level": "must",
            "desc": "Industry standard form combo.",
            "subs": [
              "useForm({ resolver: zodResolver(schema) })",
              "register('fieldName') on input",
              "handleSubmit(onValid)",
              "formState: errors isSubmitting",
              "watch() setValue() getValues()",
              "z.object({}) schema",
              "errors.field?.message display",
              "useFieldArray for dynamic lists"
            ]
          },
          {
            "id": "r13",
            "name": "shadcn/ui + Framer Motion + Router",
            "level": "must",
            "desc": "Component library, animation, routing.",
            "subs": [
              "npx shadcn@latest add button",
              "Built on Radix UI — accessible",
              "CSS variable theming",
              "next-themes for dark mode",
              "motion.div initial animate exit",
              "AnimatePresence for exit animations",
              "variants for reusable animations",
              "React Router v6: Routes Route Link",
              "useParams useNavigate useLocation",
              "Nested routes with Outlet",
              "Protected route pattern"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "nextjs",
    "name": "Next.js 14",
    "icon": "▲",
    "color": "#cccccc",
    "desc": "App Router — production React standard.",
    "sections": [
      {
        "id": "s_n1",
        "title": "App Router",
        "topics": [
          {
            "id": "n1",
            "name": "File-based routing",
            "level": "must",
            "desc": "App Router conventions.",
            "subs": [
              "app/ directory = routing root",
              "page.tsx = route UI",
              "layout.tsx = persistent wrapper",
              "loading.tsx = Suspense fallback",
              "error.tsx = error boundary",
              "not-found.tsx = 404",
              "Route groups: (name) no URL",
              "[id] dynamic segment",
              "[...slug] catch-all"
            ]
          },
          {
            "id": "n2",
            "name": "Server vs Client Components",
            "level": "must",
            "desc": "Most important Next.js concept.",
            "subs": [
              "Default: Server Components",
              "SC: async, direct DB, no JS to client",
              "SC: no hooks, no events",
              "Client: add 'use client' at top",
              "CC: hooks, events, browser APIs",
              "Push 'use client' as far down as possible",
              "SC can import CC (pass as children)",
              "SC fetches → passes data to CC"
            ]
          },
          {
            "id": "n3",
            "name": "Data fetching & caching",
            "level": "must",
            "desc": "Async patterns in Server Components.",
            "subs": [
              "async Server Component directly",
              "cache: 'force-cache' default",
              "cache: 'no-store' always fresh",
              "revalidate: 60 — ISR every 60s",
              "Promise.all for parallel fetching",
              "loading.tsx auto-wraps in Suspense",
              "Manual Suspense boundary"
            ]
          },
          {
            "id": "n4",
            "name": "Server Actions + Route Handlers",
            "level": "must",
            "desc": "Mutations and API endpoints.",
            "subs": [
              "'use server' directive on function",
              "Form action={serverAction}",
              "useActionState for pending/result",
              "revalidatePath() clear page cache",
              "revalidateTag() tag-based clear",
              "redirect() from next/navigation",
              "Route Handler: app/api/route.ts",
              "export GET POST PUT DELETE functions",
              "NextRequest NextResponse"
            ]
          }
        ]
      },
      {
        "id": "s_n2",
        "title": "Features",
        "topics": [
          {
            "id": "n5",
            "name": "Middleware + NextAuth",
            "level": "must",
            "desc": "Request interception and auth.",
            "subs": [
              "middleware.ts at project root",
              "NextResponse.redirect() rewrite()",
              "matcher config for routes",
              "Auth protection in middleware",
              "NextAuth v5: auth.ts config",
              "Google OAuth provider",
              "auth() server-side session",
              "useSession() client-side",
              "Protect routes: redirect if no session"
            ]
          },
          {
            "id": "n6",
            "name": "next/image + next/font",
            "level": "must",
            "desc": "Built-in optimization.",
            "subs": [
              "Image: src alt width height required",
              "fill prop for container images",
              "priority for LCP images",
              "placeholder='blur'",
              "remotePatterns in config",
              "next/font/google — zero layout shift",
              "className={font.className} on html",
              "Font variable CSS usage"
            ]
          }
        ]
      },
      {
        "id": "s_nx_proj",
        "title": "🏆 Next.js Milestone Project",
        "topics": [
          {
            "id": "jp_nx",
            "name": "Project: E-Commerce Storefront (Next.js)",
            "level": "must",
            "desc": "Build a server-side rendered, high-performance online storefront with static generation, dynamic product routing, and shopping cart state.",
            "subs": [
              "Design responsive product listing grid with search and category filters",
              "Use Next.js Server Components for high-speed SEO-optimized detail pages",
              "Implement type-safe Client Components for shopping cart additions",
              "Manage global shopping cart state using Zustand or Context API",
              "Implement Next.js Image Component optimizations and layouts",
              "Create mock checkout flow with state synchronization and validation",
              "Deploy the application onto Vercel with preview branch builds"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "node",
    "name": "Node.js",
    "icon": "🟢",
    "color": "#43853d",
    "desc": "JS runtime — understand it deeply.",
    "sections": [
      {
        "id": "s_nd1",
        "title": "Core",
        "topics": [
          {
            "id": "nd1",
            "name": "Event loop in Node.js",
            "level": "must",
            "desc": "How Node handles concurrency.",
            "subs": [
              "Single thread + non-blocking I/O",
              "Phases: timers → I/O → poll → check → close",
              "timers: setTimeout setInterval",
              "poll: waits for new I/O",
              "check: setImmediate",
              "Microtasks after each phase",
              "process.nextTick highest priority",
              "Blocking event loop = all requests stall"
            ]
          },
          {
            "id": "nd2",
            "name": "Modules & built-ins",
            "level": "must",
            "desc": "CJS vs ESM and key built-ins.",
            "subs": [
              "CJS: require() module.exports",
              "ESM: import export",
              "__dirname __filename (CJS only)",
              "import.meta.url (ESM)",
              "fs.readFile() async",
              "fs.readFileSync() avoid in hot path",
              "path.join() path.resolve()",
              "crypto.randomBytes()",
              "EventEmitter pattern"
            ]
          },
          {
            "id": "nd3",
            "name": "npm & package.json",
            "level": "must",
            "desc": "Package management.",
            "subs": [
              "scripts: start build dev test",
              "dependencies vs devDependencies",
              "Semver: ^ minor+patch, ~ patch only",
              "package-lock.json — commit this",
              "npm ci for CI/CD",
              "npx run without installing"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "express",
    "name": "Express.js",
    "icon": "🚂",
    "color": "#68a063",
    "desc": "Most popular Node.js framework.",
    "sections": [
      {
        "id": "s_e1",
        "title": "Core",
        "topics": [
          {
            "id": "e1",
            "name": "Middleware & routing",
            "level": "must",
            "desc": "The middleware chain — how Express works.",
            "subs": [
              "app.use(fn) — all routes",
              "Middleware: (req, res, next)",
              "call next() to continue chain",
              "next(error) → error handler",
              "Order matters — define before routes",
              "express.json() before routes",
              "express.Router() for modular files",
              "Route params: /users/:id → req.params.id",
              "Query: /search?q=hi → req.query.q"
            ]
          },
          {
            "id": "e2",
            "name": "req, res & error handling",
            "level": "must",
            "desc": "Request data and sending responses.",
            "subs": [
              "req.params req.query req.body",
              "req.headers req.cookies req.ip",
              "res.json(data) with Content-Type",
              "res.status(404).json({error:'Not found'})",
              "res.redirect() res.cookie()",
              "Error middleware: (err,req,res,next) — 4 params",
              "Place error handler LAST",
              "next(new Error()) to trigger it"
            ]
          },
          {
            "id": "e3",
            "name": "Production middleware",
            "level": "must",
            "desc": "Security and structure.",
            "subs": [
              "helmet() — security headers",
              "cors() — cross-origin config",
              "express-rate-limit — brute force",
              "express-mongo-sanitize — NoSQL injection",
              "morgan('dev') — request logging",
              "multer — file uploads",
              "Zod validation middleware",
              "Structure: routes/ controllers/ services/ models/"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mongo",
    "name": "MongoDB",
    "icon": "🍃",
    "color": "#47a248",
    "desc": "NoSQL database mastery.",
    "sections": [
      {
        "id": "s_m1",
        "title": "Core Operations",
        "topics": [
          {
            "id": "m1",
            "name": "CRUD + operators",
            "level": "must",
            "desc": "All operations and key operators.",
            "subs": [
              "insertOne() insertMany()",
              "findOne() find() with projection",
              "updateOne() updateMany()",
              "deleteOne() deleteMany()",
              "upsert: true option",
              "$eq $ne $gt $lt $in $nin",
              "$and $or $regex $exists",
              "$set $unset $push $pull $inc $addToSet"
            ]
          },
          {
            "id": "m2",
            "name": "Indexes & aggregation",
            "level": "must",
            "desc": "Performance and data pipelines.",
            "subs": [
              "createIndex({ field: 1 })",
              "Compound index — field order matters",
              "Unique index",
              "Text index for search",
              "explain('executionStats') — verify IXSCAN",
              "$match early for performance",
              "$project $group $sort $limit",
              "$lookup — join collections",
              "$unwind — flatten array field"
            ]
          }
        ]
      },
      {
        "id": "s_m2",
        "title": "Mongoose",
        "topics": [
          {
            "id": "m3",
            "name": "Schemas, models & hooks",
            "level": "must",
            "desc": "Define data structure.",
            "subs": [
              "new Schema({ name: { type: String, required: true } })",
              "SchemaTypes: String Number Date Boolean ObjectId",
              "required default enum validate",
              "timestamps: { createdAt, updatedAt }",
              "pre('save') for password hashing",
              "post('find') transformations",
              "schema.index() definition"
            ]
          },
          {
            "id": "m4",
            "name": "Population & TypeScript",
            "level": "must",
            "desc": "Advanced Mongoose patterns.",
            "subs": [
              "ref: 'User' for population",
              "populate('author', 'name email')",
              "Nested populate",
              "Virtual populate — reverse lookup",
              ".lean() for plain objects (faster reads)",
              "HydratedDocument<IUser> type",
              "Model<IUser> for model type",
              "Embed vs reference design decision"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "auth",
    "name": "Auth & Security",
    "icon": "🔐",
    "color": "#f97316",
    "desc": "Security is non-negotiable.",
    "sections": [
      {
        "id": "s_a1",
        "title": "Auth & Security",
        "topics": [
          {
            "id": "a1",
            "name": "JWT + bcrypt + OAuth",
            "level": "must",
            "desc": "Complete authentication.",
            "subs": [
              "JWT: Header.Payload.Signature",
              "Payload: userId role iat exp",
              "Access token: 15min-1hr",
              "Refresh token: 7-30 days in httpOnly cookie",
              "jwt.sign() jwt.verify()",
              "bcrypt.hash(password, 10)",
              "bcrypt.compare(plain, hash)",
              "Never store plain passwords",
              "sameSite: strict for CSRF protection",
              "Passport.js GoogleStrategy"
            ]
          },
          {
            "id": "a2",
            "name": "RBAC & web security",
            "level": "must",
            "desc": "Authorization and attack prevention.",
            "subs": [
              "role field in User schema",
              "isAdmin middleware",
              "Ownership check in controller",
              "XSS: use textContent not innerHTML",
              "CSP headers via helmet",
              "NoSQL injection: express-mongo-sanitize",
              "Rate limiting on auth routes",
              "HTTPS + helmet in production",
              "Never commit .env secrets"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "realtime",
    "name": "Real-time",
    "icon": "🔴",
    "color": "#a855f7",
    "desc": "Your strongest area.",
    "sections": [
      {
        "id": "s_rt1",
        "title": "Socket.io",
        "topics": [
          {
            "id": "rt1",
            "name": "Socket.io complete API",
            "level": "must",
            "desc": "You built Pictionary — formalize it.",
            "subs": [
              "io.on('connection', socket => {})",
              "socket.emit() — this socket",
              "socket.broadcast.emit() — all except sender",
              "io.emit() — everyone",
              "socket.join(room) socket.leave(room)",
              "io.to(room).emit() — to room",
              "socket.id unique identifier",
              "socket.handshake.auth — auth token",
              "socket.data — per-socket metadata"
            ]
          },
          {
            "id": "rt2",
            "name": "Canvas real-time drawing",
            "level": "must",
            "desc": "Pictionary knowledge formalized.",
            "subs": [
              "pointerdown start drawing",
              "pointermove draw line",
              "pointerup end drawing",
              "Send delta {x1,y1,x2,y2,color,width}",
              "Receive and replay on remote canvas",
              "clearRect for full clear",
              "requestAnimationFrame for smooth render",
              "Pointer events > mouse events (touch too)",
              "Store stroke history for undo"
            ]
          }
        ]
      },
      {
        "id": "s_rt2",
        "title": "Advanced",
        "topics": [
          {
            "id": "rt3",
            "name": "SSE & presence",
            "level": "imp",
            "desc": "Streaming and cursor presence.",
            "subs": [
              "SSE: text/event-stream response",
              "EventSource API client-side",
              "Use case: AI response streaming",
              "Cursor presence: throttle mousemove",
              "Broadcast: position to room",
              "Render other users' cursors",
              "Cleanup on disconnect"
            ]
          }
        ]
      },
      {
        "id": "s_fs_proj",
        "title": "🏆 Full Stack Milestone Project",
        "topics": [
          {
            "id": "jp_fs",
            "name": "Project: Real-Time Collaborative Doc Editor",
            "level": "must",
            "desc": "Build a real-time collaborative writing suite where multiple users can edit documents simultaneously, chat, and see cursor positions.",
            "subs": [
              "Set up Express, Node backend server with Socket.io configuration",
              "Implement JWT authentication flow (Login/Register) on MongoDB",
              "Build document database schemas (owner, title, content, collaborative access)",
              "Sync text updates in real-time between clients in Socket.io rooms",
              "Broadcast active user presences and show real-time editing cursors",
              "Create active chat sidebar for members of the current document room",
              "Add database autosave functionality triggered by socket debouncing"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "git",
    "name": "Git, DevOps & Cloud",
    "icon": "♾️",
    "color": "#ff9900",
    "desc": "Version control, containerization, CI/CD pipelines, and cloud hosting.",
    "sections": [
      {
        "id": "g_s1",
        "title": "Git & Version Control",
        "topics": [
          {
            "id": "g1",
            "name": "Git Essentials",
            "level": "must",
            "desc": "Commands every developer must know.",
            "subs": [
              "init clone status log",
              "add . commit -m push pull",
              "branch checkout -b merge",
              "stash stash pop",
              "revert <hash> — safe undo",
              "rebase -i for clean history",
              "Conventional commits: feat: fix: docs:",
              "Feature branch workflow"
            ]
          }
        ]
      },
      {
        "id": "g_s2",
        "title": "Containerization & Nginx",
        "topics": [
          {
            "id": "g2",
            "name": "Docker & Containers",
            "level": "must",
            "desc": "Containerize your React and Node applications.",
            "subs": [
              "Containers vs Virtual Machines difference",
              "Writing Dockerfile for Node/Express backend",
              "Multi-stage Dockerfile for React using Nginx",
              "docker-compose.yml for Frontend + Backend + Mongo",
              "Docker volumes for database persistence",
              "Docker network: linking containers together",
              "Docker Hub: pulling/pushing images"
            ]
          },
          {
            "id": "g3",
            "name": "Nginx Web Server",
            "level": "must",
            "desc": "Reverse proxy, load balancing, and static serving.",
            "subs": [
              "What is Nginx and why use it?",
              "Configuring Nginx as a Reverse Proxy for Node.js",
              "Serving static React production builds",
              "Gzip compression and security headers config",
              "Custom error pages in Nginx",
              "Let's Encrypt & Certbot for SSL/TLS certificates"
            ]
          }
        ]
      },
      {
        "id": "g_s3",
        "title": "CI/CD & Cloud Deployment",
        "topics": [
          {
            "id": "g4",
            "name": "Automated CI/CD Pipelines",
            "level": "must",
            "desc": "Automate linting, testing, and shipping your code.",
            "subs": [
              "What is CI/CD? Core concepts",
              "GitHub Actions: writing .github/workflows/ci.yml",
              "Running ESLint and Jest tests on Pull Requests",
              "Automating deployments using GitHub Secrets",
              "Continuous Deployment to Render/Railway/Vercel",
              "Slack/Discord webhook alerts for build statuses"
            ]
          },
          {
            "id": "g5",
            "name": "Cloud Hosting & PM2 (AWS Basics)",
            "level": "must",
            "desc": "Deploying to virtual machines in the cloud.",
            "subs": [
              "IaaS vs PaaS: AWS EC2 vs Railway/Vercel",
              "Vercel auto-deploys & environment variables",
              "Railway Node.js deployment & MongoDB Atlas",
              "Setting up AWS EC2 instance (Ubuntu Server)",
              "SSH access and Security Groups configuration",
              "PM2: keeping Node.js backend running infinitely",
              "Nginx routing requests to PM2 Node process",
              "AWS S3 bucket setup for static file uploads"
            ]
          }
        ]
      },
      {
        "id": "s_final_proj",
        "title": "🏆 Final Major Capstone Project",
        "topics": [
          {
            "id": "jp_final",
            "name": "Project: Production-Grade Slack/Discord Clone",
            "level": "must",
            "desc": "Your capstone project. Build a massive production-ready chat platform with workspaces, private messaging, file sharing, voice/video calls, and deploy it onto virtual cloud servers.",
            "subs": [
              "Architect MongoDB database schemas for complex relational structures",
              "Implement advanced Auth: multi-factor authentication (MFA) & secure cookies",
              "Set up infinite scroll pagination for message history (REST API)",
              "Build real-time chat, channel management, and rich-text typing signals",
              "Integrate AWS S3 or Cloudinary for secure file, image, and PDF uploads",
              "Containerize the complete multi-service architecture using Docker Compose",
              "Deploy the backend inside AWS EC2 Ubuntu using Nginx and PM2 daemon",
              "Automate testing and deployment using GitHub Actions CI/CD pipelines"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "interview_prep",
    "name": "Interview Preparation",
    "icon": "🎤",
    "color": "#e11d48",
    "desc": "Branding, behavioral prep, high-yield technical Q&As, and mock interview sessions.",
    "sections": [
      {
        "id": "ip_s1",
        "title": "Technical Q&As & Core CS",
        "topics": [
          {
            "id": "ip1",
            "name": "JavaScript & Frontend Deep Dive",
            "level": "must",
            "desc": "Master frequently tested JS, React, and Frontend core concepts.",
            "subs": [
              "Explain JS Closures and lexical scoping with real-world examples",
              "Deep-dive Prototypes, prototype inheritance, and prototype chain",
              "Event Loop: sync code vs microtasks (Promises) vs macrotasks (timers)",
              "Explain DOM Event delegation and Event bubbling/capturing",
              "Explain React Virtual DOM, reconciliation, and fiber architecture",
              "Explain React 18 features (automatic batching, concurrent rendering)",
              "Compare state management: Context API vs Redux vs Zustand"
            ]
          },
          {
            "id": "ip2",
            "name": "MERN Stack & Backend System Design",
            "level": "must",
            "desc": "Backend, DB optimization, security, and socket questions.",
            "subs": [
              "Designing secure REST APIs: status codes, validation, headers",
              "MERN Authentication: JWT tokens vs secure HttpOnly session cookies",
              "Preventing security threats: XSS, CSRF, and NoSQL Database injection",
              "MongoDB optimizations: when and how to build indexes",
              "Explain WebSockets (Socket.io) scaling and connection persistence",
              "Architecting full-stack MVC vs Modular server folder structures"
            ]
          },
          {
            "id": "ip3",
            "name": "Core CS Fundamentals",
            "level": "must",
            "desc": "High-yield OS, Networking, and DBMS concepts for freshers.",
            "subs": [
              "Explain Operating System processes vs threads (concurrency)",
              "Explain TCP/IP 3-way handshake and SSL/TLS HTTPS handshake",
              "Detail what happens when you visit a website (DNS, HTTP request/response)",
              "Detail DBMS properties: SQL vs NoSQL differences",
              "Explain transactions and ACID properties (Atomicity, Consistency, Isolation, Durability)"
            ]
          }
        ]
      },
      {
        "id": "ip_s2",
        "title": "Portfolio, Behavioral & Mocks",
        "topics": [
          {
            "id": "ip4",
            "name": "ATS Resume & Professional Branding",
            "level": "must",
            "desc": "Drafting an industry-ready developer profile.",
            "subs": [
              "Drafting a clean, single-page ATS-optimized developer resume",
              "Building and hosting a professional online developer portfolio",
              "Optimizing GitHub profile: clean READMEs, pinned repositories, clean commits",
              "Optimizing LinkedIn profile for recruiter visibility & networking",
              "Creating elevator pitch for hiring managers ('Tell me about yourself')"
            ]
          },
          {
            "id": "ip5",
            "name": "Behavioral, HR & Mock Practice",
            "level": "must",
            "desc": "Behavioral questions, soft skills, and mock interview session checklists.",
            "subs": [
              "Mastering behavioral questions using the STAR method (Situation, Task, Action, Result)",
              "Handling 'What is your greatest weakness?' and project failure scenarios",
              "Practicing active listening and clean coding communication in technical rounds",
              "Executing 3 peer mock interview sessions (1-on-1 peer mocks)",
              "Recording self-mock answers to review body language and verbal clarity",
              "Negotiating salary and managing job offer conversations professionally"
            ]
          }
        ]
      }
    ]
  },
  {
  "id": "dsa",
  "name": "DSA (JS)",
  "icon": "🧠",
  "color": "#ec4899",
  "desc": "Striver A2Z DSA Complete curriculum.",
  "sections": [
    {
      "id": "s_d1",
      "title": "Basics & Sorting",
      "topics": [
        {
          "id": "d_t1",
          "name": "Basics",
          "level": "must",
          "desc": "Language basics, syntax, conditions, loops, time complexity, and basic math.",
          "subs": [
            "Print output",
            "Data Types",
            "If-Else",
            "Switch",
            "Arrays intro",
            "String basics",
            "For Loops",
            "While Loops",
            "Functions",
            "Pass by value/reference",
            "Time Complexity",
            "Space Complexity",
            "Sum 1 to N",
            "Even/Odd check",
            "Prime check",
            "Print divisors",
            "GCD/HCF",
            "Armstrong number",
            "Print 1 to N (recursion)",
            "Fibonacci",
            "Reverse integer",
            "Palindrome number",
            "Factorial",
            "Power of 2 check",
            "Sum of digits",
            "Count digits",
            "LCM",
            "Primes up to N",
            "Binary to Decimal",
            "Decimal to Binary",
            "Octal to Decimal"
          ]
        },
        {
          "id": "d_t2",
          "name": "Sorting",
          "level": "must",
          "desc": "Elementary and divide-and-conquer sorting algorithms (Merge, Quick, Insertion, etc.).",
          "subs": [
            "Selection Sort",
            "Bubble Sort",
            "Insertion Sort",
            "Merge Sort",
            "Quick Sort",
            "Recursive Bubble Sort",
            "Recursive Insertion Sort"
          ]
        }
      ]
    },
    {
      "id": "s_d2",
      "title": "Arrays & Binary Search",
      "topics": [
        {
          "id": "d_t3",
          "name": "Arrays – Easy",
          "level": "must",
          "desc": "Fundamental array operations, rotations, searches, and prefix-sum basics.",
          "subs": [
            "Largest element",
            "Second largest",
            "Check sorted",
            "Remove duplicates from sorted array",
            "Left rotate by 1",
            "Left rotate by D",
            "Move zeros to end",
            "Linear search",
            "Union of two sorted arrays",
            "Intersection of two sorted arrays",
            "Missing number in [1,N]",
            "Max consecutive 1s",
            "Single number",
            "Longest subarray with sum K"
          ]
        },
        {
          "id": "d_t4",
          "name": "Arrays – Medium",
          "level": "must",
          "desc": "Two-pointers, prefix maps, Kadane's algorithm, and 2D matrix transformations.",
          "subs": [
            "2Sum",
            "Sort 0s 1s 2s",
            "Majority element (N/2)",
            "Kadane's algorithm",
            "Stock Buy & Sell",
            "Rearrange by sign",
            "Next permutation",
            "Longest consecutive sequence",
            "Rotate matrix 90°",
            "Search in 2D matrix",
            "Spiral traversal",
            "Count subarrays with sum K",
            "Max product subarray",
            "Maximum sum subarray"
          ]
        },
        {
          "id": "d_t5",
          "name": "Arrays – Hard",
          "level": "must",
          "desc": "Combinatorics, multi-pointers, interval merging, and inversion counters.",
          "subs": [
            "Pascal's Triangle",
            "Majority element (N/3)",
            "3Sum",
            "4Sum",
            "Largest subarray with 0 sum",
            "Count subarrays with XOR K",
            "Merge overlapping intervals",
            "Merge two sorted arrays without extra space",
            "Repeating and missing number",
            "Count inversions",
            "Reverse pairs",
            "Maximum product subarray"
          ]
        },
        {
          "id": "d_t6",
          "name": "Binary Search – 1D",
          "level": "must",
          "desc": "Standard search bounds, rotative indexes, and peak element logic.",
          "subs": [
            "Binary Search",
            "Lower Bound",
            "Upper Bound",
            "Search insert position",
            "Floor/Ceil in sorted array",
            "First and last occurrence",
            "Count occurrences",
            "Search in rotated sorted array",
            "Search in rotated sorted array II",
            "Find minimum in rotated sorted array",
            "How many times array rotated",
            "Single element in sorted array",
            "Find peak element"
          ]
        },
        {
          "id": "d_t7",
          "name": "Binary Search – 2D",
          "level": "must",
          "desc": "Search bounds, saddleback searches, and matrix median algorithms.",
          "subs": [
            "Row with max 1s",
            "Search in 2D matrix",
            "Search in 2D matrix II",
            "Peak element in 2D matrix",
            "Matrix median"
          ]
        },
        {
          "id": "d_t8",
          "name": "Binary Search – Search Space",
          "level": "must",
          "desc": "Binary search on ranges, capacity constraints, and partition problems.",
          "subs": [
            "Koko eating bananas",
            "Minimum days for M bouquets",
            "Smallest divisor",
            "Capacity to ship packages",
            "Kth missing positive",
            "Aggressive cows",
            "Book allocation",
            "Split array largest sum",
            "Painter's partition",
            "Minimize max distance gas stations",
            "Median of two sorted arrays",
            "Kth element of two sorted arrays"
          ]
        }
      ]
    },
    {
      "id": "s_d3",
      "title": "Strings & Linked Lists",
      "topics": [
        {
          "id": "d_t9",
          "name": "Strings – Basic/Medium",
          "level": "must",
          "desc": "Anangram checks, Roman conversions, custom atoi, and palindromes.",
          "subs": [
            "Remove outermost parentheses",
            "Reverse words in string",
            "Largest odd number in string",
            "Longest common prefix",
            "Isomorphic strings",
            "Check rotation",
            "Valid anagram",
            "Sort characters by frequency",
            "Max nesting depth of parentheses",
            "Roman to integer",
            "Integer to Roman",
            "String to integer (atoi)",
            "Count and say",
            "Implement strStr",
            "Longest palindromic substring",
            "Sum of beauty of substrings",
            "Minimum time difference"
          ]
        },
        {
          "id": "d_t10",
          "name": "Strings – Hard",
          "level": "must",
          "desc": "Pattern matching (KMP, Rabin-Karp, Z-algorithm), substring maps, and window sliding.",
          "subs": [
            "Minimum brackets to add",
            "Count substrings with distinct chars",
            "Count number of substrings",
            "Longest palindromic substring (hard)",
            "Sum of subarray minimums",
            "Smallest window with all characters",
            "Boyer-Moore algorithm",
            "Rabin-Karp algorithm",
            "Z-algorithm",
            "KMP algorithm"
          ]
        },
        {
          "id": "d_t11",
          "name": "Linked List – Basics",
          "level": "must",
          "desc": "Singly and doubly linked lists creation, traversals, and simple deletions.",
          "subs": [
            "LL introduction",
            "Insert at tail",
            "Delete node",
            "Find length",
            "Palindrome check",
            "Reverse LL iterative",
            "Reverse LL recursive",
            "Middle of LL",
            "Detect loop",
            "Find loop start",
            "Remove loop"
          ]
        },
        {
          "id": "d_t12",
          "name": "Linked List – Medium/Hard",
          "level": "must",
          "desc": "Reverse in groups of K, cycle detections, merging lists, and cache implementations (LRU/LFU).",
          "subs": [
            "Sort 0s 1s 2s in LL",
            "Remove Nth from end",
            "Delete middle node",
            "Odd-even LL",
            "Reverse in groups of K",
            "Rotate LL",
            "Flatten LL",
            "Deep copy with random pointer",
            "Add 1 to LL number",
            "Add two LL numbers",
            "Intersection of two LLs",
            "Merge two sorted LLs",
            "Merge K sorted LLs",
            "Sort LL",
            "Clone LL with random pointer",
            "Delete all occurrences of key",
            "Pairs with given sum in DLL",
            "Remove duplicates from sorted DLL",
            "LRU Cache",
            "LFU Cache"
          ]
        }
      ]
    },
    {
      "id": "s_d4",
      "title": "Recursion & Bit Manipulation",
      "topics": [
        {
          "id": "d_t13",
          "name": "Recursion",
          "level": "must",
          "desc": "Functional backtracking, power sets, combinations, and grid-solvers (Sudoku, N-Queens).",
          "subs": [
            "Print 1 to N",
            "Print N to 1",
            "Sum using recursion",
            "Factorial recursion",
            "Reverse array",
            "Palindrome check",
            "Fibonacci",
            "Subsets/Power set",
            "Permutations (no duplicates)",
            "Permutations (with duplicates)",
            "Combination Sum I",
            "Combination Sum II",
            "Combination Sum III",
            "Letter combinations phone number",
            "Palindrome partitioning",
            "Sudoku solver",
            "M-coloring problem",
            "Rat in a maze",
            "Word search",
            "N-Queens",
            "Expression add operators",
            "Generate parentheses",
            "Subset sums",
            "Subsets II",
            "Kth permutation sequence"
          ]
        },
        {
          "id": "d_t14",
          "name": "Bit Manipulation",
          "level": "must",
          "desc": "Bitwise operations, subsets creation, primality sieves, and square root diagnostics.",
          "subs": [
            "Intro to bits",
            "Check ith bit",
            "Set/Unset ith bit",
            "Toggle ith bit",
            "Count set bits",
            "Odd/Even using bits",
            "Power of 2",
            "XOR L to R",
            "Two odd-occurring numbers",
            "Power set using bitmask",
            "XOR of all subsets",
            "Find duplicate (XOR)",
            "Distinct prime factors",
            "All divisors using sqrt",
            "Sieve of Eratosthenes",
            "Prime factorization",
            "Divide without multiply/divide",
            "Count set bits in [1,N]"
          ]
        }
      ]
    },
    {
      "id": "s_d5",
      "title": "Key Data Structures",
      "topics": [
        {
          "id": "d_t15",
          "name": "Stacks & Queues",
          "level": "must",
          "desc": "LIFO/FIFO structures, monotonic stacks, histograms, and deque designs.",
          "subs": [
            "Stack using array",
            "Queue using array",
            "Stack using queue",
            "Queue using stack",
            "Valid parentheses",
            "Next greater element I",
            "Next greater element II",
            "Next smaller element",
            "Trapping rain water",
            "Sum of subarray minimums",
            "Asteroid collision",
            "Remove K digits",
            "Largest rectangle in histogram",
            "Maximal rectangle",
            "Min stack",
            "LRU Cache",
            "LFU Cache",
            "Circular deque",
            "Sliding window maximum",
            "Stock span problem",
            "Celebrity problem",
            "Implement deque"
          ]
        },
        {
          "id": "d_t16",
          "name": "Sliding Window & Two Pointers",
          "level": "must",
          "desc": "Dynamic window expansions, distinct counters, and minimum window searches.",
          "subs": [
            "Longest substring without repeating chars",
            "Max consecutive 1s III",
            "Fruits into baskets",
            "Longest repeating char replacement",
            "Binary subarrays with sum",
            "Count nice subarrays",
            "Substrings with all 3 chars",
            "Subarrays with K distinct integers",
            "Minimum window substring",
            "Minimum window subsequence",
            "Longest subarray with K zeros",
            "Subarray product less than K"
          ]
        },
        {
          "id": "d_t17",
          "name": "Heaps",
          "level": "must",
          "desc": "Priority queues, stream medians, merge K arrays, and scheduling configurations.",
          "subs": [
            "Heap implementation",
            "Kth largest element",
            "Kth smallest element",
            "Sort K-sorted array",
            "Merge K sorted arrays",
            "Replace with greatest on right",
            "Array represents max-heap?",
            "Convert BST to min-heap",
            "Minimum cost to connect ropes",
            "Kth largest sum subarray",
            "Reorganize string",
            "Merge K sorted lists",
            "Smallest range from K sorted lists",
            "Median from data stream",
            "Task scheduler",
            "Twitter design",
            "Maximum sum combinations"
          ]
        },
        {
          "id": "d_t18",
          "name": "Greedy",
          "level": "must",
          "desc": "Fractional knapsacks, cookie allocations, valid parenthesis matching, and interval schedules.",
          "subs": [
            "Assign cookies",
            "Fractional knapsack",
            "Lemonade change",
            "Valid parenthesis string",
            "Job sequencing",
            "Jump game I",
            "Jump game II",
            "Minimum platforms",
            "Meeting rooms II",
            "N meetings in one room",
            "Candy",
            "Activity selection",
            "Shortest job first",
            "Min operations to make array increasing",
            "Gas station",
            "Hand of straights"
          ]
        }
      ]
    },
    {
      "id": "s_d6",
      "title": "Trees & Graphs",
      "topics": [
        {
          "id": "d_t19",
          "name": "Binary Trees",
          "level": "must",
          "desc": "Traversals (Inorder, Preorder, Postorder, Level order), views, LCA, and Morris mappings.",
          "subs": [
            "Intro to trees",
            "BT representation",
            "Inorder/Preorder/Postorder traversal",
            "Level order traversal",
            "Height of BT",
            "Balanced BT",
            "Diameter of BT",
            "Maximum path sum",
            "Same tree",
            "Zigzag level order",
            "Boundary traversal",
            "Vertical order traversal",
            "Top view",
            "Bottom view",
            "Right/Left view",
            "Symmetric tree",
            "Path sum I & II",
            "Root to leaf paths",
            "All nodes at distance K",
            "Burn tree from node",
            "Count nodes in complete BT",
            "Construct from inorder+preorder",
            "Construct from postorder+inorder",
            "Serialize and deserialize BT",
            "Morris inorder traversal",
            "Morris preorder traversal",
            "Flatten BT to LL",
            "LCA in BT",
            "Max width of BT",
            "Children sum property",
            "Nodes at odd levels",
            "Even odd tree",
            "Sum tree",
            "Transform to sum tree",
            "Duplicate subtrees",
            "Check mirror",
            "Sum on longest path",
            "Kth ancestor of node",
            "Requirements to construct BT"
          ]
        },
        {
          "id": "d_t20",
          "name": "Binary Search Trees",
          "level": "must",
          "desc": "BST properties, predecessor/successor lookups, validations, and BST iterators.",
          "subs": [
            "BST introduction",
            "BST insert",
            "BST search",
            "Delete in BST",
            "Min/Max in BST",
            "Floor in BST",
            "Ceil in BST",
            "Kth smallest in BST",
            "Kth largest in BST",
            "Pair with given sum in BST",
            "BST iterator",
            "Largest BST in BT",
            "LCA in BST",
            "Construct BST from preorder",
            "Validate BST",
            "Two sum in BST",
            "Recover BST",
            "Merge two BSTs"
          ]
        },
        {
          "id": "d_t21",
          "name": "Graphs",
          "level": "must",
          "desc": "BFS, DFS, cycle checks, topological sorting, shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall), and MSTs.",
          "subs": [
            "Graph representation",
            "BFS",
            "DFS",
            "Number of provinces",
            "Number of islands",
            "Flood fill",
            "Rotten oranges",
            "Cycle in undirected (BFS)",
            "Cycle in undirected (DFS)",
            "Distance of nearest 1",
            "Surrounded regions",
            "Number of enclaves",
            "Word ladder I",
            "Word ladder II",
            "Distinct islands",
            "Bipartite graph",
            "Cycle in directed graph",
            "Topological sort DFS",
            "Kahn's algorithm",
            "Cycle detection topo sort",
            "Course schedule I",
            "Course schedule II",
            "Eventual safe states",
            "Alien dictionary",
            "Shortest path in DAG",
            "Shortest path unit weights",
            "Dijkstra's (priority queue)",
            "Dijkstra's (set)",
            "Shortest path binary maze",
            "Path with minimum effort",
            "Cheapest flights K stops",
            "Network delay time",
            "Ways to arrive at destination",
            "Minimum multiplications to end",
            "Bellman-Ford",
            "Floyd Warshall",
            "City with smallest neighbors",
            "Prim's MST",
            "Kruskal's MST",
            "Operations to connect network",
            "Most stones removed",
            "Accounts merge",
            "Number of islands II",
            "Making a large island",
            "Swim in rising water",
            "Kosaraju's SCC",
            "Bridges in graph",
            "Articulation points"
          ]
        }
      ]
    },
    {
      "id": "s_d7",
      "title": "Dynamic Programming & Tries",
      "topics": [
        {
          "id": "d_t22",
          "name": "DP – 1D",
          "level": "must",
          "desc": "Tabulation/memoization basics, climb stairs, and house robber patterns.",
          "subs": [
            "Fibonacci",
            "Climbing stairs",
            "Frog jump",
            "Frog jump K steps",
            "Max sum non-adjacent",
            "House robber",
            "Ninja's training"
          ]
        },
        {
          "id": "d_t23",
          "name": "DP – 2D Grid",
          "level": "must",
          "desc": "Path optimization, obstacle overrides, triangle paths, and cherry pickups.",
          "subs": [
            "Grid unique paths",
            "Unique paths II (obstacles)",
            "Minimum path sum",
            "Triangle DP",
            "Min/Max falling path sum",
            "Cherry pickup II",
            "Chocolate pickup"
          ]
        },
        {
          "id": "d_t24",
          "name": "DP – Subsequences",
          "level": "must",
          "desc": "Subset sums, knapsack variants, rod cuttings, and LCS string alignments.",
          "subs": [
            "Subset sum equal to target",
            "Partition equal subset sum",
            "Partition minimum difference",
            "Count subsets with sum K",
            "Count partitions with difference",
            "0/1 Knapsack",
            "Coin change I",
            "Coin change II",
            "Unbounded knapsack",
            "Rod cutting",
            "LCS",
            "Print LCS",
            "Longest common substring",
            "Longest palindromic subsequence",
            "Min insertions to make palindrome",
            "Min insertions/deletions to convert",
            "Shortest common supersequence",
            "Distinct subsequences",
            "Edit distance",
            "Wildcard matching"
          ]
        },
        {
          "id": "d_t25",
          "name": "DP – Stocks",
          "level": "must",
          "desc": "Multi-buy rules, cooldown limits, and transaction fees configurations.",
          "subs": [
            "Best time to buy & sell stock",
            "Multiple transactions",
            "At most 2 transactions",
            "At most K transactions",
            "With cooldown",
            "With transaction fee"
          ]
        },
        {
          "id": "d_t26",
          "name": "DP – LIS & Others",
          "level": "must",
          "desc": "Longest increasing subsequence, matrix chains, burst balloons, and partition sums.",
          "subs": [
            "Longest increasing subsequence",
            "Print LIS",
            "Largest divisible subset",
            "Longest string chain",
            "Longest bitonic subsequence",
            "Number of LIS",
            "Matrix chain multiplication",
            "Min cost to cut stick",
            "Burst balloons",
            "Evaluate boolean expression",
            "Palindrome partitioning II",
            "Partition array for max sum",
            "Max rectangle in binary matrix",
            "Count square submatrices",
            "Maximal rectangle"
          ]
        },
        {
          "id": "d_t27",
          "name": "Tries",
          "level": "must",
          "desc": "Prefix trees, distinct counters, and XOR maximum computations.",
          "subs": [
            "Implement trie",
            "Implement trie II",
            "Longest string with all prefixes",
            "Number of distinct substrings",
            "Bit pre-requisites for trie",
            "Maximum XOR of two numbers",
            "Maximum XOR with element from array",
            "Complete string",
            "Count distinct substrings",
            "Power set using trie"
          ]
        }
      ]
    }
  ]
}
];

const LEARNING_PATHS = {
  "fullstack": {
    "name": "Full Stack (Recommended)",
    "icon": "🌐",
    "desc": "Web basics → Frontend → Backend → Advanced",
    "order": [
      "webfund",
      "html",
      "css",
      "js",
      "ts",
      "react",
      "nextjs",
      "node",
      "express",
      "mongo",
      "auth",
      "realtime",
      "git",
      "interview_prep",
      "dsa"
    ]
  },
  "frontend": {
    "name": "Frontend First",
    "icon": "🎨",
    "desc": "Master UI before touching backend",
    "order": [
      "webfund",
      "html",
      "css",
      "js",
      "ts",
      "react",
      "nextjs",
      "node",
      "express",
      "mongo",
      "auth",
      "realtime",
      "git",
      "interview_prep",
      "dsa"
    ]
  },
  "backend": {
    "name": "Backend First",
    "icon": "⚙️",
    "desc": "APIs and databases before UI",
    "order": [
      "webfund",
      "html",
      "css",
      "js",
      "ts",
      "react",
      "nextjs",
      "node",
      "express",
      "mongo",
      "auth",
      "realtime",
      "git",
      "interview_prep",
      "dsa"
    ]
  },
  "dsa_focus": {
    "name": "Interview Ready",
    "icon": "🎯",
    "desc": "Strong fundamentals + DSA early",
    "order": [
      "webfund",
      "html",
      "css",
      "js",
      "ts",
      "react",
      "nextjs",
      "node",
      "express",
      "mongo",
      "auth",
      "realtime",
      "git",
      "interview_prep",
      "dsa"
    ]
  }
};

const DEFAULT_PROJECTS = [
  {
    "id": "p1",
    "name": "Pictionary Game",
    "icon": "🎨",
    "tech": "React · Socket.io · Canvas API · Node.js",
    "features": [
      "Real-time canvas drawing with Socket.io rooms",
      "Word selection and guessing mechanic",
      "Room creation with room codes",
      "Turn-based game logic (drawer/guesser)",
      "Score tracking and leaderboard",
      "Chat sidebar during game",
      "TypeScript migration",
      "Deployed on Vercel + Railway",
      "GIF demo in README",
      "Mobile touch support for drawing"
    ]
  },
  {
    "id": "p2",
    "name": "Chat Application",
    "icon": "💬",
    "tech": "React · Socket.io · MongoDB · Node.js · Express",
    "features": [
      "Real-time messaging with Socket.io",
      "User authentication (JWT)",
      "Multiple chat rooms",
      "Typing indicator",
      "Read receipts (single/double tick)",
      "Online/offline presence",
      "File/image sharing (Cloudinary)",
      "Message reactions",
      "Message search",
      "Deployed with live link",
      "README with screenshots"
    ]
  },
  {
    "id": "p3",
    "name": "E-Commerce Platform",
    "icon": "🛒",
    "tech": "React · Node.js · MongoDB · Express",
    "features": [
      "Product catalog with search + filter",
      "User authentication",
      "Cart and wishlist",
      "Razorpay payment integration",
      "Order status flow (placed→shipped→delivered)",
      "Admin dashboard with revenue charts",
      "Product image upload (Cloudinary)",
      "AI product description generator (OpenAI)",
      "Email order confirmation (Nodemailer)",
      "TypeScript migration",
      "Deployed with live link",
      "Swagger API docs"
    ]
  },
  {
    "id": "p4",
    "name": "Hero Project (CollabBoard)",
    "icon": "🚀",
    "tech": "Next.js 14 · TypeScript · Socket.io · MongoDB · OpenAI · NextAuth",
    "features": [
      "Google OAuth login (NextAuth)",
      "Real-time collaborative canvas (Socket.io)",
      "Multiple boards / workspaces",
      "Chat sidebar per board",
      "AI feature: smart shape recognition or summarize board",
      "Cursor presence (see other users live)",
      "Board history / undo",
      "Export board as PNG",
      "Dark mode (shadcn/ui)",
      "Fully TypeScript",
      "Deployed on Vercel + Railway",
      "GitHub Actions CI/CD",
      "README with GIF demo + architecture diagram"
    ]
  }
];

const IQ = {
  "html": [
    {
      "q": "What is the difference between semantic and non-semantic HTML?",
      "a": "Semantic elements clearly describe their meaning (header, nav, main, article, footer). Non-semantic elements like div and span tell nothing about their content. Semantic HTML improves SEO, accessibility, and code readability.",
      "tag": "basics"
    },
    {
      "q": "What is the difference between id and class attributes?",
      "a": "id must be unique per page — one element only. class can be reused on multiple elements. Use id for unique elements (main header, page sections), use class for repeated patterns (cards, buttons).",
      "tag": "basics"
    },
    {
      "q": "What are data- attributes and when do you use them?",
      "a": "Custom data attributes (data-user-id='123') store extra info on HTML elements. Accessed via element.dataset.userId in JS. Use when you need to associate data with elements without hidden inputs, like storing IDs for event delegation.",
      "tag": "advanced"
    },
    {
      "q": "What is the difference between defer and async in script tags?",
      "a": "Both download the script without blocking HTML parsing. async executes immediately when downloaded (blocks parsing). defer executes after HTML is fully parsed, in order. Use defer for most scripts, async only for independent scripts like analytics.",
      "tag": "advanced"
    }
  ],
  "css": [
    {
      "q": "Explain the CSS Box Model",
      "a": "Every element is a box: content → padding → border → margin. box-sizing: border-box makes width/height include padding and border, which is almost always what you want. Always set * { box-sizing: border-box } globally.",
      "tag": "core",
      "code": "* { box-sizing: border-box; }\n\n.box {\n  width: 200px;      /* includes padding+border */\n  padding: 16px;\n  border: 2px solid;\n  margin: 8px;\n}"
    },
    {
      "q": "How does specificity work in CSS?",
      "a": "Specificity determines which rule wins when multiple rules target the same element. Calculated as (inline, IDs, classes, elements). Inline=1000, ID=100, class/attribute/pseudo-class=10, element/pseudo-element=1. Higher specificity wins; equal specificity uses last-defined.",
      "tag": "core"
    },
    {
      "q": "What is the difference between Flexbox and Grid?",
      "a": "Flexbox is 1D — works in one direction (row or column). Grid is 2D — controls both rows and columns simultaneously. Use Flexbox for components (nav, card contents). Use Grid for page-level layouts or complex 2D structures.",
      "tag": "layout"
    },
    {
      "q": "What are CSS custom properties (variables) and why use them?",
      "a": "Variables declared with --name: value and used with var(--name). They cascade and inherit like regular CSS. Used for theming, dark mode, consistent spacing/colors. Can be updated with JS. Unlike preprocessor variables, they work at runtime.",
      "tag": "modern",
      "code": ":root {\n  --primary: #7c6fff;\n  --spacing: 16px;\n}\n\n.btn {\n  background: var(--primary);\n  padding: var(--spacing);\n}"
    },
    {
      "q": "Explain how position: sticky works",
      "a": "An element is treated as relative until it reaches a specified threshold (top, bottom, left, right), then acts as fixed within its scroll container. Requires a defined offset (top: 0). The parent must have overflow visible (not hidden/auto).",
      "tag": "core"
    }
  ],
  "js": [
    {
      "q": "What is a closure and give a real-world use case?",
      "a": "A closure is a function that remembers variables from its outer scope even after the outer function has returned. Real use cases: counter functions (private state), memoization (cache results), module pattern (private variables), React hooks internally use closures.",
      "tag": "fundamentals",
      "code": "function makeCounter() {\n  let count = 0;  // private variable\n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\nconst counter = makeCounter();\ncounter.increment(); // 1\ncounter.increment(); // 2"
    },
    {
      "q": "What is the difference between == and ===?",
      "a": "=== (strict equality) checks both value AND type — never does type coercion. == (loose equality) coerces types first: '5' == 5 is true. Always use ===. The only case where == is useful: null == undefined (catches both).",
      "tag": "fundamentals"
    },
    {
      "q": "Explain the JavaScript event loop",
      "a": "JS is single-threaded. The call stack runs sync code. Web APIs (setTimeout, fetch) handle async work. When done, callbacks go to the task queue (macrotasks) or microtask queue (Promise.then). The event loop checks: stack empty? → drain ALL microtasks → pick ONE macrotask → repeat.",
      "tag": "async",
      "code": "console.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');\n// Output: 1, 4, 3, 2\n// 3 before 2 because Promise is microtask"
    },
    {
      "q": "What is the difference between var, let, and const?",
      "a": "var: function scope, hoisted and initialized as undefined, can redeclare. let: block scope, hoisted but in TDZ (can't access before declaration), can reassign. const: block scope, TDZ, can't reassign (but can mutate objects/arrays). Use const by default, let when needed, never var.",
      "tag": "fundamentals"
    },
    {
      "q": "Explain async/await and error handling",
      "a": "async functions always return a Promise. await pauses execution of that async function until the Promise resolves. Use try/catch for errors. For parallel operations, use Promise.all() instead of sequential awaits to avoid waterfalls.",
      "tag": "async",
      "code": "async function fetchUser(id) {\n  try {\n    const res = await fetch('/api/users/' + id);\n    if (!res.ok) throw new Error('Not found');\n    return await res.json();\n  } catch (err) {\n    console.error(err);\n    return null;\n  }\n}"
    },
    {
      "q": "Write debounce from scratch",
      "a": "Debounce delays function execution until after a period of inactivity. Clears the timer on each call and restarts it. The function only runs when the timer completes without being reset.",
      "tag": "implementations",
      "code": "function debounce(fn, delay) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      fn.apply(this, args);\n    }, delay);\n  };\n}\n\nconst search = debounce((q) => fetchResults(q), 300);"
    },
    {
      "q": "Write throttle from scratch",
      "a": "Throttle limits function execution to once per interval. Checks how much time has passed since last call. If enough time elapsed, runs the function and updates lastCall timestamp.",
      "tag": "implementations",
      "code": "function throttle(fn, interval) {\n  let lastCall = 0;\n  return function (...args) {\n    const now = Date.now();\n    if (now - lastCall >= interval) {\n      lastCall = now;\n      return fn.apply(this, args);\n    }\n  };\n}\n\nconst onScroll = throttle(() => updateNav(), 100);"
    }
  ],
  "ts": [
    {
      "q": "What is the difference between interface and type in TypeScript?",
      "a": "Both define object shapes. interface: extendable with extends, supports declaration merging (two same-name interfaces merge). type: can define unions, intersections, primitives, tuples — more flexible. Rule of thumb: interface for extendable objects, type for unions/complex compositions.",
      "tag": "core",
      "code": "interface User { name: string; }\ninterface User { age: number; } // merges!\n\ntype Status = 'active' | 'inactive'; // only type can do this\ntype AdminUser = User & { role: string }; // intersection"
    },
    {
      "q": "What are generics and why are they useful?",
      "a": "Generics let you write reusable, type-safe code that works with different types. Like a function parameter but for types. You pass the type when calling the function. Avoids any while keeping flexibility.",
      "tag": "core",
      "code": "function identity<T>(arg: T): T {\n  return arg;\n}\n\nidentity<string>('hello'); // type: string\nidentity<number>(42);      // type: number\n\n// Real example:\nasync function fetchData<T>(url: string): Promise<T> {\n  const res = await fetch(url);\n  return res.json() as T;\n}"
    },
    {
      "q": "Explain utility types with examples",
      "a": "Partial<T> makes all properties optional. Required<T> makes all required. Pick<T, K> selects specific keys. Omit<T, K> excludes keys. Record<K,V> creates object type. ReturnType<T> extracts function return type. These prevent repetition and keep types in sync.",
      "tag": "advanced",
      "code": "interface User {\n  id: number;\n  name: string;\n  email: string;\n  password: string;\n}\n\ntype UpdateUser = Partial<User>;          // all optional\ntype PublicUser = Omit<User, 'password'>; // no password\ntype UserId = Pick<User, 'id'>;           // only id"
    }
  ],
  "react": [
    {
      "q": "What is the difference between useMemo and useCallback?",
      "a": "useMemo memoizes a computed VALUE — runs the function and caches the result. useCallback memoizes a FUNCTION REFERENCE — returns the same function across renders. Use useMemo for expensive calculations. Use useCallback when passing functions to React.memo children or as useEffect dependencies.",
      "tag": "hooks",
      "code": "// useMemo - expensive calculation\nconst sorted = useMemo(\n  () => items.sort((a, b) => a.price - b.price),\n  [items]\n);\n\n// useCallback - stable function reference\nconst handleClick = useCallback(\n  (id) => dispatch({ type: 'DELETE', id }),\n  [dispatch]\n);"
    },
    {
      "q": "When would you use useReducer over useState?",
      "a": "useReducer is better when: (1) state has multiple related sub-values, (2) next state depends on previous in complex ways, (3) multiple actions can modify the same state, (4) you want to centralize state logic for testing. useState is fine for simple independent values.",
      "tag": "hooks",
      "code": "const [state, dispatch] = useReducer(reducer, {\n  items: [],\n  loading: false,\n  error: null\n});\n\n// Clear intent with named actions\ndispatch({ type: 'FETCH_START' });\ndispatch({ type: 'FETCH_SUCCESS', payload: data });\ndispatch({ type: 'FETCH_ERROR', payload: err });"
    },
    {
      "q": "What is the Virtual DOM and how does reconciliation work?",
      "a": "The Virtual DOM is a lightweight JS copy of the real DOM. When state changes, React creates a new VDOM and diffs it against the previous one (reconciliation). Only actual changed parts are updated in the real DOM. Keys in lists help React correctly identify which elements changed.",
      "tag": "core"
    },
    {
      "q": "Explain the difference between controlled and uncontrolled components",
      "a": "Controlled: React state is the single source of truth. Every keystroke updates state via onChange. Good for: validation, conditional rendering, instant feedback. Uncontrolled: DOM is the source of truth. Access value via ref. Good for: file inputs, when you only need value on submit (react-hook-form uses this for performance).",
      "tag": "patterns",
      "code": "// Controlled\nconst [value, setValue] = useState('');\n<input value={value} onChange={e => setValue(e.target.value)} />\n\n// Uncontrolled\nconst ref = useRef();\n<input ref={ref} defaultValue='' />\n// Access: ref.current.value"
    }
  ],
  "nextjs": [
    {
      "q": "What is the difference between Server Components and Client Components?",
      "a": "Server Components (default): render on server, zero JS shipped to client, can be async, direct DB/API access. Client Components ('use client'): run in browser, can use hooks and events. Rule: default to Server Components, only add 'use client' when you need interactivity or browser APIs.",
      "tag": "app-router",
      "code": "// Server Component (default) - no 'use client'\nasync function ProductPage({ id }) {\n  const product = await db.products.findById(id); // direct DB\n  return <ProductCard product={product} />;\n}\n\n// Client Component\n'use client';\nfunction AddToCart({ productId }) {\n  const [added, setAdded] = useState(false); // hooks work here\n  return <button onClick={() => setAdded(true)}>Add</button>;\n}"
    },
    {
      "q": "What is the difference between SSR, SSG, and ISR?",
      "a": "SSR (Server-Side Rendering): HTML generated on every request — always fresh, slower. SSG (Static Site Generation): HTML generated at build time — fastest, but stale until rebuild. ISR (Incremental Static Regeneration): SSG + revalidation after N seconds — best of both. In Next.js App Router, controlled by the cache option on fetch().",
      "tag": "rendering"
    }
  ],
  "node": [
    {
      "q": "What is the Node.js event loop and how does it differ from the browser?",
      "a": "Node.js event loop has explicit phases: timers (setTimeout), I/O callbacks, poll (wait for I/O), check (setImmediate), close. process.nextTick() runs before any phase starts (highest priority). Browser event loop is simpler — just task queue and microtask queue. Key difference: Node has setImmediate vs browser doesn't; both have process/window.queueMicrotask.",
      "tag": "core"
    }
  ],
  "express": [
    {
      "q": "What is middleware in Express and how does the chain work?",
      "a": "Middleware functions have signature (req, res, next). They run in the ORDER they are defined. Call next() to pass to the next middleware. Call next(error) to jump to the error handler (4-param middleware at the end). Not calling either = hanging request.",
      "tag": "core",
      "code": "app.use((req, res, next) => {\n  console.log(req.method, req.url); // runs first\n  next();\n});\n\napp.get('/users', (req, res) => {\n  res.json({ users: [] }); // runs second\n});\n\n// Error handler - MUST have 4 params, place LAST\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: err.message });\n});"
    }
  ],
  "mongo": [
    {
      "q": "When should you embed vs reference documents in MongoDB?",
      "a": "Embed (nested document) when: data is queried together, one-to-few relationship, data doesn't grow unboundedly. Reference (store ObjectId) when: one-to-many or many-to-many, data accessed independently, document would exceed 16MB, data changes frequently and is shared.",
      "tag": "schema"
    },
    {
      "q": "Explain the aggregation pipeline",
      "a": "A sequence of stages that transform documents. Each stage passes output to the next. Key stages: $match (filter, put early!), $project (reshape), $group (aggregate), $sort/$limit/$skip, $lookup (join), $unwind (flatten arrays). Much more powerful than find() for complex queries.",
      "tag": "queries",
      "code": "db.orders.aggregate([\n  { $match: { status: 'completed' } }, // filter first!\n  { $group: {\n    _id: '$userId',\n    totalSpent: { $sum: '$amount' },\n    orderCount: { $sum: 1 }\n  }},\n  { $sort: { totalSpent: -1 } },\n  { $limit: 10 }\n])"
    }
  ],
  "dsa": [
    {
      "q": "Implement LRU Cache (O(1) get and put)",
      "a": "Use a HashMap for O(1) lookup + Doubly Linked List for O(1) move-to-front and remove-tail. Most recently used = head. Least recently used = tail. On get: move to head. On put: add to head, if over capacity remove tail.",
      "tag": "design",
      "code": "class LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val); // move to end (most recent)\n    return val;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.cap)\n      this.map.delete(this.map.keys().next().value); // remove oldest\n  }\n}"
    },
    {
      "q": "What is the sliding window technique? Give an example.",
      "a": "A window (subarray/substring) that slides over the data structure. For fixed-size: slide by adding right element and removing left. For variable-size: expand right until invalid, shrink left until valid again. Converts O(n²) brute force to O(n).",
      "tag": "arrays",
      "code": "// Longest substring without repeating chars\nfunction lengthOfLongestSubstring(s) {\n  const set = new Set();\n  let left = 0, max = 0;\n  for (let right = 0; right < s.length; right++) {\n    while (set.has(s[right])) {\n      set.delete(s[left++]); // shrink left\n    }\n    set.add(s[right]);\n    max = Math.max(max, right - left + 1);\n  }\n  return max;\n}"
    },
    {
      "q": "Implement Promise.all from scratch",
      "a": "Create a new Promise. Initialize a results array and a counter. For each input promise, attach a .then that stores result at correct index and checks if all resolved. First rejection triggers overall reject.",
      "tag": "js",
      "code": "function promiseAll(promises) {\n  return new Promise((resolve, reject) => {\n    const results = [];\n    let completed = 0;\n    if (promises.length === 0) return resolve([]);\n    promises.forEach((p, i) => {\n      Promise.resolve(p)\n        .then(val => {\n          results[i] = val;\n          if (++completed === promises.length)\n            resolve(results);\n        })\n        .catch(reject);\n    });\n  });\n}"
    }
  ]
};

const dsaProblems = [
  {
    "id": "dsa_1",
    "title": "Print output",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_2",
    "title": "Data Types",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_3",
    "title": "If-Else",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_4",
    "title": "Switch",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_5",
    "title": "Arrays intro",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_6",
    "title": "String basics",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_7",
    "title": "For Loops",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_8",
    "title": "While Loops",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_9",
    "title": "Functions",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_10",
    "title": "Pass by value/reference",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_11",
    "title": "Time Complexity",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_12",
    "title": "Space Complexity",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_13",
    "title": "Sum 1 to N",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_14",
    "title": "Even/Odd check",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_15",
    "title": "Prime check",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_16",
    "title": "Print divisors",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_17",
    "title": "GCD/HCF",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_18",
    "title": "Armstrong number",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_19",
    "title": "Print 1 to N (recursion)",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_20",
    "title": "Fibonacci",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_21",
    "title": "Reverse integer",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_22",
    "title": "Palindrome number",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_23",
    "title": "Factorial",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_24",
    "title": "Power of 2 check",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_25",
    "title": "Sum of digits",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_26",
    "title": "Count digits",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_27",
    "title": "LCM",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_28",
    "title": "Primes up to N",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_29",
    "title": "Binary to Decimal",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_30",
    "title": "Decimal to Binary",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_31",
    "title": "Octal to Decimal",
    "topic": "Basics",
    "subtopic": "Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_32",
    "title": "Selection Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_33",
    "title": "Bubble Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_34",
    "title": "Insertion Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_35",
    "title": "Merge Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_36",
    "title": "Quick Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_37",
    "title": "Recursive Bubble Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_38",
    "title": "Recursive Insertion Sort",
    "topic": "Sorting",
    "subtopic": "Sorting",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_39",
    "title": "Largest element",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_40",
    "title": "Second largest",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_41",
    "title": "Check sorted",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_42",
    "title": "Remove duplicates from sorted array",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_43",
    "title": "Left rotate by 1",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_44",
    "title": "Left rotate by D",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_45",
    "title": "Move zeros to end",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_46",
    "title": "Linear search",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_47",
    "title": "Union of two sorted arrays",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_48",
    "title": "Intersection of two sorted arrays",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_49",
    "title": "Missing number in [1,N]",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_50",
    "title": "Max consecutive 1s",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_51",
    "title": "Single number",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_52",
    "title": "Longest subarray with sum K",
    "topic": "Arrays – Easy",
    "subtopic": "Arrays – Easy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_53",
    "title": "2Sum",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_54",
    "title": "Sort 0s 1s 2s",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_55",
    "title": "Majority element (N/2)",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_56",
    "title": "Kadane's algorithm",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_57",
    "title": "Stock Buy & Sell",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_58",
    "title": "Rearrange by sign",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_59",
    "title": "Next permutation",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_60",
    "title": "Longest consecutive sequence",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_61",
    "title": "Rotate matrix 90°",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_62",
    "title": "Search in 2D matrix",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_63",
    "title": "Spiral traversal",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_64",
    "title": "Count subarrays with sum K",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_65",
    "title": "Max product subarray",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_66",
    "title": "Maximum sum subarray",
    "topic": "Arrays – Medium",
    "subtopic": "Arrays – Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_67",
    "title": "Pascal's Triangle",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_68",
    "title": "Majority element (N/3)",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_69",
    "title": "3Sum",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_70",
    "title": "4Sum",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_71",
    "title": "Largest subarray with 0 sum",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_72",
    "title": "Count subarrays with XOR K",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_73",
    "title": "Merge overlapping intervals",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_74",
    "title": "Merge two sorted arrays without extra space",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_75",
    "title": "Repeating and missing number",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_76",
    "title": "Count inversions",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_77",
    "title": "Reverse pairs",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_78",
    "title": "Maximum product subarray",
    "topic": "Arrays – Hard",
    "subtopic": "Arrays – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_79",
    "title": "Binary Search",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_80",
    "title": "Lower Bound",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_81",
    "title": "Upper Bound",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_82",
    "title": "Search insert position",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_83",
    "title": "Floor/Ceil in sorted array",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_84",
    "title": "First and last occurrence",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_85",
    "title": "Count occurrences",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_86",
    "title": "Search in rotated sorted array",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_87",
    "title": "Search in rotated sorted array II",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_88",
    "title": "Find minimum in rotated sorted array",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_89",
    "title": "How many times array rotated",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_90",
    "title": "Single element in sorted array",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_91",
    "title": "Find peak element",
    "topic": "Binary Search – 1D",
    "subtopic": "Binary Search – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_92",
    "title": "Row with max 1s",
    "topic": "Binary Search – 2D",
    "subtopic": "Binary Search – 2D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_93",
    "title": "Search in 2D matrix",
    "topic": "Binary Search – 2D",
    "subtopic": "Binary Search – 2D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_94",
    "title": "Search in 2D matrix II",
    "topic": "Binary Search – 2D",
    "subtopic": "Binary Search – 2D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_95",
    "title": "Peak element in 2D matrix",
    "topic": "Binary Search – 2D",
    "subtopic": "Binary Search – 2D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_96",
    "title": "Matrix median",
    "topic": "Binary Search – 2D",
    "subtopic": "Binary Search – 2D",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_97",
    "title": "Koko eating bananas",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_98",
    "title": "Minimum days for M bouquets",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_99",
    "title": "Smallest divisor",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_100",
    "title": "Capacity to ship packages",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_101",
    "title": "Kth missing positive",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_102",
    "title": "Aggressive cows",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_103",
    "title": "Book allocation",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_104",
    "title": "Split array largest sum",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_105",
    "title": "Painter's partition",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_106",
    "title": "Minimize max distance gas stations",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_107",
    "title": "Median of two sorted arrays",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_108",
    "title": "Kth element of two sorted arrays",
    "topic": "Binary Search – Search Space",
    "subtopic": "Binary Search – Search Space",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_109",
    "title": "Remove outermost parentheses",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_110",
    "title": "Reverse words in string",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_111",
    "title": "Largest odd number in string",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_112",
    "title": "Longest common prefix",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_113",
    "title": "Isomorphic strings",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_114",
    "title": "Check rotation",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_115",
    "title": "Valid anagram",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_116",
    "title": "Sort characters by frequency",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_117",
    "title": "Max nesting depth of parentheses",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_118",
    "title": "Roman to integer",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_119",
    "title": "Integer to Roman",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_120",
    "title": "String to integer (atoi)",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_121",
    "title": "Count and say",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_122",
    "title": "Implement strStr",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_123",
    "title": "Longest palindromic substring",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_124",
    "title": "Sum of beauty of substrings",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_125",
    "title": "Minimum time difference",
    "topic": "Strings – Basic/Medium",
    "subtopic": "Strings – Basic/Medium",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_126",
    "title": "Minimum brackets to add",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_127",
    "title": "Count substrings with distinct chars",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_128",
    "title": "Count number of substrings",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_129",
    "title": "Longest palindromic substring (hard)",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_130",
    "title": "Sum of subarray minimums",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_131",
    "title": "Smallest window with all characters",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_132",
    "title": "Boyer-Moore algorithm",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_133",
    "title": "Rabin-Karp algorithm",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_134",
    "title": "Z-algorithm",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_135",
    "title": "KMP algorithm",
    "topic": "Strings – Hard",
    "subtopic": "Strings – Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_136",
    "title": "LL introduction",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_137",
    "title": "Insert at tail",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_138",
    "title": "Delete node",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_139",
    "title": "Find length",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_140",
    "title": "Palindrome check",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_141",
    "title": "Reverse LL iterative",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_142",
    "title": "Reverse LL recursive",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_143",
    "title": "Middle of LL",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_144",
    "title": "Detect loop",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_145",
    "title": "Find loop start",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_146",
    "title": "Remove loop",
    "topic": "Linked List – Basics",
    "subtopic": "Linked List – Basics",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_147",
    "title": "Sort 0s 1s 2s in LL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_148",
    "title": "Remove Nth from end",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_149",
    "title": "Delete middle node",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_150",
    "title": "Odd-even LL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_151",
    "title": "Reverse in groups of K",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_152",
    "title": "Rotate LL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_153",
    "title": "Flatten LL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_154",
    "title": "Deep copy with random pointer",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_155",
    "title": "Add 1 to LL number",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_156",
    "title": "Add two LL numbers",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_157",
    "title": "Intersection of two LLs",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_158",
    "title": "Merge two sorted LLs",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_159",
    "title": "Merge K sorted LLs",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_160",
    "title": "Sort LL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_161",
    "title": "Clone LL with random pointer",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_162",
    "title": "Delete all occurrences of key",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_163",
    "title": "Pairs with given sum in DLL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_164",
    "title": "Remove duplicates from sorted DLL",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_165",
    "title": "LRU Cache",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_166",
    "title": "LFU Cache",
    "topic": "Linked List – Medium/Hard",
    "subtopic": "Linked List – Medium/Hard",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_167",
    "title": "Print 1 to N",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_168",
    "title": "Print N to 1",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_169",
    "title": "Sum using recursion",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_170",
    "title": "Factorial recursion",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_171",
    "title": "Reverse array",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_172",
    "title": "Palindrome check",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_173",
    "title": "Fibonacci",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_174",
    "title": "Subsets/Power set",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_175",
    "title": "Permutations (no duplicates)",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_176",
    "title": "Permutations (with duplicates)",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_177",
    "title": "Combination Sum I",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_178",
    "title": "Combination Sum II",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_179",
    "title": "Combination Sum III",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_180",
    "title": "Letter combinations phone number",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_181",
    "title": "Palindrome partitioning",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_182",
    "title": "Sudoku solver",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_183",
    "title": "M-coloring problem",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_184",
    "title": "Rat in a maze",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_185",
    "title": "Word search",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_186",
    "title": "N-Queens",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_187",
    "title": "Expression add operators",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_188",
    "title": "Generate parentheses",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_189",
    "title": "Subset sums",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_190",
    "title": "Subsets II",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_191",
    "title": "Kth permutation sequence",
    "topic": "Recursion",
    "subtopic": "Recursion",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_192",
    "title": "Intro to bits",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_193",
    "title": "Check ith bit",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_194",
    "title": "Set/Unset ith bit",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_195",
    "title": "Toggle ith bit",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_196",
    "title": "Count set bits",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_197",
    "title": "Odd/Even using bits",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_198",
    "title": "Power of 2",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_199",
    "title": "XOR L to R",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_200",
    "title": "Two odd-occurring numbers",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_201",
    "title": "Power set using bitmask",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_202",
    "title": "XOR of all subsets",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_203",
    "title": "Find duplicate (XOR)",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_204",
    "title": "Distinct prime factors",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_205",
    "title": "All divisors using sqrt",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_206",
    "title": "Sieve of Eratosthenes",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_207",
    "title": "Prime factorization",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_208",
    "title": "Divide without multiply/divide",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_209",
    "title": "Count set bits in [1,N]",
    "topic": "Bit Manipulation",
    "subtopic": "Bit Manipulation",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_210",
    "title": "Stack using array",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_211",
    "title": "Queue using array",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_212",
    "title": "Stack using queue",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_213",
    "title": "Queue using stack",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_214",
    "title": "Valid parentheses",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_215",
    "title": "Next greater element I",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_216",
    "title": "Next greater element II",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_217",
    "title": "Next smaller element",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_218",
    "title": "Trapping rain water",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_219",
    "title": "Sum of subarray minimums",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_220",
    "title": "Asteroid collision",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_221",
    "title": "Remove K digits",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_222",
    "title": "Largest rectangle in histogram",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_223",
    "title": "Maximal rectangle",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_224",
    "title": "Min stack",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_225",
    "title": "LRU Cache",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_226",
    "title": "LFU Cache",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_227",
    "title": "Circular deque",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_228",
    "title": "Sliding window maximum",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_229",
    "title": "Stock span problem",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_230",
    "title": "Celebrity problem",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_231",
    "title": "Implement deque",
    "topic": "Stacks & Queues",
    "subtopic": "Stacks & Queues",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_232",
    "title": "Longest substring without repeating chars",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_233",
    "title": "Max consecutive 1s III",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_234",
    "title": "Fruits into baskets",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_235",
    "title": "Longest repeating char replacement",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_236",
    "title": "Binary subarrays with sum",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_237",
    "title": "Count nice subarrays",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_238",
    "title": "Substrings with all 3 chars",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_239",
    "title": "Subarrays with K distinct integers",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_240",
    "title": "Minimum window substring",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_241",
    "title": "Minimum window subsequence",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_242",
    "title": "Longest subarray with K zeros",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_243",
    "title": "Subarray product less than K",
    "topic": "Sliding Window & Two Pointers",
    "subtopic": "Sliding Window & Two Pointers",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_244",
    "title": "Heap implementation",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_245",
    "title": "Kth largest element",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_246",
    "title": "Kth smallest element",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_247",
    "title": "Sort K-sorted array",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_248",
    "title": "Merge K sorted arrays",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_249",
    "title": "Replace with greatest on right",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_250",
    "title": "Array represents max-heap?",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_251",
    "title": "Convert BST to min-heap",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_252",
    "title": "Minimum cost to connect ropes",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_253",
    "title": "Kth largest sum subarray",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_254",
    "title": "Reorganize string",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_255",
    "title": "Merge K sorted lists",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_256",
    "title": "Smallest range from K sorted lists",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_257",
    "title": "Median from data stream",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_258",
    "title": "Task scheduler",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_259",
    "title": "Twitter design",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_260",
    "title": "Maximum sum combinations",
    "topic": "Heaps",
    "subtopic": "Heaps",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_261",
    "title": "Assign cookies",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_262",
    "title": "Fractional knapsack",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_263",
    "title": "Lemonade change",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_264",
    "title": "Valid parenthesis string",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_265",
    "title": "Job sequencing",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_266",
    "title": "Jump game I",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_267",
    "title": "Jump game II",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_268",
    "title": "Minimum platforms",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_269",
    "title": "Meeting rooms II",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_270",
    "title": "N meetings in one room",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_271",
    "title": "Candy",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_272",
    "title": "Activity selection",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_273",
    "title": "Shortest job first",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_274",
    "title": "Min operations to make array increasing",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_275",
    "title": "Gas station",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_276",
    "title": "Hand of straights",
    "topic": "Greedy",
    "subtopic": "Greedy",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_277",
    "title": "Intro to trees",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_278",
    "title": "BT representation",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_279",
    "title": "Inorder/Preorder/Postorder traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_280",
    "title": "Level order traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_281",
    "title": "Height of BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_282",
    "title": "Balanced BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_283",
    "title": "Diameter of BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_284",
    "title": "Maximum path sum",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_285",
    "title": "Same tree",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_286",
    "title": "Zigzag level order",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_287",
    "title": "Boundary traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_288",
    "title": "Vertical order traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_289",
    "title": "Top view",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_290",
    "title": "Bottom view",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_291",
    "title": "Right/Left view",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_292",
    "title": "Symmetric tree",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_293",
    "title": "Path sum I & II",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_294",
    "title": "Root to leaf paths",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_295",
    "title": "All nodes at distance K",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_296",
    "title": "Burn tree from node",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_297",
    "title": "Count nodes in complete BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_298",
    "title": "Construct from inorder+preorder",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_299",
    "title": "Construct from postorder+inorder",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_300",
    "title": "Serialize and deserialize BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_301",
    "title": "Morris inorder traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_302",
    "title": "Morris preorder traversal",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_303",
    "title": "Flatten BT to LL",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_304",
    "title": "LCA in BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_305",
    "title": "Max width of BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_306",
    "title": "Children sum property",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_307",
    "title": "Nodes at odd levels",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_308",
    "title": "Even odd tree",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_309",
    "title": "Sum tree",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_310",
    "title": "Transform to sum tree",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_311",
    "title": "Duplicate subtrees",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_312",
    "title": "Check mirror",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_313",
    "title": "Sum on longest path",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_314",
    "title": "Kth ancestor of node",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_315",
    "title": "Requirements to construct BT",
    "topic": "Binary Trees",
    "subtopic": "Binary Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_316",
    "title": "BST introduction",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_317",
    "title": "BST insert",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_318",
    "title": "BST search",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_319",
    "title": "Delete in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_320",
    "title": "Min/Max in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_321",
    "title": "Floor in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_322",
    "title": "Ceil in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_323",
    "title": "Kth smallest in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_324",
    "title": "Kth largest in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_325",
    "title": "Pair with given sum in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_326",
    "title": "BST iterator",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_327",
    "title": "Largest BST in BT",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_328",
    "title": "LCA in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_329",
    "title": "Construct BST from preorder",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_330",
    "title": "Validate BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_331",
    "title": "Two sum in BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_332",
    "title": "Recover BST",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_333",
    "title": "Merge two BSTs",
    "topic": "Binary Search Trees",
    "subtopic": "Binary Search Trees",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_334",
    "title": "Graph representation",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_335",
    "title": "BFS",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_336",
    "title": "DFS",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_337",
    "title": "Number of provinces",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_338",
    "title": "Number of islands",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_339",
    "title": "Flood fill",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_340",
    "title": "Rotten oranges",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_341",
    "title": "Cycle in undirected (BFS)",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_342",
    "title": "Cycle in undirected (DFS)",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_343",
    "title": "Distance of nearest 1",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_344",
    "title": "Surrounded regions",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_345",
    "title": "Number of enclaves",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_346",
    "title": "Word ladder I",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_347",
    "title": "Word ladder II",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_348",
    "title": "Distinct islands",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_349",
    "title": "Bipartite graph",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_350",
    "title": "Cycle in directed graph",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_351",
    "title": "Topological sort DFS",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_352",
    "title": "Kahn's algorithm",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_353",
    "title": "Cycle detection topo sort",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_354",
    "title": "Course schedule I",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_355",
    "title": "Course schedule II",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_356",
    "title": "Eventual safe states",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_357",
    "title": "Alien dictionary",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_358",
    "title": "Shortest path in DAG",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_359",
    "title": "Shortest path unit weights",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_360",
    "title": "Dijkstra's (priority queue)",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_361",
    "title": "Dijkstra's (set)",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_362",
    "title": "Shortest path binary maze",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_363",
    "title": "Path with minimum effort",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_364",
    "title": "Cheapest flights K stops",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_365",
    "title": "Network delay time",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_366",
    "title": "Ways to arrive at destination",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_367",
    "title": "Minimum multiplications to end",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_368",
    "title": "Bellman-Ford",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_369",
    "title": "Floyd Warshall",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_370",
    "title": "City with smallest neighbors",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_371",
    "title": "Prim's MST",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_372",
    "title": "Kruskal's MST",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_373",
    "title": "Operations to connect network",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_374",
    "title": "Most stones removed",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_375",
    "title": "Accounts merge",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_376",
    "title": "Number of islands II",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_377",
    "title": "Making a large island",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_378",
    "title": "Swim in rising water",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_379",
    "title": "Kosaraju's SCC",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_380",
    "title": "Bridges in graph",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_381",
    "title": "Articulation points",
    "topic": "Graphs",
    "subtopic": "Graphs",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_382",
    "title": "Fibonacci",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_383",
    "title": "Climbing stairs",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_384",
    "title": "Frog jump",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_385",
    "title": "Frog jump K steps",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_386",
    "title": "Max sum non-adjacent",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_387",
    "title": "House robber",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_388",
    "title": "Ninja's training",
    "topic": "DP – 1D",
    "subtopic": "DP – 1D",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_389",
    "title": "Grid unique paths",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_390",
    "title": "Unique paths II (obstacles)",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_391",
    "title": "Minimum path sum",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_392",
    "title": "Triangle DP",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_393",
    "title": "Min/Max falling path sum",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_394",
    "title": "Cherry pickup II",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_395",
    "title": "Chocolate pickup",
    "topic": "DP – 2D Grid",
    "subtopic": "DP – 2D Grid",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_396",
    "title": "Subset sum equal to target",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_397",
    "title": "Partition equal subset sum",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_398",
    "title": "Partition minimum difference",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_399",
    "title": "Count subsets with sum K",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_400",
    "title": "Count partitions with difference",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_401",
    "title": "0/1 Knapsack",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_402",
    "title": "Coin change I",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_403",
    "title": "Coin change II",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_404",
    "title": "Unbounded knapsack",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_405",
    "title": "Rod cutting",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_406",
    "title": "LCS",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_407",
    "title": "Print LCS",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_408",
    "title": "Longest common substring",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_409",
    "title": "Longest palindromic subsequence",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_410",
    "title": "Min insertions to make palindrome",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_411",
    "title": "Min insertions/deletions to convert",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_412",
    "title": "Shortest common supersequence",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_413",
    "title": "Distinct subsequences",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_414",
    "title": "Edit distance",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_415",
    "title": "Wildcard matching",
    "topic": "DP – Subsequences",
    "subtopic": "DP – Subsequences",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_416",
    "title": "Best time to buy & sell stock",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_417",
    "title": "Multiple transactions",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_418",
    "title": "At most 2 transactions",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_419",
    "title": "At most K transactions",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_420",
    "title": "With cooldown",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_421",
    "title": "With transaction fee",
    "topic": "DP – Stocks",
    "subtopic": "DP – Stocks",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_422",
    "title": "Longest increasing subsequence",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_423",
    "title": "Print LIS",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_424",
    "title": "Largest divisible subset",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_425",
    "title": "Longest string chain",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_426",
    "title": "Longest bitonic subsequence",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_427",
    "title": "Number of LIS",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_428",
    "title": "Matrix chain multiplication",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_429",
    "title": "Min cost to cut stick",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_430",
    "title": "Burst balloons",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_431",
    "title": "Evaluate boolean expression",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_432",
    "title": "Palindrome partitioning II",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_433",
    "title": "Partition array for max sum",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_434",
    "title": "Max rectangle in binary matrix",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_435",
    "title": "Count square submatrices",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_436",
    "title": "Maximal rectangle",
    "topic": "DP – LIS & Others",
    "subtopic": "DP – LIS & Others",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_437",
    "title": "Implement trie",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_438",
    "title": "Implement trie II",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_439",
    "title": "Longest string with all prefixes",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_440",
    "title": "Number of distinct substrings",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_441",
    "title": "Bit pre-requisites for trie",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Easy",
    "done": false
  },
  {
    "id": "dsa_442",
    "title": "Maximum XOR of two numbers",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_443",
    "title": "Maximum XOR with element from array",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Hard",
    "done": false
  },
  {
    "id": "dsa_444",
    "title": "Complete string",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_445",
    "title": "Count distinct substrings",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  },
  {
    "id": "dsa_446",
    "title": "Power set using trie",
    "topic": "Tries",
    "subtopic": "Tries",
    "difficulty": "Medium",
    "done": false
  }
];
