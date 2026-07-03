import { motion } from 'framer-motion';
import { arsenal } from '../data/content.js';
import { Section, SectionHeader } from './ui.jsx';

export default function Proficiency() {
  return (
    <Section id="proficiency">
      <SectionHeader
        sys="01"
        title="Proficiency"
        blurb="Core technical competencies across the full hardware-software stack — from embedded systems and sensor fusion to machine learning and full-stack development."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {arsenal.map((group, gi) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ type: 'spring', stiffness: 80, damping: 18, delay: gi * 0.1 }}
            className="card-glow group relative overflow-hidden rounded-2xl border border-line/50 bg-carbon/50 p-6 backdrop-blur-sm md:p-8"
          >
            {/* Top gradient accent — revealed on hover */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-trace/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <p className="font-mono text-[10px] tracking-[0.25em] text-trace/55">
              {group.subtitle}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-chalk md:text-3xl">
              {group.title}
            </h3>

            <div className="mt-6 flex flex-wrap gap-2">
              {group.modules.map((mod, mi) => (
                <motion.span
                  key={mod}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + mi * 0.03, duration: 0.3 }}
                  className="rounded-lg border border-line/35 bg-panel/40 px-3 py-1.5 font-mono text-[11px] tracking-wide text-steel transition-all duration-300 hover:border-trace/30 hover:text-trace"
                >
                  {mod}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
