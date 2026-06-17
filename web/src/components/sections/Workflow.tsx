import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";

const { workflow } = sections;

export function Workflow() {
  return (
    <section id="how-it-works" className="border-t border-yuri-border bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="blur">
          <SectionHeading subtitle={workflow.intro.plain}>
            {workflow.heading.plain}
          </SectionHeading>
        </Reveal>

        <ol className="workflow-steps mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {workflow.steps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={index * 80} variant="up" className="h-full">
                <article className="workflow-step-card group relative h-full cursor-default rounded-2xl border border-yuri-border/60 bg-yuri-surface-elevated/60 p-6 transition-all duration-300 md:p-7">
                  <span
                    className="absolute left-6 top-6 text-xs font-medium tabular-nums tracking-wider text-yuri-text-subtle transition-colors duration-300 group-hover:text-yuri-accent"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-yuri-border bg-yuri-surface-elevated text-yuri-text transition-all duration-300 group-hover:scale-105 group-hover:border-yuri-accent group-hover:text-yuri-accent group-hover:shadow-[0_0_20px_rgba(184,146,90,0.2)]">
                    <FeatureIcon
                      name={step.icon as "eye" | "target" | "plane" | "database"}
                      className="h-6 w-6"
                    />
                  </div>

                  <p className="mt-6 text-center text-xs font-medium uppercase tracking-[0.16em] text-yuri-text-muted transition-colors duration-300 group-hover:text-yuri-accent">
                    {step.phase}
                  </p>
                  <h3 className="mt-1 text-center font-serif text-xl text-yuri-text-secondary transition-colors duration-300 group-hover:text-yuri-text">
                    {step.product}
                  </h3>
                  <p className="mt-3 text-center text-sm leading-relaxed text-yuri-text-muted">
                    {step.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
