import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Tools from "@/components/Tools";
import Contact from "@/components/Contact";
import CaseStudy from "@/components/CaseStudy";
import { useProjects } from "@/data/projects"; // <-- Changed to hook

type View = { name: "home" } | { name: "case-study"; slug: string };

export default function App() {
  const [view, setView] = useState<View>({ name: "home" });
  const [returnSection, setReturnSection] = useState<string | null>(null);

  // Initialize the hook
  const { getProjectBySlug } = useProjects();

  const handleSelectProject = useCallback((slug: string) => {
    setView({ name: "case-study", slug });
  }, []);

  const handleBack = useCallback(() => {
    setView({ name: "home" });
    setReturnSection("work");
  }, []);

  const handleNavigate = useCallback((slug: string) => {
    setView({ name: "case-study", slug });
  }, []);

  // Scroll to a section after returning home
  useEffect(() => {
    if (view.name === "home" && returnSection) {
      // Wait for DOM to paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(returnSection);
          if (el) {
            el.scrollIntoView({ behavior: "instant" });
          }
          setReturnSection(null);
        });
      });
    }
  }, [view, returnSection]);

  if (view.name === "case-study") {
    const project = getProjectBySlug(view.slug);
    if (!project) {
      setView({ name: "home" });
      return null;
    }
    return (
      <div className="relative min-h-screen bg-ink-950 text-cream-50">
        <Navbar variant="case-study" onBackHome={handleBack} />
        <main>
          <CaseStudy
            project={project}
            onBack={handleBack}
            onNavigate={handleNavigate}
          />
          <Contact />
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-ink-950 text-cream-50">
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <About />
        <Projects onSelectProject={handleSelectProject} />
        <Tools />
        <Contact />
      </main>
    </div>
  );
}
