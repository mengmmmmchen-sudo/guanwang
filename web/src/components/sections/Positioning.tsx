import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const { positioning } = sections;

export function Positioning() {
  return (
    <section id="what-is-yuri" className="bg-yuri-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading subtitle={positioning.intro.plain}>
          {positioning.heading.plain}
        </SectionHeading>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {positioning.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-yuri-border text-yuri-text">
                <FeatureIcon
                  name={pillar.icon as "eye" | "target" | "users"}
                  className="h-5 w-5"
                />
              </div>
              <h3 className="mt-6 font-serif text-2xl text-yuri-text">{pillar.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
