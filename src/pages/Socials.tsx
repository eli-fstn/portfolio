import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, Mail } from "lucide-react";
import Footer from "../components/layout/Footer";
import { useEffect, useRef } from "react";
import { getSocialMedias } from "../data/portfolio.ts";

function Socials() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const socialMedias = getSocialMedias();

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
            Connect
          </span>
          <h1 className="mt-3 font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-5xl">
            Socials
          </h1>
          <p className="mt-4 max-w-xl font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
            Find me online and connect with me through my social platforms.
          </p>
        </header>

        <div className="mt-14 space-y-14">
          {/* Minimal Direct Contact Strip */}
          <div className="animate-on-scroll flex flex-col justify-between gap-6 border border-[#1f1f24] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-pixel text-lg font-bold text-[#f4f4f5] sm:text-xl">
                Direct Inquiry
              </p>
              <p className="mt-1.5 max-w-md font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
                Whether you have a project in mind, want to collaborate, or just
                want to reach out.
              </p>
            </div>

            <a
              href="mailto:festinelijah@gmail.com?subject=Collaboration"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f4f4f5] px-5 py-2.5 font-mono text-xs font-semibold text-[#0c0c0f] transition duration-200 hover:bg-white/90 sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5" />
              festinelijah@gmail.com
            </a>
          </div>

          {/* Hairline Channel Directory */}
          <div className="divide-y divide-[#1f1f24] border-y border-[#1f1f24]">
            {socialMedias.map((entry, i) => (
              <div key={i} className="animate-on-scroll py-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <p className="font-pixel text-base font-bold text-[#f4f4f5] sm:text-lg">
                    {entry.platform}
                  </p>
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#8a8a92] transition duration-150 hover:text-[#f4f4f5] sm:text-sm"
                  >
                    {entry.username}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                {entry.description && (
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
                    {entry.description}
                  </p>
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

export default Socials;