import { useMemo, useState } from 'react';
import { ArrowUpRight, Cpu, ExternalLink, Link2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { OwnershipScope } from '../types/portfolio';
import { ScopeBadge } from './ScopeBadge';
import { SectionHeader } from './SectionHeader';

type ScopeFilter = 'all' | OwnershipScope;

const FILTER_OPTIONS: { id: ScopeFilter; label: string }[] = [
  { id: 'all', label: 'All Evidence' },
  { id: 'personal', label: 'Personally Used' },
  { id: 'team', label: 'Team Used' },
  { id: 'proposed', label: 'Proposed / Planned' },
];

/**
 * Section 2 (1.5 Marks): Categorized technical skills with explicit ownership scope
 * and direct evidence links to repositories, commits, pull requests, or project specs.
 */
export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<ScopeFilter>('all');

  const counts = useMemo(() => {
    const allItems = SKILL_CATEGORIES.flatMap((cat) => cat.items);
    return {
      all: allItems.length,
      personal: allItems.filter((item) => item.scope === 'personal').length,
      team: allItems.filter((item) => item.scope === 'team').length,
      proposed: allItems.filter((item) => item.scope === 'proposed').length,
    };
  }, []);

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map((category) => ({
      ...category,
      items:
        activeFilter === 'all'
          ? category.items
          : category.items.filter((item) => item.scope === activeFilter),
    })).filter((category) => category.items.length > 0);
  }, [activeFilter]);

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Evidence-Linked Technical Stack"
          subtitle="Every skill listed below is backed by actual repository commits, pull requests, or documented proposal specs—with clear separation between personal code, teammate work, and proposed technologies."
          icon={Cpu}
          rightMeta={`${counts.all} verified entries across 6 categories`}
        />

        {/* Ownership Legend & Interactive Filter */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="font-mono text-[11px] opacity-80">
                    ({counts[option.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
            <ScopeBadge scope="personal" />
            <ScopeBadge scope="team" />
            <ScopeBadge scope="proposed" />
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs"
            >
              <div className="border-b border-[var(--border-hairline)] pb-4">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {category.description}
                </p>
              </div>

              <ul className="mt-4 space-y-4">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 transition-colors hover:border-blue-500/40"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      <ScopeBadge scope={skill.scope} compact />
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {skill.evidenceSummary}
                    </p>

                    <div className="mt-2.5">
                      <a
                        href={skill.evidenceUrl}
                        target={skill.isExternal ? '_blank' : undefined}
                        rel={skill.isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-blue-700 hover:underline dark:text-blue-400"
                      >
                        {skill.isExternal ? (
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Link2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>Evidence: {skill.evidenceLabel}</span>
                        {!skill.isExternal && (
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        )}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
