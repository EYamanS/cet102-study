import type { Definition, Exercise, QuizQuestion, Section } from "./types";

export const SECTIONS: Section[] = [
  { id: "dashboard",  label: "Dashboard",           icon: "📊",  group: "core",       href: "/" },
  { id: "kodlar",     label: "Kodlar — memorize",   icon: "⚡",  group: "core",       href: "/kodlar" },
  { id: "blanks",     label: "Fill-in-the-Blank",   icon: "✏️",  group: "core",       href: "/blanks" },
  { id: "exercises",  label: "Coding Exercises",    icon: "💻",  group: "core",       href: "/exercises" },
  { id: "defs",       label: "Definitions",         icon: "📖",  group: "core",       href: "/defs" },
  { id: "html",       label: "HTML",                icon: "🟧",  group: "cheatsheet", href: "/html" },
  { id: "css",        label: "CSS + Bootstrap",     icon: "🎨",  group: "cheatsheet", href: "/css" },
  { id: "js",         label: "JavaScript",          icon: "🟨",  group: "cheatsheet", href: "/js" },
  { id: "json",       label: "JSON",                icon: "{ }", group: "cheatsheet", href: "/json" },
  { id: "fetch",      label: "REST + fetch",        icon: "🌐",  group: "cheatsheet", href: "/fetch" },
  { id: "country",    label: "Country Project",     icon: "🌍",  group: "cheatsheet", href: "/country" },
  { id: "mock",       label: "Mock Exam",           icon: "⏱️",  group: "extra",      href: "/mock" },
  { id: "tips",       label: "Exam-Day Tips",       icon: "✅",  group: "extra",      href: "/tips" },
];

export const DEFS: Definition[] = [
  { term: "HTML",            def: "HyperText Markup Language — uses tags to define document structure." },
  { term: "CSS",             def: "Cascading Style Sheets — describes the presentation/style of HTML." },
  { term: "JS / JavaScript", def: "Programming language for dynamic, interactive web behavior." },
  { term: "JSON",            def: "JavaScript Object Notation — lightweight text format for data exchange." },
  { term: "API",             def: "Application Programming Interface." },
  { term: "REST",            def: "Representational State Transfer — architectural style using HTTP methods." },
  { term: "DOM",             def: "Document Object Model — tree of objects representing the HTML page." },
  { term: "HTTP",            def: "HyperText Transfer Protocol." },
  { term: "Endpoint",        def: "URL where an API resource is accessed." },
  { term: "CRUD",            def: "Create (POST), Read (GET), Update (PUT), Delete (DELETE)." },
  { term: "Element",         def: "Start tag + content + end tag, e.g. <p>hi</p>." },
  { term: "Attribute",       def: "Extra info on a tag, format name=\"value\"." },
  { term: "Block element",   def: "Takes full line width (e.g. <div>, <p>, <h1>)." },
  { term: "Inline element",  def: "Takes only needed width (e.g. <span>, <a>, <img>)." },
  { term: "Front-end",       def: "What user sees — HTML/CSS/JS in the browser." },
  { term: "Back-end",        def: "Server-side processing/database — invisible to user." },
  { term: "Cascade (CSS)",   def: "Rules for which style wins when multiple apply; later/more-specific wins." },
  { term: "Specificity",     def: "Inline (1000) > ID (100) > Class (10) > Element (1)." },
  { term: "Box model",       def: "content → padding → border → margin (inside out)." },
  { term: "Semantic markup", def: "Using meaningful tags (<header>, <nav>, <main>, <article>, <footer>)." },
  { term: "Static site",     def: "Pre-built pages served as-is." },
  { term: "Dynamic site",    def: "Pages built/changed at request time, often with JS or server code." },
  { term: "GET vs POST",     def: "GET retrieves data (no body); POST sends/creates data (with body)." },
  { term: "Promise",         def: "Object representing eventual result of an async operation; used with .then()." },
  { term: "Template literal",def: "String in backticks `…` with ${expr} interpolation." },
];

