import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Send, Check, Phone, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { sendTelegramMessage } from "@/utils/telegram";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;

    // Extract input values without triggering input re-renders
    const formData = new FormData(formElement);
    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!name || !email || !message) return;

    setIsSubmitting(true);

    const success = await sendTelegramMessage({ name, email, message });

    setIsSubmitting(false);

    if (success) {
      setSent(true);
      formElement.reset(); // Clear form fields
      setTimeout(() => setSent(false), 4000);
    } else {
      // Fallback: mailto if API request fails
      const subject = encodeURIComponent(
        `${t.contact.form.subjectTemplate} ${name}`,
      );
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:yamanhamed200@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-32 lg:pt-48 pb-12 noise-bg overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[50rem] w-[50rem] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(61, 144, 73, 0.12) 0%, rgba(0, 0, 0, 0) 70%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Big headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 will-change-transform"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sage-500/30 bg-sage-900/30 px-4 py-1.5 text-sm text-sage-300 mb-8">
            <span className="h-2 w-2 rounded-full bg-sage-400 animate-pulse" />
            {t.contact.badge}
          </div>
          <h2 className="font-display font-bold text-cream-50 text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.95] text-balance">
            {t.contact.titleMain}
            <br />
            <span className="bg-gradient-to-r from-sage-400 to-sand-400 bg-clip-text text-transparent">
              {t.contact.titleAccent}
            </span>
          </h2>
          <p className="mt-8 text-xl text-cream-200/60 max-w-xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 rounded-3xl border border-ink-700 bg-ink-800/40 p-8 lg:p-10 will-change-transform"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-cream-200/60 mb-2">
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full rounded-xl bg-ink-900 border border-ink-600 px-4 py-3 text-cream-50 placeholder:text-cream-200/30 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-cream-200/60 mb-2">
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full rounded-xl bg-ink-900 border border-ink-600 px-4 py-3 text-cream-50 placeholder:text-cream-200/30 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-cream-200/60 mb-2">
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full rounded-xl bg-ink-900 border border-ink-600 px-4 py-3 text-cream-50 placeholder:text-cream-200/30 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex items-center gap-3 rounded-full bg-sage-500 px-7 py-3.5 font-semibold text-ink-950 overflow-hidden transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 w-full sm:w-auto justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>{t.contact.form.btnSending}</span>
                  </>
                ) : sent ? (
                  <>
                    <Check size={18} />
                    <span>{t.contact.form.btnSuccess}</span>
                  </>
                ) : (
                  <>
                    <Send
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                    <span>{t.contact.form.btnDefault}</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact channels */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-4 will-change-transform"
          >
            <div className="group flex items-center justify-between rounded-2xl border border-ink-700 bg-ink-800/40 p-6 hover:border-sage-500/40 hover:bg-ink-800/70 transition-colors">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <Mail size={18} className="text-sage-400" />
                  <span className="text-cream-200/50 text-sm">
                    {t.contact.emailLabel}
                  </span>
                </div>
                <p className="font-medium text-cream-50 cursor-text">
                  yamanhamed200@gmail.com
                </p>
              </div>
            </div>

            <div className="group flex items-center justify-between rounded-2xl border border-ink-700 bg-ink-800/40 p-6 hover:border-sage-500/40 hover:bg-ink-800/70 transition-colors">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <Phone size={18} className="text-sage-400" />
                  <span className="text-cream-200/50 text-sm">
                    {t.contact.phoneLabel}
                  </span>
                </div>
                <p className="font-medium text-cream-50 cursor-text">
                  <span dir="ltr" className="inline-block">
                    +963 938 631 204
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-ink-700 bg-ink-800/40 p-6">
              <p className="text-cream-200/50 text-sm mb-4">
                {t.contact.socialsLabel}
              </p>
              <div className="flex gap-3">
                {t.contact.socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-600 text-cream-200/60 hover:border-sage-500/50 hover:text-sage-400 hover:bg-ink-700/40 transition-colors"
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-sage-500/20 bg-sage-900/20 p-6">
              <p className="text-sage-300 text-sm leading-relaxed">
                {t.contact.infoBox}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer bar */}
        <div className="mt-24 pt-8 border-t border-ink-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream-200/40">
            © {new Date().getFullYear()} {t.contact.footerText}
          </p>
          <a
            href="#hero"
            className="text-sm text-cream-200/40 hover:text-sage-400 transition-colors flex items-center gap-1"
          >
            {t.contact.backToTop}
            <ArrowUpRight size={14} className="rotate-[-45deg]" />
          </a>
        </div>
      </div>
    </section>
  );
}
