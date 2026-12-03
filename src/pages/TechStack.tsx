import { useEffect, useRef } from "react";
import { getTechLogo, getTechStack } from "../data/portfolio.ts";
import TechPill from "../components/ui/TechPill";
import Footer from "../components/layout/Footer";
import PageHeader from "../components/ui/PageHeader";

const WIDGET = "rounded-3xl border border-[#1f1f1f] bg-[#0b0b0b]";

function TechStack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { languages, frameworks, tools, currentLearning } = getTechStack();

  const categories = [
    { label: "Currently Learning", items: currentLearning, live: true },
    { label: "Languages", items: languages, live: false },
    { label: "Frameworks", items: frameworks, live: false },
    { label: "Tools", items: tools, live: false },
  ];

  const total = categories.reduce((sum, c) => sum + c.items.length, 0);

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
          label="Capabilities"
          title="Tech Stack"
          subtitle="The languages, frameworks, libraries, and tools I use to build my projects."
          count={total}
        />

        {/* Category widgets: first and last span the full width */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map(({ label, items, live }, idx) => (
            <section
              key={label}
              className={`animate-on-scroll p-6 sm:p-8 ${WIDGET} ${
                idx === 0 || idx === categories.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                <span className="inline-flex items-center gap-2">
                  {live && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d71921] opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d71921]" />
                    </span>
                  )}
                  <span className={live ? "text-[#f5f5f5]" : ""}>{label}</span>
                </span>

                <span className="grid h-7 w-7 place-items-center rounded-full border border-[#2a2a2a] text-[10px] text-[#f5f5f5]">
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="my-6 h-0 border-t border-dotted border-[#3a3a3a]" />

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

        <div className="mt-24 pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default TechStack;