import { useEffect, useRef } from "react";
import { getEducation } from "../data/portfolio.ts";
import Boxes from "../components/ui/Boxes";
import Footer from "../components/layout/Footer";
import PageHeader from "../components/ui/PageHeader";

function Education() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const education = getEducation();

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
          label="Academic Record"
          title="Education"
          subtitle="My academic journey and the foundation behind my path in technology."
          count={education.length}
        />

        {/* Timeline */}
        <div className="animate-on-scroll relative mt-14 ml-2 pl-8 sm:pl-12">
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px border-l border-dotted border-[#3a3a3a]"
          />

          <div className="space-y-6">
            {education.map((entry, i) => (
              <div key={i} className="relative">
                {/* Node: red + pulse = current, hollow ring = past */}
                <span className="absolute -left-8 top-6.5 z-10 flex h-3 w-3 -translate-x-[calc(50%-0.5px)] items-center justify-center sm:-left-12 sm:top-7.5">
                  {entry.current ? (
                    <>
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d71921] opacity-60" />
                      <span className="relative h-3 w-3 rounded-full bg-[#d71921]" />
                    </>
                  ) : (
                    <span className="h-3 w-3 rounded-full border border-[#5a5a5a] bg-[#050505]" />
                  )}
                </span>

                <div
                  className={`animate-on-scroll rounded-3xl border p-6 transition duration-200 sm:p-8 ${
                    entry.current
                      ? "border-[#f5f5f5] bg-[#f5f5f5] text-black"
                      : "border-[#1f1f1f] bg-[#0b0b0b] text-[#f5f5f5] hover:border-[#3a3a3a]"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] ${
                      entry.current ? "text-black/60" : "text-[#8a8a8a]"
                    }`}
                  >
                    <span>{entry.date}</span>
                    {entry.current && (
                      <span className="rounded-full border border-black/30 px-2.5 py-0.5 text-[10px] text-black">
                        Current
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-pixel text-lg font-bold sm:text-xl">
                    {entry.degree}
                  </h2>

                  <p
                    className={`mt-1 font-mono text-xs sm:text-sm ${
                      entry.current ? "text-black/70" : "text-[#9a9a9a]"
                    }`}
                  >
                    {entry.school}
                    {entry.location && (
                      <span
                        className={
                          entry.current ? "text-black/50" : "text-[#8a8a8a]"
                        }
                      >
                        {" "}
                        — {entry.location}
                      </span>
                    )}
                  </p>

                  {entry.description && (
                    <p
                      className={`mt-4 max-w-2xl font-mono text-xs leading-relaxed sm:text-sm ${
                        entry.current ? "text-black/80" : "text-[#d4d4d4]"
                      }`}
                    >
                      {entry.description}
                    </p>
                  )}

                  {entry.tags && entry.tags.length > 0 && (
                    <div
                      className={`mt-5 flex flex-wrap gap-2 border-t border-dotted pt-5 ${
                        entry.current ? "border-black/30" : "border-[#3a3a3a]"
                      }`}
                    >
                      {entry.tags.map((tag, j) => (
                        <Boxes
                          key={j}
                          text={tag}
                          typography={`font-mono text-xs ${
                            entry.current ? "text-black/70" : "text-[#b4b4b4]"
                          }`}
                          dimensions="px-3.5 py-1.5"
                          designs={`rounded-full border bg-transparent ${
                            entry.current ? "border-black/25" : "border-[#2a2a2a]"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Education;