import {
  ArrowRight,
  FolderGit2,
  GitPullRequest,
  Github,
  GraduationCap,
  Layers,
  Mail,
} from 'lucide-react';
import { CONTACT_LINKS, PERSONAL_PROFILE } from '../data/portfolioData';

/**
 * Editorial hero section highlighting academic identity, engineering focus,
 * primary CTAs, and an evidence-backed portfolio snapshot.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="bg-architectural-grid relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="animate-fade-slide-up lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
              <GraduationCap className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{PERSONAL_PROFILE.degree}</span>
            </div>

            <h1 className="font-editorial mt-5 text-5xl tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              {PERSONAL_PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-blue-700 dark:text-blue-400 sm:text-sm">
              {PERSONAL_PROFILE.headline} · ADYPU × Newton School of Technology
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PERSONAL_PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#sai-contributions"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                Inspect 10 S&amp;AI PRs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-blue-500/50 hover:bg-[var(--bg-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <FolderGit2 className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                View Projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
              <a
                href={CONTACT_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-blue-700 dark:hover:text-blue-400"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                {CONTACT_LINKS.githubHandle}
              </a>
              <span className="font-mono">
                {PERSONAL_PROFILE.academicStatus}
              </span>
            </div>
          </div>

          {/* Right column: Evidence dossier card */}
          <aside
            aria-label="Verified engineering dossier"
            className="animate-fade-slide-up rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                  Evidence Dossier
                </span>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                S&amp;AI Assessment Ready
              </span>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <dt className="text-xs text-[var(--text-secondary)]">S&amp;AI Pull Requests</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--text-primary)]">
                  10 / 10
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  R11-T051 → R11-T060
                </dd>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <dt className="text-xs text-[var(--text-secondary)]">Romajimu Commit</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--text-primary)]">
                  02f74fa
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  17 files · +3,283 LOC
                </dd>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <dt className="text-xs text-[var(--text-secondary)]">Featured Projects</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--text-primary)]">
                  3
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  1 Implemented · 2 Proposed
                </dd>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <dt className="text-xs text-[var(--text-secondary)]">Expected Graduation</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold text-[var(--text-primary)]">
                  2030
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  1st Year BTech CSE (AI)
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">Transparency Note: </span>
              Implemented code, teammate backend modules, and proposed hackathon/concept architectures are explicitly separated across every skill and project entry.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
