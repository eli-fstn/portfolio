import { Link } from "react-router-dom";
import ProjectCard from "../components/ui/ProjectCard";
import Footer from "../components/layout/Footer";
import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { getProjects } from "../data/portfolio.ts";

function Projects() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const projects = getProjects();

  useEffect(() => {
    window.scrollTo(0, 0);
    const root = sectionRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = root.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="min-h-screen overflow-x-hidden bg-[#0c0c0f] text-[#f4f4f5]"
    >
      <div className="mx-auto w-full max-w-5xl px-6 py-10 sm:px-10 sm:py-14 md:px-14">
        <Link
          to="/"
          className="animate-on-scroll inline-flex items-center gap-1.5 font-mono text-xs text-[#8a8a92] transition duration-150 hover:text-[#f4f4f5] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          go back
        </Link>

        {/* Header */}
        <header className="animate-on-scroll mt-10 border-b border-[#1f1f24] pb-10">
          <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
            Archive
          </span>
          <h1 className="mt-3 font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-5xl">
            Projects
          </h1>
          <p className="mt-4 max-w-xl font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
            A collection of applications and projects I've built while learning
            and developing my skills.
          </p>
        </header>

        <div className="animate-on-scroll mt-14">
          <ProjectCard items={projects} />
        </div>

        <div className="mt-24 border-t border-[#1f1f24] pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Projects;