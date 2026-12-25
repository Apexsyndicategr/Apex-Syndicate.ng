import React from 'react';
import { motion } from 'motion/react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div
      id="apex-animated-background-wrapper"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Moderate breathing top-edge warm studio glow */}
      <motion.div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1120px] h-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 85, 0, 0.16) 0%, rgba(255, 85, 0, 0.04) 46%, transparent 72%)',
        }}
        animate={{
          opacity: [0.38, 0.58, 0.38],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Subtle drifting side accent orb */}
      <motion.div
        className="absolute top-[38%] -right-40 w-[460px] h-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 85, 0, 0.08) 0%, transparent 68%)',
        }}
        animate={{
          y: [-28, 36, -28],
          opacity: [0.3, 0.55, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Soft lower-left balancing orb */}
      <motion.div
        className="absolute bottom-[-120px] -left-40 w-[480px] h-[480px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 110, 38, 0.06) 0%, transparent 68%)',
        }}
        animate={{
          y: [20, -32, 20],
          opacity: [0.25, 0.48, 0.25],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Faint architectural dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
};
