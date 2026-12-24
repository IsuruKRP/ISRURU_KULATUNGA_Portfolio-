import { useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  type Variants,
} from 'framer-motion';
import { RiBriefcaseLine, RiCalendarLine, RiMapPinLine, RiCheckboxCircleLine } from 'react-icons/ri';

interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  color: string;
}

const jobs: Job[] = [
  {
    role: 'Full Stack Developer – Intern',
    company: 'Biz Software Solutions PVT Ltd',
    location: 'Sri Lanka',
    period: 'Dec 2024 – May 2026',
    current: false,
    color: '#818cf8',
  },
  {
    role: 'Associate Full Stack Developer',
    company: 'Biz Software Solutions PVT Ltd',
    location: 'Sri Lanka',
    period: 'Jun 2026 – Present',
    current: true,
    color: '#06b6d4',
  },
];

const responsibilities = [
  'Developed a multi tenant ERP for inventory, purchasing, sales,accounting, and manufacturing.',
  'Built React/TypeScript features using Ant Design and React Query for invoices, inventory, POS, and reports.',
  'Developed Node.js/Express.js APIs with TypeORM, implementing business logic, validation, authorization, and transactions.',
  'Designed PostgreSQL databases with 9 schemas and 100+ entities for core ERP operations.',
  'Implemented stock, GRNs, invoicing, double-entry accounting, approvals, and 300+ permissions.',
  'Worked with Firebase, Redis/BullMQ, Docker, GitHub Actions, and Datadog, resolving migration and TypeORM issues.',
];

const techStack = ['React', 'TypeScript', 'Node.js', 'ExpressJS', 'PostgreSQL', 'Git', 'JSON-RPC','REDIS'];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16, y: 6 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

const techContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.25 },
  },
};

const techVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 22 },
  },
};

const Experience = () => {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const timelineRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isPanelInView = useInView(panelRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const activeJob = jobs[selectedIndex];
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${activeJob.color}18, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div className="section-wrap">
      {/* Section header */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="tag mb-4 inline-block">My Journey</span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <div className="section-divider" />
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* ── Left: Timeline ── */}
        <div className="lg:w-2/5" ref={timelineRef}>
          <div className="relative pl-6">
            {/* Track + scroll-drawn gradient line */}
            <div className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-white/5" />
            <motion.div
              className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full"
              style={{
                scaleY: lineScaleY,
                transformOrigin: 'top',
                background: 'linear-gradient(to bottom, #7c3aed, #06b6d4, transparent)',
              }}
            />

            {jobs.map((job, i) => {
              const isSelected = selectedIndex === i;

              return (
                <motion.div
                  key={i}
                  whileInView={{ opacity: 1, x: 0 }}
                  initial={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.6, delay: i * 0.18, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className="relative mb-8 last:mb-0"
                >
                  {/* Timeline dot + pulsing halo */}
                  <motion.span
                    animate={{
                      scale: isSelected ? 1.2 : 1,
                      boxShadow: isSelected || job.current ? `0 0 14px ${job.color}99` : 'none',
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="absolute -left-[30px] top-4 w-4 h-4 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: isSelected || job.current ? job.color : '#0f0f1e',
                      border: `2px solid ${job.color}`,
                    }}
                  >
                    {job.current && (
                      <>
                        <motion.span
                          animate={{ scale: [1, 2.2, 1], opacity: [0.65, 0, 0.65] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute inset-0 rounded-full"
                          style={{ background: job.color }}
                        />
                        <span className="relative w-1.5 h-1.5 rounded-full bg-white" />
                      </>
                    )}
                  </motion.span>

                  <motion.button
                    type="button"
                    onClick={() => setSelectedIndex(i)}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="w-full text-left relative glass rounded-2xl p-5 cursor-pointer transition-colors"
                    style={{
                      borderColor: isSelected ? `${job.color}66` : undefined,
                      boxShadow: isSelected ? `0 0 28px ${job.color}24` : undefined,
                    }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeJobHighlight"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{
                          background: `linear-gradient(135deg, ${job.color}14, transparent 70%)`,
                          border: `1px solid ${job.color}55`,
                        }}
                      />
                    )}

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-white text-sm leading-tight">{job.role}</h3>
                        {job.current && (
                          <span
                            className="flex-shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full"
                            style={{
                              background: `${job.color}20`,
                              color: job.color,
                              border: `1px solid ${job.color}50`,
                            }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <p className="font-medium text-sm mb-3" style={{ color: job.color }}>
                        {job.company}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <RiCalendarLine /> {job.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <RiMapPinLine /> {job.location}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Right: Responsibilities ── */}
        <motion.div
          ref={panelRef}
          onMouseMove={handleMouseMove}
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="group lg:w-3/5 relative overflow-hidden glass rounded-2xl p-6 sm:p-8 self-start"
          style={{ borderColor: `${activeJob.color}30` }}
        >
          {/* Cursor spotlight */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: spotlightBg }}
          />
          {/* Top accent line */}
          <motion.div
            animate={{ background: `linear-gradient(90deg, ${activeJob.color}, transparent)` }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 left-0 right-0 h-[2px]"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              variants={containerVariants}
              initial="hidden"
              animate={isPanelInView ? 'visible' : 'hidden'}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              className="relative z-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h4 className="flex items-center gap-2 font-semibold text-white text-base">
                  <motion.span
                    initial={{ rotate: -15, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  >
                    <RiBriefcaseLine className="text-xl" style={{ color: activeJob.color }} />
                  </motion.span>
                  Key Responsibilities & Achievements
                </h4>
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    background: `${activeJob.color}18`,
                    color: activeJob.color,
                    border: `1px solid ${activeJob.color}40`,
                  }}
                >
                  {activeJob.period}
                </span>
              </div>

              <ul className="space-y-4">
                {responsibilities.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={itemVariants}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="flex gap-3 text-slate-400 hover:text-slate-200 text-sm leading-relaxed transition-colors"
                  >
                    <motion.span
                      className="flex-shrink-0 mt-0.5"
                      whileHover={{ scale: 1.2, rotate: 8 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      <RiCheckboxCircleLine
                        className="text-lg"
                        style={{ color: activeJob.color }}
                      />
                    </motion.span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Tech used */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-3">
                  Tech Used
                </p>
                <motion.div
                  variants={techContainerVariants}
                  className="flex flex-wrap gap-2"
                >
                  {techStack.map((t) => (
                    <motion.span
                      key={t}
                      variants={techVariants}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                      className="tag text-[10px] cursor-default"
                    >
                      {t}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
