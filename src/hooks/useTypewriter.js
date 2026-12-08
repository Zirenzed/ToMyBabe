import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Split by grapheme so Thai vowels / tone marks never appear detached mid-typing.
function toGraphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter('th', { granularity: 'grapheme' });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Types `text` out progressively. Returns { shown, done, skip }.
 * Shows everything instantly when `instant` is set or the user prefers reduced motion.
 */
export function useTypewriter(text, { speed = 28, start = true, instant = false, onDone } = {}) {
  const reduced = useReducedMotion();
  const chars = useMemo(() => toGraphemes(text || ''), [text]);
  const skipAnimation = instant || reduced;
  const [count, setCount] = useState(skipAnimation ? chars.length : 0);

  useEffect(() => {
    setCount(skipAnimation ? chars.length : 0);
  }, [chars, skipAnimation]);

  useEffect(() => {
    if (!start || skipAnimation || count >= chars.length) return undefined;
    const id = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(id);
  }, [start, skipAnimation, count, chars.length, speed]);

  const done = count >= chars.length;

  useEffect(() => {
    if (done && start && onDone) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, start]);

  return {
    shown: chars.slice(0, count).join(''),
    done,
    skip: () => setCount(chars.length),
  };
}
