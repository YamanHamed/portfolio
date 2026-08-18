import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Dumbbell,
  Users,
  Gamepad2,
  Layers,
  Database,
  Zap,
  ArrowRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useProjects, type Project } from "@/data/projects";

type Props = {
  onSelectProject: (slug: string) => void;
};

// Bilingual UI labels for static section text
const t = {
  en: {
    liveDashboard: "Live Dashboard",
    hoverReveal: "Hover to reveal",
    gamesInfo: "5 Games · Pure Logic",
    gamesTech: "DOM · Events · State",
    viewCaseStudy: "View case study",
    selectedWork: "Selected Work",
    titlePart1: "Projects built end-to-end,",
    titlePart2: " from database to pixel.",
    haveProject: "Have a project in mind?",
  },
  ar: {
    liveDashboard: "لوحة تحكم حية",
    hoverReveal: "مرر المؤشر للكشف",
    gamesInfo: "٥ ألعاب · منطق برمجي بحت",
    gamesTech: "DOM · الأحداث · إدارة الحالة",
    viewCaseStudy: "عرض دراسة الحالة",
    selectedWork: "أعمال مختارة",
    titlePart1: " مشاريع تم بناؤها ",
    titlePart2: " بالكامل،",
    haveProject: "هل لديك مشروع في ذهنك؟",
  },
};

function FloatingViewport({ project }: { project: Project }) {
  const { language } = useLanguage();
  const strings = t[language as "en" | "ar"] || t.en;
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Use MotionValues to bypass React state re-renders on mouse move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse values using Framer Motion springs
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), {
    damping: 20,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    damping: 20,
    stiffness: 200,
  });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Update motion values directly (0 React re-renders)
    mouseX.set((e.clientX - r.left) / r.width - 0.5);
    mouseY.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative aspect-[4/3] w-full"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        animate={{ scale: hovered ? 1.03 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative h-full w-full preserve-3d will-change-transform"
      >
        <div className="absolute inset-0 rounded-2xl overflow-hidden border border-ink-600/60 bg-ink-800 shadow-2xl">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-700 bg-ink-900/80">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-sage-400/70" />
            <div className="ml-3 flex-1 h-5 rounded-md bg-ink-700/60" />
          </div>
          <div className="relative h-full overflow-hidden">
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
            <motion.div
              animate={{ y: hovered ? -8 : 0 }}
              className="absolute bottom-4 left-4 rounded-xl bg-ink-900/95 border border-sage-500/30 p-3"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="flex items-center gap-2 text-sage-400">
                <Database size={14} />
                <span className="text-xs font-semibold text-cream-50">
                  {strings.liveDashboard}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -top-5 -right-5 h-16 w-16 rounded-xl bg-sage-900 border border-sage-500/40 flex items-center justify-center shadow-lg"
          style={{ transform: "translateZ(60px)" }}
        >
          <Dumbbell className="text-sage-400" size={24} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function MotionMask({ project }: { project: Project }) {
  const { language } = useLanguage();
  const strings = t[language as "en" | "ar"] || t.en;
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink-600/60 bg-ink-800"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 40%, #d6a25e40 0%, transparent 50%), radial-gradient(circle at 70% 60%, #3d904940 0%, transparent 50%)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
      >
        {[
          [80, 80],
          [200, 60],
          [320, 100],
          [120, 200],
          [280, 220],
          [180, 150],
        ].map((pos, i) => (
          <g key={i}>
            <motion.circle
              cx={pos[0]}
              cy={pos[1]}
              r="4"
              fill={hovered ? "#d6a25e" : "#3d9049"}
              animate={{ scale: hovered ? 1.5 : 1 }}
              transition={{ delay: i * 0.05 }}
            />
            {i < 5 && (
              <motion.line
                x1={pos[0]}
                y1={pos[1]}
                x2={[80, 200, 320, 120, 280, 180][i]}
                y2={[80, 60, 100, 200, 220, 150][i]}
                stroke={hovered ? "#d6a25e40" : "#3d904930"}
                strokeWidth="1"
                animate={{ opacity: hovered ? 0.8 : 0.3 }}
              />
            )}
          </g>
        ))}
      </svg>
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={project.image}
              alt={project.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink-950/40" />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        animate={{ scale: hovered ? 0 : 1 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-sand-900/90 border border-sand-500/40 shadow-lg">
          <Users className="text-sand-400" size={32} />
        </div>
      </motion.div>
      <div className="absolute bottom-4 right-4 text-xs text-cream-200/50 flex items-center gap-1 pointer-events-none">
        <Zap size={12} className="text-sand-400" />
        {strings.hoverReveal}
      </div>
    </div>
  );
}

