import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Wrench } from "lucide-react";

const accentMap: Record<
  string,
  { text: string; border: string; bg: string; glow: string }
> = {
  sage: {
    text: "text-sage-400",
    border: "border-sage-500/30",
    bg: "bg-sage-900/30",
    glow: "shadow-[0_0_40px_-12px_rgba(61,144,73,0.4)]",
  },
  sand: {
    text: "text-sand-400",
    border: "border-sand-500/30",
    bg: "bg-sand-600/10",
    glow: "shadow-[0_0_40px_-12px_rgba(214,162,94,0.4)]",
  },
};

export default function Tools() {
  const { t } = useLanguage();
  return (
    <section id="tools" className="relative py-32 lg:py-48 noise-bg">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-sand-600/8 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 lg:mb-28"
        >
          <div className="flex items-center gap-3 mb-6">
            <Wrench className="text-sage-400" size={20} />
            <span className="text-sm font-medium text-sage-400 tracking-widest uppercase">
              {t.tools.badge}
            </span>
          </div>
          <h2 className="font-display font-bold text-cream-50 text-5xl sm:text-6xl lg:text-7xl tracking-tight text-balance max-w-3xl">
            {t.tools.titleMain}
            <span className="text-cream-200/40"> {t.tools.titleAccent}</span>
          </h2>
        </motion.div>

        {/* Domain cards */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {t.tools.domains.map((domain, di) => {
            const accent = accentMap[domain.accent];
            const DomainIcon = domain.icon;
            return (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: di * 0.12 }}
                className={`group relative rounded-3xl border ${accent.border} bg-ink-800/40 p-8 hover:bg-ink-800/70 transition-colors overflow-hidden`}
              >
                {/* Hover glow */}
                <div
                  className={`absolute -top-20 -right-20 h-40 w-40 rounded-full ${accent.bg} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                />

                <div className="relative">
                  {/* Domain header */}
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accent.bg} ${accent.text}`}
                    >
                      <DomainIcon size={26} />
                    </div>
                    <span className="font-display text-6xl font-bold text-ink-700/50 group-hover:text-ink-600/60 transition-colors">
                      0{di + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-cream-50 text-2xl mt-4">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-cream-200/50 mt-1 mb-8">
                    {domain.desc}
                  </p>

                  {/* Tool list */}
                  <div className="space-y-1">
                    {domain.tools.map((tool, ti) => {
                      const ToolIcon = tool.icon;
                      return (
                        <motion.div
                          key={tool.name}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: di * 0.12 + 0.2 + ti * 0.06 }}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-ink-700/40 transition-colors group/tool"
                        >
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent.bg} ${accent.text} group-hover/tool:scale-110 transition-transform`}
                          >
                            <ToolIcon size={16} />
                          </div>
                          <span className="font-medium text-cream-100 group-hover/tool:text-cream-50 transition-colors">
                            {tool.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
