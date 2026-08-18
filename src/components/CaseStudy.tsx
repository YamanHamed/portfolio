import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Target,
  Lightbulb,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Zap,
  type LucideIcon,
  Github,
  ExternalLink,
} from "lucide-react";
import type { Project, GalleryImage } from "@/data/projects";
import { useProjects } from "@/data/projects"; // <-- Changed to hook
import { useLanguage } from "@/context/LanguageContext";
const accentMap = {
  sage: {
    text: "text-sage-400",
    border: "border-sage-500/30",
    bg: "bg-sage-900/30",
    radial: "rgba(61, 144, 73, 0.15)",
    pillBorder: "border-sage-500/30",
    pillBg: "bg-sage-900/30",
    btnPrimary: "bg-sage-500 hover:bg-sage-400",
    btnSecondaryHover: "hover:border-sage-500/50 hover:text-sage-400",
  },
  sand: {
    text: "text-sand-400",
    border: "border-sand-500/30",
    bg: "bg-sand-600/10",
    radial: "rgba(214, 162, 94, 0.15)",
    pillBorder: "border-sand-500/30",
    pillBg: "bg-sand-600/10",
    btnPrimary: "bg-sand-500 hover:bg-sand-400",
    btnSecondaryHover: "hover:border-sand-500/50 hover:text-sand-400",
  },
};

/* ── Gallery image treatments ────────────────────────────── */

function BrowserFrame({ image }: { image: GalleryImage }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-600/60 bg-ink-800 shadow-2xl">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-ink-700 bg-ink-900/80">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-sage-400/70" />
        <div className="ml-3 flex-1 h-5 rounded-md bg-ink-700/60" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image.url}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

function FloatingCard({ image }: { image: GalleryImage }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-ink-600/60 bg-ink-800 shadow-xl transition-transform duration-500 hover:-translate-y-2 will-change-transform">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image.url}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-sm font-medium text-cream-50">{image.caption}</p>
        </div>
      </div>
    </div>
  );
}

function FullBleedPanel({ image }: { image: GalleryImage }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-ink-600/60 h-full min-h-[20rem]">
      <img
        src={image.url}
        alt={image.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-6 left-6 right-6">
        <p className="text-sm font-medium text-cream-50">{image.caption}</p>
      </div>
    </div>
  );
}

function MobileFrame({ image }: { image: GalleryImage }) {
  return (
    <div className="group relative mx-auto w-48 sm:w-56">
      <div className="relative overflow-hidden rounded-[2rem] border-4 border-ink-700 bg-ink-900 shadow-2xl">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-20 rounded-b-xl bg-ink-700 z-10" />
        <div className="relative aspect-[9/19] overflow-hidden">
          <img
            src={image.url}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent pointer-events-none" />
        </div>
      </div>
      <p className="text-center text-sm text-cream-200/60 mt-4">
        {image.caption}
      </p>
    </div>
  );
}

function GalleryImageRenderer({ image }: { image: GalleryImage }) {
  switch (image.treatment) {
    case "browser":
      return <BrowserFrame image={image} />;
    case "floating":
      return <FloatingCard image={image} />;
    case "fullbleed":
      return <FullBleedPanel image={image} />;
    case "mobile":
      return <MobileFrame image={image} />;
  }
}

/* ── Tech highlight icon picker ──────────────────────────── */

const HIGHLIGHT_ICONS: LucideIcon[] = [Code2, Database, Layers, Zap];

/* ── Main CaseStudy component ────────────────────────────── */

type Props = {
  project: Project;
  onBack: () => void;
  onNavigate: (slug: string) => void;
};

