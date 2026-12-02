interface LoadingFallbackProps {
  label?: string;
  fullScreen?: boolean;
}

export default function LoadingFallback({
  label = "loading",
  fullScreen = false,
}: LoadingFallbackProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-[#0c0c0f] text-[#8a8a92] ${
        fullScreen ? "fixed inset-0 z-40" : "min-h-[40vh] w-full py-12"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#2a2a30] border-t-[#f4f4f5]" />
      <span className="mt-3 font-mono text-xs tracking-wider">{label}</span>
    </div>
  );
}