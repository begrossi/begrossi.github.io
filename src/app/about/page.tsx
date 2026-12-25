import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { linkedIn } from "@/data/nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "25+ years in technology, from a BBS at age 13 to leading Emerging Technologies at Inter.",
};

const chapters = [
  {
    tag: "Early builder",
    title: "A BBS at 13. Startups before startups had a name",
    body: "Before the internet was mainstream, I was already connecting people through technology. At 13, I built my first Bulletin Board System, a small node in a world that was just beginning to go online. That curiosity never stopped. Over the years I ventured into several startups, each one teaching me something different about resilience, creativity, and the gap between what technology promises and what it actually delivers.",
  },
  {
    tag: "Engineer",
    title: "Software engineering at the foundation",
    body: "More than two decades designing and leading technical teams at scale. Distributed systems, platform architecture, DevOps, developer experience: I've built production infrastructure inside large institutions and learned what it takes to ship systems that don't fail. The discipline from those years is what makes the frontier work credible.",
  },
  {
    tag: "Innovator",
    title: "Blockchain, AI and the frontier",
    body: "Blockchain captured my attention with its potential to redesign industries through decentralization and programmability. Artificial Intelligence arrived as a second wave. These two forces pulled me toward a specialization that wasn't yet called emerging technology: exploring what these tools could actually do inside regulated, high-stakes environments where the cost of being wrong is real.",
  },
  {
    tag: "Leadership at Inter",
    title: "DREX, quantum, CBDCs and a team of builders",
    body: "Joining Inter as Head of Emerging Technologies marked the convergence of everything that came before. Leading teams working on DREX, Brazil's Digital Real initiative, and exploring Quantum Computing alongside blockchain, CBDCs, and AI. Work that requires not just technical depth but strategic vision: aligning what's possible with what the institution can actually ship.",
  },
  {
    tag: "Academia",
    title: "UFMG, UFOP and cinema",
    body: "MSc in Computer Science from UFMG. Graduate in Computer Science from UFOP. And, perhaps the least expected line on a technology executive's résumé, a graduate degree in Cinema and Audiovisual from UNA. The combination is not accidental. Interdisciplinary thinking is a structural advantage. Analytical rigor and creative framing are not opposites.",
  },
];

const credentials = [
  { label: "Current role", value: "Head of Emerging Technologies, Inter & Co." },
  { label: "MSc", value: "Computer Science, UFMG" },
  { label: "Graduate", value: "Computer Science, UFOP" },
  { label: "Graduate", value: "Cinema and Audiovisual, UNA" },
  { label: "Experience", value: "25+ years in technology" },
  { label: "Focus", value: "Digital assets, CBDCs, AI, quantum computing" },
  { label: "Location", value: "Belo Horizonte, MG, Brazil" },
  { label: "Contact", value: "linkedin.com/in/bruno-grossi" },
];

export default function About() {
  return (
    <>
      <PageHeader
        title="From a BBS at 13 to emerging technologies at Inter"
        subtitle="25 years in technology, through startups, engineering, a cinema degree and one of Brazil's largest financial institutions. The path was not linear, and that is the point."
      />

      <div className="wrap pb-24 md:pb-32">
        <div className="border-t border-line">
          {chapters.map(({ tag, title, body }) => (
            <section key={tag} className="grid gap-x-8 gap-y-3 border-b border-line py-10 md:grid-cols-[240px_1fr]">
              <div className="text-sm leading-7 text-fg-3">{tag}</div>
              <div>
                <h2 className="text-xl font-medium leading-7">{title}</h2>
                <p className="mt-3 max-w-[64ch] leading-7 text-fg-2">{body}</p>
              </div>
            </section>
          ))}
        </div>

        <p className="my-20 max-w-[36ch] text-2xl leading-9 text-balance sm:text-3xl sm:leading-10">
          My mission is helping financial institutions navigate the technologies that will define the next decade, as a
          builder and not just a strategist.
        </p>

        <h2 className="mb-6 text-2xl font-medium leading-8">Credentials</h2>
        <dl className="border-t border-line">
          {credentials.map(({ label, value }) => (
            <div key={value} className="grid grid-cols-[112px_1fr] gap-x-8 border-b border-line py-3 md:grid-cols-[240px_1fr]">
              <dt className="text-sm leading-6 text-fg-3">{label}</dt>
              <dd className="leading-6">
                {label === "Contact" ? (
                  <a
                    href={linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words text-accent underline-offset-4 hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
