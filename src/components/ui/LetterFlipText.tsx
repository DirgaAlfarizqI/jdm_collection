import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface LetterFlipTextProps {
  text: string;
  className?: string;
  letterClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  staggerDelay?: number;
  initialDelay?: number;
}

/**
 * 3D Letter Flip Typography Effect
 * Flips each character individually in 3D space (rotateX -90deg -> 0deg)
 * with a staggered wave every time the element enters the viewport.
 */
export default function LetterFlipText({
  text,
  className = '',
  letterClassName = '',
  as: Tag = 'span',
  staggerDelay = 0.032,
  initialDelay = 0,
}: LetterFlipTextProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    once: false,
    margin: '-10% 0px -10% 0px',
  });

  const words = text.split(' ');
  let charGlobalIndex = 0;

  return (
    <Tag
      ref={ref as React.RefObject<any>}
      aria-label={text}
      className={`inline-flex flex-wrap items-center justify-center gap-x-[0.28em] gap-y-1 perspective-1000 ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
          {word.split('').map((char, cIdx) => {
            const idx = charGlobalIndex++;
            return (
              <motion.span
                key={`${char}-${cIdx}`}
                initial={{ rotateX: -90, opacity: 0, y: 14 }}
                animate={
                  isInView
                    ? { rotateX: 0, opacity: 1, y: 0 }
                    : { rotateX: -90, opacity: 0, y: 14 }
                }
                transition={{
                  duration: 0.48,
                  delay: initialDelay + idx * staggerDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: '50% 100%',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={`inline-block ${letterClassName}`}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
