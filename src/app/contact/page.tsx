import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { linkedIn } from "@/data/nav";

export const metadata: Metadata = {
  title: "Contact",
  description: "Speaking requests, advisory, media inquiries and partnerships.",
};

const inquiries = [
  {
    type: "Speaking",
    desc: "Keynotes, panels, executive briefings, regulatory forums and corporate events. Available internationally.",
  },
  {
    type: "Advisory",
    desc: "Board and technical advisory for fintechs and financial institutions working on digital assets, AI or quantum computing.",
  },
  {
    type: "Media",
    desc: "Comments, features, podcast appearances and expert quotes for publications covering financial technology.",
  },
  {
    type: "Partnerships",
    desc: "Research collaboration, institutional partnerships and joint initiatives in emerging financial technology.",
  },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Message me on LinkedIn"
        subtitle="Include a short description of the opportunity and your timeline."
      />

      <div className="wrap pb-24 md:pb-32">
        <a
          href={linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-fg px-5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
        >
          Open LinkedIn
          <Icon name="arrow-up-right" />
        </a>

        <dl className="mt-16 border-t border-line">
          {inquiries.map(({ type, desc }) => (
            <div key={type} className="grid gap-x-8 gap-y-1 border-b border-line py-6 md:grid-cols-[240px_1fr]">
              <dt className="font-medium leading-7">{type}</dt>
              <dd className="max-w-[60ch] leading-7 text-fg-2">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
