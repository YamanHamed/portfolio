import { motion } from "framer-motion";
import { Monitor, Smartphone, Server } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TICKS = Array.from({ length: 12 }).map((_, i) => {
  const a = (i * 30 * Math.PI) / 180;
  return {
    x1: 50 + 49 * Math.cos(a),
    y1: 50 + 49 * Math.sin(a),
    x2: 50 + 47 * Math.cos(a),
    y2: 50 + 47 * Math.sin(a),
  };
});

export default function About() {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: Monitor,
      title: t.about.pillars.interactive.title,
      desc: t.about.pillars.interactive.desc,
      angle: -90,
      color: "sage",
    },
    {
      icon: Smartphone,
      title: t.about.pillars.responsive.title,
      desc: t.about.pillars.responsive.desc,
      angle: 30,
      color: "sand",
    },
    {
      icon: Server,
      title: t.about.pillars.backend.title,
      desc: t.about.pillars.backend.desc,
      angle: 150,
      color: "sage",
    },
  ] as const;

  return (
    <section
      id="about"
      className="relative py-24 lg:py-36 noise-bg overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          style={{
            background:
              "radial-gradient(circle, rgba(55, 78, 65, 0.25) 0%, rgba(0, 0, 0, 0) 70%)",
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[60rem] w-[60rem] rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
        {/* LEFT — textual introduction */}
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-sm font-medium text-sage-400 tracking-widest uppercase"
          >
            <span className="h-px w-10 bg-sage-500" />
            {t.about.badge}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-6 font-display font-bold text-cream-50 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-balance"
          >
            {t.about.headingPrefix}
            <span className="text-sage-400">{t.about.headingIdea}</span>
            {t.about.headingTo}
            <span className="text-sand-400">{t.about.headingProduction}</span>.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 space-y-5 text-lg text-cream-200/70 leading-relaxed max-w-xl"
          >
            <p>{t.about.paragraph1}</p>
            <p>{t.about.paragraph2}</p>
          </motion.div>
        </div>

        {/* RIGHT — static orbit diagram */}
        <div className="relative h-[34rem] hidden lg:flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full border border-ink-600/50" />
          <div className="absolute h-[28rem] w-[28rem] rounded-full border border-ink-600/30 border-dashed" />
          <div
            className="absolute h-[34rem] w-[34rem] rounded-full border border-ink-700/20"
            style={{ animation: "orbit-spin 60s linear infinite" }}
          />

          <svg className="absolute h-[28rem] w-[28rem]" viewBox="0 0 100 100">
            {TICKS.map((tick, i) => (
              <line
                key={i}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke="#2a3731"
                strokeWidth="0.3"
              />
            ))}
          </svg>

          <div className="absolute h-[28rem] w-[28rem]">
            {pillars.map((pillar, i) => {
              const rad = (pillar.angle * Math.PI) / 180;
              const radius = 224;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  <div style={{ transform: "translate(-50%, -50%)" }}>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + i * 0.15,
                        type: "spring",
                        stiffness: 200,
                      }}
                      className="group relative flex h-32 w-32 flex-col items-center justify-center rounded-2xl border border-ink-600/60 bg-ink-900/95 p-3 text-center hover:border-sage-500/60 transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-900/60 text-sage-400 mb-2">
                        <Icon size={20} />
                      </div>
                      <p className="text-[11px] font-medium text-cream-100 leading-tight">
                        {pillar.title}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

          <svg
            className="absolute h-[28rem] w-[28rem] overflow-visible"
            viewBox="-224 -224 448 448"
          >
            {pillars.map((pillar, i) => {
              const rad = (pillar.angle * Math.PI) / 180;
              const x = Math.cos(rad) * 224;
              const y = Math.sin(rad) * 224;
              return (
                <motion.line
                  key={i}
                  x1={0}
                  y1={0}
                  x2={x}
                  y2={y}
                  stroke="#3d9049"
                  strokeWidth="0.5"
                  strokeDasharray="4 4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.3 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                />
              );
            })}
          </svg>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-ink-700 to-ink-900 border border-sage-500/30 shadow-[0_0_60px_-12px_rgba(61,144,73,0.5)]"
          >
            <div className="absolute inset-2 rounded-full border border-sage-500/20" />
            <div className="text-center">
              <div className="text-[10px] text-sage-400 tracking-widest uppercase mt-1">
                full-stack
              </div>
            </div>
            <span className="absolute inset-0 rounded-full border border-sage-500/30 animate-pulse-ring" />
          </motion.div>
        </div>

        {/* Mobile pillars */}
        <div className="lg:hidden space-y-4 mt-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 rounded-2xl border border-ink-700 bg-ink-800/60 p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage-900/60 text-sage-400">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-cream-50">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-cream-200/60 mt-1">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
