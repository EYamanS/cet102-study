import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";
import { COUNTRY_CODE } from "@/lib/data";

export const metadata = { title: "Country Project · CET 102 Study" };

export default function CountryPage() {
  return (
    <>
      <PageHeader
        icon="🌍"
        title="Country Info Project (UlkeBilgiSistemi)"
        subtitle="Your own REST API project. Memorize the patterns: template-literal URLs, nested property access, array indexing, .src for images, .innerHTML for text."
        bookmarkId="country"
      />

      <CodeBlock code={COUNTRY_CODE} lang="javascript" />

      <h3 className="text-lg font-semibold text-[var(--color-info)] mt-6 mb-2">Patterns to spot</h3>
      <ul className="space-y-1.5 text-sm text-[var(--color-ink-2)] list-disc list-inside">
        <li>URL built with a template literal: <code>{"`https://...alpha/${var}?fields=...`"}</code></li>
        <li>Nested property: <code>data.name.common</code></li>
        <li>Array indexing for first element: <code>data.capital[0]</code></li>
        <li><code>.src</code> for setting image source vs <code>.innerHTML</code> for setting text/HTML</li>
        <li><code>.toLocaleString(&quot;tr-TR&quot;)</code> for Turkish-formatted numbers</li>
      </ul>
    </>
  );
}
