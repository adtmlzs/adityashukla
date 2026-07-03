import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV = [
  { label: 'PROFICIENCY', href: '#proficiency' },
  { label: 'PROJECTS', href: '#lab' },
  { label: 'RECORD', href: '#record' },
  { label: 'CONTACT', href: '#transmission' },
];

/** Fixed navigation bar with scroll-aware background and live IST clock. */
export default function StatusBar() {
  const [now, setNow] = useState(() => new Date());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ist = now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
  });

  return (
    <motion.header
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-line/40 bg-void/90 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 font-mono text-[11px] tracking-[0.18em] md:px-8">
        <a href="#top" className="text-chalk transition-colors hover:text-trace">
          ADITYA SHUKLA
        </a>

        <nav className="hidden gap-7 md:flex" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-steel/65 transition-colors duration-200 hover:text-trace"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-steel/65">
          <span className="hidden sm:inline">{ist} IST</span>
          <span className="flex items-center gap-1.5 text-trace">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-trace" />
            ONLINE
          </span>
        </div>
      </div>

      {/* Mobile nav strip */}
      <nav
        aria-label="Sections"
        className="flex justify-between border-t border-line/25 px-5 py-2 font-mono text-[10px] tracking-[0.18em] md:hidden"
      >
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-steel/65 transition-colors hover:text-trace"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
