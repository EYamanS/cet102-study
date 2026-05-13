import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = { title: "REST + fetch · CET 102 Study" };

export default function FetchPage() {
  return (
    <>
      <PageHeader
        icon="🌐"
        title="REST + fetch()"
        bookmarkId="fetch"
        subtitle="HTTP methods, fetch GET/POST patterns. Memorize the two-.then() chain."
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-4 mb-2">HTTP methods</h3>
      <div className="surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-[var(--color-border)]">
              <th className="p-3">Method</th>
              <th className="p-3">Purpose</th>
            </tr>
          </thead>
          <tbody className="text-[var(--color-ink-2)]">
            <tr className="border-b border-[var(--color-border)]"><td className="p-3"><code>GET</code></td><td className="p-3">Read data (no body)</td></tr>
            <tr className="border-b border-[var(--color-border)]"><td className="p-3"><code>POST</code></td><td className="p-3">Create new data (with body)</td></tr>
            <tr className="border-b border-[var(--color-border)]"><td className="p-3"><code>PUT</code></td><td className="p-3">Update / replace</td></tr>
            <tr><td className="p-3"><code>DELETE</code></td><td className="p-3">Remove</td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">fetch — GET</h3>
      <CodeBlock
        lang="javascript"
        code={`fetch("https://api.example.com/data")
    .then(res => res.json())
    .then(data => {
        console.log(data);
    })
    .catch(err => console.log("Error:", err));`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">fetch — POST</h3>
      <CodeBlock
        lang="javascript"
        code={`fetch("https://api.example.com/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Ali", age: 25 })
})
    .then(res => res.json())
    .then(data => alert("Saved!"));`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Line-by-line meaning</h3>
      <ul className="space-y-1.5 text-sm text-[var(--color-ink-2)] list-disc list-inside">
        <li><code>fetch(url)</code> — make the HTTP request</li>
        <li><code>.then(res =&gt; res.json())</code> — parse response body as JSON</li>
        <li><code>.then(data =&gt; &#123;...&#125;)</code> — use the actual data object</li>
        <li><code>JSON.stringify(obj)</code> — convert JS object to a string for the server</li>
        <li><code>headers: &#123;&quot;Content-Type&quot;:&quot;application/json&quot;&#125;</code> — tells server body is JSON</li>
      </ul>

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Status codes</h3>
      <p className="text-sm text-[var(--color-ink-2)]">
        <code>200</code> OK · <code>201</code> Created · <code>400</code> Bad request · <code>404</code> Not found · <code>500</code> Server error
      </p>
    </>
  );
}
