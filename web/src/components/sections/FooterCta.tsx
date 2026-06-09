import { sections } from "@/lib/copy";
import { Button } from "@/components/ui/Button";

const { footerCta } = sections;

export function FooterCta() {
  return (
    <section id="contact" className="bg-yuri-tan py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl leading-tight text-yuri-text md:text-4xl">
            {footerCta.title.lines?.[0]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted md:text-base">
            {footerCta.subtitle.plain}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <Button href={footerCta.cta.href} variant="accent" className="!px-8 !py-3.5">
            {footerCta.cta.label}
          </Button>
          {footerCta.note && (
            <p className="text-xs text-yuri-text-muted">{footerCta.note}</p>
          )}
        </div>
      </div>
    </section>
  );
}
