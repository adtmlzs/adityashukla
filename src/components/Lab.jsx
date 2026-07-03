import { motion } from 'framer-motion';
import { projects } from '../data/content.js';
import { Section, SectionHeader } from './ui.jsx';

const STATUS_STYLES = {
  FLAGSHIP: 'border-trace/50 text-trace bg-trace/5',
  DEPLOYED: 'border-steel/35 text-steel bg-steel/5',
  CONCEPT: 'border-steel/25 border-dashed text-steel/65',
};

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 100, damping: 17, delay: (index % 2) * 0.08 }}
      className={`card-glow group relative flex flex-col overflow-hidden rounded-2xl border border-line/35 bg-carbon/50 p-6 backdrop-blur-sm md:p-8 ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Top gradient accent — revealed on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-trace/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.25em] text-steel/55">{project.code}</span>
        <span
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] ${STATUS_STYLES[project.status]}`}
        >
          {project.status === 'FLAGSHIP' && (
            <span className="pulse-dot mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-trace align-middle" />
          )}
          {project.status}
        </span>
      </div>

      <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-chalk transition-colors group-hover:text-trace md:text-4xl">
        {project.name}
      </h3>
      <p className="mt-1 font-mono text-xs tracking-[0.12em] text-trace/65">{project.tagline}</p>

      <p className={`mt-4 text-sm leading-relaxed text-steel/75 ${project.featured ? 'max-w-3xl' : ''}`}>
        {project.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line/25 bg-panel/35 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-steel/75 transition-all duration-300 group-hover:border-trace/20 group-hover:text-trace/75"
          >
            {tech}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Lab() {
  return (
    <Section id="lab">
      <SectionHeader
        sys="02"
        title="Projects"
        blurb="Six builds under the ThinkNest banner — rovers that farm, glasses that see, platforms that clean, heal and repair. Every project exists to solve a problem someone actually has."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.code} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
