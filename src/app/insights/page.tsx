import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { formatDate } from "@/data/date";
import { insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Short positions on DREX, CBDCs, stablecoins, tokenization, AI and quantum computing.",
};

export default function Insights() {
  return (
    <>
      <PageHeader
        title="Short positions on digital money, AI and quantum"
        subtitle="One argument per entry, on the technologies changing financial infrastructure."
      />

      <div className="wrap pb-24 md:pb-32">
        <nav aria-label="Topics" className="mb-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {insights.map(({ category }) => (
            <a key={category} href={`#${category}`} className="text-accent underline-offset-4 hover:underline">
              {category}
            </a>
          ))}
        </nav>

        <div className="border-t border-line">
          {insights.map(({ category, date, title, body }) => (
            <article
              key={title}
              id={category}
              className="grid gap-x-8 gap-y-3 border-b border-line py-10 md:grid-cols-[240px_1fr]"
            >
              <div className="flex gap-4 md:block">
                <div className="text-sm leading-7 text-fg-2">{category}</div>
                <div className="font-mono text-xs leading-7 text-fg-3 md:leading-5">{formatDate(date)}</div>
              </div>
              <div>
                <h2 className="max-w-[44ch] text-xl font-medium leading-7 text-balance">{title}</h2>
                <p className="mt-3 max-w-[64ch] leading-7 text-fg-2">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
