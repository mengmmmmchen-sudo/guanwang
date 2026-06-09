import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const { trust } = sections;

export function Trust() {
  return (
    <section id="trust" className="border-t border-yuri-border bg-yuri-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading subtitle={trust.intro.plain}>{trust.heading.plain}</SectionHeading>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {trust.pillars.map((pillar) => (
            <article key={pillar.id}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yuri-border text-yuri-text">
                <FeatureIcon
                  name={pillar.icon as "lock" | "shield" | "layers"}
                  className="h-5 w-5"
                />
              </div>
              <h3 className="mt-6 font-serif text-xl text-yuri-text">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted">{pillar.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
