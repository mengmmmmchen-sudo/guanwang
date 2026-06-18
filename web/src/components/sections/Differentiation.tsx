import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";

export function Differentiation({ locale }: { locale: Locale }) {
  const { differentiation } = getSections(locale);

  return (
    <section id="differentiation" className="bg-yuri-deep py-24 md:py-32 text-yuri-text-on-deep">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          dark
          subtitle={
            <RichText
              segments={differentiation.summary.segments}
              plain={differentiation.summary.plain}
            />
          }
        >
          {differentiation.heading.plain}
        </SectionHeading>

        <div className="mt-16 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-yuri-border-on-deep">
                {differentiation.table.columns.map((col) => (
                  <th
                    key={col.key}
                    className="pb-4 pr-6 font-medium text-yuri-text-on-deep-muted last:pr-0"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {differentiation.table.rows.map((row) => (
                <tr key={row.dimension} className="border-b border-yuri-border-on-deep/70">
                  <td className="py-4 pr-6 text-yuri-text-on-deep-muted">{row.dimension}</td>
                  <td className="py-4 pr-6 text-yuri-text-on-deep-muted">{row.others}</td>
                  <td className="py-4 font-medium text-yuri-accent">{row.yuri}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
