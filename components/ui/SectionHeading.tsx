import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  titleId: string;
  intro?: string;
  tone?: 'onLight' | 'onDark';
  align?: 'split' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  intro,
  tone = 'onLight',
  align = 'split',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'onDark';
  const isCentered = align === 'center';

  return (
    <header
      className={cn(
        'reveal grid gap-6',
        isCentered ? 'justify-items-center text-center' : 'lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16',
        className,
      )}
    >
      <div>
        <p className={cn('eyebrow mb-5', isDark ? 'text-gold' : 'text-bronze')}>{eyebrow}</p>
        <h2 id={titleId} className={cn('text-display-section max-w-[20ch] text-balance', isCentered && 'mx-auto')}>
          {title}
        </h2>
      </div>
      {intro && (
        <p className={cn('max-w-md text-[1.0625rem]', isDark ? 'text-ivory/70' : 'text-navy/70')}>{intro}</p>
      )}
    </header>
  );
}
