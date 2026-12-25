import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TextLink from "@/components/TextLink";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects in digital assets, tokenization and post-quantum security inside a regulated bank.",
};

export default function Projects() {
  return (
    <>
      <PageHeader
        title="Three projects, from problem to outcome"
        subtitle="Selected work inside a regulated institution. Each one had to get through technology, compliance and organizational inertia at the same time."
      />

      <div className="wrap pb-24 md:pb-32">
        {projects.map((project) => (
          <section key={project.title} className="border-t border-line py-12 md:py-16">
            <h2 className="text-2xl font-medium leading-8">{project.title}</h2>
            <p className="mt-1 text-sm leading-5 text-fg-3">{project.category}</p>

            {/* The settlement line: open at the problem, settled at the outcome */}
            <div className="relative mt-10 grid gap-8 md:grid-cols-3 md:pt-8">
              <div aria-hidden="true" className="absolute top-0 left-0 hidden w-2/3 items-center pr-1 md:flex">
                <span className="h-2 w-2 shrink-0 rounded-full border border-accent" />
                <span className="h-px flex-1 bg-accent" />
                <span className="-mr-3 h-2 w-2 shrink-0 rounded-full bg-accent" />
              </div>
              {[
                { label: "Problem", text: project.challenge },
                { label: "Approach", text: project.solution },
                { label: "Outcome", text: project.impact },
              ].map(({ label, text }) => (
                <div key={label}>
                  <h3 className="text-sm font-medium leading-5">{label}</h3>
                  <p className="mt-2 leading-7 text-fg-2">{text}</p>
                </div>
              ))}
            </div>

            {project.source && (
              <div className="mt-8">
                <TextLink href={project.source.href}>{project.source.label}</TextLink>
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
