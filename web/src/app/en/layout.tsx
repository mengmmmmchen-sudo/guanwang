import { LocaleProvider } from "@/lib/locale";

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <LocaleProvider locale="en">{children}</LocaleProvider>;
}
