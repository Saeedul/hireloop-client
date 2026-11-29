// src/components/TypewriterText.jsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const TYPE_SPEED = 90; // ms per character while typing
const DELETE_SPEED = 45; // ms per character while deleting
const HOLD_TIME = 1600; // ms to pause on a fully typed word
const NEXT_WORD_DELAY = 300; // ms to pause before typing the next word

export default function TypewriterText({ words, className = "" }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const word = words[wordIndex];

  useEffect(() => {
    let timeout;

    if (!isDeleting && charCount < word.length) {
      // Typing: reveal one more character
      timeout = setTimeout(() => setCharCount((c) => c + 1), TYPE_SPEED);
    } else if (!isDeleting) {
      // Word finished: hold, then start deleting
      timeout = setTimeout(() => setIsDeleting(true), HOLD_TIME);
    } else if (charCount > 0) {
      // Deleting: remove one character
      timeout = setTimeout(() => setCharCount((c) => c - 1), DELETE_SPEED);
    } else {
      // Fully deleted: move on to the next word
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, NEXT_WORD_DELAY);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, word.length, words.length]);

  return (
    <span className={className}>
      {/* Screen readers get the full list instead of letter-by-letter noise */}
      <span className="sr-only">{words.join(", ")}</span>

      <span aria-hidden="true">
        {word
          .slice(0, charCount)
          .split("")
          .map((char, i) => (
            <motion.span
              key={`${wordIndex}-${i}`}
              className="inline-block"
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}

        {/* Blinking caret */}
        <motion.span
          className="ml-1 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-current"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            times: [0, 0.5, 0.5, 1],
            ease: "linear",
          }}
        />
      </span>
    </span>
  );
}
