import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = { title: "HTML Cheatsheet · CET 102 Study" };

export default function HtmlPage() {
  return (
    <>
      <PageHeader icon="🟧" title="HTML Cheatsheet" bookmarkId="html" />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-4 mb-2">Document skeleton — memorize</h3>
      <CodeBlock
        lang="markup"
        code={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- content -->
    <script src="code.js"></` + `script>
</body>
</html>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Tags you must know</h3>
      <div className="surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-[var(--color-border)]">
              <th className="p-3 font-semibold">Tag</th>
              <th className="p-3 font-semibold">Purpose</th>
            </tr>
          </thead>
          <tbody className="text-[var(--color-ink-2)]">
            {[
              ["<h1>…<h6>", "Headings (h1 biggest)"],
              ['<a href="url" target="_blank">', 'Link (_blank = new tab)'],
              ['<img src="" alt="">', "Image (self-closing)"],
              ["<ul>/<ol> + <li>", "Lists"],
              ["<div> / <span>", "Block / inline container"],
              ["<br> / <hr>", "Line break / horizontal rule"],
              ["<strong> / <em>", "Bold / italic emphasis"],
              ["<header><nav><main><section><article><footer>", "Semantic structure"],
            ].map(([t, p], i) => (
              <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                <td className="p-3"><code className="text-xs">{t}</code></td>
                <td className="p-3">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Forms</h3>
      <CodeBlock
        lang="markup"
        code={`<form action="submit.js" method="POST">
    <input type="text"     name="name"  placeholder="Your name" required>
    <input type="password" name="pwd">
    <input type="email"    name="email">
    <input type="date"     name="dob">
    <input type="radio"    name="gender" value="m"> Male
    <input type="checkbox" name="terms" required> Accept terms
    <textarea name="msg" rows="4"></textarea>
    <select name="city">
        <option value="ist">Istanbul</option>
    </select>
    <input type="submit" value="Send">
    <input type="reset">
</form>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Table</h3>
      <CodeBlock
        lang="markup"
        code={`<table>
    <thead>
        <tr><th>Name</th><th>Grade</th></tr>
    </thead>
    <tbody>
        <tr><td>Ali</td><td>85</td></tr>
    </tbody>
</table>`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Common attributes</h3>
      <p className="text-sm text-[var(--color-ink-2)]">
        <code>id</code>, <code>class</code>, <code>style</code>, <code>href</code>, <code>src</code>, <code>alt</code>, <code>type</code>, <code>name</code>, <code>value</code>, <code>placeholder</code>, <code>required</code>, <code>target</code>, <code>action</code>, <code>method</code>
      </p>
    </>
  );
}
