import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, FolderGit2, Mail, MapPin, Send, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const { contact, personal } = PORTFOLIO_DATA;
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const [validationError, setValidationError] = useState('');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const bodyLines = [
      `Hi Renuka,`,
      '',
      messageText.trim(),
      '',
      `From: ${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`,
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    return `mailto:${personal.emailPlaceholder}?subject=${subject}&body=${body}`;
  };

  const handleOpenEmailClient = (event: FormEvent) => {
    event.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      setValidationError('Please enter your name and a message before continuing.');
      return;
    }

    setValidationError('');
    const mailtoLink = document.createElement('a');
    mailtoLink.href = buildMailtoHref();
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    document.body.removeChild(mailtoLink);

    setDraftOpened(true);
    setTimeout(() => setDraftOpened(false), 3500);
  };

  const handleCopyDraft = async () => {
    if (!senderName.trim() || !messageText.trim()) {
      setValidationError('Please enter your name and a message before copying.');
      return;
    }

    setValidationError('');
    const formattedDraft = [
      `To: ${personal.name} <${personal.emailPlaceholder}>`,
      `From: ${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`,
      '',
      messageText.trim(),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formattedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setValidationError('Clipboard access is unavailable. Please copy your message manually.');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#080F20]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeader
          index="07."
          title="Contact"
          description={contact.intro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Channels List */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] divide-y divide-white/10 px-6"
          >
            {contact.channels.map((channel) => (
              <div key={channel.id} className="py-5 flex items-start justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                    {channel.id === 'email' && (
                      <Mail className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    )}
                    {channel.id === 'github' && (
                      <FolderGit2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    )}
                    {channel.id === 'linkedin' && (
                      <User className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    )}
                    {channel.id === 'location' && (
                      <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    )}
                    <span>{channel.label}</span>
                  </div>

                  {channel.href ? (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#38BDF8] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                    >
                      <span>{channel.value}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    </a>
                  ) : (
                    <p
                      className={`text-sm sm:text-base font-medium break-all ${
                        channel.isPlaceholder ? 'font-mono text-sm text-[#CBD5E1]' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {channel.value}
                    </p>
                  )}

                  <p className="text-xs text-[#94A3B8]">{channel.helperText}</p>
                </div>

                {channel.isPlaceholder && (
                  <span className="font-mono text-xs text-[#38BDF8] bg-[#2563EB]/15 border border-[#38BDF8]/25 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 mt-0.5">
                    Editable
                  </span>
                )}
              </div>
            ))}
          </motion.div>

          {/* Email Draft & Mailto Composer */}
          <motion.form
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleOpenEmailClient}
            className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0B1222]/90 shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-6 sm:p-8 space-y-5"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#F8FAFC]">Compose a Message Draft</h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Opens your email app with a pre-filled draft to{' '}
                <span className="font-mono text-[#CBD5E1]">{personal.emailPlaceholder}</span> or copies the message to your clipboard.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/15 bg-[#060B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                >
                  Your Email (Optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-white/15 bg-[#060B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Write a message about a project, coursework, or opportunity..."
                className="w-full rounded-lg border border-white/15 bg-[#060B18] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25 resize-y"
              />
            </div>

            {validationError && (
              <p role="alert" className="text-xs font-medium text-[#F87171]">
                {validationError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-medium shadow-[0_0_20px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
              >
                {draftOpened ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Email Draft Opened</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-[#0F172A] hover:border-[#38BDF8]/50 text-[#F8FAFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>Copy Draft</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[#64748B]">
              Draft mode — opens your local mail client instead of sending through a backend server.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
