import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import TechPill from "../components/ui/TechPill";
import { GitHubCalendar } from "react-github-calendar";
import Footer from "../components/layout/Footer";
import kabsupanion from "../assets/projects/kabsupanion/Kabsupanion.png";
import echo from "../assets/projects/echo-gwa-calculator/Echo.png";
import oits from "../assets/projects/csg-oits/oits.png";
import { getTechLogo, getTechStack } from "../data/portfolio";
import IntroScreen from "../components/ui/IntroScreen";
import ReflectiveCard from "../components/ui/ReflectiveCard.tsx";
import profile from "../assets/elijah-festin.jpeg";
import GlitchBackground from "../components/ui/GlicthBackground.tsx";

interface EducationEntry {
  date: string;
  degree: string;
  school: string;
  tag: string;
}

interface Socials {
  platform: string;
  username: string;
  url: string;
}

interface Experience {
  title: string;
  position: string;
  date: string;
  description: string;
  current?: boolean;
}

const INTRO_STORAGE_KEY = "elijah_portfolio_intro_seen";
const SCROLL_STORAGE_KEY = "elijah_portfolio_scroll_y";

/* ---------- Nothing-style design tokens ----------
   black #050505 | white #f5f5f5 | muted #8a8a8a | line #1f1f1f | red #d71921 (used sparingly) */
const WIDGET = "rounded-3xl border border-[#1f1f1f] bg-[#0b0b0b]";

/* Dot-matrix texture, drawn with a radial-gradient (no image needed) */
const DOT_BG: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

