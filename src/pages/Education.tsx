import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getEducation } from "../data/portfolio.ts";
import Boxes from "../components/ui/Boxes";
import Footer from "../components/layout/Footer";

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
            Academic Record
          </span>
          <h1 className="mt-3 font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-5xl">
            Education
          </h1>
          <p className="mt-4 max-w-xl font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
            My academic journey and the foundation behind my path in technology.
          </p>
        </header>

        {/* Timeline */}
        <div className="mt-14 ml-1.5 border-l border-[#1f1f24] pl-6 sm:ml-2 sm:pl-10">
          <div className="space-y-12 sm:space-y-14">
            {education.map((entry, i) => (
              <div key={i} className="animate-on-scroll relative">
                <span
                  className={`absolute -left-7.25 top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-11.25 ${
                    entry.current
                      ? "border-[#f4f4f5] bg-[#f4f4f5]"
                      : "border-[#2a2a30] bg-[#0c0c0f]"
                  }`}
                />

                <span className="font-mono text-xs text-[#8a8a92]">
                  {entry.date}
                </span>

                <h2 className="mt-1.5 font-pixel text-lg font-bold text-[#f4f4f5] sm:text-xl">
                  {entry.degree}
                </h2>

                <p className="mt-1 font-mono text-xs text-[#a0a0a8] sm:text-sm">
                  {entry.school}
                  {entry.location && (
                    <span className="text-[#8a8a92]"> — {entry.location}</span>
                  )}
                </p>

                {entry.description && (
                  <p className="mt-3.5 max-w-2xl font-mono text-xs leading-relaxed text-[#d4d4d8] sm:text-sm">
                    {entry.description}
                  </p>
                )}

                {entry.tags && entry.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag, j) => (
                      <Boxes
                        key={j}
                        text={tag}
                        typography="font-mono text-xs text-[#a0a0a8]"
                        dimensions="px-3 py-1"
                        designs="rounded border border-[#1f1f24] bg-[#101014]"
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 border-t border-[#1f1f24] pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Education;