import type { LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  rightMeta?: string;
}

/**
 * Consistent editorial header for each of the six portfolio assessment sections.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  icon: Icon,
  rightMeta,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-[var(--border-hairline)] pb-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium tracking-wide text-[var(--text-secondary)]">
          <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <span className="font-mono text-blue-700 dark:text-blue-400">{index}</span>
          <span aria-hidden="true">·</span>
          <span className="uppercase">{eyebrow}</span>
        </div>
        {rightMeta && (
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {rightMeta}
          </span>
        )}
      </div>
      <h2 className="font-editorial text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}
