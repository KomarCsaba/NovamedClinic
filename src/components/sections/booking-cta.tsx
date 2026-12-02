import { ButtonLink } from '@/components/ui/button-link';
import { CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BookingCtaProps {
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  tone?: 'tint' | 'navy' | 'sand';
  className?: string;
}

export function BookingCta({
  title,
  text,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  tone = 'tint',
  className,
}: BookingCtaProps) {
  const dark = tone === 'navy';
  return (
    <section className={cn('container-page py-16 sm:py-20', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-[2.5rem] px-6 py-12 sm:px-12 sm:py-16 lg:px-16',
          tone === 'tint' && 'bg-tint',
          tone === 'navy' && 'bg-navy',
          tone === 'sand' && 'bg-sand',
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full border',
            dark ? 'border-white/10' : 'border-primary/10',
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -bottom-32 right-24 h-72 w-72 rounded-full border',
            dark ? 'border-white/10' : 'border-primary/10',
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute bottom-0 right-0 h-40 w-40 rounded-full',
            dark ? 'bg-white/[0.035]' : 'bg-white/45',
          )}
        />
        <div className="relative max-w-2xl">
          <p className={cn('eyebrow mb-4', dark && 'text-[#8FD4C2]')}>NOVAMED</p>
          <h2 className={cn('section-title', dark ? 'text-white' : 'text-ink')}>{title}</h2>
          <p className={cn('lead mt-4', dark ? 'text-white/70' : 'text-muted')}>{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryHref} variant={dark ? 'navy' : 'primary'}>
              <CalendarDays aria-hidden="true" className="h-4 w-4" />
              {primaryLabel}
            </ButtonLink>
            {secondaryLabel && secondaryHref && (
              <ButtonLink href={secondaryHref} variant={dark ? 'ghost' : 'secondary'} className={dark ? '!text-white hover:!bg-white/10' : ''}>
                {secondaryLabel}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
