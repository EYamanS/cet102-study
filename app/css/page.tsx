import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = { title: "CSS + Bootstrap Cheatsheet · CET 102 Study" };

export default function CssPage() {
  return (
    <>
      <PageHeader icon="🎨" title="CSS + Bootstrap" bookmarkId="css" />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-4 mb-2">Three ways to apply CSS</h3>
      <CodeBlock
        lang="markup"
        code={`<!-- 1. Inline -->
<p style="color: red; font-size: 20px;">Hi</p>

<!-- 2. Internal -->
<head>
    <style>
        p { color: red; }
    </style>
</head>

<!-- 3. External (preferred) -->
<head>
    <link rel="stylesheet" href="style.css">
</head>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Selectors</h3>
      <CodeBlock
        lang="css"
        code={`*           { }    /* all elements */
p           { }    /* element selector */
.myClass    { }    /* class selector */
#myId       { }    /* id selector */
a:hover     { }    /* pseudo-class */
div p       { }    /* descendant */
h1, h2, p   { }    /* multiple */`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Properties to know</h3>
      <CodeBlock
        lang="css"
        code={`/* Text */
color: red;                    /* or #ff0000, rgb(255,0,0) */
background-color: lightblue;
font-family: Arial, sans-serif;
font-size: 16px;               /* or 2em, 1.5rem */
font-weight: bold;             /* or 100–900 */
text-align: center;
text-decoration: underline;

/* Box model */
width: 50%;
height: 200px;
padding: 10px;                 /* all 4 sides */
padding: 10px 20px;            /* vertical horizontal */
margin: 0 auto;                /* center horizontally */
border: 2px solid black;       /* width style color */
border-radius: 8px;

/* Layout */
display: block | inline | flex | none;
position: static | relative | absolute | fixed;`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Box model</h3>
      <CodeBlock
        lang="none"
        code={`┌─────────── margin ───────────┐
│  ┌──────── border ────────┐  │
│  │  ┌───── padding ─────┐ │  │
│  │  │     content       │ │  │
│  │  └───────────────────┘ │  │
│  └────────────────────────┘  │
└──────────────────────────────┘`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Specificity</h3>
      <p className="text-sm">
        <strong>Inline (1000) &gt; ID #x (100) &gt; Class .x / :hover (10) &gt; Element (1)</strong>
      </p>

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Bootstrap — include</h3>
      <CodeBlock
        lang="markup"
        code={`<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></` + `script>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Bootstrap grid (12-column)</h3>
      <CodeBlock
        lang="markup"
        code={`<div class="container">
    <div class="row">
        <div class="col-6">half</div>
        <div class="col-6">half</div>
    </div>
    <div class="row">
        <div class="col-md-4">⅓ on md+</div>
        <div class="col-md-4">⅓</div>
        <div class="col-md-4">⅓</div>
    </div>
</div>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Utility classes</h3>
      <div className="surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-[var(--color-border)]">
              <th className="p-3">Class</th>
              <th className="p-3">Effect</th>
            </tr>
          </thead>
          <tbody className="text-[var(--color-ink-2)]">
            {[
              ["m-3, p-5", "margin / padding (0–5)"],
              ["mt-2 mb-2 ms-2 me-2", "top / bottom / start / end"],
              ["text-center", "center text"],
              ["text-primary, text-danger", "colors"],
              ["bg-primary, bg-light, bg-dark", "backgrounds"],
              ["btn btn-primary", "button"],
              ["w-100 w-50", "width 100% / 50%"],
              ["d-flex justify-content-center align-items-center", "flex layout"],
              ["form-control", "styled input"],
              ["img-thumbnail, img-fluid", "bordered / responsive image"],
              ["card, card-body, card-title", "card"],
            ].map(([c, e], i) => (
              <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                <td className="p-3"><code className="text-xs">{c}</code></td>
                <td className="p-3">{e}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