function HoverReveal({ project }: { project: Project }) {
  const { language } = useLanguage();
  const strings = t[language as "en" | "ar"] || t.en;
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink-600/60"
    >
      <motion.img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
      <div className="absolute inset-0 grid grid-cols-3 gap-2 p-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 0.15 : 0 }}
            className="rounded-lg border border-sage-400/40 bg-sage-500/10 pointer-events-none"
          />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            y: hovered ? -20 : 0,
            rotate: hovered ? -8 : 0,
          }}
          className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ink-900/95 border border-sage-500/40 shadow-xl"
        >
          <Gamepad2 className="text-sage-400" size={32} />
        </motion.div>
      </div>
      <motion.div
        animate={{ y: hovered ? 0 : 40 }}
        initial={{ y: 40 }}
        className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between bg-ink-900/95 border-t border-ink-700/50"
      >
        <span className="text-sm font-semibold text-cream-50">
          {strings.gamesInfo}
        </span>
        <span className="text-xs text-sage-400">{strings.gamesTech}</span>
      </motion.div>
    </div>
  );
}

function ProjectCard({
  project,
  i,
  onSelect,
}: {
  project: Project;
  i: number;
  onSelect: (slug: string) => void;
}) {
  const { language } = useLanguage();
  const strings = t[language as "en" | "ar"] || t.en;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const isReversed = i % 2 === 1;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        isReversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div style={{ y }} className="will-change-transform">
        {project.feature === "floating-viewport" && (
          <FloatingViewport project={project} />
        )}
        {project.feature === "motion-mask" && <MotionMask project={project} />}
        {project.feature === "hover-reveal" && (
          <HoverReveal project={project} />
        )}
      </motion.div>

      <div>
        <div className="flex items-center gap-4 mb-5">
          <span className="font-display text-5xl font-bold text-ink-600">
            {project.index}
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-ink-600 to-transparent" />
          <span className="text-xs text-sage-400 tracking-widest uppercase">
            {project.category}
          </span>
        </div>

        <h3 className="font-display font-bold text-cream-50 text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-5">
          {project.title}
        </h3>

        <p className="text-lg text-cream-200/70 leading-relaxed mb-6 max-w-lg">
          {project.description}
        </p>

        <ul className="space-y-3 mb-8">
          {project.highlights.map((h, j) => (
            <li key={j} className="flex items-start gap-3 text-cream-200/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink-600 bg-ink-800/60 px-3.5 py-1.5 text-sm text-cream-200/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onSelect(project.slug)}
          className="group inline-flex items-center gap-2 text-cream-50 font-medium hover:text-sage-400 transition-colors"
        >
          <span>{strings.viewCaseStudy}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-600 group-hover:border-sage-500 group-hover:bg-sage-900/30 transition-colors">
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </span>
        </button>
        <div className="flex items-center gap-3 mt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Live Website"
              className="p-2.5 rounded-xl border border-ink-700 bg-ink-800/60 text-cream-200/80 hover:text-sage-400 hover:border-sage-500/40 transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Source Code on GitHub"
              className="p-2.5 rounded-xl border border-ink-700 bg-ink-800/60 text-cream-200/80 hover:text-sage-400 hover:border-sage-500/40 transition-colors"
            >
              <Github size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ onSelectProject }: Props) {
  const { language } = useLanguage();
  const strings = t[language as "en" | "ar"] || t.en;
  const { projects } = useProjects();

  return (
    <section
      id="work"
      className="relative py-32 lg:py-48 noise-bg overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          style={{
            background:
              "radial-gradient(circle, rgba(61, 144, 73, 0.15) 0%, rgba(0, 0, 0, 0) 70%)",
          }}
          className="absolute top-1/4 left-1/4 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 lg:mb-32"
        >
          <div className="flex items-center gap-3 mb-6">
            <Layers className="text-sage-400" size={20} />
            <span className="text-sm font-medium text-sage-400 tracking-widest uppercase">
              {strings.selectedWork}
            </span>
          </div>
          <h2 className="font-display font-bold text-cream-50 text-5xl sm:text-6xl lg:text-7xl tracking-tight text-balance max-w-3xl">
            {strings.titlePart1}
            <span className="text-cream-200/40">{strings.titlePart2}</span>
          </h2>
        </motion.div>

        <div className="space-y-32 lg:space-y-48">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              i={i}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-cream-200/60 hover:text-cream-50 transition-colors"
          >
            <span className="text-lg">{strings.haveProject}</span>
            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
