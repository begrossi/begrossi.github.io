export type Project = {
  title: string;
  category: string;
  challenge: string;
  solution: string;
  impact: string;
  source?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "DREX trade finance",
    category: "Digital assets, CBDC",
    challenge:
      "In cross-border trade, the payment and the title to the goods move on separate systems, in different countries, with manual reconciliation between them.",
    solution:
      "A trade finance platform for phase 2 of Brazil's DREX pilot, led by Banco Inter with Chainlink, Microsoft and 7COMm. Smart contracts hold the funds and release them as the electronic bill of lading transfers.",
    impact:
      "The first cross-border, cross-chain trade experiment between the Central Bank of Brazil and the Hong Kong Monetary Authority, completed as a simulated trade in October 2025.",
    source: {
      label: "Read how it worked",
      href: "https://blog.inter.co/banco-inter-chainlink-first-cross-border-cross-chain-trade-experiment-between-bcb-and-hkma",
    },
  },
  {
    title: "Tokenized receivables platform",
    category: "Digital assets, DREX pilot",
    challenge:
      "SME receivables lacked liquidity and secondary market access. Traditional securitization was too slow and costly for smaller ticket sizes.",
    solution:
      "Built a tokenized receivables platform, as part of the DREX pilot, that converts trade receivables into on-chain assets with embedded compliance logic. Integrated with an AMM designed for fixed-income instruments to enable secondary market liquidity.",
    impact:
      "Enabled fractional ownership of receivables. Created new funding channels for SMEs. Generated yield-bearing on-chain assets accessible to institutional investors in a regulated framework.",
  },
  {
    title: "Post-quantum readiness",
    category: "Quantum, security",
    challenge:
      "PKI, TLS and digital signatures rely on algorithms a large quantum computer could break. Data harvested today can be decrypted later.",
    solution:
      "Research into post-quantum algorithms for ledger-based CBDC infrastructure such as DREX, and a partnership with UFMG that funds quantum computing scholarships.",
    impact:
      "A comparative and feasibility analysis, published in 2024 as an IACR preprint by ten authors including me.",
    source: { label: "Read the preprint", href: "https://eprint.iacr.org/2024/1206" },
  },
];
