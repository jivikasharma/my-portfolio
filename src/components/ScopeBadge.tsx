import type { OwnershipScope } from '../types/portfolio';

interface ScopeBadgeProps {
  scope: OwnershipScope;
  compact?: boolean;
}

const SCOPE_META: Record<
  OwnershipScope,
  { label: string; shortLabel: string; classes: string }
> = {
  personal: {
    label: 'Personally Used',
    shortLabel: 'Personal',
    classes:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300',
  },
  team: {
    label: 'Team Used',
    shortLabel: 'Team',
    classes:
      'border-sky-500/30 bg-sky-500/10 text-sky-800 dark:text-sky-300',
  },
  proposed: {
    label: 'Proposed / Planned',
    shortLabel: 'Proposed',
    classes:
      'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
  },
};

/**
 * Displays a consistent badge distinguishing personal implementation, team work, and proposed stack items.
 */
export function ScopeBadge({ scope, compact = false }: ScopeBadgeProps) {
  const meta = SCOPE_META[scope];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[11px] font-medium ${meta.classes}`}
    >
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
}
