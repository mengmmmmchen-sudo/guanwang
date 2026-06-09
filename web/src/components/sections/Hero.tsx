import { sections } from "@/lib/copy";
import { Button } from "@/components/ui/Button";

const { hero } = sections;

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#000000] text-yuri-text-on-deep">
      {/* 桌面视觉 — 相对 section / 视口定位，右缘完整显示光晕 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden items-center justify-end lg:flex lg:left-[max(22%,calc((100vw-80rem)/2+17rem))]"
      >
        <img
          src="/single.png"
          alt=""
          width={1536}
          height={1024}
          className="h-[min(84vh,780px)] w-full object-contain object-[right_38%]"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-20 pt-28 lg:flex-row lg:items-center lg:px-10 lg:pb-16 lg:pt-[7.5rem]">
        {/* 文案区 */}
        <div className="w-full shrink-0 lg:w-[42%] lg:max-w-[42%]">
          <h1 className="font-serif text-[2.85rem] leading-[1.1] tracking-tight text-yuri-text-on-deep md:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem]">
            {hero.title.lines?.map((line, i) => (
              <span key={i} className="block">
                {line.replace(/。$/, "")}
                <span className="text-yuri-accent">。</span>
              </span>
            ))}
          </h1>

          <p className="mt-7 font-serif text-xl leading-snug text-yuri-text-on-deep md:text-2xl lg:text-[1.65rem] lg:leading-[1.45]">
            {hero.subtitle.lines?.join("")}
          </p>

          <p className="mt-6 max-w-[22rem] text-sm leading-[1.75] text-yuri-text-on-deep-muted md:text-[15px]">
            {hero.body.plain}
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-3.5">
            {hero.ctas.map((cta) => (
              <Button
                key={cta.id}
                href={cta.href}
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

        {/* 移动端视觉 */}
        <div aria-hidden className="relative mt-10 flex w-full justify-end lg:hidden">
          <img
            src="/single.png"
            alt=""
            width={1536}
            height={1024}
            className="h-[min(58vh,500px)] w-[108%] max-w-none object-contain object-[right_38%]"
          />
        </div>
      </div>
    </section>
  );
}
