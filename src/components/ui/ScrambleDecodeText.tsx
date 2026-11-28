import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface ScrambleDecodeTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  durationMs?: number;
  triggerEveryView?: boolean;
}

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//##%%&&**--==+';

/**
 * Scramble Decode Typography Effect
 * Randomly cycles through cipher characters before locking in each target letter
 * sequentially from left to right whenever the heading enters the viewport.
 */
export default function ScrambleDecodeText({
  text,
  className = '',
  as: Tag = 'span',
  durationMs = 1150,
  triggerEveryView = true,
}: ScrambleDecodeTextProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: !triggerEveryView,
    margin: '-12% 0px -12% 0px',
  });
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(text);
      return;
    }

    let frame = 0;
    const intervalMs = 28;
    const totalFrames = Math.max(18, Math.round(durationMs / intervalMs));

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);

      let result = '';
      for (let i = 0; i < text.length; i++) {
        const targetChar = text[i];
        if (targetChar === ' ') {
          result += ' ';
        } else if (i < lockedCount) {
          result += targetChar;
        } else {
          const randIdx = Math.floor(Math.random() * CIPHER_CHARS.length);
          result += CIPHER_CHARS[randIdx];
        }
      }

      setDisplayed(result);

      if (frame >= totalFrames) {
        setDisplayed(text);
        clearInterval(timer);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isInView, text, durationMs]);

  return (
    // @ts-expect-error Dynamic tag ref
    <Tag ref={ref} className={className} aria-label={text}>
      {displayed}
    </Tag>
  );
}
