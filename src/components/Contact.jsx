import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  Info,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'info' | 'error', text: string }
  const [copiedField, setCopiedField] = useState(null);
  const [draftCopied, setDraftCopied] = useState(false);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not copy automatically. Please select and copy manually.',
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const buildDraftBody = () =>
    `Hello Nagabhyru,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(buildDraftBody());
    const mailtoUrl = `mailto:${RESUME_DATA.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setStatus({
      type: 'info',
      text: `Your default email app was opened with a pre-filled draft to ${RESUME_DATA.email}. Because this static portfolio has no backend mail server, please send the email from your mail client (or use Copy Message below for webmail).`,
    });
  };

  const handleCopyDraft = async () => {
    const fullDraft = `To: ${RESUME_DATA.email}\nSubject: ${form.subject.trim() || '(No subject)'}\n\n${buildDraftBody()}`;
    try {
      await navigator.clipboard.writeText(fullDraft);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2000);
    } catch {
      setStatus({
        type: 'error',
        text: 'Clipboard access failed. Please copy your message manually.',
      });
    }
  };

  const contactCards = [
    {
      id: 'email',
      label: 'Email',
      value: RESUME_DATA.email,
      href: `mailto:${RESUME_DATA.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: RESUME_DATA.phone,
      href: RESUME_DATA.phoneHref,
      icon: Phone,
      copyable: true,
    },
    {
      id: 'location',
      label: 'Location',
      value: RESUME_DATA.location,
      href: null,
      icon: MapPin,
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let’s Connect"
          description="Interested in discussing entry-level Cloud Engineer roles, internships, or collaborative software projects? Feel free to reach out directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-300 dark:ring-blue-400/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {card.label}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          className="mt-0.5 block truncate text-sm font-semibold text-slate-900 transition hover:text-blue-600 sm:text-base dark:text-white dark:hover:text-blue-300"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>

                  {card.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(card.value, card.id)}
                      aria-label={`Copy ${card.label}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-600 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
                    >
                      {copiedField === card.id ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}

            {/* Social profiles card */}
            <div className="glass-card rounded-2xl p-5">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Profiles
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={RESUME_DATA.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#050816]/60 dark:text-slate-200 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
                >
                  <Linkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={RESUME_DATA.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:bg-[#050816]/60 dark:text-slate-200 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
                >
                  <Github className="h-4 w-4 text-slate-700 dark:text-slate-200" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Compose an Email
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Validates your message and prepares a pre-filled email draft in your default mail client.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Hiring Manager"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 dark:bg-[#050816]/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.name
                        ? 'border-rose-400 focus:ring-rose-500/30'
                        : 'border-slate-300/90 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700/80 dark:focus:border-blue-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 dark:bg-[#050816]/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-500/30'
                        : 'border-slate-300/90 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700/80 dark:focus:border-blue-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Cloud Engineer Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 dark:bg-[#050816]/80 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.subject
                      ? 'border-rose-400 focus:ring-rose-500/30'
                      : 'border-slate-300/90 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700/80 dark:focus:border-blue-400'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about the role, project, or conversation..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 dark:bg-[#050816]/80 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-500/30'
                      : 'border-slate-300/90 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700/80 dark:focus:border-blue-400'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    status.type === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-200'
                  }`}
                >
                  {status.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <p className="leading-relaxed">{status.text}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-white"
                >
                  {draftCopied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
