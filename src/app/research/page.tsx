import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RecordRow from "@/components/RecordRow";
import { publications } from "@/data/publications";

export const metadata: Metadata = {
  title: "Research",
  description: "Post-quantum cryptography for CBDCs, quantum computing with UFMG, and applied research at Inter Science.",
};

export default function Research() {
  return (
    <>
      <PageHeader
        title="Post-quantum security and quantum computing for finance"
        subtitle="Published work and the research programs behind it. Every entry links to its source."
      />

      <div className="wrap pb-24 md:pb-32">
        <div className="border-t border-line">
          {publications.map((pub) => (
            <RecordRow
              key={pub.url}
              href={pub.url}
              date={pub.date}
              title={pub.title}
              detail={pub.abstract}
              meta={`${pub.category}, ${pub.venue}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
