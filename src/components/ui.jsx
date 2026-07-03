import { motion } from 'framer-motion';

/** Blueprint corner ticks — kept available but used sparingly. */
export function Corners({ className = '' }) {
  const base = 'pointer-events-none absolute h-3 w-3 border-trace/25';
  return (
    <span aria-hidden="true" className={className}>
      <span className={`${base} left-0 top-0 border-l border-t`} />
      <span className={`${base} right-0 top-0 border-r border-t`} />
      <span className={`${base} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} bottom-0 right-0 border-b border-r`} />
    </span>
  );
}

/** Section header: clean index number, animated gradient rule, display title. */
export function SectionHeader({ sys, title, blurb }) {
  return (
    <header className="mb-14 md:mb-20">
      <div className="mb-4 flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.3em] text-trace/50">{sys}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ type: 'spring', duration: 1.2, bounce: 0 }}
          className="h-px flex-1 origin-left bg-gradient-to-r from-trace/25 to-transparent"
        />
      </div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        className="font-display text-4xl font-bold uppercase tracking-wide text-chalk md:text-6xl"
      >
        {title}
      </motion.h2>
      {blurb && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-4 max-w-2xl text-steel/75"
        >
          {blurb}
        </motion.p>
      )}
    </header>
  );
}

/** Shared section shell — consistent rhythm, anchor offset for the fixed bar. */
export function Section({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}
