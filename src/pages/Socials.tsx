import { ArrowUpRight, Mail } from "lucide-react";
import Footer from "../components/layout/Footer";
import PageHeader from "../components/ui/PageHeader";
import { useEffect, useRef } from "react";
import { getSocialMedias } from "../data/portfolio.ts";

const WIDGET = "rounded-3xl border border-[#1f1f1f] bg-[#0b0b0b]";

/* Dot-matrix texture */
const DOT_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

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
      className="min-h-screen overflow-x-hidden bg-[#050505] text-[#f5f5f5]"
    >
      <div className="mx-auto w-full max-w-5xl px-6 pt-10 sm:px-10 sm:pt-14 md:px-14">
        <PageHeader
          label="Connect"
          title="Socials"
          subtitle="Find me online and connect with me through my social platforms."
          count={socialMedias.length}
        />

        <div className="mt-14 space-y-6">
          {/* Direct contact widget */}
          <div className="animate-on-scroll relative overflow-hidden rounded-[2rem] border border-[#1f1f1f] bg-[#0b0b0b] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                ...DOT_BG,
                maskImage: "linear-gradient(to left, black, transparent 70%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black, transparent 70%)",
              }}
            />

            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-pixel text-xl font-bold text-[#f5f5f5] sm:text-2xl">
                  Direct Inquiry
                </p>
                <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-[#9a9a9a] sm:text-sm">
                  Whether you have a project in mind, want to collaborate, or
                  just want to reach out.
                </p>
              </div>

              <a
                href="mailto:festinelijah@gmail.com?subject=Collaboration"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#f5f5f5] px-6 py-3 font-mono text-xs font-semibold text-black transition duration-200 hover:bg-white hover:shadow-[0_0_0_4px_rgba(255,255,255,0.12)] sm:self-auto sm:text-sm"
              >
                <Mail className="h-4 w-4" />
                festinelijah@gmail.com
              </a>
            </div>
          </div>

          {/* Channels: each one is a clickable widget */}
          {socialMedias.map((entry, i) => (
            <a
              key={i}
              href={entry.link}
              target="_blank"
              rel="noreferrer"
              className={`animate-on-scroll group flex items-center justify-between gap-6 p-6 transition duration-300 hover:border-[#3a3a3a] hover:bg-[#101010] sm:p-8 ${WIDGET}`}
            >
              <div className="flex min-w-0 items-start gap-5 sm:gap-8">
                <span className="pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <p className="font-pixel text-lg font-bold text-[#f5f5f5] sm:text-xl">
                    {entry.platform}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#8a8a8a] sm:text-sm">
                    {entry.username}
                  </p>
                  {entry.description && (
                    <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-[#9a9a9a] sm:text-sm">
                      {entry.description}
                    </p>
                  )}
                </div>
              </div>

              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#2a2a2a] text-[#f5f5f5] transition duration-200 group-hover:border-[#f5f5f5] group-hover:bg-[#f5f5f5] group-hover:text-black">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-24 pt-8">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Socials;