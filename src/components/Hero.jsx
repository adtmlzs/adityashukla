import { motion, useReducedMotion } from 'framer-motion';
import { identity, bootLines } from '../data/content.js';
import { useBootSequence } from '../hooks/useBootSequence.js';
import HeroVisual from './HeroVisual.jsx';

const spring = { type: 'spring', stiffness: 90, damping: 16 };

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const { done, current, finished } = useBootSequence(bootLines, {
    instant: Boolean(reducedMotion),
  });

  return (
    <section
      id="top"
      className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-32 md:grid-cols-[1.1fr_1fr] md:px-8 md:pt-28 lg:gap-20"
    >
      {/* ---- Left: identity ---- */}
      <div>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          className="mb-5 font-mono text-[11px] tracking-[0.3em] text-trace"
        >
          {identity.role.toUpperCase()}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.42 }}
          className="font-display text-6xl font-bold uppercase leading-[0.95] tracking-wide sm:text-7xl lg:text-8xl"
        >
          <span className="gradient-text">Aditya</span>
          <br />
          <span className="text-chalk">Shukla</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.56 }}
          className="mt-6 max-w-lg font-display text-xl font-medium leading-snug text-steel md:text-2xl"
        >
          {identity.statement}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-4 max-w-lg text-sm leading-relaxed text-steel/80"
        >
          {identity.bio}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-5 font-mono text-[11px] tracking-[0.2em] text-steel/55"
        >
          {identity.meta}
        </motion.p>

        {/* Status panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.9 }}
          className="relative mt-8 max-w-lg overflow-hidden rounded-xl border border-line/40 bg-carbon/50 p-4 backdrop-blur-sm"
        >
          {/* Animated gradient top-edge */}
          <div className="absolute inset-x-0 top-0 h-px gradient-line" />

          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-steel/60">
            <span className="h-1.5 w-1.5 rounded-full bg-trace" />
            SYSTEM STATUS
          </p>
          <div className="min-h-[3.5rem] font-mono text-xs leading-6 text-steel/75">
            {done.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {!finished && (
              <p>
                {current}
                <span className="cursor-block" />
              </p>
            )}
            {finished && (
              <p className="text-trace">
                {'> ready.'}
                <span className="cursor-block" />
              </p>
            )}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 1.05 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <motion.a
            href="#lab"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="rounded-lg bg-gradient-to-r from-trace to-trace/80 px-6 py-3 font-mono text-xs tracking-[0.2em] text-void transition-shadow hover:shadow-[0_0_24px_rgba(87,184,255,0.3)]"
          >
            VIEW PROJECTS →
          </motion.a>
          <motion.a
            href="#transmission"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="rounded-lg border border-line/50 px-6 py-3 font-mono text-xs tracking-[0.2em] text-steel transition-all hover:border-trace/40 hover:text-trace"
          >
            GET IN TOUCH
          </motion.a>
        </motion.div>
      </div>

      {/* ---- Right: animated orbital visual ---- */}
      <div className="relative hidden md:block">
        <HeroVisual />
      </div>
    </section>
  );
}
