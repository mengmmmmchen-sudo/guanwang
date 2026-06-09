import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "accent";
  className?: string;
}

const variants = {
  primary:
    "bg-yuri-surface-elevated text-yuri-text border border-yuri-surface-elevated hover:bg-yuri-tan/80",
  secondary:
    "bg-transparent text-yuri-text-on-deep border border-yuri-text-on-deep/30 hover:border-yuri-text-on-deep/50 hover:text-yuri-text-on-deep",
  accent:
    "bg-yuri-accent text-yuri-deep border border-yuri-accent hover:bg-yuri-accent-hover hover:border-yuri-accent-hover",
  ghost:
    "bg-transparent text-yuri-text-secondary border border-yuri-border hover:border-yuri-accent/40 hover:text-yuri-accent",
  dark:
    "bg-yuri-deep text-yuri-text-on-deep border border-yuri-deep hover:border-yuri-accent hover:text-yuri-accent",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <Link
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M1 7h12M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
