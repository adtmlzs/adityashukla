import { motion } from 'framer-motion';

const DOMAINS = [
  { text: 'AI', top: '10%', left: '68%', d: 0 },
  { text: 'ROBOTICS', top: '28%', right: '0%', d: 0.15 },
  { text: 'IoT', bottom: '22%', right: '6%', d: 0.3 },
  { text: 'EDGE', bottom: '12%', left: '18%', d: 0.45 },
  { text: 'CV', top: '16%', left: '10%', d: 0.6 },
];

/**
 * Animated orbital visual — concentric rings with glowing nodes,
 * a central gradient orb, and floating domain labels.
 */
export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[420px]"
      aria-hidden="true"
    >
      {/* Ambient glow */}
      <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-trace/12 via-transparent to-signal/8 blur-[70px]" />

      {/* Outer ring */}
      <div className="absolute inset-[8%] rounded-full border border-line/25 orbit-spin">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-trace shadow-[0_0_12px_rgba(87,184,255,0.5)]" />
      </div>

      {/* Middle ring */}
      <div className="absolute inset-[22%] rounded-full border border-trace/10 orbit-spin-reverse">
        <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_12px_rgba(255,171,46,0.5)]" />
      </div>

      {/* Inner ring */}
      <div className="absolute inset-[36%] rounded-full border border-line/15 orbit-spin-slow">
        <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-trace/50" />
      </div>

      {/* Core orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="h-14 w-14 rounded-full bg-gradient-to-br from-trace to-signal shadow-[0_0_50px_rgba(87,184,255,0.25)]"
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-trace to-signal opacity-35 blur-xl" />
        </div>
      </div>

      {/* Domain labels */}
      {DOMAINS.map(({ text, d, ...pos }) => (
        <motion.div
          key={text}
          className="absolute"
          style={pos}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 + d, duration: 0.7 }}
        >
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2 + d * 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-steel/45"
          >
            <span className="h-1 w-1 rounded-full bg-trace/40" />
            {text}
          </motion.span>
        </motion.div>
      ))}
    </motion.div>
  );
}
