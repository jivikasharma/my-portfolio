import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FolderGit2,
  GitCommitHorizontal,
  Github,
  Info,
  Workflow,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem, ProjectStatus } from '../types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ScopeBadge } from './ScopeBadge';
import { SectionHeader } from './SectionHeader';

const STATUS_BADGE_CLASSES: Record<ProjectStatus, string> = {
  'Implemented Contribution':
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300',
  'Proposed Concept':
    'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300',
  'Ongoing Hackathon Proposal':
    'border-indigo-500/30 bg-indigo-500/10 text-indigo-800 dark:text-indigo-300',
};

/**
 * Section 4 (2.5 Marks): Detailed showcase of Romajimu (Silent SOS), Tilth AI, and BIGINT / SecureIKE AI.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Engineering & Research Projects"
          subtitle="Three projects spanning implemented mobile AI safety engineering (Romajimu / Silent SOS), agricultural AI concept strategy (Tilth AI), and ongoing cybersecurity architecture research (BIGINT / SecureIKE AI)."
          icon={FolderGit2}
          rightMeta="Clear separation of implemented vs. proposed work"
        />

        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs transition-colors hover:border-blue-500/40 sm:p-8"
            >
              {/* Top header */}
              <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                      PROJECT 0{index + 1}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${STATUS_BADGE_CLASSES[project.status]}`}
                    >
                      {project.badgeText}
                    </span>
                    {project.teamName && (
                      <span className="font-mono text-xs text-[var(--text-secondary)]">
                        {project.teamName}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-2.5 text-3xl tracking-tight text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
                    {project.subtitle}
                  </p>
                  {project.contextMeta && (
                    <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                      {project.contextMeta}
                    </p>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-blue-500/50"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.commitUrl && (
                    <a
                      href={project.commitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                    >
                      <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Commit {project.commitHash}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.docsUrl && (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-blue-500/50"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                      <span>Docs</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>Full Technical Breakdown</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Problem, Solution, Role */}
              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Problem Statement
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Solution Overview
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solutionOverview}
                  </p>
                </div>

                <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    My Individual Contribution
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">
                    {project.myRole}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.roleBoundaryNote}
                  </p>
                </div>
              </div>

              {/* Architecture & Key Contributions */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <Workflow className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                    <span>Architecture / Workflow</span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {project.architectureOrWorkflow.map((step) => (
                      <li
                        key={step}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs leading-relaxed text-[var(--text-primary)]"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {project.status === 'Implemented Contribution'
                      ? 'Confirmed Changes in Commit 02f74fa'
                      : 'Confirmed Individual Contributions'}
                  </div>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.implementedContributions?.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {project.implementedContributions &&
                    project.implementedContributions.length > 4 && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-2 font-mono text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
                      >
                        + View all {project.implementedContributions.length} contributions &amp; team split
                      </button>
                    )}
                </div>
              </div>

              {/* Stack & Status Footer */}
              <div className="mt-6 flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <span>{tech.name}</span>
                      <ScopeBadge scope={tech.scope} compact />
                    </span>
                  ))}
                </div>

                <div className="flex items-start gap-1.5 text-xs text-[var(--text-secondary)] lg:max-w-sm lg:text-right">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.liveDemoNote}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
