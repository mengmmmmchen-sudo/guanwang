import Link from "next/link";
import { globalCopy, sections } from "@/lib/copy";
import { Logo } from "@/components/ui/Logo";

const { footer } = sections;

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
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
  );
}

export function Footer() {
  return (
    <footer className="border-t border-yuri-border bg-yuri-surface-muted pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo variant="on-light" iconSize={32} />
            <p className="mt-4 text-sm text-yuri-text-muted">{globalCopy.brand.tagline}</p>
          </div>

          {footer.columns.map((column) => (
            <FooterColumn key={column.title} title={column.title} links={column.links} />
          ))}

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
