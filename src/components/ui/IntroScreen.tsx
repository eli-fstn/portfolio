import { useEffect, useRef, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const INTRO_STORAGE_KEY = "elijah_portfolio_intro_seen";

const GREETINGS = [
  { text: "hello", lang: "English" },
  { text: "kumusta", lang: "Filipino" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "hola", lang: "Spanish" },
  { text: "안녕하세요", lang: "Korean" },
  { text: "bonjour", lang: "French" },
  { text: "ciao", lang: "Italian" },
  { text: "hallo", lang: "German" },
  { text: "你好", lang: "Chinese" },
  { text: "olá", lang: "Portuguese" },
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [index, setIndex] = useState(0);
  const [zoomingOut, setZoomingOut] = useState(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Mark intro as seen immediately when mounted
  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted/private contexts
    }
  }, []);

  // Cycle through greetings; hold last word, then trigger zoom-through exit
  useEffect(() => {
    if (zoomingOut) return;

    const isLastWord = index === GREETINGS.length - 1;
    const wordDuration = isLastWord ? 1100 : 200;

    const nextTimer = setTimeout(() => {
      if (!isLastWord) {
        setIndex((prev) => prev + 1);
      } else {
        setZoomingOut(true);
      }
    }, wordDuration);

    return () => clearTimeout(nextTimer);
  }, [index, zoomingOut]);

  // Unmount once the zoom-through transition finishes
  useEffect(() => {
    if (!zoomingOut) return;

    const finishTimer = setTimeout(() => {
      onCompleteRef.current();
    }, 750);

    return () => clearTimeout(finishTimer);
  }, [zoomingOut]);

  return (
    <div
      className={`fixed inset-0 z-9999 flex h-dvh w-screen select-none flex-col items-center justify-center overflow-hidden bg-[#0c0c0f] px-6 transition-opacity duration-700 ease-in ${
        zoomingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        <h1
          className={`origin-center font-pixel text-3xl font-bold tracking-tight text-[#f5f5f5] will-change-transform sm:text-5xl ${
            zoomingOut
              ? "scale-[22] opacity-0 blur-[2px] transition-all duration-700 ease-[cubic-bezier(0.7,0,0.84,0)]"
              : "scale-100 opacity-100 blur-0"
          }`}
        >
          {GREETINGS[index].text}
        </h1>
      </div>
    </div>
  );
}