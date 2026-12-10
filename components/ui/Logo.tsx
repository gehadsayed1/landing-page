import { sectionIds } from '@/lib/content';
import { cn } from '@/lib/utils';

type LogoProps = {
  label: string;
  size?: 'default' | 'large';
  className?: string;
};

// The wordmark is the brand mark, so it stays Latin and LTR in both languages.
export function Logo({ label, size = 'default', className }: LogoProps) {
  return (
    <a
      href={`#${sectionIds.home}`}
      aria-label={label}
      dir="ltr"
      className={cn('inline-flex flex-col items-center leading-none', className)}
    >
      <span
        className={cn(
          'font-logo -me-[0.32em] font-medium tracking-[0.32em] uppercase',
          size === 'large' ? 'text-[1.875rem]' : 'text-2xl',
        )}
      >
        Aurelia
      </span>
      <span className="mt-1.5 -me-[0.6em] font-[family-name:var(--font-inter)] text-[0.5625rem] font-normal tracking-[0.6em] uppercase">
        Escapes
      </span>
    </a>
  );
}
