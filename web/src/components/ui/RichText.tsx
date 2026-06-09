import type { TextSegment } from "@/lib/copy";

interface RichTextProps {
  segments?: TextSegment[];
  plain?: string;
}

export function RichText({ segments, plain }: RichTextProps) {
  if (segments?.length) {
    return (
      <>
        {segments.map((segment, index) =>
          segment.emphasis ? (
            <strong key={index} className="font-semibold text-yuri-accent">
              {segment.text}
            </strong>
          ) : (
            <span key={index}>{segment.text}</span>
          ),
        )}
      </>
    );
  }
  return <>{plain}</>;
}
