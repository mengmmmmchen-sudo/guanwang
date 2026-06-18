"use client";

import { getSections } from "@/lib/copy";
import { localizeHref } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { Button } from "@/components/ui/Button";
import { HeroVisualArea } from "@/components/hero/HeroVisualArea";
import { CursorSpotlight } from "@/components/hero/CursorSpotlight";

export function Hero() {
  const locale = useLocale();
  const { hero } = getSections(locale);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#000000] text-yuri-text-on-deep">
      <CursorSpotlight />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden items-center justify-end lg:flex lg:left-[max(22%,calc((100vw-80rem)/2+17rem))]"
      >
        <HeroVisualArea className="h-[min(84vh,780px)] w-full">
          <img
            src="/single.png"
            alt=""
            width={1536}
            height={1024}
            className="h-full w-full object-contain object-[right_38%]"
          />
        </HeroVisualArea>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-20 pt-28 lg:flex-row lg:items-center lg:px-10 lg:pb-16 lg:pt-[7.5rem]">
        <div className="w-full shrink-0 lg:w-[42%] lg:max-w-[42%]">
          <h1
            className={`hero-enter hero-enter-1 font-serif text-yuri-text-on-deep ${
              locale === "en"
                ? "text-[2.35rem] leading-[1.18] tracking-[-0.01em] md:text-[3rem] lg:text-[3.5rem] xl:text-[3.75rem]"
                : "text-[2.85rem] leading-[1.1] tracking-tight md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem]"
            }`}
          >
            {hero.title.lines?.map((line, i) => (
              <span key={i} className="block">
                {locale === "zh" ? (
                  <>
                    {line.replace(/。$/, "")}
                    <span className="text-yuri-accent">。</span>
                  </>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p
            className={`hero-enter hero-enter-2 font-serif text-yuri-text-on-deep ${
              locale === "en"
                ? "mt-8 space-y-1 text-lg leading-relaxed md:text-xl lg:text-[1.35rem] lg:leading-[1.55]"
                : "mt-7 text-xl leading-snug md:text-2xl lg:text-[1.65rem] lg:leading-[1.45]"
            }`}
          >
            {locale === "en"
              ? hero.subtitle.lines?.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))
              : hero.subtitle.lines?.join("")}
          </p>

          <p
            className={`hero-enter hero-enter-3 text-yuri-text-on-deep-muted ${
              locale === "en"
                ? "mt-7 max-w-md text-sm leading-[1.8] md:max-w-lg md:text-base"
                : "mt-6 max-w-[22rem] text-sm leading-[1.75] md:text-[15px]"
            }`}
          >
            {hero.body.plain}
          </p>

          <div className="hero-enter hero-enter-4 mt-11 flex flex-wrap items-center gap-3.5">
            {hero.ctas.map((cta) => (
              <Button
                key={cta.id}
                href={localizeHref(cta.href, locale)}
                variant={cta.variant === "primary" ? "primary" : "secondary"}
                className={
                  cta.variant === "primary"
                    ? "!rounded-md !px-7 !py-3.5"
                    : "!rounded-md !px-7 !py-3.5 !border-yuri-text-on-deep/30"
                }
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>

        <div aria-hidden className="relative mt-10 flex w-full justify-end lg:hidden">
          <HeroVisualArea className="h-[min(58vh,500px)] w-[108%] max-w-none">
            <img
              src="/single.png"
              alt=""
              width={1536}
              height={1024}
              className="h-full w-full object-contain object-[right_38%]"
            />
          </HeroVisualArea>
        </div>
      </div>
    </section>
  );
}
