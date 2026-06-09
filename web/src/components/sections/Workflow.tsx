import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const { workflow } = sections;

export function Workflow() {
  return (
    <section id="how-it-works" className="bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading subtitle={workflow.intro.plain}>
          {workflow.heading.plain}
        </SectionHeading>

        <div className="mt-14 grid gap-8 lg:grid-cols-4">
          {workflow.steps.map((step, index) => (
            <div key={step.id} className="relative">
              {index < workflow.steps.length - 1 && (
                <span
                  className="pointer-events-none absolute right-0 top-8 hidden translate-x-1/2 text-yuri-text-subtle lg:block"
                  aria-hidden
                >
                  →
                </span>
              )}
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-yuri-border bg-yuri-surface-elevated text-yuri-text shadow-[var(--yuri-shadow-sm)]">
                <FeatureIcon
                  name={
                    step.icon as "eye" | "target" | "plane" | "database"
                  }
                  className="h-6 w-6"
                />
              </div>
              <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-yuri-text-muted">
                {step.phase}
              </p>
              <h3 className="mt-1 font-serif text-xl text-yuri-text">{step.product}</h3>
              <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
