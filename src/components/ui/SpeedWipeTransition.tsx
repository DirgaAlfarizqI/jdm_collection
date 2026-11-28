import React from 'react';
import { motion } from 'framer-motion';

/**
 * Wraps route views with a 60fps "Speed-Line / Red Wipe" entrance animation
 * using only GPU-accelerated transform and opacity.
 */
export default function SpeedWipeTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
      className="relative"
    >
      {/* Brief Crimson Speed-Line Wipe Streak on Page Entry */}
      <motion.div
        initial={{ scaleX: 1, opacity: 0.85 }}
        animate={{ scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'right center', willChange: 'transform, opacity' }}
        className="fixed top-0 left-0 right-0 h-1.5 z-[80] bg-gradient-to-r from-[#8A0303] via-[#E11D2E] to-[#F5F0F0] pointer-events-none"
      />
      {children}
    </motion.div>
  );
}
