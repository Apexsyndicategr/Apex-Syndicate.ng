import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { APEX_LOGO_URL } from '../lib/brand';

interface SiteIntroProps {
  onComplete: () => void;
}

const SHARDS = [
  {
    id: 'tl',
    clipClass: '[clip-path:polygon(0%_0%,50%_0%,50%_50%,0%_50%)]',
    initial: { x: -170, y: -130, rotate: -38, scale: 0.45, opacity: 0 },
    delay: 0.14,
  },
  {
    id: 'tr',
    clipClass: '[clip-path:polygon(50%_0%,100%_0%,100%_50%,50%_50%)]',
    initial: { x: 170, y: -130, rotate: 38, scale: 0.45, opacity: 0 },
    delay: 0.18,
  },
  {
    id: 'bl',
    clipClass: '[clip-path:polygon(0%_50%,50%_50%,50%_100%,0%_100%)]',
    initial: { x: -170, y: 130, rotate: 32, scale: 0.45, opacity: 0 },
    delay: 0.22,
  },
  {
    id: 'br',
    clipClass: '[clip-path:polygon(50%_50%,100%_50%,100%_100%,50%_100%)]',
    initial: { x: 170, y: 130, rotate: -32, scale: 0.45, opacity: 0 },
    delay: 0.26,
  },
];

const SPARK_VECTORS = [
  { angle: -135, x: -210, y: -160, delay: 0.72 },
  { angle: -45, x: 210, y: -160, delay: 0.74 },
  { angle: 135, x: -210, y: 160, delay: 0.76 },
  { angle: 45, x: 210, y: 160, delay: 0.78 },
  { angle: 0, x: 240, y: 0, delay: 0.75 },
  { angle: 180, x: -240, y: 0, delay: 0.75 },
];

const BRAND_APEX = 'APEX'.split('');
const BRAND_SYNDICATE = 'SYNDICATE'.split('');
const TAGLINE_WORDS = ['Software', 'built', 'to', 'create,', 'edit,', 'and', 'innovate.'];

