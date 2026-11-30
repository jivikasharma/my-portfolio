import { Compass, Sparkles, Target, User } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

/**
 * Section 1 (1 Mark): Academic background, technical focus, and professional objectives.
 */
export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        index="01"
        eyebrow="About Me"
        title="Academic Background & Engineering Direction"
        subtitle="First-year undergraduate in Computer Science & Artificial Intelligence focused on verifiable engineering, open-source tooling, and practical AI applications."
        icon={User}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Core About Paragraph */}
        <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8 lg:col-span-7">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            Introduction
          </h3>
          <p className="mt-4 text-base leading-7 text-[var(--text-primary)] sm:text-[1.0625rem] sm:leading-8">
            {PERSONAL_PROFILE.aboutParagraph}
          </p>

          <div className="mt-6 grid gap-3 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                Program &amp; Specialization
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {PERSONAL_PROFILE.degree}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                Institution
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {PERSONAL_PROFILE.institution}
              </div>
            </div>
          </div>
        </article>

        {/* Technical Interests & Professional Objectives */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Technical Interests
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {PERSONAL_PROFILE.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Professional Objectives
              </h3>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {PERSONAL_PROFILE.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <Compass
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
