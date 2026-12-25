import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RecordRow from "@/components/RecordRow";
import TextLink from "@/components/TextLink";
import { formatDate } from "@/data/date";
import { mediaItems } from "@/data/media";

export const metadata: Metadata = {
  title: "Media",
  description: "Press coverage, interviews, podcasts and video appearances.",
};

const years = [...new Set(mediaItems.map((item) => item.date.slice(0, 4)))].sort().reverse();

export default function Media() {
  return (
    <>
      <PageHeader
        title="Press, podcasts and video"
        subtitle={`${mediaItems.length} pieces since ${years[years.length - 1]}, mostly on DREX, tokenization and quantum computing at Inter.`}
      />

      <div className="wrap space-y-16 pb-24 md:pb-32">
        {years.map((year) => (
          <section key={year}>
            <h2 className="mb-6 text-2xl font-medium leading-8 tabular-nums">{year}</h2>
            <div className="border-t border-line">
              {mediaItems
                .filter((item) => item.date.startsWith(year))
                .map((item) => (
                  <RecordRow
                    key={item.url}
                    href={item.url}
                    date={formatDate(item.date)}
                    title={item.publication}
                    detail={item.topic}
                    meta={item.type}
                  />
                ))}
            </div>
          </section>
        ))}
        <TextLink href="/contact">Media inquiries</TextLink>
      </div>
    </>
  );
}