export const QUIZ: QuizQuestion[] = [
  { id: "q1", title: "Q1 — HTML skeleton", parts: [
    '<!','DOCTYPE',' html>\n<html lang="','en','">\n<','head','>\n  <meta ','charset','="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <','title','>My Page</','title','>\n</','head','>\n<','body','>\n  <h1>Hello</h1>\n</','body','>\n</html>',
  ]},
  { id: "q2", title: "Q2 — Linking external CSS and JS", parts: [
    '<','link',' rel="stylesheet" ','href','="style.css">\n<','script',' src="code.js"></','script','>',
  ]},
  { id: "q3", title: "Q3 — CSS selectors", parts: [
    '','p','  { color: red; }     /* targets all <p> */\n','.btn','{ color: blue; }    /* targets class "btn" */\n','#main','  { color: green; }   /* targets id "main" */',
  ]},
  { id: "q4", title: "Q4 — Variable declarations", parts: [
    '','let',' x = 5;        // block-scoped, reassignable\n','const',' y = 10;       // cannot be reassigned',
  ]},
  { id: "q5", title: "Q5 — Reading user input", parts: [
    'let name = document.','getElementById','("nameInput").','value',';',
  ]},
  { id: "q6", title: "Q6 — Update DOM", parts: [
    'document.getElementById("greeting").','innerHTML',' = "Hello " + name;',
  ]},
  { id: "q7", title: "Q7 — POST with fetch", parts: [
    'fetch(BASE_URL, {\n  ','method',': "POST",\n  body: JSON.','stringify','(newItem)\n})\n.','then','(res => res.','json','())\n.','then','(data => alert("done"));',
  ]},
  { id: "q8", title: "Q8 — GET and loop", parts: [
    'fetch(BASE_URL)\n  .then(res => res.','json','())\n  .then(data => {\n    Object.','values','(data).','forEach','(item => {\n      console.log(item.name);\n    });\n  });',
  ]},
  { id: "q9", title: "Q9 — JSON conversion", parts: [
    'let str = JSON.','stringify','({a: 1, b: 2});   // object → string\nlet obj = JSON.','parse','(str);                // string → object',
  ]},
  { id: "q10", title: "Q10 — for loop", parts: [
    'for (','let',' i = 0; i ','<',' 5; i','++',') {\n  console.log(i);\n}',
  ]},
  { id: "q11", title: "Q11 — if/else", parts: [
    'if (score >= 90) {\n  grade = "A";\n} ','else',' if (score >= 80) {\n  grade = "B";\n} ','else',' {\n  grade = "F";\n}',
  ]},
  { id: "q12", title: "Q12 — Array methods", parts: [
    'let arr = [1, 2, 3];\narr.','push','(4);             // arr → [1,2,3,4]\nlet len = arr.','length',';   // 4\nlet doubled = arr.','map','(x => x * 2);  // [2,4,6,8]',
  ]},
  { id: "q13", title: "Q13 — Event listener", parts: [
    'button.','addEventListener','("click", () => {\n  alert("clicked");\n});',
  ]},
  { id: "q14", title: "Q14 — Bootstrap grid", parts: [
    '<div class="','container','">\n  <div class="','row','">\n    <div class="col-','6','">half</div>\n    <div class="col-','6','">half</div>\n  </div>\n</div>',
  ]},
  { id: "q15", title: "Q15 — Form", parts: [
    '<form action="submit.js" ','method','="POST">\n  <input ','type','="text" name="user" ','placeholder','="Username" required>\n  <input type="','submit','">\n</form>',
  ]},
  { id: "q16", title: "Q16 — Template literal", parts: [
    'let n = "Ali";\nlet s = `Hello ','${n}',', welcome!`;',
  ]},
  { id: "q17", title: "Q17 — ⭐ Kodlar.docx core", parts: [
    'const BASE_URL = "https://...firebasedatabase.app/foto2.','json','";\n\nfunction yukle() {\n  let isim = document.','getElementById','("isim").','value',';\n  let foto = document.getElementById("fotourl").','value',';\n  const newfoto = { isim, foto };\n\n  fetch(BASE_URL, {\n    method: "','POST','",\n    body: JSON.','stringify','(newfoto)\n  })\n  .','then','(res => res.','json','())\n  .then(() => alert("done!"));\n}\n\nfetch(BASE_URL)\n  .then(res => res.','json','())\n  .then(data => doldur(data));\n\nfunction doldur(data) {\n  let icerik = document.getElementById("icerik");\n  icerik.','innerHTML',' = "";\n  Object.','values','(data).','forEach','(item => {\n    icerik.innerHTML += `<img src="','${item.foto}','">`;\n  });\n}',
  ]},
];

