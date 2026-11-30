import { useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  ExternalLink,
  GitCommitHorizontal,
  Github,
  Layers,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ScopeBadge } from './ScopeBadge';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible detail modal for deep inspection of architecture, role boundaries, and links.
 */
export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {project.badgeText}
              </span>
              {project.teamName && (
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {project.teamName}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-editorial mt-2 text-3xl text-[var(--text-primary)]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
              My Role &amp; Contribution Boundary
            </div>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {project.myRole}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {project.roleBoundaryNote}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Problem Statement
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Solution Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.solutionOverview}
              </p>
            </div>
          </div>

          {/* Architecture / Workflow */}
          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <Workflow className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Technical Architecture &amp; Workflow</span>
            </h4>
            <ol className="mt-3 space-y-2">
              {project.architectureOrWorkflow.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-700/10 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Technical Highlights */}
          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Engineering &amp; Technical Highlights</span>
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.technicalHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal vs Team vs Proposed */}
          {project.implementedContributions && (
            <div>
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Layers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>My Individual Contributions</span>
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.implementedContributions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.teamContributions && (
            <div>
              <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Users className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>Teammate Contributions (Separated for Attribution)</span>
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.teamContributions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.proposedFeatures && (
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Proposed Features (Not Yet Implemented)
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.proposedFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stack & Datasets */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Technology Stack (By Ownership / Implementation Status)
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  <span>{tech.name}</span>
                  <ScopeBadge scope={tech.scope} compact />
                </div>
              ))}
            </div>
          </div>

          {project.datasetsOrSources && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Referenced Datasets &amp; Validation Sources</span>
              </div>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.datasetsOrSources.map((dataset) => (
                  <li
                    key={dataset}
                    className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {dataset}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Links & Demo status */}
          <div className="border-t border-[var(--border-hairline)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Repository</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              {project.commitUrl && (
                <a
                  href={project.commitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-blue-500/50"
                >
                  <GitCommitHorizontal className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span>Commit {project.commitHash}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-blue-500/50"
                >
                  <BookOpen className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span>{project.docsLabel ?? 'Documentation'}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">Availability Note: </span>
              {project.liveDemoNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
