import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'light' | 'dark' | 'outline';

const variantClasses: Record<ButtonVariant, string> = {
  light: 'border-ivory bg-ivory text-navy hover:border-sand hover:bg-sand',
  dark: 'border-navy bg-navy text-ivory hover:border-navy-deep hover:bg-navy-deep',
  outline: 'border-current hover:border-ivory hover:bg-ivory hover:text-navy',
};

type ButtonLinkProps = ComponentProps<'a'> & {
  variant?: ButtonVariant;
};

export function ButtonLink({ variant = 'light', className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'text-label inline-flex min-h-12 items-center justify-center gap-3 border px-7 py-3 whitespace-nowrap transition-colors duration-300',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
