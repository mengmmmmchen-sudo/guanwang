import { YuriLogoSvg } from "@/components/ui/YuriLogoSvg";
import { HeroLogo } from "@/components/ui/HeroLogo";

type YuriLogoImageProps = {
  size: number;
  variant?: "on-dark" | "on-light";
  className?: string;
};

export function YuriLogoImage({
  size,
  variant = "on-dark",
  className = "",
}: YuriLogoImageProps) {
  const color =
    variant === "on-dark" ? "var(--yuri-text-on-deep)" : "var(--yuri-text)";

  return (
    <YuriLogoSvg size={size} color={color} className={className} />
  );
}

export function HeroLogoImage({ className = "" }: { className?: string }) {
  return <HeroLogo className={`max-w-[15rem] ${className}`} />;
}
