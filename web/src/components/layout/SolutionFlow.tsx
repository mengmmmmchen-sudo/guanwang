import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface SolutionFlowStep {
  label: string;
  product?: string;
  body: string;
}

interface SolutionFlowProps {
  title: string;
  subtitle?: string;
  steps: SolutionFlowStep[];
}

function FlowConnector() {
  return (
    <div
      aria-hidden
      className="relative flex w-10 shrink-0 items-center justify-center self-center py-8"
    >
      <span className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-yuri-border/20 via-yuri-accent/40 to-yuri-border/20" />
      <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-yuri-accent/30 bg-yuri-surface-elevated shadow-[var(--yuri-shadow-sm)] ring-[3px] ring-yuri-surface-muted">
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          className="text-yuri-accent"
        >
          <path
            d="M3.5 1.75 7.25 5 3.5 8.25"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}

function SolutionFlowStepCard({
  step,
  index,
}: {
  step: SolutionFlowStep;
  index: number;
}) {
  return (
    <Reveal delay={index * 70} variant="up" fill>
      <article className="interactive-card flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)] md:p-7">
        <span
          aria-hidden
          className="text-xs font-medium tabular-nums tracking-wider text-yuri-text-subtle"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-yuri-accent">
          {step.label}
        </p>
        {step.product ? (
          <p className="mt-1 font-serif text-lg text-yuri-text">{step.product}</p>
        ) : (
          <span aria-hidden className="mt-1 block h-[1.75rem]" />
        )}
        <p className="mt-4 flex-1 text-sm leading-relaxed text-yuri-text-secondary">
          {step.body}
        </p>
      </article>
    </Reveal>
  );
}

export function SolutionFlow({ title, subtitle, steps }: SolutionFlowProps) {
  return (
    <section className="border-t border-yuri-border bg-yuri-surface-muted py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="up">
          <SectionHeading subtitle={subtitle}>{title}</SectionHeading>
        </Reveal>

        <ol className="mt-12 grid items-stretch gap-5 md:grid-cols-2 lg:hidden">
          {steps.map((step, index) => (
            <li key={step.label} className="h-full">
              <SolutionFlowStepCard step={step} index={index} />
            </li>
          ))}
        </ol>

        <div className="mt-12 hidden items-stretch lg:flex">
          {steps.map((step, index) => (
            <div key={step.label} className="contents">
              <div className="min-w-0 flex-1">
                <SolutionFlowStepCard step={step} index={index} />
              </div>
              {index < steps.length - 1 && <FlowConnector />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
