import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TiltIsland } from './ui/TiltIsland';
import { sound } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const copyText = (text: string, type: 'email' | 'phone') => {
    sound.playClick();
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    sound.playSuccess();
    setSent(true);

    const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Architectural Left-Aligned Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-slate-300/65 dark:border-white/10 text-left"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            06 / Get in Touch
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mt-1.5">
            Let’s Connect
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
          Open to AI/ML engineering roles, internships, and collaborative web &amp; computer vision projects.
        </p>
      </motion.div>

      {/* Equal-height stretched architectural islands */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch text-left">
        {/* Left Island: Clean Crisp Studio Details */}
        <div className="lg:col-span-5 min-w-0 flex">
          <TiltIsland
            intensity={4}
            className="p-0 flex flex-col justify-between bg-[#F5FBF8] dark:bg-[#091815] border-emerald-200/85 dark:border-emerald-400/20"
          >
            <div className="h-[3px] w-full bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500" />
            <div className="p-5 sm:p-7 flex flex-col justify-between flex-1">
            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                  Direct Details
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Reach out directly via email, phone, or social links.
                </p>
              </div>

              {/* Email */}
              <div className="p-3.5 rounded-xl bg-white/95 dark:bg-white/[0.05] border border-slate-200/85 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/10 text-blue-600 dark:text-blue-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Email
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PERSONAL_INFO.email, 'email')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0 transition-colors"
                  title="Copy Email"
                >
                  {copied === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="p-3.5 rounded-xl bg-white/95 dark:bg-white/[0.05] border border-slate-200/85 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Phone
                    </div>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-xs font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      {PERSONAL_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyText(PERSONAL_INFO.phoneDisplay, 'phone')}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0 transition-colors"
                  title="Copy Phone"
                >
                  {copied === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-3.5 rounded-xl bg-white/95 dark:bg-white/[0.05] border border-slate-200/85 dark:border-white/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Location
                  </div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-anchored Social Links */}
            <div className="pt-4 mt-auto border-t border-slate-200/75 dark:border-white/10 grid grid-cols-2 gap-2.5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-lg bg-white/95 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200/85 dark:border-white/15 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-lg bg-white/95 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-slate-200/85 dark:border-white/15 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
                <span>GitHub</span>
              </a>
            </div>
            </div>
          </TiltIsland>
        </div>

        {/* Right Island: Message Form */}
        <div className="lg:col-span-7 min-w-0 flex">
          <TiltIsland
            intensity={4}
            delay={0.06}
            className="p-0 flex flex-col justify-between bg-[#F5F9FC] dark:bg-[#0C1625] border-sky-200/85 dark:border-sky-400/20"
          >
            <div className="h-[3px] w-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500" />
            <div className="p-5 sm:p-7 flex flex-col justify-between flex-1">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                Send a Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-5">
                Recruiters and hiring managers: send a quick message directly.
              </p>
            </div>

            {sent ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  Message Ready in Email Client
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Your default email application has opened with this message pre-filled.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-4 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium text-xs mt-2"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="flex-1 flex flex-col justify-between space-y-4 text-xs">
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-200 block mb-1">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share role details, project ideas, or questions..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/95 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-auto rounded-lg bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
            </div>
          </TiltIsland>
        </div>
      </div>
    </section>
  );
};
