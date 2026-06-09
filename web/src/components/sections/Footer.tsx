import Link from "next/link";
import { globalCopy, sections } from "@/lib/copy";
import { Logo } from "@/components/ui/Logo";

const { footer } = sections;

export function Footer() {
  return (
    <footer className="border-t border-yuri-border bg-yuri-surface-muted pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr_1fr]">
          <div>
            <Logo variant="on-light" iconSize={32} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-yuri-text-muted">
              {globalCopy.brand.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                  {column.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-yuri-text-secondary transition-colors hover:text-yuri-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
              联系
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-yuri-text-secondary">
              <li>
                <a
                  href={`mailto:${footer.contact.email}`}
                  className="transition-colors hover:text-yuri-accent"
                >
                  {footer.contact.email}
                </a>
              </li>
              <li>{footer.contact.location}</li>
              <li>
                <a
                  href={footer.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-yuri-accent"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-yuri-border pt-8 text-xs text-yuri-text-muted">
          {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