export const EXERCISES: Exercise[] = [
  { id: "A", title: "A — Simple page", lang: "markup",
    prompt: 'Write an HTML page with title "My Page", a heading "Welcome", and a paragraph "This is my first page."',
    starter: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>...</title>\n</head>\n<body>\n  <!-- your code here -->\n</body>\n</html>',
    solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>This is my first page.</p>\n</body>\n</html>',
  },
  { id: "B", title: "B — Form", lang: "markup",
    prompt: "Write a form with name (text), email, age (number), and a submit button.",
    starter: '<form action="submit.js" method="POST">\n  <!-- inputs here -->\n</form>',
    solution: '<form action="submit.js" method="POST">\n  <input type="text"   name="name"  placeholder="Name"  required>\n  <input type="email"  name="email" placeholder="Email" required>\n  <input type="number" name="age"   placeholder="Age">\n  <input type="submit" value="Send">\n</form>',
  },
  { id: "C", title: "C — Bootstrap 3-card row", lang: "markup",
    prompt: "Display 3 cards in a row using Bootstrap, each with an image and a title.",
    starter: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n<div class="container">\n  <!-- row with 3 cards -->\n</div>',
    solution: '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n<div class="container">\n  <div class="row">\n    <div class="col-md-4"><img src="https://picsum.photos/200" class="img-fluid"><h3>Card 1</h3></div>\n    <div class="col-md-4"><img src="https://picsum.photos/201" class="img-fluid"><h3>Card 2</h3></div>\n    <div class="col-md-4"><img src="https://picsum.photos/202" class="img-fluid"><h3>Card 3</h3></div>\n  </div>\n</div>',
  },
  { id: "D", title: "D — JS: greet button", lang: "markup",
    prompt: "When a button is clicked, read text from input #name and show 'Hello <name>' in div #output.",
    starter: '<input type="text" id="name">\n<button onclick="greet()">Greet</button>\n<div id="output"></div>\n\n<script>\nfunction greet() {\n  // your code\n}\n<\/script>',
    solution: '<input type="text" id="name">\n<button onclick="greet()">Greet</button>\n<div id="output"></div>\n\n<script>\nfunction greet() {\n  let name = document.getElementById("name").value;\n  document.getElementById("output").innerHTML = `Hello ${name}`;\n}\n<\/script>',
  },
  { id: "E", title: "E — JS: sum an array", lang: "markup",
    prompt: "Write a function sum(arr) that returns the total. Call it on [1,2,3,4,5] and show in <pre id='out'>.",
    starter: '<pre id="out"></pre>\n<script>\nfunction sum(arr) {\n  // your code\n}\ndocument.getElementById("out").textContent = sum([1,2,3,4,5]);\n<\/script>',
    solution: '<pre id="out"></pre>\n<script>\nfunction sum(arr) {\n  let total = 0;\n  for (let n of arr) total += n;\n  return total;\n}\ndocument.getElementById("out").textContent = sum([1,2,3,4,5]);\n<\/script>',
  },
  { id: "F", title: "F — fetch GET and display", lang: "markup",
    prompt: "Fetch JSON from restcountries and display each name in <ul id='list'>.",
    starter: '<ul id="list"></ul>\n<script>\nfetch("https://restcountries.com/v3.1/all?fields=name")\n  // chain .then() here\n<\/script>',
    solution: '<ul id="list"></ul>\n<script>\nfetch("https://restcountries.com/v3.1/all?fields=name")\n  .then(res => res.json())\n  .then(data => {\n    let list = document.getElementById("list");\n    data.forEach(item => {\n      list.innerHTML += `<li>${item.name.common}</li>`;\n    });\n  });\n<\/script>',
  },
  { id: "G", title: "G — fetch POST", lang: "markup",
    prompt: "On button click, POST {title, author} from two inputs to a Firebase URL.",
    starter: '<input id="title" placeholder="Title">\n<input id="author" placeholder="Author">\n<button onclick="save()">Save</button>\n\n<script>\nconst URL = "https://myapp-default-rtdb.firebaseio.com/books.json";\nfunction save() {\n  // your code\n}\n<\/script>',
    solution: '<input id="title" placeholder="Title">\n<input id="author" placeholder="Author">\n<button onclick="save()">Save</button>\n\n<script>\nconst URL = "https://myapp-default-rtdb.firebaseio.com/books.json";\nfunction save() {\n  let title  = document.getElementById("title").value;\n  let author = document.getElementById("author").value;\n  const book = { title, author };\n  fetch(URL, {\n    method: "POST",\n    body: JSON.stringify(book)\n  })\n  .then(res => res.json())\n  .then(() => alert("Saved!"));\n}\n<\/script>',
  },
  { id: "H", title: "H — Full mini-app (Lab Work 3 style)", lang: "markup",
    prompt: "Inputs for project title, members, image URL. On Save: POST to Firebase. On load: GET and show all as Bootstrap cards.",
    starter: '<!DOCTYPE html>\n<html>\n<head>\n  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body>\n<div class="container">\n  <!-- inputs + button -->\n</div>\n<div class="row" id="list"></div>\n<script>\nconst URL = "https://labwork3-5b842-default-rtdb.europe-west1.firebasedatabase.app/projects.json";\nfunction save() { /* POST */ }\nfunction load() { /* GET */ }\nload();\n<\/script>\n</body>\n</html>',
    solution: '<!DOCTYPE html>\n<html>\n<head>\n  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body>\n<div class="container">\n  <input id="title"   class="form-control m-2" placeholder="Title">\n  <input id="members" class="form-control m-2" placeholder="Members">\n  <input id="img"     class="form-control m-2" placeholder="Image URL">\n  <button class="btn btn-primary w-100" onclick="save()">Save</button>\n</div>\n<div class="row" id="list"></div>\n<script>\nconst URL = "https://labwork3-5b842-default-rtdb.europe-west1.firebasedatabase.app/projects.json";\nfunction save() {\n  const project = {\n    title:    document.getElementById("title").value,\n    members:  document.getElementById("members").value,\n    imageurl: document.getElementById("img").value\n  };\n  fetch(URL, { method:"POST", body: JSON.stringify(project) })\n    .then(r=>r.json()).then(()=>{ alert("Saved!"); load(); });\n}\nfunction load() {\n  fetch(URL).then(r=>r.json()).then(data => {\n    const list = document.getElementById("list");\n    list.innerHTML = "";\n    if (!data) return;\n    Object.values(data).forEach(p => {\n      list.innerHTML += `\n        <div class="col-md-4 p-3">\n          <div class="card">\n            <img src="${p.imageurl}" class="card-img-top">\n            <div class="card-body">\n              <h5 class="card-title">${p.title}</h5>\n              <p>${p.members}</p>\n            </div>\n          </div>\n        </div>`;\n    });\n  });\n}\nload();\n<\/script>\n</body>\n</html>',
  },
];

