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

function hasSeenIntro(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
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
      school: "Cavite State University – Imus Campus",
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
        "Leading the engineering team in maintaining the CSG Online Information and Transparency System (OITS) and shipping new platform features.",
      current: true,
    },
    {
      title: "Web Developer",
      position: "Independent / Project-Based",
      date: "2025 — Present",
      description:
        "Building full-stack and frontend web applications through self-directed engineering and practical student tools.",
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

  return (
    <>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}

      <div
        className={`min-h-screen overflow-x-hidden bg-[#0c0c0f] text-[#f4f4f5] transition-opacity duration-700 ease-out ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          ref={sectionRef}
          className="mx-auto w-full max-w-5xl px-6 sm:px-10 md:px-14"
        >
          
          {/* ================= 00. CENTERED MINIMALIST HERO ================= */}
          <section className="animate-on-scroll flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex flex-col items-center">
              <p className="font-mono text-sm leading-relaxed text-[#a0a0a8] sm:text-xl">
                Hi, I'm Elijah!
              </p>

              <h1 className="mt-3 font-pixel text-5xl font-bold leading-[1.05] tracking-tight text-[#f4f4f5] sm:text-6xl md:text-7xl">
                Turning ideas into
                <br />
                <span className="text-[#8a8a92]">something meaningful.</span>
              </h1>

              <p className="mt-7 max-w-1xl font-mono text-sm leading-relaxed text-[#a0a0a8] sm:text-base">
                A frontend-focused developer with experience in building responsive web interfaces using React, TypeScript, and Tailwind CSS. Currently expanding into backend development with the goal of becoming a full-stack developer.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <a
                  href="mailto:festinelijah@gmail.com?subject=Hello%20Elijah"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-5 py-2.5 font-mono text-xs font-semibold text-[#0c0c0f] transition duration-200 hover:bg-white/90 sm:text-sm"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Say hello
                </a>

                <div className="flex items-center gap-5 font-mono text-xs text-[#8a8a92] sm:text-sm">
                  {socialMedias.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition duration-200 hover:text-[#f4f4f5]"
                    >
                      {social.platform.toLowerCase()}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#1f1f24] pt-8 font-mono text-[11px] uppercase tracking-wider text-[#8a8a92] sm:text-xs">
                <span>Computer Science</span>
                <span className="h-3 w-px bg-[#2a2a30] block" />
                <span className="text-[#f4f4f5]">Open for collaboration</span>
              </div>
            </div>
          </section>

          <div className="space-y-32 pb-20 sm:space-y-40">

            
            {/* ================= 01. ABOUT — PERSONAL INTRODUCTION ================= */}
            <section
              id="about"
              className="animate-on-scroll border-t border-[#1f1f24] pt-12"
            >
              <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                01 / About
              </span>

              <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-16">
                {/* Profile Card */}
                <div className="mx-auto w-full max-w-sm">
                  <div className="overflow-hidden rounded-2xl border border-[#1f1f24] bg-[#111114]">
                    <div className="aspect-4/5 overflow-hidden bg-[#1a1a1f]">
                      <img
                        src="/src/assets/elijah-festin.WEBP"
                        alt="Elijah Joshua Festin"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-2 p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-mono text-xl font-semibold text-[#f4f4f5]">
                          Elijah Joshua Festin
                        </h3>
                      </div>

                      <div className="border-t border-[#25252b] pt-2 font-mono text-[11px] uppercase tracking-wider text-[#8a8a92]">
                        Cavite, Philippines
                      </div>
                    </div>
                  </div>
                </div>

                {/* Introduction */}
                <div className="flex flex-col gap-6">
                  <p className="font-pixel leading-snug text-[#f4f4f5] text-3xl md:text-4xl">
                    Developing ideas into applications.
                  </p>

                  <div className="flex flex-col gap-4 font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
                    <p>
                      I'm a Bachelor of Science in Computer Science student at Cavite State University – Imus Campus with an interest in building software and understanding how applications work.
                    </p>

                    <p>
                      I currently focus more on frontend development, working with technologies like React, TypeScript, and Tailwind CSS to build web interfaces. I also explore backend development, databases, and APIs to better understand how different parts of an application work together.
                    </p>
                  </div>

                  <div className="mt-2 flex flex-col gap-3 border-t border-[#1f1f24] pt-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8a8a92]">
                      Currently interested in
                    </span>

                    <ul className="flex flex-wrap gap-2 font-mono text-xs text-[#d4d4d8] cursor-pointer">
                      {[
                        "Frontend Development",
                        "Software Engineering",
                        "UI/UX Design",
                        "Learning New Technologies",
                      ].map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-[#2a2a30] px-3 py-2 transition duration-200 hover:text-[#f4f4f5] hover:border-[#f4f4f5]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 02. EXPERIENCE — VERTICAL HAIRLINE TIMELINE ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-12">
              <div className="flex items-baseline justify-between">
                <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                  02 / Experience
                </span>
                <span className="font-mono text-xs text-[#8a8a92]">
                  2025 — PRESENT
                </span>
              </div>

              <div className="mt-10 ml-1.5 border-l border-[#2a2a30] pl-6 sm:pl-10">
                <div className="space-y-12">
                  {Experiences.map((entry, i) => (
                    <div key={i} className="relative">
                      <span
                        className={`absolute -left-7.25 top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-11.25 ${
                          entry.current
                            ? "border-[#f4f4f5] bg-[#f4f4f5]"
                            : "border-[#2a2a30] bg-[#0c0c0f]"
                        }`}
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[#8a8a92]">
                          {entry.date}
                        </span>
                        {entry.current && (
                          <span className="rounded-full border border-[#2a2a30] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8a8a92]">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-pixel text-base font-bold text-[#f4f4f5] sm:text-xl">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#a0a0a8] sm:text-sm">
                        {entry.position}
                      </p>
                      <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-[#d4d4d8] sm:text-sm">
                        {entry.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ================= 03. PROJECTS — EDITORIAL INDEX & PREVIEW STAGE ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                    03 / Selected Work
                  </span>
                  <h2 className="mt-2 font-pixel text-2xl font-bold text-[#f4f4f5] sm:text-3xl">
                    Featured Projects
                  </h2>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8a8a92] transition duration-150 hover:translate-x-0.5 hover:text-[#f4f4f5] sm:text-sm"
                >
                  View archive
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project, idx) => (
                  <Link
                    key={project.title}
                    to="/projects"
                    className="group flex flex-col justify-between border border-[#1f1f24] bg-[#101014] transition duration-200 hover:border-[#2a2a30] hover:bg-[#121217]"
                  >
                    <div>
                      {/* Card Image Frame */}
                      <div className="aspect-16/10 w-full overflow-hidden border-b border-[#1f1f24] bg-[#0c0c0f]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>

                      {/* Card Content */}
                      <div className="p-6 sm:p-7">
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#8a8a92]">
                          <span>0{idx + 1}</span>
                          <span>{project.role}</span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <h3 className="font-pixel text-lg font-bold tracking-tight text-[#f4f4f5] sm:text-xl">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a8a92] transition duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f4f5]" />
                        </div>

                        <p className="mt-3 font-mono text-xs leading-relaxed text-[#a0a0a8] sm:text-sm">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between border-t border-[#1f1f24] px-6 py-3.5 font-mono text-xs text-[#8a8a92] transition group-hover:text-[#f4f4f5] sm:px-7">
                      <span>View project</span>
                      <ArrowRight className="h-3.5 w-3.5 transition duration-150 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* ================= 04. TECH STACK — 3-COLUMN CATEGORIZED GRID ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-12">
              <div className="flex items-baseline justify-between">
                <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                  04 / Stack &amp; Tools
                </span>
                <Link
                  to="/tech-stack"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8a8a92] transition duration-150 hover:translate-x-0.5 hover:text-[#f4f4f5]"
                >
                  Full breakdown
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 divide-y divide-[#1f1f24] border-y border-[#1f1f24] md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="py-6 md:px-6 md:first:pl-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8a8a92]">
                    01. Languages
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {languages.map((language) => (
                      <TechPill
                        key={language}
                        logoSrc={getTechLogo(language)}
                        label={language}
                      />
                    ))}
                  </div>
                </div>

                <div className="py-6 md:px-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8a8a92]">
                    02. Frameworks
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {frameworks.map((framework) => (
                      <TechPill
                        key={framework}
                        logoSrc={getTechLogo(framework)}
                        label={framework}
                      />
                    ))}
                  </div>
                </div>

                <div className="py-6 md:px-6 md:last:pr-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#8a8a92]">
                    03. Tooling
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tools.map((tool) => (
                      <TechPill
                        key={tool}
                        logoSrc={getTechLogo(tool)}
                        label={tool}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 05. EDUCATION — SIDE-BY-SIDE DUAL CARDS ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-12">
              <div className="flex items-baseline justify-between">
                <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                  05 / Education
                </span>
                <Link
                  to="/education"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8a8a92] transition duration-150 hover:translate-x-0.5 hover:text-[#f4f4f5]"
                >
                  Academic details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {Education.map((entry, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between border border-[#1f1f24] p-6 transition duration-200 hover:border-[#2a2a30] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-[#8a8a92]">
                        <span>{entry.tag}</span>
                        <span>{entry.date}</span>
                      </div>
                      <h3 className="mt-5 font-pixel text-base font-bold leading-snug text-[#f4f4f5] sm:text-lg">
                        {entry.degree}
                      </h3>
                    </div>
                    <p className="mt-6 border-t border-[#1f1f24] pt-4 font-mono text-xs text-[#a0a0a8] sm:text-sm">
                      {entry.school}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ================= 06. GITHUB ACTIVITY — FRAMED LEDGER ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-12">
              <div className="flex items-baseline justify-between">
                <span className="font-pixel text-xs uppercase tracking-wider text-[#8a8a92]">
                  06 / Open Source Activity
                </span>
                <a
                  href="https://github.com/eli-fstn"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8a8a92] transition hover:text-[#f4f4f5]"
                >
                  @eli-fstn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-8 border border-[#1f1f24] p-5 sm:p-8">
                <div className="w-full overflow-hidden font-mono text-[#8a8a92] [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-full">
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

            {/* ================= 07. MINIMALIST CONTACT CTA ================= */}
            <section className="animate-on-scroll border-t border-[#1f1f24] pt-20 pb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-[#8a8a92]">
                Next Steps
              </p>
              <h2 className="mt-3 font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] sm:text-5xl">
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 max-w-lg font-mono text-sm leading-relaxed text-[#a0a0a8]">
                Have a project in mind, want to collaborate, or just want to say
                hello? My inbox is always open.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="mailto:festinelijah@gmail.com?subject=Collaboration"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-6 py-3 font-mono text-xs font-semibold text-[#0c0c0f] transition duration-200 hover:bg-white/90 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  festinelijah@gmail.com
                </a>

                <Link
                  to="/socials"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#8a8a92] transition hover:text-[#f4f4f5] sm:text-sm"
                >
                  All socials
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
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