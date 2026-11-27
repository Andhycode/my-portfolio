"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

type TypewriterPhase = "typing" | "holding" | "deleting" | "waiting";

type UseTypewriterOptions = {
  words: readonly string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  holdDuration?: number;
  gapDuration?: number;
};

type TypewriterState = {
  text: string;
  wordIndex: number;
  isReducedMotion: boolean;
};

const subscribe = () => () => {};

/**
 * True only after hydration. Keeps the server and first client render
 * identical so reduced-motion users do not hit a text hydration mismatch.
 */
function useIsMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function useTypewriter({
  words,
  typeSpeed = 70,
  deleteSpeed = 35,
  holdDuration = 1600,
  gapDuration = 350,
}: UseTypewriterOptions): TypewriterState {
  const reduceMotion = useReducedMotion();
  const isMounted = useIsMounted();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<TypewriterPhase>("typing");

  useEffect(() => {
    if (!isMounted || reduceMotion || words.length === 0) {
      return;
    }

    const currentWord = words[wordIndex] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < currentWord.length) {
        timer = setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          typeSpeed,
        );
      } else {
        timer = setTimeout(() => setPhase("holding"), 0);
      }
    } else if (phase === "holding") {
      timer = setTimeout(() => setPhase("deleting"), holdDuration);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(
          () => setText(currentWord.slice(0, text.length - 1)),
          deleteSpeed,
        );
      } else {
        timer = setTimeout(() => setPhase("waiting"), 0);
      }
    } else {
      timer = setTimeout(() => {
        setWordIndex((index) => (index + 1) % words.length);
        setPhase("typing");
      }, gapDuration);
    }

    return () => clearTimeout(timer);
  }, [
    deleteSpeed,
    gapDuration,
    holdDuration,
    isMounted,
    phase,
    reduceMotion,
    text,
    typeSpeed,
    wordIndex,
    words,
  ]);

  if (!isMounted) {
    return { text: "", wordIndex: 0, isReducedMotion: false };
  }

  if (reduceMotion) {
    return {
      text: words[0] ?? "",
      wordIndex: 0,
      isReducedMotion: true,
    };
  }

  return { text, wordIndex, isReducedMotion: false };
}
