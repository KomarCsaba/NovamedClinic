import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  tone?: 'default' | 'inverse';
  compact?: boolean;
}

export function Logo({ className, tone = 'default', compact = false }: LogoProps) {
  const isInverse = tone === 'inverse';

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'relative grid h-11 w-11 shrink-0 place-items-center rounded-[1.15rem]',
          isInverse ? 'bg-white/10 ring-1 ring-white/15' : 'bg-primary',
        )}
      >
        <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
          <rect x="7" y="10" width="12" height="28" rx="6" fill="white" fillOpacity="0.96" />
          <rect x="29" y="10" width="12" height="28" rx="6" fill="white" fillOpacity="0.55" />
          <path d="M16 14.5 32 33.5" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="37" cy="10" r="5" fill="#5DC5A5" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.22rem] font-bold tracking-[-0.045em]',
            isInverse ? 'text-white' : 'text-primary-strong',
          )}
        >
          NOVAMED
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-1 text-[0.57rem] font-bold uppercase tracking-[0.33em]',
              isInverse ? 'text-white/60' : 'text-primary',
            )}
          >
            Clinic
          </span>
        )}
      </span>
    </span>
  );
}
