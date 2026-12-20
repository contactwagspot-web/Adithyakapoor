import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollExperienceProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Reusable scroll-triggered storytelling reveal with compositor-only motion
 * and reduced-motion safety via Framer Motion's MotionConfig wrapper.
 */
export function ScrollExperience({
  children,
  className = '',
  delay = 0,
  yOffset = 28,
}: ScrollExperienceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