export default function CaseStudy({ project, onBack, onNavigate }: Props) {
  const { getNextProject } = useProjects();
  const { t } = useLanguage();

  const accent = accentMap[project.accent];
  const nextProject = getNextProject(project.slug);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: pageScrollYProgress } = useScroll();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
  });

  const heroY = useTransform(heroScrollProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.5], [1, 0]);

  // Scroll to top on mount / project change using standard parameters
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  const Icon = project.icon;

  return (
    <div className="relative">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sage-500 z-[60] origin-left"
        style={{ scaleX: pageScrollYProgress }}
      />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-end overflow-hidden noise-bg pt-20"
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 -z-10 will-change-transform"
        >
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full pb-16 lg:pb-24 relative z-10">
          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={onBack}
            className="group mb-12 inline-flex items-center gap-2 text-sm text-cream-200/70 hover:text-cream-50 transition-colors"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            {t.caseStudy.backToPortfolio}
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent.bg} ${accent.text}`}
            >
              <Icon size={24} />
            </div>
            <span
              className={`text-sm font-medium ${accent.text} tracking-widest uppercase`}
            >
              {project.category}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display font-bold text-cream-50 text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.95] text-balance"
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 text-xl sm:text-2xl text-cream-200/70 max-w-2xl font-light"
          >
            {project.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full border ${accent.pillBorder} ${accent.pillBg} px-4 py-1.5 text-sm text-cream-100`}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full ${accent.btnPrimary} px-6 py-2.5 text-sm font-semibold text-ink-950 transition-colors`}
              >
                <span>{t.projects.viewLive}</span>
                <ExternalLink size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800/80 px-6 py-2.5 text-sm font-semibold text-cream-100 ${accent.btnSecondaryHover} transition-colors`}
              >
                <Github size={16} />
                <span>{t.projects.viewCode}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── About / Overview Section ──────────────────────── */}
      <section className="relative py-32 lg:py-48 noise-bg">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="will-change-transform"
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className={`h-px w-10 ${accent.text === "text-sage-400" ? "bg-sage-500" : "bg-sand-500"}`}
              />
              <span
                className={`text-sm font-medium ${accent.text} tracking-widest uppercase`}
              >
                {t.caseStudy.aboutProject}
              </span>
            </div>

            <h2 className="font-display font-bold text-cream-50 text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-8 text-balance">
              {project.tagline}.
            </h2>

            <p className="text-lg sm:text-xl text-cream-200/70 leading-relaxed">
              {project.overview}
            </p>
          </motion.div>

          {/* Goals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-16 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-8">
              <Target size={20} className={accent.text} />
              <h3 className="font-display font-semibold text-cream-50 text-xl">
                {t.caseStudy.goals}
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.goals.map((goal, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 rounded-2xl border border-ink-700 bg-ink-800/40 p-5 will-change-transform"
                >
                  <CheckCircle2
                    size={18}
                    className={`shrink-0 mt-0.5 ${accent.text}`}
                  />
                  <span className="text-cream-200/80">{goal}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Problem solved */}
          {project.problemSolved && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className={`mt-16 rounded-3xl border ${accent.border} ${accent.bg} p-8 lg:p-10 will-change-transform`}
            >
              <div className="flex items-center gap-3 mb-5">
                <Lightbulb size={22} className={accent.text} />
                <h3 className="font-display font-semibold text-cream-50 text-xl">
                  {t.caseStudy.problemSolved}
                </h3>
              </div>
              <p className="text-lg text-cream-200/80 leading-relaxed">
                {project.problemSolved}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Preview / Gallery Section ─────────────────────── */}
      <section className="relative py-32 lg:py-48 bg-ink-900/40 noise-bg overflow-hidden">
        {/* Zero-cost radial gradient glow replacing blur-[140px] */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[32rem] w-[32rem] rounded-full"
            style={{
              background: `radial-gradient(circle, ${accent.radial} 0%, rgba(0, 0, 0, 0) 70%)`,
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 lg:mb-24 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className={`h-px w-10 ${accent.text === "text-sage-400" ? "bg-sage-500" : "bg-sand-500"}`}
              />
              <span
                className={`text-sm font-medium ${accent.text} tracking-widest uppercase`}
              >
                {t.caseStudy.preview}
              </span>
            </div>
            <h2 className="font-display font-bold text-cream-50 text-4xl sm:text-5xl lg:text-6xl tracking-tight text-balance max-w-2xl">
              {t.caseStudy.interface}
            </h2>
          </motion.div>

          {/* Gallery layout — varied, non-uniform */}
          <div className="space-y-8 lg:space-y-12">
            {/* Row 1: large browser frame */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9 }}
              className="will-change-transform"
            >
              <GalleryImageRenderer image={project.gallery[0]} />
            </motion.div>

            {/* Row 2: split — floating card + mobile frame */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8 }}
                className="will-change-transform"
              >
                <GalleryImageRenderer image={project.gallery[1]} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="will-change-transform"
              >
                <GalleryImageRenderer image={project.gallery[3]} />
              </motion.div>
            </div>

            {/* Row 3: full-bleed wide panel */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9 }}
              className="h-[24rem] lg:h-[28rem] will-change-transform"
            >
              <GalleryImageRenderer image={project.gallery[2]} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Technical / Development Section ───────────────── */}
      <section className="relative py-32 lg:py-48 noise-bg">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-6">
              <span
                className={`h-px w-10 ${accent.text === "text-sage-400" ? "bg-sage-500" : "bg-sand-500"}`}
              />
              <span
                className={`text-sm font-medium ${accent.text} tracking-widest uppercase`}
              >
                {t.caseStudy.technical}
              </span>
            </div>
            <h2 className="font-display font-bold text-cream-50 text-4xl sm:text-5xl lg:text-6xl tracking-tight text-balance max-w-2xl">
              {t.caseStudy.howBuilt}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg sm:text-xl text-cream-200/70 leading-relaxed mb-16 max-w-3xl will-change-transform"
          >
            {project.devNarrative}
          </motion.p>

          {/* Tech highlights grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {project.techHighlights.map((th, i) => {
              const THIcon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className="group rounded-2xl border border-ink-700 bg-ink-800/40 p-7 hover:border-sage-500/30 transition-colors will-change-transform"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent.bg} ${accent.text} mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <THIcon size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-cream-50 text-lg mb-2">
                    {th.title}
                  </h3>
                  <p className="text-cream-200/60 leading-relaxed">{th.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Built with block */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="text-sm text-cream-200/50 mr-2">
              {t.caseStudy.builtWith}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full border ${accent.pillBorder} ${accent.pillBg} px-4 py-1.5 text-sm font-medium text-cream-100`}
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Next project CTA ──────────────────────────────── */}
      <section className="relative py-24 noise-bg border-t border-ink-700/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onClick={() => onNavigate(nextProject.slug)}
            className="group block w-full text-left will-change-transform"
          >
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="text-sm text-cream-200/40 mb-2">
                  {t.caseStudy.nextProject}
                </p>
                <h3 className="font-display font-bold text-cream-50 text-3xl sm:text-4xl lg:text-5xl tracking-tight group-hover:text-sage-400 transition-colors">
                  {nextProject.title}
                </h3>
                <p className="text-cream-200/50 mt-2">{nextProject.category}</p>
              </div>
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink-600 text-cream-200/60 group-hover:border-sage-500 group-hover:text-sage-400 group-hover:translate-x-2 transition-all">
                <ArrowRight size={24} />
              </div>
            </div>
          </motion.button>
        </div>
      </section>
    </div>
  );
}
