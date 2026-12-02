import { SearchX } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-4xl border border-dashed border-primary/20 bg-surface/70 px-6 py-16 text-center">
      <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-white text-primary shadow-card">
        <SearchX aria-hidden="true" className="h-6 w-6" />
      </span>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
