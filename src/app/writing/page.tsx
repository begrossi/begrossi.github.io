import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ArticleRow from "@/components/ArticleRow";
import { articles, type Category } from "@/data/articles";

export const metadata: Metadata = {
  title: "Writing",
  description: "Published articles on DREX, digital assets and cross-border settlement.",
};

const categories: Category[] = ["Digital Assets", "DREX", "AI", "Quantum", "Leadership"];

export default function Writing() {
  const groups = categories
    .map((category) => ({ category, items: articles.filter((a) => a.category === category) }))
    .filter(({ items }) => items.length);

  return (
    <>
      <PageHeader
        title="Articles on how digital money gets built"
        subtitle="Published pieces on the technologies changing financial infrastructure, limited to ideas that hold up in operation."
      />

      <div className="wrap space-y-16 pb-24 md:pb-32">
        {groups.map(({ category, items }) => (
          <section key={category}>
            <h2 className="mb-6 text-2xl font-medium leading-8">{category}</h2>
            <div className="border-t border-line">
              {items.map((article) => (
                <ArticleRow key={article.num} article={article} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
