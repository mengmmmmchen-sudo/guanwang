import type { TextSegment } from './copy.types';

interface RichTextProps {
  segments: TextSegment[];
  className?: string;
  emphasisClassName?: string;
}

/** Render copy segments with optional emphasis styling */
export function RichText({
  segments,
  className,
  emphasisClassName = 'font-semibold',
}: RichTextProps) {
  return (
    <span className={className}>
      {segments.map((segment, index) =>
        segment.emphasis ? (
          <strong key={index} className={emphasisClassName}>
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </span>
  );
}

interface TextBlockProps {
  plain: string;
  segments?: TextSegment[];
  className?: string;
  emphasisClassName?: string;
}

/** Prefer segments when available, fall back to plain text */
export function TextBlock({
  plain,
  segments,
  className,
  emphasisClassName,
}: TextBlockProps) {
  if (segments?.length) {
    return (
      <RichText
        segments={segments}
        className={className}
        emphasisClassName={emphasisClassName}
      />
    );
  }
  return <span className={className}>{plain}</span>;
}
