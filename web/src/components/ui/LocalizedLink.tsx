import Link from "next/link";
import type { ComponentProps } from "react";
import { localizeHref, type Locale } from "@/lib/i18n";

type LocalizedLinkProps = ComponentProps<typeof Link> & {
  locale: Locale;
  href: string;
};

export function LocalizedLink({ locale, href, ...props }: LocalizedLinkProps) {
  return <Link href={localizeHref(href, locale)} {...props} />;
}
