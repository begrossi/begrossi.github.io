import type { Article } from "@/data/articles";
import { formatDate } from "@/data/date";
import RecordRow from "./RecordRow";

export default function ArticleRow({ article }: { article: Article }) {
  return (
    <RecordRow
      href={article.url}
      date={formatDate(article.date)}
      title={article.title}
      detail={article.summary}
      meta={article.venue}
    />
  );
}
