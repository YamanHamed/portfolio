import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const { t, isRTL } = useLanguage();
  const { scrollY } = useScroll();

  const blob1Y = useTransform(scrollY, [0, 1000], [0, 300]);
  const blob2Y = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div
          style={{
            y: blob1Y,
            background:
              "radial-gradient(circle, rgba(55, 78, 65, 0.35) 0%, rgba(0, 0, 0, 0) 70%)",
          }}
          className={`absolute -top-32 ${isRTL ? "-right-32" : "-left-32"} h-[42rem] w-[42rem] rounded-full will-change-transform`}
        />
        <motion.div
          style={{
            y: blob2Y,
            background:
              "radial-gradient(circle, rgba(214, 162, 94, 0.18) 0%, rgba(0, 0, 0, 0) 70%)",
          }}
          className={`absolute -bottom-40 ${isRTL ? "-left-24" : "-right-24"} h-[36rem] w-[36rem] rounded-full will-change-transform`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
      </div>

      <div
        className="absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #2a37331a 1px, transparent 1px), linear-gradient(to bottom, #2a37311a 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 rounded-full border border-sage-500/30 bg-sage-900/30 px-4 py-1.5 text-sm text-sage-300 mb-8"
        >
          <Sparkles size={14} />
          <span>{t.hero.badge}</span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display font-bold text-cream-50 text-6xl sm:text-7xl lg:text-9xl leading-[0.95] tracking-tighter text-balance"
        >
          {t.hero.titleFirst}
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-sage-400 via-sage-300 to-sand-400 bg-clip-text text-transparent">
              {t.hero.titleLast}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-sage-400 to-sand-400 rounded-full ${isRTL ? "origin-right" : "origin-left"}`}
            />
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-10 text-xl sm:text-2xl text-cream-200/70 max-w-2xl mx-auto leading-relaxed font-light text-balance"
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#work"
            className="group relative inline-flex items-center gap-3 rounded-full bg-cream-50 px-7 py-3.5 font-semibold text-ink-950 overflow-hidden transition-transform hover:scale-105"
          >
            <span className="relative z-10">{t.hero.primaryCta}</span>
            <ArrowDown
              size={18}
              className="relative z-10 group-hover:translate-y-1 transition-transform"
            />
            <span className="absolute inset-0 bg-sage-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-7 py-3.5 font-semibold text-cream-100 hover:bg-ink-700/40 transition-colors"
          >
            {t.hero.secondaryCta}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
