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
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="island-surface bg-gradient-to-br from-white via-[#F0F9FF] to-[#E0F2FE] dark:from-[#0C192C] dark:to-[#122642] border-sky-200/85 dark:border-sky-400/25 rounded-3xl px-6 py-6 sm:px-10 sm:py-7 text-center max-w-2xl mx-auto mb-12 shadow-island dark:shadow-island-dark"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100/90 dark:bg-sky-500/20 border border-sky-200/80 dark:border-sky-400/25 text-xs font-semibold text-sky-800 dark:text-sky-200 mb-3">
          <Mail className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
          <span>Get in Touch</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-3">
          Let’s Connect
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          Open to AI/ML engineering roles, internships, and collaborative web &amp; computer vision projects.
        </p>
      </motion.div>

      {/* Equal-height stretched islands */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch text-left">
        {/* Left Island: Harmonious Emerald-Teal Direct Contact Card */}
        <div className="lg:col-span-5 min-w-0 flex">
          <TiltIsland
            intensity={6}
            className="p-0 flex flex-col justify-between bg-gradient-to-br from-white via-[#F0FDF9] to-[#DDFBF0] dark:from-[#0A1D1B] dark:to-[#102B26] border-emerald-200/90 dark:border-emerald-400/25"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500" />
            <div className="p-5 sm:p-7 flex flex-col justify-between flex-1">
              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                    Direct Details
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    Reach out directly via email, phone, or social links.
                  </p>
                </div>

                {/* Email */}
                <div className="p-3.5 rounded-2xl bg-white/85 dark:bg-white/[0.06] border border-emerald-200/75 dark:border-white/15 flex items-center justify-between gap-2 shadow-2xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-200/70 dark:border-blue-400/25 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Email</div>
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
                    className="p-1.5 rounded-lg hover:bg-emerald-100/80 dark:hover:bg-white/15 text-slate-500 dark:text-slate-300 shrink-0 transition-colors"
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
                <div className="p-3.5 rounded-2xl bg-white/85 dark:bg-white/[0.06] border border-emerald-200/75 dark:border-white/15 flex items-center justify-between gap-2 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-400/25 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Phone</div>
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
                    className="p-1.5 rounded-lg hover:bg-emerald-100/80 dark:hover:bg-white/15 text-slate-500 dark:text-slate-300 shrink-0 transition-colors"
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
                <div className="p-3.5 rounded-2xl bg-white/85 dark:bg-white/[0.06] border border-emerald-200/75 dark:border-white/15 flex items-center gap-3 shadow-2xs">
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-400/25 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Location</div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom-anchored Social Links */}
              <div className="pt-4 mt-auto border-t border-emerald-200/70 dark:border-white/15 grid grid-cols-2 gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2.5 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-emerald-200/80 dark:border-white/15 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors shadow-2xs"
                >
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2.5 rounded-xl bg-white/90 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 border border-emerald-200/80 dark:border-white/15 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors shadow-2xs"
                >
                  <Github className="w-4 h-4 text-slate-800 dark:text-slate-200" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </TiltIsland>
        </div>

        {/* Right Island: Luminous Sky-Azure Message Form */}
        <div className="lg:col-span-7 min-w-0 flex">
          <TiltIsland
            intensity={5}
            delay={0.08}
            className="p-0 flex flex-col justify-between bg-gradient-to-br from-white via-[#F6FAFF] to-[#E0F2FE]/80 dark:from-[#0E182D] dark:to-[#132342] border-sky-200/85 dark:border-sky-400/25"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500" />
            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
            <div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
                Send a Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-5">
                Recruiters and hiring managers: send a quick message directly.
              </p>
            </div>

            {sent ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-center space-y-2">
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
                  className="px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium text-xs mt-2"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-hidden transition-colors"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-hidden transition-colors"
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-blue-400 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-hidden transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-auto rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99]"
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
