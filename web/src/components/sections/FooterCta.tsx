import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FooterCta({ locale }: { locale: Locale }) {
  const { footerCta } = getSections(locale);

  return (
    <section id="contact" className="border-t border-yuri-border bg-yuri-surface py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between lg:px-10">
        <Reveal variant="scale" className="max-w-xl">
          <h2 className="font-serif text-3xl leading-tight text-yuri-text md:text-4xl">
            {footerCta.title.lines?.[0]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted md:text-base">
            {footerCta.subtitle.plain}
          </p>
        </Reveal>

        <Reveal delay={150} variant="scale" className="flex shrink-0 flex-col items-start gap-2 md:items-end">
          <Button href={localizeHref(footerCta.cta.href, locale)} variant="accent" className="!px-8 !py-3.5">
            {footerCta.cta.label}
          </Button>
          {footerCta.note && (
            <p className="text-xs text-yuri-text-muted">{footerCta.note}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
