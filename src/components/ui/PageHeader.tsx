import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface PageHeaderProps {
  label: string;
  title: string;
  subtitle: string;
  /** Optional number shown at the end of the dotted line, e.g. item count */
  count?: number;
}

/* Shared header for the inner pages: back pill, status dot + label, dot-matrix title */
function PageHeader({ label, title, subtitle, count }: PageHeaderProps) {
  return (
    <>
      <Link
        to="/"
        className="animate-on-scroll group inline-flex items-center gap-2 rounded-full border border-[#2a2a2a] py-1.5 pl-1.5 pr-4 font-mono text-xs text-[#b4b4b4] transition duration-200 hover:border-[#f5f5f5] hover:text-[#f5f5f5] sm:text-sm"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1a1a1a] transition duration-200 group-hover:bg-[#f5f5f5] group-hover:text-black">
          <ArrowLeft className="h-3.5 w-3.5" />
        </span>
        go back
      </Link>

      <header className="animate-on-scroll mt-12">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a8a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
          <span>{label}</span>
          <span className="h-0 flex-1 border-t border-dotted border-[#3a3a3a]" />
          {count !== undefined && (
            <span className="text-[#f5f5f5]">
              {String(count).padStart(2, "0")}
            </span>
          )}
        </div>

        <h1 className="mt-6 font-dot text-5xl font-black leading-none tracking-normal text-[#f5f5f5] sm:text-7xl">
          {title}
        </h1>

        <p className="mt-5 max-w-xl font-mono text-xs leading-relaxed text-[#8a8a8a] sm:text-sm">
          {subtitle}
        </p>
      </header>
    </>
  );
}

export default PageHeader;