import { motion } from 'framer-motion';
import { awards, education } from '../data/content.js';
import { Section, SectionHeader } from './ui.jsx';

const TIER_DOT = {
  gold: 'bg-signal shadow-[0_0_10px_rgba(255,171,46,0.5)]',
  silver: 'bg-trace',
  note: 'bg-steel/50',
};

const TIER_BADGE = {
  gold: '1ST PLACE',
  silver: '2ND PLACE',
  note: 'RECOGNITION',
};

/** Awards as a reverse-chronological timeline. */
export default function TrackRecord() {
  return (
    <Section id="record">
      <SectionHeader
        sys="03"
        title="Track Record"
        blurb="Three seasons of competition, exhibition and recognition — logged in reverse chronological order."
      />

      <ol className="relative ml-2 border-l border-line/25 pl-8 md:ml-4 md:pl-12">
        {awards.map((award, i) => (
          <motion.li
            key={`${award.year}-${award.title}`}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ type: 'spring', stiffness: 110, damping: 18, delay: (i % 3) * 0.06 }}
            className="relative pb-10 last:pb-0"
          >
            {/* Node on the timeline */}
            <span
              aria-hidden="true"
              className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full md:-left-[53px] ${TIER_DOT[award.tier]}`}
            />

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-xs tracking-[0.2em] text-trace">{award.year}</span>
              <span className="rounded-md bg-line/25 px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] text-steel/55">
                {TIER_BADGE[award.tier]}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-semibold uppercase tracking-wide text-chalk md:text-2xl">
              {award.title}
            </h3>
            <p className="mt-1 max-w-xl text-sm text-steel/65">{award.detail}</p>
          </motion.li>
        ))}
      </ol>

      {/* Education panel */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-8%' }}
        transition={{ type: 'spring', stiffness: 100, damping: 17 }}
        className="card-glow relative mt-16 overflow-hidden rounded-2xl border border-line/35 bg-carbon/50 p-6 backdrop-blur-sm md:p-8"
      >
        {/* Top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-trace/25 to-transparent" />

        <p className="mb-6 font-mono text-[10px] tracking-[0.3em] text-trace/55">
          EDUCATION
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-[10px] tracking-[0.25em] text-trace/65">{item.label}</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold uppercase tracking-wide text-chalk">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-steel/65">{item.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
