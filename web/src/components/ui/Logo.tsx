import Link from "next/link";
import { YuriLogoImage, HeroLogoImage } from "@/components/ui/YuriLogoImage";

interface LogoProps {
  variant?: "on-dark" | "on-light";
  showWordmark?: boolean;
  iconSize?: number;
  className?: string;
  href?: string;
}

export function Logo({
  variant = "on-dark",
  showWordmark = true,
  iconSize = 36,
  className = "",
  href = "/",
}: LogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 transition-opacity hover:opacity-90 ${className}`}
    >
      <YuriLogoImage size={iconSize} variant={variant} />
      {showWordmark && (
        <span
          className={`text-lg font-medium tracking-[0.02em] ${
            variant === "on-dark" ? "text-yuri-text-on-deep" : "text-yuri-text"
          }`}
        >
          Yuri
        </span>
      )}
    </Link>
  );
}

export function HeroLogoMark({ className = "" }: { className?: string }) {
  return <HeroLogoImage className={className} />;
}
