import Link from "next/link";
import ArticleRow from "@/components/ArticleRow";
import SettlementFigure from "@/components/SettlementFigure";
import TextLink from "@/components/TextLink";
import { articles } from "@/data/articles";
import { events } from "@/data/events";
import { mediaItems } from "@/data/media";

const consortium = ["Banco Inter", "Chainlink", "Microsoft", "7COMm"];

const firstEventYear = events[events.length - 1].date.slice(0, 4);

const snapshot = [
  { figure: "25+", label: "Years in technology", href: "/about" },
  { figure: String(mediaItems.length), label: "Press pieces, podcasts and videos", href: "/media" },
  { figure: String(events.length), label: `Conference talks since ${firstEventYear}`, href: "/speaking" },
  { figure: "MSc", label: "Computer Science, UFMG", href: "/about" },
];

export default function Home() {
  const featured = articles.filter((a) => a.featured);

  return (
    <>
      <section className="wrap pt-12 pb-16 md:pt-20 md:pb-20">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_360px] lg:gap-16">
          <h1 className="max-w-[16ch] text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
            I build digital money infrastructure inside a regulated bank
          </h1>
          <div>
            <p className="text-lg leading-7 text-fg-2">
              Head of Emerging Technologies at Inter &amp; Co. in Brazil, working on digital assets, CBDCs, AI and
              quantum computing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/speaking"
                className="inline-flex h-11 items-center rounded-lg bg-fg px-5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
              >
                Book a talk
              </Link>
              <Link
                href="/work"
                className="inline-flex h-11 items-center rounded-lg border border-line px-5 text-sm font-medium transition-colors hover:bg-raised"
              >
                See my work
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <SettlementFigure />
        </div>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-sm">
          <span className="text-fg-3">DREX pilot consortium</span>
          {consortium.map((name) => (
            <span key={name} className="font-medium text-fg-2">
              {name}
            </span>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-10 lg:grid-cols-4">
          {snapshot.map(({ figure, label, href }) => (
            <Link key={label} href={href} className="group">
              <div className="text-[32px] font-medium leading-none tabular-nums transition-colors group-hover:text-accent">
                {figure}
              </div>
              <div className="mt-3 text-sm leading-5 text-fg-2">{label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-20 md:py-24">
        <div className="mb-6 flex items-baseline justify-between gap-6">
          <h2 className="text-2xl font-medium leading-8">Writing</h2>
          <TextLink href="/writing">All articles</TextLink>
        </div>
        <div className="border-t border-line">
          {featured.map((article) => (
            <ArticleRow key={article.num} article={article} />
          ))}
        </div>
      </section>

      <section className="wrap pb-24 md:pb-32">
        <p className="max-w-[32ch] text-2xl leading-9 text-balance sm:text-3xl sm:leading-10">
          I help financial institutions navigate the technologies that will define the next decade, as a builder and not
          just a strategist.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          <TextLink href="/about">About</TextLink>
          <TextLink href="/projects">Projects</TextLink>
          <TextLink href="/research">Research</TextLink>
          <TextLink href="/contact">Get in touch</TextLink>
        </div>
      </section>
    </>
  );
}
