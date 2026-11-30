import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileCode2,
  GitPullRequest,
  Lightbulb,
  Search,
  Terminal,
} from 'lucide-react';
import { SAI_REPO_URL, SAI_TASKS } from '../data/portfolioData';
import type { SaiCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

type CategoryFilter = 'All' | SaiCategory;

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Subtree & Sparse',
  'Search & History',
  'Branching & Remotes',
  'Stashing',
];

/**
 * Section 3 (3 Marks): Complete S&AI Open-Source Contributions log across all 10 PRs.
 */
export function SaiContributionsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAI_TASKS.filter((task) => {
      const matchesCategory =
        selectedCategory === 'All' || task.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        task.taskId.toLowerCase().includes(query) ||
        `pr #${task.prNumber}`.includes(query) ||
        task.title.toLowerCase().includes(query) ||
        task.commandOrArtifact.toLowerCase().includes(query) ||
        task.rationale.toLowerCase().includes(query) ||
        task.verification.toLowerCase().includes(query) ||
        task.changes.some((line) => line.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="sai-contributions" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        index="03"
        eyebrow="S&AI Open-Source Contributions"
        title="10 Verified Pull Requests — S-AI-Projects/tips"
        subtitle="Reproducible Git engineering guides, automated Python verification harnesses, and non-destructive repository checks contributed to the official S&AI repository."
        icon={GitPullRequest}
        rightMeta="Tasks R11-T051 through R11-T060"
      />

      {/* Repository Banner & Filter Controls */}
      <div className="mb-8 space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-xs">
        <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Official Target Repository
            </div>
            <a
              href={SAI_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              <span>{SAI_REPO_URL}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              10 / 10 PRs Linked
            </span>
            <span className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
              Showing {filteredTasks.length} of {SAI_TASKS.length}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Filter by PR #, ID, or command..."
              aria-label="Filter S&AI pull requests"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* All 10 Task Cards */}
      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No pull requests match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-3 rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredTasks.map((task) => (
            <article
              key={task.taskId}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs transition-colors hover:border-blue-500/40"
            >
              <div>
                {/* Top metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      Task {task.number}
                    </span>
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {task.taskId}
                    </span>
                    <span className="rounded-full border border-[var(--border-hairline)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      {task.category}
                    </span>
                  </div>

                  <a
                    href={task.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-600/30 bg-blue-600/10 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-600/20 dark:text-blue-300"
                  >
                    <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PR #{task.prNumber}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                {/* Title & Command pill */}
                <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  {task.title}
                </h3>

                <div className="mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span className="truncate">{task.commandOrArtifact}</span>
                </div>

                {/* Code changes */}
                <div className="mt-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code Changes</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {task.changes.map((change) => (
                      <li key={change} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                          aria-hidden="true"
                        />
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Rationale & Verification Footer */}
              <div className="mt-5 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                <div className="rounded-xl bg-[var(--bg-canvas)] p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <Lightbulb className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <span>Technical Rationale</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {task.rationale}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verification Results</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {task.verification}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
