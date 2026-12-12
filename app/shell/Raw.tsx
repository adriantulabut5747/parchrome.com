import { forwardRef, type JSX } from 'react';
import { rebase } from '~/legacy/rebase';

// Markup that comes as a string: icon paths from the nav data, and (for now)
// page parts still taken from today's site. Only our own files feed this.
type Tag = keyof JSX.IntrinsicElements;

type RawProps = { as?: Tag; html: string } & Record<string, unknown>;

export const Raw = forwardRef<HTMLElement, RawProps>(function Raw({ as = 'div', html, ...rest }, ref) {
  const T = as as unknown as 'div';
  return <T ref={ref as React.Ref<HTMLDivElement>} {...rest} dangerouslySetInnerHTML={{ __html: rebase(html as string) }} />;
});

/** A 24x24 line icon from SVG inner markup, the way the nav draws them. */
export function LineIcon({ markup, className, width = 2 }: { markup: string; className?: string; width?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      dangerouslySetInnerHTML={{ __html: markup }} />
  );
}
