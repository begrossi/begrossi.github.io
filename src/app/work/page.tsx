import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TextLink from "@/components/TextLink";

export const metadata: Metadata = {
  title: "Work",
  description: "Work themes: Digital Assets, AI, Quantum Computing, and Technology Leadership.",
};

const themes = [
  {
    tag: "Digital assets",
    title: "Tokenization and onchain finance",
    items: ["DREX, Brazil's CBDC", "Tokenization of Real-World Assets", "Trade Finance on Blockchain", "AMM for Tokenized Bonds", "Stablecoins in Regulated Markets", "Cross-chain Interoperability"],
    body: "Deploying tokenization inside a regulated institution is not a DeFi experiment. It requires architectural decisions that hold up under compliance scrutiny, custody frameworks that don't exist yet in most places, and a business case that survives a board presentation.",
    cta: { label: "See projects", href: "/projects" },
  },
  {
    tag: "AI",
    title: "Applied intelligence in financial services",
    items: ["AI Strategy for Regulated Institutions", "LLM Applications in Finance", "Model Risk Governance", "Agentic Workflows", "AI in Credit and Fraud", "Emerging Trends"],
    body: "Most AI initiatives inside financial institutions fail at governance, not technology. Building AI applications that survive regulatory scrutiny requires a different design discipline than building AI products for consumers.",
    cta: { label: "Read insights", href: "/insights" },
  },
  {
    tag: "Quantum computing",
    title: "Readiness before the threat arrives",
    items: ["Post-Quantum Cryptography Migration", "Harvest Now Decrypt Later Risks", "NIST PQC Standards", "Quantum Threat Modeling", "Cryptographic Inventory", "Research Initiatives"],
    body: "The quantum threat to financial infrastructure is not theoretical and not distant. Adversaries are harvesting encrypted data today. The migration window is shorter than most CISOs assume.",
    cta: { label: "See research", href: "/research" },
  },
  {
    tag: "Technology leadership",
    title: "Building innovation at institutional scale",
    items: ["Innovation Function Design", "Emerging Technology Adoption", "Platform Engineering", "Developer Experience", "Team Architecture", "Governance and Risk"],
    body: "Innovation inside a large regulated institution is a different discipline than startups. The constraint is not capital or talent, it's the organizational immune system. Knowing how to navigate that is the rarest skill.",
    cta: { label: "Speaking topics", href: "/speaking" },
  },
];

export default function Work() {
  return (
    <>
      <PageHeader
        title="Four areas, all on the infrastructure layer of finance"
        subtitle="The systems everything else in a bank depends on: how assets settle, how models are governed, how data stays secret and how teams ship."
      />

      <div className="wrap pb-24 md:pb-32">
        {themes.map(({ tag, title, items, body, cta }) => (
          <section key={tag} className="grid gap-x-16 gap-y-8 border-t border-line py-12 md:grid-cols-2 md:py-16">
            <div>
              <div className="text-sm leading-5 text-fg-3">{tag}</div>
              <h2 className="mt-2 text-2xl font-medium leading-8 text-balance">{title}</h2>
              <p className="mt-4 mb-6 max-w-[56ch] leading-7 text-fg-2">{body}</p>
              <TextLink href={cta.href}>{cta.label}</TextLink>
            </div>
            <ul>
              {items.map((item) => (
                <li key={item} className="border-b border-line py-3 leading-6 first:pt-0">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
