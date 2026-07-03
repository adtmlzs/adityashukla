import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { identity } from '../data/content.js';
import { useBootSequence } from '../hooks/useBootSequence.js';
import { Section, SectionHeader } from './ui.jsx';

const CHANNEL_LINES = [
  '> establishing connection...',
  '> channel open — awaiting signal.',
];

const CHANNELS = [
  { label: 'EMAIL', value: 'adityashukla832@gmail.com', href: 'mailto:adityashukla832@gmail.com' },
  { label: 'THINKNEST', value: 'india.thinknest@gmail.com', href: 'mailto:india.thinknest@gmail.com' },
  { label: 'LINKEDIN', value: identity.linkedinHandle, href: identity.linkedin },
  { label: 'INSTAGRAM', value: identity.instagramHandle, href: identity.instagram },
];

export default function Transmission() {
  const terminalRef = useRef(null);
  const inView = useInView(terminalRef, { once: true, margin: '-15%' });
  const reducedMotion = useReducedMotion();

  const { done, current, finished } = useBootSequence(CHANNEL_LINES, {
    start: inView,
    instant: Boolean(reducedMotion),
    charDelay: 22,
  });

  return (
    <Section id="transmission">
      <SectionHeader
        sys="04"
        title="Get in Touch"
        blurb="Open to collaborations, competitions, funding conversations and hard problems. Signal travels fastest by email."
      />

      <div
        ref={terminalRef}
        className="card-glow relative overflow-hidden rounded-2xl border border-line/35 bg-carbon/50 p-6 backdrop-blur-sm md:p-10"
      >
        {/* Top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-trace/25 to-transparent" />

        {/* Typed connection sequence */}
        <div className="mb-8 min-h-[3rem] font-mono text-xs leading-6 text-steel/65 md:text-sm">
          {done.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {!finished && inView && (
            <p>
              {current}
              <span className="cursor-block" />
            </p>
          )}
          {finished && <span className="cursor-block" />}
        </div>

        {/* Channel list */}
        <ul className="divide-y divide-line/25 border-t border-line/25">
          {CHANNELS.map((channel, i) => (
            <motion.li
              key={channel.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ type: 'spring', stiffness: 110, damping: 18, delay: i * 0.07 }}
            >
              <a
                href={channel.href}
                target={channel.href.startsWith('mailto') ? undefined : '_blank'}
                rel={channel.href.startsWith('mailto') ? undefined : 'noreferrer'}
                className="group flex flex-col gap-1 rounded-lg py-5 transition-all hover:bg-trace/[0.03] sm:flex-row sm:items-baseline sm:justify-between md:py-6"
              >
                <span className="font-mono text-[11px] tracking-[0.25em] text-steel/55 transition-colors group-hover:text-trace">
                  {channel.label}
                </span>
                <span className="flex items-center gap-3 font-display text-xl font-semibold tracking-wide text-chalk transition-colors group-hover:text-trace md:text-2xl">
                  {channel.value}
                  <span className="inline-block text-trace transition-transform duration-200 group-hover:translate-x-1.5">
                    →
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
