export type Publication = {
  title: string;
  venue: string;
  date: string;
  url: string;
  abstract: string;
  category: string;
};

// Only work with a public link belongs here.
export const publications: Publication[] = [
  {
    title: "Inter Science",
    venue: "Inter",
    date: "2026",
    url: "https://blog.inter.co/inter-science-como-o-inter-transforma-pesquisa-aplicada-em-inovacao-para-milhoes-de-clientes/",
    abstract:
      "Inter's applied research hub for AI, blockchain and quantum computing, which I head. It works with UFMG, Oxford Quantum Circuits and AWS.",
    category: "Research hub",
  },
  {
    title: "Inter and UFMG quantum computing partnership",
    venue: "UFMG Computer Science Department",
    date: "2025",
    url: "https://dcc.ufmg.br/inter-e-dcc-ufmg-anunciam-parceria-para-impulsionar-inovacao-com-projetos-de-computacao-quantica",
    abstract:
      "Inter funds undergraduate, master's and PhD scholarships in quantum computing for finance: risk models, fraud detection, quantum machine learning and market simulation.",
    category: "Partnership",
  },
  {
    title:
      "Applying Post-Quantum Cryptography Algorithms to a DLT-Based CBDC Infrastructure: Comparative and Feasibility Analysis",
    venue: "IACR ePrint 2024/1206",
    date: "2024",
    url: "https://eprint.iacr.org/2024/1206",
    abstract:
      "Ten-author preprint on whether post-quantum algorithms can secure a ledger-based central bank digital currency, with DREX as a reference case.",
    category: "Preprint",
  },
];
