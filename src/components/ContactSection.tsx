import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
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
      `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <span>Get in Touch</span>
        </div>
        <h2 className="font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight mb-4">
          Let’s Connect
        </h2>
        <p className="text-slate-600 text-base leading-relaxed">
          Open to full-time AI/ML opportunities, internships, and collaborative software projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
        {/* Left Column: Direct Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="minimal-card rounded-2xl p-6 bg-white space-y-4">
            <h3 className="font-bold text-slate-900 text-lg">
              Contact Details
            </h3>

            {/* Email Card */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-2xs text-blue-600">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-medium">Email</div>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-semibold text-slate-900 hover:text-blue-600">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(PERSONAL_INFO.email, 'email')}
                className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-500"
                title="Copy Email"
              >
                {copied === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white shadow-2xs text-purple-600">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-medium">Phone</div>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-xs font-semibold text-slate-900 hover:text-purple-600">
                    {PERSONAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyText(PERSONAL_INFO.phone, 'phone')}
                className="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-500"
                title="Copy Phone"
              >
                {copied === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Location */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white shadow-2xs text-emerald-600">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-medium">Location</div>
                <div className="text-xs font-semibold text-slate-900">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-medium text-xs text-slate-800 flex items-center justify-center gap-2 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-medium text-xs text-slate-800 flex items-center justify-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-900" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Form */}
        <div className="lg:col-span-7">
          <div className="minimal-card rounded-2xl p-6 sm:p-7 bg-white">
            <h3 className="font-bold text-slate-900 text-lg mb-1">
              Send a Message
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Recruiters and hiring managers: send a quick inquiry.
            </p>

            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">
                  Message Prepared
                </h4>
                <p className="text-xs text-slate-600">
                  Your email client has opened with this inquiry. Thank you for connecting!
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-medium text-xs mt-2"
                >
                  Reset Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-4 text-xs">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-900 text-slate-900 outline-hidden transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-900 text-slate-900 outline-hidden transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role specifics or opportunity details..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-900 text-slate-900 outline-hidden transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
