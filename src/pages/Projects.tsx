import ProjectCard from "../components/ui/ProjectCard";
import Footer from "../components/layout/Footer";
import PageHeader from "../components/ui/PageHeader";
import { useEffect, useRef } from "react";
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
      className="min-h-screen overflow-x-hidden bg-[#050505] text-[#f5f5f5]"
    >
      <div className="mx-auto w-full max-w-5xl px-6 pt-10 sm:px-10 sm:pt-14 md:px-14">
        <PageHeader
          label="Archive"
          title="Projects"
          subtitle="A collection of applications and projects I've built while learning and developing my skills."
          count={projects.length}
        />

        <div className="animate-on-scroll mt-14">
          <ProjectCard items={projects} />
        </div>

        <div className="mt-24 pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Projects;