function hasSeenIntro(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

/* Section header: red status dot + label + dotted leader line + index */
function SectionHeader({
  index,
  label,
  title,
  subtitle,
  right,
}: {
  index: string;
  label: string;
  title: string;
  subtitle: string;
  right?: React.ReactNode;
}) {
  return (
    <header>
      <div className="animate-on-scroll flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
        <span>{label}</span>
        <span className="h-0 flex-1 border-t border-dotted border-[#3a3a3a]" />
        <span className="text-[#f5f5f5]">{index}</span>
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="animate-on-scroll font-pixel text-3xl font-bold tracking-tight text-[#f5f5f5] sm:text-4xl">
            {title}
          </h2>
          <p className="animate-on-scroll mt-3 max-w-xl font-mono text-xs leading-relaxed text-[#8a8a8a] sm:text-sm">
            {subtitle}
          </p>
        </div>
        {right}
      </div>
    </header>
  );
}

/* Round arrow button, fills white on parent hover (parent needs `group`) */
function CircleArrow() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#2a2a2a] text-[#f5f5f5] transition duration-200 group-hover:border-[#f5f5f5] group-hover:bg-[#f5f5f5] group-hover:text-black">
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

/* Small pill link used in section headers (wrapper handles scroll reveal so hover stays 200ms) */
function PillLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <div className="animate-on-scroll self-start sm:self-auto">
      <Link
        to={to}
        className="group inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] px-4 py-2 font-mono text-xs text-[#f5f5f5] transition duration-200 hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-black"
      >
        {children}
        <ArrowRight className="h-3.5 w-3.5 transition duration-150 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

function Dashboard() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { languages, frameworks, tools } = getTechStack();

  const [showIntro, setShowIntro] = useState<boolean>(() => !hasSeenIntro());
  const [showContent, setShowContent] = useState<boolean>(() => hasSeenIntro());

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
    setShowContent(true);
  }, []);

  useEffect(() => {
    if (!showContent) return;

    const savedY = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (savedY) {
      const y = Number(savedY);
      if (!Number.isNaN(y) && y > 0) {
        requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }

    const handleScroll = () => {
      try {
        sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
      } catch {
        // Ignore storage errors
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showContent]);

  const Education: EducationEntry[] = [
    {
      date: "2025 — Present",
      degree: "Bachelor of Science in Computer Science",
      school: "Cavite State University – Imus City Campus",
      tag: "TERTIARY",
    },
    {
      date: "2023 — 2025",
      degree: "Information and Communication Technology (ICT)",
      school: "St. Matthew Academy of Cavite",
      tag: "SENIOR HIGH",
    },
  ];

  const socialMedias: Socials[] = [
    {
      platform: "GitHub",
      username: "@eli-fstn",
      url: "https://github.com/eli-fstn",
    },
    {
      platform: "Facebook",
      username: "Elijah Festin",
      url: "https://web.facebook.com/itz.thelijah/",
    },
    {
      platform: "Instagram",
      username: "@e.fstn_",
      url: "https://www.instagram.com/e.fstn_/",
    },
  ];

  const Experiences: Experience[] = [
    {
      title: "Central Student Government (CSG)",
      position: "Chairperson, Committee on Website Administration",
      date: "2026 — Present",
      description:
        "Leading the team in maintaining the CSG Online Information and Transparency System (OITS) and shipping new platform features.",
      current: true,
    },
    {
      title: "Web Developer",
      position: "Independent / Project-Based",
      date: "2025 — Present",
      description:
        "Building web applications through self-directed engineering and practical student tools.",
      current: true,
    },
    {
      title: "Computer Science Clique (CSC)",
      position: "Internal Affairs Committee",
      date: "2025 — 2026",
      description:
        "Managed and structured digital documentation, forms, certifications, and organizational records.",
    },
  ];

  const projects = [
    {
      image: oits,
      title: "CSG Online Information and Transparency System(OITS)",
      role: "Team lead | Collaborator",
      description:
        "An official digital platform providing CvSU–Imus City students with centralized access to CSG information, services, and resources.",
    },
    {
      image: kabsupanion,
      title: "Kabsupanion",
      role: "Front-end Dev",
      description:
        "A section-based student portal designed to organize academic tasks, schedules, and collaborative study materials.",
    },
    {
      image: echo,
      title: "Echo - GWA Calculator",
      role: "Solo project",
      description:
        "A GWA calculator that helps students predict their final GWA and track their progress toward Latin honors before official grades are released.",
    },
  ];

  const stackColumns = [
    { label: "Languages", items: languages },
    { label: "Frameworks", items: frameworks },
    { label: "Tooling", items: tools },
  ];

  const deliverableSpecs = [
    {
      code: "01",
      label: "Responsive Web Interfaces",
      detail: "Component-driven React & TypeScript layouts built for mobile and desktop.",
    },
    {
      code: "02",
      label: "Design-to-Code Implementation",
      detail: "Translating wireframes and mockups into clean Tailwind CSS with subtle motion.",
    },
    {
      code: "03",
      label: "Interactive Tools & Portals",
      detail: "Practical browser-based utilities, calculators, and student web apps.",
    },
  ];

  useEffect(() => {
    if (!showContent) return;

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
  }, [showContent]);

  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hero.style.setProperty("--hero-parallax-y", "0px");
      hero.style.setProperty("--hero-parallax-opacity", "1");
      return;
    }

    let raf = 0;
    let lastTime = performance.now();
    let targetY = 0;
    let currentY = 0;
    let targetOpacity = 1;
    let currentOpacity = 1;

    const measureTarget = () => {
      const rect = hero.getBoundingClientRect();
      const scrolled = Math.max(0, -rect.top);
      const maxScroll = Math.max(1, rect.height);
      const progress = Math.min(1, scrolled / maxScroll);

      targetY = -scrolled * 0.2;
      targetOpacity = 1 - progress * 0.4;
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const alpha = 1 - Math.exp(-dt * 10);
      currentY += (targetY - currentY) * alpha;
      currentOpacity += (targetOpacity - currentOpacity) * alpha;

      hero.style.setProperty("--hero-parallax-y", `${currentY.toFixed(2)}px`);
      hero.style.setProperty("--hero-parallax-opacity", `${currentOpacity.toFixed(3)}`);

      const settled =
        Math.abs(targetY - currentY) < 0.05 &&
        Math.abs(targetOpacity - currentOpacity) < 0.002;

      if (!settled) {
        raf = requestAnimationFrame(step);
      } else {
        currentY = targetY;
        currentOpacity = targetOpacity;
        hero.style.setProperty("--hero-parallax-y", `${currentY.toFixed(2)}px`);
        hero.style.setProperty("--hero-parallax-opacity", `${currentOpacity.toFixed(3)}`);
        raf = 0;
      }
    };

    const onScrollOrResize = () => {
      measureTarget();
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    measureTarget();
    currentY = targetY;
    currentOpacity = targetOpacity;
    hero.style.setProperty("--hero-parallax-y", `${currentY.toFixed(2)}px`);
    hero.style.setProperty("--hero-parallax-opacity", `${currentOpacity.toFixed(3)}`);

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}

      <div
        className={`min-h-screen overflow-x-hidden bg-[#0c0c0f] text-[#f5f5f5] transition-opacity duration-700 ease-out ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={sectionRef}
          className="mx-auto w-full max-w-5xl px-6 sm:px-10 md:px-14"
        >
          {/* ================= 00. HERO ================= */}
          <section
            ref={heroRef}
            className="relative left-1/2 right-1/2 ml-[-50vw] mr-[-50vw] flex min-h-dvh w-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
          >
            {/* Glitch background */}
            <div className="absolute inset-0 z-0 h-full w-full">
              <GlitchBackground
                glitchColors={["#ffffff", "#ffffff"]}
                glitchAmount={0.2}
                speed={0.5}
                flow={0.5}
                clickEffect="tear"
                baseColor="#ffffff"
                fontSize={13}
                spacing={0.2}
                density={0.5}
                baseOpacity={0.1}
                smooth
                edgeFade={0.2}
                centerFade={0.5}
                interactive
                cursorRadius={100}
                intro
                lightMode={false}
                fontFamily="'Geist Mono', ui-monospace, monospace"
              />
            </div>

            {/* Parallax foreground */}
            <div
              className="pointer-events-none relative z-10 mx-auto flex max-w-5xl flex-col items-center will-change-transform"
              style={{
                transform: "translate3d(0, var(--hero-parallax-y, 0px), 0)",
                opacity: "var(--hero-parallax-opacity, 1)",
              }}
            >
              {/* Soft backdrop behind text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(5, 5, 5, 0.85) 0%, rgba(5, 5, 5, 0.55) 52%, rgba(5, 5, 5, 0) 90%)",
                }}
              />

              <p
                className="animate-on-scroll font-mono text-xs uppercase tracking-[0.3em] text-[#b4b4b4] sm:text-sm"
                style={{ textShadow: "0 2px 16px rgba(0, 0, 0, 0.85)" }}
              >
                Hi, I&apos;m Elijah!
              </p>

              <h1
                className="animate-on-scroll mt-5 font-dot text-5xl font-extrabold leading-[1.05] tracking-tight text-[#f5f5f5] sm:text-6xl md:text-7xl"
                style={{ textShadow: "0 4px 28px rgba(0, 0, 0, 0.9)" }}
              >
                Building ideas
                <br />
                <span className="text-[#8a8a8a]">into reality</span>
              </h1>

              <p
                className="animate-on-scroll mt-7 max-w-3xl font-mono text-sm leading-relaxed text-[#b4b4b4]"
                style={{ textShadow: "0 2px 18px rgba(0, 0, 0, 0.85)" }}
              >
                A frontend-focused web developer with experience in building responsive web
                interfaces using React, TypeScript, and Tailwind CSS. Currently expanding
                into backend development with the goal of becoming a full-stack developer.
              </p>

              {/* Re-enable pointer events on clickable stuff */}
              <div className="animate-on-scroll pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:festinelijah@gmail.com?subject=Hello%20Elijah"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] px-6 py-3 font-mono text-xs font-semibold text-black transition duration-200 hover:bg-white hover:shadow-[0_0_0_4px_rgba(255,255,255,0.12)] sm:text-sm"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Say hello
                </a>

                {socialMedias.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-4 py-3 font-mono text-xs text-[#b4b4b4] backdrop-blur-sm transition duration-200 hover:border-white hover:text-white sm:text-sm"
                  >
                    {social.platform.toLowerCase()}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              {/* Status row */}
              <div className="animate-on-scroll mt-14 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#b4b4b4] sm:text-xs">
                <span className="rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-sm">
                  Web Developer
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-[#f5f5f5] backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d71921] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d71921]" />
                  </span>
                  Open for collaboration
                </span>
              </div>
            </div>
          </section>

          <div className="space-y-32 pb-20 sm:space-y-40">
            {/* ================= 01. ABOUT ================= */}
            <section id="about" className="pt-12">
              <SectionHeader
                index="01"
                label="About"
                title="Background & Focus"
                subtitle="A frontend-focused web developer building responsive interfaces and expanding into full-stack systems."
              />

              <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-[320px_1fr]">
                {/* Profile Card */}
                <div className="animate-on-scroll flex w-full justify-center md:justify-start">
                  <ReflectiveCard
                    imageSrc={profile}
                    imageAlt="Elijah Joshua Festin"
                    badge="DEV"
                    status="Active"
                    name="Elijah Joshua Festin"
                    role="Web Developer"
                    idLabel="Based in"
                    idValue="Cavite, PH"
                    width={320}
                    height={460}
                  />
                </div>

                {/* Introduction widget */}
                <div
                  className={`animate-on-scroll relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden bg-[#0c0c0f] p-6 sm:p-8 ${WIDGET}`}
                >
                  {/* dot texture in the corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 opacity-70"
                    style={{
                      ...DOT_BG,
                      maskImage:
                        "radial-gradient(circle at top right, black, transparent 70%)",
                      WebkitMaskImage:
                        "radial-gradient(circle at top right, black, transparent 70%)",
                    }}
                  />

                  <div className="relative flex flex-col gap-6">
                    <p className="font-pixel text-3xl leading-snug text-[#f5f5f5] md:text-4xl">
                      Shipping practical web applications.
                    </p>

                    <div className="flex flex-col gap-4 font-mono text-xs leading-relaxed text-[#9a9a9a] sm:text-sm">
                      <p>
                        I&apos;m a Bachelor of Science in Computer Science student at Cavite
                        State University - Imus City Campus with an interest in building software
                        and understanding how applications work.
                      </p>

                      <p>
                        I currently focus more on frontend development, working with
                        technologies like React, TypeScript, and Tailwind CSS to build web
                        interfaces. I also explore backend development, databases, and APIs
                        to better understand how different parts of an application work
                        together.
                      </p>
                    </div>
                  </div>

                  <div className="relative flex flex-col gap-3 border-t border-dotted border-[#3a3a3a] pt-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                      Currently interested in
                    </span>

                    <ul className="flex flex-wrap gap-2 font-mono text-xs text-[#d4d4d4]">
                      {[
                        "Frontend Development",
                        "Software Engineering",
                        "UI/UX Design",
                        "Learning New Technologies",
                      ].map((item) => (
                        <li
                          key={item}
                          className="cursor-pointer rounded-full border border-[#2a2a2a] px-3.5 py-1.5 transition duration-200 hover:border-[#f5f5f5] hover:text-[#f5f5f5]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 02. CAPABILITIES ================= */}
            <section className="pt-12">
              <SectionHeader
                index="02"
                label="Capabilities"
                title="What I Can Offer"
                subtitle="Focused frontend development and clean UI implementation—translating ideas and designs into responsive web interfaces."
              />

              <div className="animate-on-scroll mt-10 grid grid-cols-1 gap-6 md:grid-cols-[1.15fr_1fr]">
                {/* Primary Inverted Hardware Tile */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#f5f5f5] bg-[#f5f5f5] p-6 text-black sm:p-8">
                  {/* Subtle inverted dot-matrix corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 opacity-25 invert"
                    style={{
                      ...DOT_BG,
                      maskImage:
                        "radial-gradient(circle at top right, black, transparent 70%)",
                      WebkitMaskImage:
                        "radial-gradient(circle at top right, black, transparent 70%)",
                    }}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-black/60">
                      <span className="inline-flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d71921] opacity-70" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d71921]" />
                        </span>
                        PRIMARY FOCUS
                      </span>
                      <span className="rounded-full border border-black/20 px-2.5 py-0.5 text-[10px] text-black">
                        FE // UI
                      </span>
                    </div>

                    <h3 className="mt-6 font-pixel text-2xl font-bold leading-snug sm:text-3xl">
                      Frontend Development &amp; UI Implementation
                    </h3>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-black/75 sm:text-sm">
                      I build responsive, accessible web interfaces with React,
                      TypeScript, and Tailwind CSS—turning mockups or rough ideas
                      into structured, maintainable code with clean layout and
                      attention to detail.
                    </p>
                  </div>

                  <div className="relative mt-8 border-t border-dotted border-black/25 pt-5">
                    <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                      {[
                        "React & TypeScript",
                        "Tailwind CSS",
                        "Design-to-Code",
                        "Mobile-First UI",
                      ].map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full border border-black/20 bg-black/4 px-3 py-1 text-black/85"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Secondary Spec Readout Widget */}
                <div
                  className={`flex flex-col justify-between bg-[#0c0c0f] p-6 sm:p-8 ${WIDGET}`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                      <span>DELIVERABLES</span>
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-[#2a2a2a] text-[10px] text-[#f5f5f5]">
                        03
                      </span>
                    </div>

                    <div className="my-5 h-0 border-t border-dotted border-[#3a3a3a]" />

                    <div className="divide-y divide-dotted divide-[#2a2a2a]">
                      {deliverableSpecs.map((spec) => (
                        <div
                          key={spec.code}
                          className="py-4 first:pt-0 last:pb-0"
                        >
                          <div className="flex items-center gap-2.5 font-mono text-xs text-[#f5f5f5]">
                            <span className="text-[11px] text-[#8a8a8a]">
                              {spec.code}
                            </span>
                            <span className="font-semibold">{spec.label}</span>
                          </div>
                          <p className="mt-1.5 pl-6 font-mono text-xs leading-relaxed text-[#9a9a9a]">
                            {spec.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-dotted border-[#3a3a3a] pt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-[#8a8a8a]">
                    <span>STATUS</span>
                    <span className="inline-flex items-center gap-2 text-[#f5f5f5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
                      Available for frontend builds
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 03. EXPERIENCE ================= */}
            <section className="pt-12">
              <SectionHeader
                index="03"
                label="Experience"
                title="Roles & Organizations"
                subtitle="Technical leadership in student governance, independent web development, and organizational systems management."
                right={
                  <span className="animate-on-scroll font-mono text-xs uppercase tracking-[0.2em] text-[#8a8a8a]">
                    2025 — Present
                  </span>
                }
              />

              <div className="animate-on-scroll relative mt-12 ml-2 pl-8 sm:pl-12">
                {/* Timeline line */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-px border-l border-dotted border-[#3a3a3a]"
                />

                <div className="space-y-6">
                  {Experiences.map((entry, i) => (
                    <div key={i} className="relative">
                      {/* Timeline node: red + pulse = current, hollow ring = past */}
                      <span className="absolute -left-8 top-6.5 z-10 flex h-3 w-3 -translate-x-[calc(50%-0.5px)] items-center justify-center sm:-left-12 sm:top-7.5">
                        {entry.current ? (
                          <>
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d71921] opacity-60" />
                            <span className="relative h-3 w-3 rounded-full bg-[#d71921]" />
                          </>
                        ) : (
                          <span className="h-3 w-3 rounded-full border border-[#5a5a5a] bg-[#0c0c0f]" />
                        )}
                      </span>

                      <div
                        className={`animate-on-scroll bg-[#0c0c0f] p-6 transition duration-200 hover:border-[#3a3a3a] sm:p-7 ${WIDGET}`}
                      >
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#8a8a8a]">
                          <span>{entry.date}</span>
                          {entry.current && (
                            <span className="rounded-full border border-[#2a2a2a] px-2.5 py-0.5 text-[10px] text-[#f5f5f5]">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-pixel text-lg font-bold text-[#f5f5f5] sm:text-xl">
                          {entry.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#9a9a9a] sm:text-sm">
                          {entry.position}
                        </p>
                        <p className="mt-4 max-w-2xl font-mono text-xs leading-relaxed text-[#d4d4d4] sm:text-sm">
                          {entry.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= 04. PROJECTS ================= */}
            <section className="pt-12">
              <SectionHeader
                index="04"
                label="Selected Work"
                title="Featured Projects"
                subtitle="End-to-end web applications, institutional platforms, and academic productivity tools."
                right={<PillLink to="/projects">View archive</PillLink>}
              />

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project, idx) => (
                  <div key={project.title} className="animate-on-scroll flex">
                    <Link
                      to="/projects"
                      className={`group flex w-full flex-col bg-[#0c0c0f] p-3 transition duration-200 hover:border-[#3a3a3a] ${WIDGET}`}
                    >
                      {/* Image frame */}
                      <div className="aspect-16/10 w-full overflow-hidden rounded-2xl bg-[#0c0c0f]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-[#8a8a8a]">
                          <span className="text-[#f5f5f5]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="rounded-full border border-[#2a2a2a] px-2.5 py-1">
                            {project.role}
                          </span>
                        </div>

                        <h3 className="mt-4 font-pixel text-lg font-bold tracking-tight text-[#f5f5f5] sm:text-xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 font-mono text-xs leading-relaxed text-[#9a9a9a] sm:text-sm">
                          {project.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-6 font-mono text-xs text-[#8a8a8a] transition duration-200 group-hover:text-[#f5f5f5]">
                          <span>View project</span>
                          <CircleArrow />
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* ================= 05. TECH STACK ================= */}
            <section className="pt-12">
              <SectionHeader
                index="05"
                label="Stack & Tools"
                title="Tech Stack"
                subtitle="Core programming languages, frontend frameworks, and development tooling utilized in production."
                right={<PillLink to="/tech-stack">Full breakdown</PillLink>}
              />

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {stackColumns.map((col) => (
                  <div
                    key={col.label}
                    className={`animate-on-scroll bg-[#0c0c0f] p-6 ${WIDGET}`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                      <span>{col.label}</span>
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-[#2a2a2a] text-[10px] text-[#f5f5f5]">
                        {String(col.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="my-5 h-0 border-t border-dotted border-[#3a3a3a]" />

                    <div className="flex flex-wrap gap-2">
                      {col.items.map((item) => (
                        <TechPill
                          key={item}
                          logoSrc={getTechLogo(item)}
                          label={item}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ================= 06. EDUCATION ================= */}
            <section className="pt-12">
              <SectionHeader
                index="06"
                label="Education"
                title="Academic Track"
                subtitle="Formal academic foundation in computer science principles and information and communications technology."
                right={<PillLink to="/education">Academic details</PillLink>}
              />

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {Education.map((entry, i) => {
                  const active = i === 0;
                  return (
                    <div
                      key={i}
                      className={`animate-on-scroll flex min-h-56 flex-col justify-between rounded-3xl border p-6 transition duration-200 sm:p-8 ${
                        active
                          ? "border-[#f5f5f5] bg-[#f5f5f5] text-black"
                          : "border-[#1f1f1f] bg-[#0c0c0f] text-[#f5f5f5] hover:border-[#3a3a3a]"
                      }`}
                    >
                      <div>
                        <div
                          className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.15em] ${
                            active ? "text-black/60" : "text-[#8a8a8a]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {active && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
                            )}
                            {entry.tag}
                          </span>
                          <span>{entry.date}</span>
                        </div>
                        <h3 className="mt-6 font-pixel text-lg font-bold leading-snug sm:text-xl">
                          {entry.degree}
                        </h3>
                      </div>
                      <p
                        className={`mt-8 border-t border-dotted pt-4 font-mono text-xs sm:text-sm ${
                          active
                            ? "border-black/30 text-black/70"
                            : "border-[#3a3a3a] text-[#9a9a9a]"
                        }`}
                      >
                        {entry.school}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ================= 07. GITHUB ================= */}
            <section className="pt-12">
              <SectionHeader
                index="07"
                label="Open Source Activity"
                title="GitHub Contributions"
                subtitle="Commit history and coding activity on GitHub."
                right={
                  <div className="animate-on-scroll self-start sm:self-auto">
                    <a
                      href="https://github.com/eli-fstn"
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] px-4 py-2 font-mono text-xs text-[#f5f5f5] transition duration-200 hover:border-[#f5f5f5] hover:bg-[#f5f5f5] hover:text-black"
                    >
                      @eli-fstn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                }
              />

              <div
                className={`animate-on-scroll mt-10 bg-[#0c0c0f] p-5 sm:p-8 ${WIDGET}`}
              >
                <div className="w-full overflow-hidden font-mono text-[#8a8a8a] [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-full">
                  <a
                    href="https://github.com/eli-fstn"
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                  >
                    <GitHubCalendar
                      username="eli-fstn"
                      colorScheme="light"
                      blockSize={14}
                      blockMargin={2}
                      fontSize={12}
                      showColorLegend={false}
                      renderColorLegend={() => <></>}
                      renderBlock={(block, activity) => {
                        const radiusByLevel = [1.5, 2.5, 3.5, 4.5, 5.5];
                        const radius =
                          radiusByLevel[activity.level] ?? radiusByLevel[0];
                        const opacity = activity.count === 0 ? 0.12 : 0.9;

                        const x = Number(block.props.x);
                        const y = Number(block.props.y);
                        const w = Number(block.props.width);
                        const h = Number(block.props.height);

                        return (
                          <circle
                            key={block.key}
                            cx={x + w / 2}
                            cy={y + h / 2}
                            r={radius}
                            fill="#ffffff"
                            opacity={opacity}
                          />
                        );
                      }}
                    />
                  </a>
                </div>
              </div>
            </section>

            {/* ================= 08. CONTACT ================= */}
            <section className="pt-12 pb-10">
              <div className="animate-on-scroll flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
                <span>Next Steps</span>
                <span className="h-0 flex-1 border-t border-dotted border-[#3a3a3a]" />
                <span className="text-[#f5f5f5]">08</span>
              </div>

              <div className="animate-on-scroll relative mt-8 overflow-hidden rounded-4xl border border-[#1f1f1f] bg-[#0c0c0f] p-8 sm:p-14">
                {/* full dot-matrix texture, faded toward the left */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    ...DOT_BG,
                    maskImage:
                      "linear-gradient(to left, black, transparent 75%)",
                    WebkitMaskImage:
                      "linear-gradient(to left, black, transparent 75%)",
                  }}
                />

                <div className="relative">
                  <h2 className="font-pixel text-3xl font-bold tracking-tight text-[#f5f5f5] sm:text-5xl">
                    Let&apos;s build something together.
                  </h2>
                  <p className="mt-5 max-w-lg font-mono text-sm leading-relaxed text-[#9a9a9a]">
                    Have a project in mind, want to collaborate, or just want to say
                    hello? My inbox is always open.
                  </p>

                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                      href="mailto:festinelijah@gmail.com?subject=Collaboration"
                      className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f5] px-6 py-3 font-mono text-xs font-semibold text-black transition duration-200 hover:bg-white hover:shadow-[0_0_0_4px_rgba(255,255,255,0.12)] sm:text-sm"
                    >
                      <Mail className="h-4 w-4" />
                      festinelijah@gmail.com
                    </a>

                    <Link
                      to="/socials"
                      className="group inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] px-5 py-3 font-mono text-xs text-[#f5f5f5] transition duration-200 hover:border-[#f5f5f5] sm:text-sm"
                    >
                      All socials
                      <ArrowUpRight className="h-4 w-4 transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <Footer />
        </div>
      </div>
    </>
  );
}

export default Dashboard;