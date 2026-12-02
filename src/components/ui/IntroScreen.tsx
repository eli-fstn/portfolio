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
  const [wordVisible, setWordVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Top-level effect: mark intro as seen immediately when mounted
  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted/private contexts
    }
  }, []);

  // Cycle through greetings; hold last word for 1500ms, then transition out
  useEffect(() => {
    if (fadingOut) return;

    const isLastWord = index === GREETINGS.length - 1;
    const wordDuration = isLastWord ? 1500 : 200;

    const nextTimer = setTimeout(() => {
      if (!isLastWord) {
        setIndex((prev) => prev + 1);
        setWordVisible(true);
      } else {
        setWordVisible(false);
        setFadingOut(true);
      }
    }, wordDuration);

    return () => {
      clearTimeout(nextTimer);
    };
  }, [index, fadingOut]);

  // Handle final upward drift + fade out before unmounting
  useEffect(() => {
    if (!fadingOut) return;

    const finishTimer = setTimeout(() => {
      onCompleteRef.current();
    }, 500);

    return () => clearTimeout(finishTimer);
  }, [fadingOut]);

  return (
    <div
      className={`fixed inset-0 z-9999 flex h-dvh w-screen flex-col items-center justify-center bg-[#0c0c0f] px-6 transition-all duration-500 ease-out ${
        fadingOut
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        <h1
          className={`font-pixel text-3xl font-bold tracking-tight text-[#f4f4f5] transition-all duration-300 ease-out sm:text-5xl ${
            wordVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-3 scale-95 opacity-0"
          }`}
        >
          {GREETINGS[index].text}
        </h1>
      </div>
    </div>
  );
}