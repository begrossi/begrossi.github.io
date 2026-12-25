import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import EventRow from "@/components/EventRow";
import { speakingTopics } from "@/data/speaking";
import { events } from "@/data/events";

export const metadata: Metadata = {
  title: "Speaking",
  description: "Talks on digital assets, CBDCs, AI and quantum computing for boards, regulators and technology teams.",
};

export default function Speaking() {
  return (
    <>
      <PageHeader
        title="Talks for boards, regulators and technology teams"
        subtitle="Available for keynotes, panels and executive briefings on digital assets, CBDCs, AI, quantum computing and technology leadership in regulated organizations."
      />

      <div className="wrap pb-24 md:pb-32">
        <section>
          <h2 className="mb-6 text-2xl font-medium leading-8">Topics</h2>
          <div className="grid gap-x-16 md:grid-cols-2">
            {speakingTopics.map(({ title, description, audience }) => (
              <div key={title} className="border-t border-line pt-6 pb-10">
                <h3 className="text-lg font-medium leading-7">{title}</h3>
                <p className="mt-2 leading-7 text-fg-2">{description}</p>
                <p className="mt-3 text-sm leading-5 text-fg-3">For {audience}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-medium leading-8">Past events</h2>
          <div className="border-t border-line">
            {events.map((event) => (
              <EventRow key={event.num} event={event} />
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-raised p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-xl font-medium leading-7">Book a talk</h2>
            <p className="mt-2 max-w-[56ch] leading-7 text-fg-2">
              Talks can be adapted for technical or non-technical audiences.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center rounded-lg bg-fg px-5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
          >
            Get in touch
          </Link>
        </section>
      </div>
    </>
  );
}
