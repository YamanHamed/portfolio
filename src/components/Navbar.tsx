import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  variant?: "home" | "case-study";
  onBackHome?: () => void;
};

export default function Navbar({ variant = "home", onBackHome }: Props) {
  const { language, t, toggleLanguage, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const links = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.work, href: "#work" },
    { label: t.nav.tools, href: "#tools" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const BackArrowIcon = isRTL ? ArrowRight : ArrowLeft;

  useEffect(() => {
    if (variant === "case-study") {
      setScrolled(true);
      return;
    }
    const handle = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["about", "work", "tools", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 120 && r.bottom >= 120) {
          setActive(id);
          break;
        }
      }
    };
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [variant]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 start-0 w-full z-50 transition-all duration-500 ${
          scrolled || variant === "case-study"
            ? "backdrop-blur-xl bg-ink-950/70 border-b border-ink-700/40"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {variant === "home" ? (
            <a href="#hero" className="group flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sage-500 text-cream-50 font-display font-bold text-lg">
                Y
                <span className="absolute inset-0 rounded-xl border border-sage-400/40 group-hover:scale-125 transition-transform duration-500" />
              </span>
              <span className="font-display font-semibold text-cream-50 text-lg tracking-tight hidden sm:block">
                Yaman Hamed
              </span>
            </a>
          ) : (
            <button
              onClick={onBackHome}
              className="group flex items-center gap-3"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sage-500 text-cream-50 font-display font-bold text-lg">
                Y
              </span>
              <span className="font-display font-semibold text-cream-50 text-lg tracking-tight hidden sm:block group-hover:text-sage-400 transition-colors">
                Yaman Hamed
              </span>
            </button>
          )}

          {variant === "home" && (
            <>
              <div className="hidden md:flex items-center gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      active === link.href.slice(1)
                        ? "text-cream-50"
                        : "text-cream-200/60 hover:text-cream-50"
                    }`}
                  >
                    {link.label}
                    {active === link.href.slice(1) && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-ink-700/60 -z-10"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-3">
                <button
                  onClick={toggleLanguage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-800/40 px-3.5 py-1.5 text-xs font-semibold text-cream-200 hover:border-sage-500/50 hover:bg-ink-700/60 transition-colors"
                  aria-label="Toggle Language"
                >
                  <Globe size={14} className="text-sage-400" />
                  <span>{language === "en" ? "العربية" : "EN"}</span>
                </button>

                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 rounded-full bg-sage-500 px-5 py-2.5 text-sm font-semibold text-ink-950 overflow-hidden transition-transform hover:scale-105"
                >
                  <span className="relative z-10">{t.nav.letsTalk}</span>
                  <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-ink-950 animate-pulse" />
                </a>
              </div>
            </>
          )}

          {variant === "case-study" && (
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-800/40 px-3.5 py-1.5 text-xs font-semibold text-cream-200 hover:border-sage-500/50 hover:bg-ink-700/60 transition-colors"
              >
                <Globe size={14} className="text-sage-400" />
                <span>{language === "en" ? "العربية" : "EN"}</span>
              </button>

              <button
                onClick={onBackHome}
                className="group inline-flex items-center gap-2 text-sm font-medium text-cream-200/70 hover:text-cream-50 transition-colors"
              >
                <BackArrowIcon
                  size={16}
                  className={`transition-transform ${
                    isRTL
                      ? "group-hover:translate-x-1"
                      : "group-hover:-translate-x-1"
                  }`}
                />
                {t.nav.backToPortfolio}
              </button>
              <a
                href="#contact"
                onClick={onBackHome}
                className="group relative inline-flex items-center gap-2 rounded-full bg-sage-500 px-5 py-2.5 text-sm font-semibold text-ink-950 overflow-hidden transition-transform hover:scale-105"
              >
                <span className="relative z-10">{t.nav.letsTalk}</span>
                <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-ink-950 animate-pulse" />
              </a>
            </div>
          )}

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1 rounded-full border border-ink-600 bg-ink-800/40 px-3 py-1.5 text-xs font-semibold text-cream-200"
            >
              <Globe size={13} className="text-sage-400" />
              <span>{language === "en" ? "العربية" : "EN"}</span>
            </button>

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center justify-center h-10 w-10 rounded-lg text-cream-50"
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 right-0 z-40 md:hidden backdrop-blur-xl bg-ink-950/95 border-b border-ink-700/40"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {variant === "home" &&
                links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-xl text-lg font-medium text-cream-200/80 hover:bg-ink-700/40 hover:text-cream-50 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              {variant === "case-study" && (
                <button
                  onClick={() => {
                    setOpen(false);
                    onBackHome?.();
                  }}
                  className="px-4 py-3 rounded-xl text-lg font-medium text-cream-200/80 hover:bg-ink-700/40 hover:text-cream-50 transition-colors text-start"
                >
                  {t.nav.backToPortfolio}
                </button>
              )}
              <a
                href="#contact"
                onClick={() => {
                  setOpen(false);
                  if (variant === "case-study") onBackHome?.();
                }}
                className="mt-2 px-4 py-3 rounded-xl bg-sage-500 text-ink-950 text-center font-semibold"
              >
                {t.nav.letsTalk}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
