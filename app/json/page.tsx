import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = { title: "JSON · CET 102 Study" };

export default function JsonPage() {
  return (
    <>
      <PageHeader icon="{ }" title="JSON" bookmarkId="json" />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-4 mb-2">Strict rules (every fill-in-blank uses these)</h3>
      <ol className="list-decimal list-inside space-y-1.5 text-[var(--color-ink-2)]">
        <li>Keys are <strong>double-quoted strings</strong>: <code>&quot;name&quot;</code></li>
        <li>Strings use <strong>double quotes</strong>: <code>&quot;Ali&quot;</code></li>
        <li>Values: string, number, boolean, null, array, object</li>
        <li><strong>No trailing commas</strong></li>
        <li><strong>No comments</strong></li>
      </ol>

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Valid JSON</h3>
      <CodeBlock
        lang="json"
        code={`{
    "name": "Ali",
    "age": 25,
    "isStudent": true,
    "grades": [85, 92, 78],
    "address": {
        "city": "Istanbul",
        "zip": "34000"
    }
}`}
      />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">JSON ↔ JS object</h3>
      <CodeBlock
        lang="javascript"
        code={`// Object → JSON string  (for sending to server)
let obj = {name: "Ali", age: 25};
let jsonStr = JSON.stringify(obj);
//  → '{"name":"Ali","age":25}'

// JSON string → object  (after receiving)
let str = '{"name":"Ali","age":25}';
let obj2 = JSON.parse(str);
obj2.name;   // "Ali"`}
      />
    </>
  );
}
