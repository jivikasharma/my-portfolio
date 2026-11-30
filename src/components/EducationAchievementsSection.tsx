import { useEffect, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Maximize2,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolioData';
import type { CertificateAsset } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

/**
 * Section 5 (1 Mark): Academic background, verified certificates, and milestones.
 */
export function EducationAchievementsSection() {
  const [activeCertificate, setActiveCertificate] = useState<CertificateAsset | null>(null);

  useEffect(() => {
    if (!activeCertificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertificate]);

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        index="05"
        eyebrow="Education & Achievements"
        title="Academic Standing & Certificates"
        subtitle="Undergraduate studies in Computer Science & Engineering (Artificial Intelligence) alongside verified certificates and collaborative milestones."
        icon={GraduationCap}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Education Card */}
        <article className="h-fit rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Undergraduate Degree</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)]">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Expected {EDUCATION.expectedGraduation}</span>
            </span>
          </div>

          <h3 className="mt-5 text-xl font-semibold text-[var(--text-primary)]">
            {EDUCATION.degree}
          </h3>
          <p className="mt-1 font-mono text-sm font-medium text-blue-700 dark:text-blue-400">
            Specialization: {EDUCATION.specialization}
          </p>

          <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              {EDUCATION.institution}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {EDUCATION.collaboration}
            </div>
            <div className="mt-2.5 inline-block rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]">
              {EDUCATION.currentYear}
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Core Academic Focus</span>
            </div>
            <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
              {EDUCATION.academicFocus.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Achievements & Certificates Column */}
        <div className="space-y-4 lg:col-span-7">
          {ACHIEVEMENTS.map((achievement) => {
            const isVerified = achievement.verificationStatus === 'verified';
            return (
              <article
                key={achievement.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <Award
                      className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {achievement.name}
                    </h3>
                  </div>

                  {isVerified ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      <span>Verified Certificate</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-amber-300">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Verification Pending</span>
                    </span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[var(--text-secondary)]">
                  <span>Date: {achievement.dateLabel}</span>
                  {achievement.issuer && <span>Issuer: {achievement.issuer}</span>}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {achievement.description}
                </p>

                {achievement.certificates && achievement.certificates.length > 0 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {achievement.certificates.map((cert) => (
                      <button
                        key={cert.imageSrc}
                        type="button"
                        onClick={() => setActiveCertificate(cert)}
                        className="group overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-left transition-all hover:border-blue-600/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-canvas)]">
                          <img
                            src={cert.imageSrc}
                            alt={cert.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute right-2 bottom-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900/75 text-white opacity-90 transition-opacity group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="p-2.5">
                          <div className="line-clamp-1 text-xs font-semibold text-[var(--text-primary)]">
                            {cert.title}
                          </div>
                          <div className="mt-0.5 line-clamp-1 font-mono text-[10px] text-[var(--text-secondary)]">
                            Click to inspect
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                    {achievement.verificationNote}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setActiveCertificate(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-3.5">
              <div>
                <h4
                  id="certificate-modal-title"
                  className="text-sm font-semibold text-[var(--text-primary)] sm:text-base"
                >
                  {activeCertificate.title}
                </h4>
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  {activeCertificate.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-blue-600/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-slate-950/90 p-3 sm:p-5">
              <img
                src={activeCertificate.imageSrc}
                alt={activeCertificate.title}
                className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
