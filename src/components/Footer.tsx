import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_LINKS, PERSONAL_PROFILE } from '../data/portfolioData';

/**
 * Minimal footer with verified GitHub, LinkedIn, and Email links.
 */
export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {PERSONAL_PROFILE.name}
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            {PERSONAL_PROFILE.degree} · Ajeenkya D Y Patil University, Pune (NST)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={CONTACT_LINKS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jivika Sharma on GitHub"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT_LINKS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jivika Sharma on LinkedIn"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${CONTACT_LINKS.email}`}
            aria-label="Email Jivika Sharma"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
