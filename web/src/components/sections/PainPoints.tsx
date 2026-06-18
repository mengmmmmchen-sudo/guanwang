import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PainPoints({ locale }: { locale: Locale }) {
  const { painPoints } = getSections(locale);

  return (
    <section id="pain-points" className="bg-yuri-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          subtitle={
            <span className="block space-y-1">
              {painPoints.intro.lines?.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          }
        >
          {painPoints.heading.plain}
        </SectionHeading>

        <div className="mt-16 grid items-stretch gap-10 sm:grid-cols-2 sm:grid-rows-2 xl:grid-cols-4 xl:grid-rows-1 xl:gap-6">
          {painPoints.cards.map((card, index) => (
            <article
              key={card.id}
              className="flex h-full min-h-0 flex-col border-t border-yuri-border pt-8 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-6 xl:first:border-l-0 xl:first:pl-0"
            >
              <span className="shrink-0 font-serif text-4xl leading-none text-yuri-ink/20">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 shrink-0 font-serif text-xl leading-snug text-yuri-ink">
                {card.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-[1.75] text-yuri-muted">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