export const SiteIntro: React.FC<SiteIntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'playing' | 'exiting'>('playing');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Block keyboard dismiss attempts so the intro remains strictly unskippable
    const blockKeys = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', blockKeys, true);

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 3150);

    const doneTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      onComplete();
    }, 3720);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', blockKeys, true);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <motion.div
      aria-label="Apex Syndicate intro"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#070709] overflow-hidden select-none pointer-events-auto"
      initial={{ opacity: 1 }}
      animate={phase === 'exiting' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Top & bottom architectural exit shutters */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#070709] z-0"
        initial={{ y: '0%' }}
        animate={phase === 'exiting' ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#070709] z-0"
        initial={{ y: '0%' }}
        animate={phase === 'exiting' ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Ambient orange core glow */}
      <motion.div
        className="absolute w-[34rem] h-[34rem] rounded-full bg-[#FF5500]/20 blur-[110px] pointer-events-none z-10"
        initial={{ scale: 0.25, opacity: 0 }}
        animate={
          phase === 'exiting'
            ? { scale: 1.8, opacity: 0 }
            : { scale: [0.25, 1.3, 0.92, 1.08], opacity: [0, 0.95, 0.55, 0.72] }
        }
        transition={{ duration: 2.2, times: [0, 0.42, 0.68, 1], ease: 'easeOut' }}
      />

      {/* Precision grid backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14] z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />

      {/* Converging horizontal & vertical laser guides */}
      <motion.div
        className="absolute h-px bg-gradient-to-r from-transparent via-[#FF5500]/75 to-transparent inset-x-0 top-1/2 pointer-events-none z-10"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1, 0.4, 0], opacity: [0, 0.85, 0.45, 0] }}
        transition={{ duration: 1.35, times: [0, 0.4, 0.78, 1], ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-px bg-gradient-to-b from-transparent via-[#FF5500]/75 to-transparent inset-y-0 left-1/2 pointer-events-none z-10"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: [0, 1, 0.4, 0], opacity: [0, 0.85, 0.45, 0] }}
        transition={{ duration: 1.35, times: [0, 0.4, 0.78, 1], ease: 'easeInOut' }}
      />

      {/* Diagonal energy sweeps */}
      <motion.div
        className="absolute w-[140vw] h-[2px] bg-gradient-to-r from-transparent via-[#FF5500] to-transparent pointer-events-none z-10 -rotate-24"
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '100%', opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute w-[140vw] h-[2px] bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none z-10 rotate-24"
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: '-100%', opacity: [0, 0.75, 0] }}
        transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Center Stage */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center px-6 text-center"
        animate={
          phase === 'exiting'
            ? { scale: 0.92, y: -18, opacity: 0 }
            : { scale: 1, y: 0, opacity: 1 }
        }
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Logo Assembly Arena */}
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center mb-8">
          {/* Outer spinning orbital ring */}
          <motion.div
            className="absolute -inset-6 sm:-inset-8 rounded-full border border-dashed border-[#FF5500]/45"
            initial={{ rotate: -180, scale: 1.9, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: [0, 0.9, 0.4] }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Inner counter-spinning precision ring */}
          <motion.div
            className="absolute -inset-3 sm:-inset-4 rounded-full border border-white/25"
            initial={{ rotate: 160, scale: 1.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: [0, 0.7, 0.25] }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Impact shockwave burst when shards lock */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-[#FF5500] pointer-events-none"
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: [0.75, 2.35], opacity: [0, 0.95, 0] }}
            transition={{ duration: 0.7, delay: 0.74, times: [0, 0.18, 1], ease: 'easeOut' }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-[#FF5500]/45 blur-xl pointer-events-none"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.9, 1.1], opacity: [0, 0.95, 0] }}
            transition={{ duration: 0.65, delay: 0.74, ease: 'easeOut' }}
          />

          {/* Burst spark streaks radiating from logo collision */}
          {SPARK_VECTORS.map((spark, i) => (
            <motion.div
              key={i}
              className="absolute w-10 h-[2px] bg-gradient-to-r from-[#FF5500] via-white to-transparent rounded-full pointer-events-none"
              style={{ rotate: spark.angle }}
              initial={{ x: 0, y: 0, scaleX: 0, opacity: 0 }}
              animate={{
                x: [0, spark.x * 0.65, spark.x],
                y: [0, spark.y * 0.65, spark.y],
                scaleX: [0, 1.4, 0],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 0.52, delay: spark.delay, ease: 'easeOut' }}
            />
          ))}

          {/* Corner lock brackets */}
          {[
            'top-0 left-0 border-t-2 border-l-2 rounded-tl-md',
            'top-0 right-0 border-t-2 border-r-2 rounded-tr-md',
            'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-md',
            'bottom-0 right-0 border-b-2 border-r-2 rounded-br-md',
          ].map((pos, idx) => (
            <motion.span
              key={idx}
              className={`absolute w-5 h-5 border-[#FF5500] z-30 pointer-events-none ${pos}`}
              initial={{
                opacity: 0,
                scale: 2.2,
                x: idx % 2 === 0 ? -18 : 18,
                y: idx < 2 ? -18 : 18,
              }}
              animate={{ opacity: [0, 1, 1], scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}

          {/* 4-Shard Assembling Logo Emblem */}
          <motion.div
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-black shadow-[0_0_55px_rgba(255,85,0,0.45)]"
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1, 1.14, 0.98, 1] }}
            transition={{ duration: 1.25, times: [0, 0.58, 0.68, 0.8, 1], ease: 'easeOut' }}
          >
            {/* Flying quadrant shards */}
            {SHARDS.map((shard) => (
              <motion.img
                key={shard.id}
                src={APEX_LOGO_URL}
                alt=""
                aria-hidden="true"
                decoding="sync"
                loading="eager"
                className={`absolute inset-0 w-full h-full object-cover ${shard.clipClass}`}
                initial={shard.initial}
                animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 290,
                  damping: 22,
                  mass: 0.85,
                  delay: shard.delay,
                }}
              />
            ))}

            {/* Seamless intact logo lock-in layer */}
            <motion.img
              src={APEX_LOGO_URL}
              alt="Apex Syndicate Logo"
              decoding="sync"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16, delay: 0.82 }}
            />

            {/* Diagonal specular light sheen across assembled logo */}
            <motion.div
              className="absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent -skew-x-24 z-20 pointer-events-none"
              initial={{ x: '0%' }}
              animate={{ x: '420%' }}
              transition={{ duration: 0.65, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Border highlight pulse */}
            <motion.div
              className="absolute inset-0 rounded-2xl ring-2 ring-[#FF5500]/90 z-20 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.55] }}
              transition={{ duration: 0.6, delay: 0.78 }}
            />
          </motion.div>
        </div>

        {/* Animated Brand Wordmark */}
        <div className="overflow-hidden py-1">
          <div className="flex items-center justify-center flex-wrap gap-x-3 sm:gap-x-4 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
            <span className="inline-flex">
              {BRAND_APEX.map((char, idx) => (
                <motion.span
                  key={`apex-${idx}`}
                  className="inline-block text-white"
                  initial={{ y: '125%', opacity: 0, rotateX: -75 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 1.0 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            <span className="inline-flex">
              {BRAND_SYNDICATE.map((char, idx) => (
                <motion.span
                  key={`syn-${idx}`}
                  className="inline-block text-[#FF5500] drop-shadow-[0_0_24px_rgba(255,85,0,0.45)]"
                  initial={{ y: '125%', opacity: 0, rotateX: -75 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 1.18 + idx * 0.042,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>
        </div>

        {/* Animated Divider Beam */}
        <motion.div
          className="h-[2px] w-48 sm:w-72 my-4 bg-gradient-to-r from-transparent via-[#FF5500] to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 1.68, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Animated Tagline */}
        <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 max-w-md text-xs sm:text-sm md:text-base font-mono tracking-[0.14em] uppercase">
          {TAGLINE_WORDS.map((word, idx) => {
            const isAccent = idx >= 3;
            return (
              <motion.span
                key={`tag-${idx}`}
                className={isAccent ? 'text-white font-semibold' : 'text-zinc-400'}
                initial={{ y: 14, opacity: 0, filter: 'blur(6px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.38,
                  delay: 1.88 + idx * 0.075,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            );
          })}
        </div>
      </motion.div>

      {/* Bottom ambient progress bar (no skip controls) */}
      <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/[0.06] z-30">
        <motion.div
          className="h-full bg-gradient-to-r from-[#FF5500] via-[#FF7A33] to-white shadow-[0_0_16px_rgba(255,85,0,0.8)] origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
};
