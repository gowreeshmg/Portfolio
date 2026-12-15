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
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full island-surface text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
          <Mail className="w-3.5 h-3.5 text-accent-blue dark:text-blue-400" />
          <span>Get in Touch</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight mb-4">
          Let’s Connect
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
          Open to AI/ML engineering roles, internships, and collaborative web &amp; computer vision projects.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Island: Direct Contact Details */}
        <div className="lg:col-span-5">
          <TiltIsland intensity={6} className="p-6 sm:p-7 space-y-4">
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg">
              Direct Details
            </h3>

            {/* Email */}
            <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-white dark:bg-white/10 text-accent-blue dark:text-blue-400 shadow-2xs">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Email</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs font-semibold text-slate-900 dark:text-white hover:text-accent-blue dark:hover:text-blue-400 truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(PERSONAL_INFO.email, 'email')}
                className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 shrink-0"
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
            <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white dark:bg-white/10 text-accent-indigo dark:text-indigo-400 shadow-2xs">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Phone</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-xs font-semibold text-slate-900 dark:text-white hover:text-accent-indigo dark:hover:text-indigo-400"
                  >
                    {PERSONAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(PERSONAL_INFO.phoneDisplay, 'phone')}
                className="p-1.5 rounded-lg hover:bg-slate-200/60 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400"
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
            <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white dark:bg-white/10 text-emerald-600 dark:text-emerald-400 shadow-2xs">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Location</div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2 grid grid-cols-2 gap-2.5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-slate-100/90 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-accent-blue dark:text-blue-400" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-slate-100/90 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 font-semibold text-xs text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </TiltIsland>
        </div>

        {/* Right Island: Message Form */}
        <div className="lg:col-span-7">
          <TiltIsland intensity={5} delay={0.08} className="p-6 sm:p-7">
            <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Recruiters and hiring managers: send a quick message directly.
            </p>

            {sent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-center space-y-2">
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
              <form onSubmit={handleSend} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-white text-slate-900 dark:text-white outline-hidden transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-white text-slate-900 dark:text-white outline-hidden transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, project ideas, or questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:bg-white dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-white text-slate-900 dark:text-white outline-hidden transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.99]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </TiltIsland>
        </div>
      </div>
    </section>
  );
};
