import { useEffect, useState } from 'react';

/**
 * Types an array of lines character-by-character, one line at a time.
 * Pass instant=true (reduced motion) to render everything immediately.
 */
export function useBootSequence(lines, { charDelay = 16, lineDelay = 320, start = true, instant = false } = {}) {
  const [done, setDone] = useState(() => (instant ? lines : []));
  const [current, setCurrent] = useState('');
  const [finished, setFinished] = useState(instant);

  useEffect(() => {
    if (!start || instant) return undefined;

    let lineIdx = 0;
    let charIdx = 0;
    let timer;

    const tick = () => {
      const line = lines[lineIdx];
      if (charIdx <= line.length) {
        setCurrent(line.slice(0, charIdx));
        charIdx += 1;
        timer = setTimeout(tick, charDelay);
      } else {
        setDone((prev) => [...prev, line]);
        setCurrent('');
        lineIdx += 1;
        charIdx = 0;
        if (lineIdx < lines.length) {
          timer = setTimeout(tick, lineDelay);
        } else {
          setFinished(true);
        }
      }
    };

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [start, instant, lines, charDelay, lineDelay]);

  return { done, current, finished };
}