export const KODLAR_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BASIC PHOTO DB</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <div class="container">
    <input type="text" id="isim"    class="form-control m-2" placeholder="Adını gir">
    <input type="text" id="fotourl" class="form-control m-2" placeholder="Foto url gir">
    <button id="btn1" class="btn btn-primary w-100" onclick="yukle()">YÜKLE</button>
  </div>

  <div class="row" id="icerik"></div>

  <script src="code.js"></` + `script>
</body>
</html>`;

export const KODLAR_JS_EASY: string[] = [
  'const BASE_URL = "https://my102testapp-default-rtdb.europe-west1.firebasedatabase.app/foto2.','json','";\n\nfunction yukle() {\n  let isim = document.','getElementById','("isim").','value',';\n  let foto = document.getElementById("fotourl").','value',';\n  const newfoto = { isim, foto };\n\n  fetch(BASE_URL, {\n    method: "','POST','",\n    body: JSON.','stringify','(newfoto)\n  })\n  .','then','(res => res.','json','())\n  .then(() => {\n    alert("yükleme tamamlandı!");\n  });\n}\n\nfetch(BASE_URL)\n  .then(res => res.','json','())\n  .then(data => doldur(data));\n\nfunction doldur(data) {\n  let icerik = document.getElementById("icerik");\n  icerik.','innerHTML',' = "";\n  Object.','values','(data).','forEach','(item => {\n    icerik.innerHTML += `\n      <div class="col-3 p-5">\n        <img class="img-thumbnail" src="','${item.foto}','">\n        <p>Gonderen: ','${item.isim}','</p>\n      </div>\n    `;\n  });\n}',
];

export const KODLAR_JS_HARD: string[] = [
  '','const',' BASE_URL = "https://my102testapp-default-rtdb.europe-west1.firebasedatabase.app/foto2.','json','";\n\nfunction yukle() {\n  let isim = document.','getElementById','("isim").','value',';\n  let foto = document.','getElementById','("fotourl").','value',';\n  ','const',' newfoto = { isim, foto };\n\n  ','fetch','(BASE_URL, {\n    method: "','POST','",\n    body: JSON.','stringify','(newfoto)\n  })\n  .','then','(res => res.','json','())\n  .','then','(() => {\n    alert("yükleme tamamlandı!");\n  });\n}\n\nfetch(BASE_URL)\n  .','then','(res => res.','json','())\n  .','then','(data => doldur(data));\n\nfunction doldur(data) {\n  let icerik = document.','getElementById','("icerik");\n  icerik.','innerHTML',' = "";\n  Object.','values','(data).','forEach','(item => {\n    icerik.','innerHTML',' += `\n      <div class="col-3 p-5">\n        <img class="img-thumbnail" src="','${item.foto}','">\n        <p>Gonderen: ','${item.isim}','</p>\n      </div>\n    `;\n  });\n}',
];

export const COUNTRY_CODE = `let secilenUlke  = document.getElementById("country");
let ulkeAdi      = document.getElementById("ulkeAdi");
let ulkeResim    = document.getElementById("ulkeResim");
let ulkeBaskent  = document.getElementById("ulkeBaskent");
let nufus        = document.getElementById("nufus");

function ulkeBilgisiGetir() {
    fetch(\`https://restcountries.com/v3.1/alpha/\${secilenUlke.value}?fields=name,flags,capital,population\`)
        .then(res => res.json())
        .then(data => {
            ulkeAdi.innerHTML     = \`Ülke Adı: \${data.name.common}\`;
            ulkeResim.src         = data.flags.png;
            ulkeBaskent.innerHTML = \`Ülke Başkent: \${data.capital[0]}\`;
            nufus.innerHTML       = \`Ülke Nüfus: \${data.population.toLocaleString("tr-TR")}\`;
        });
}`;
