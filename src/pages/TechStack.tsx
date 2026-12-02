import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { getTechLogo, getTechStack } from "../data/portfolio.ts";
import TechPill from "../components/ui/TechPill";
import { ArrowLeft } from "lucide-react";
import Footer from "../components/layout/Footer";

function TechStack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { languages, frameworks, tools, currentLearning } = getTechStack();

  const categories = [
    { label: "Currently Learning", items: currentLearning },
    { label: "Languages", items: languages },
    { label: "Frameworks", items: frameworks },
    { label: "Tools", items: tools },
  ];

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
            Capabilities
          </span>
          <h1 className="mt-3 font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-5xl">
            Tech Stack
          </h1>
          <p className="mt-4 max-w-xl font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
            The languages, frameworks, libraries, and tools I use to build my
            projects.
          </p>
        </header>

        {/* Categories */}
        <div className="mt-14 divide-y divide-[#1f1f24]">
          {categories.map(({ label, items }, idx) => (
            <section
              key={label}
              className={`animate-on-scroll grid grid-cols-1 gap-6 ${
                idx === 0 ? "pb-10" : "py-10"
              } last:pb-0 md:grid-cols-[200px_1fr] md:gap-10`}
            >
              <h2 className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92] sm:text-sm">
                {label}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {items.map((tech) => (
                  <TechPill
                    key={tech}
                    logoSrc={getTechLogo(tech)}
                    label={tech}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-24 border-t border-[#1f1f24] pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default TechStack;