import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

/**
 * Section 6 (1 Mark): Verified static contact channels and mailto message composer.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolvedSubject = subject.trim() || 'Portfolio Inquiry for Jivika Sharma';
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    const mailtoHref = `mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
      resolvedSubject,
    )}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Connect & Collaborate"
          subtitle="Open to software engineering and AI internships, open-source collaboration, and hackathon teams."
          icon={Mail}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Direct Email
              </div>
              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                className="mt-2 block break-all text-base font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                {CONTACT_LINKS.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-blue-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={CONTACT_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-xs transition-colors hover:border-blue-500/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <Github className="h-5 w-5 text-[var(--text-primary)]" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">GitHub</div>
                  <div className="font-mono text-xs text-[var(--text-secondary)]">
                    {CONTACT_LINKS.githubHandle}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-xs transition-colors hover:border-blue-500/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <Linkedin className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</div>
                  <div className="font-mono text-xs text-[var(--text-secondary)]">
                    {CONTACT_LINKS.linkedinLabel}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
            </a>
          </div>

          {/* Static Mailto Composer */}
          <form
            onSubmit={handleComposeSubmit}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Draft a Direct Email
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Opens your default email client pre-addressed to{' '}
              <span className="font-mono text-[var(--text-primary)]">{CONTACT_LINKS.email}</span>{' '}
              — no external server or form tracking required.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="e.g., Recruiter / Evaluator"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="e.g., Internship / S&AI Assessment"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write a brief note regarding internships, projects, or open-source work..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email Client</span>
              </button>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                Static mailto: dispatch
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
