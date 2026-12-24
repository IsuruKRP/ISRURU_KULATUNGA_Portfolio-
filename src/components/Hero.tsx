import { useEffect, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { HERO_CONTENT } from '../constants';
import profilepic from '../assets/Isuru5.png';
import { RiArrowRightLine, RiGithubLine, RiLinkedinLine } from 'react-icons/ri';

const roles = [
  'Full Stack Developer',
  'Software Engineer',
  'BSc (Hons) IT Graduate',
];

const fadeUp = (delay = 0): Variants => ({
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: 'easeOut' } },
});

const useMagnetic = (strength = 0.28) => {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { x, y, onMouseMove, onMouseLeave };
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  const primaryMag = useMagnetic(0.3);
  const outlineMag = useMagnetic(0.25);

  // Subtle mouse parallax for the profile photo & floating badges
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const badgeShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const badgeShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="min-h-screen flex items-center pt-16"
    >
      <div className="section-wrap w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: Text ── */}
          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            animate="visible"
            className="flex-1 text-center lg:text-left"
          >
            <motion.h1
              variants={fadeUp(0.1)}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight mb-4"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text block sm:inline">Isuru Kulathunga</span>
            </motion.h1>

            <motion.div
              variants={fadeUp(0.2)}
              className="text-lg sm:text-xl font-medium mb-6 flex items-center justify-center lg:justify-start min-h-[2rem]"
              style={{ color: '#a78bfa' }}
            >
              <span className="text-slate-400 font-mono text-sm mr-2">&gt;_</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              variants={fadeUp(0.3)}
              className="text-slate-400 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 text-sm sm:text-base"
            >
              {HERO_CONTENT}
            </motion.p>

            <motion.div
              variants={fadeUp(0.4)}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <motion.a
                href="#contact"
                style={{ x: primaryMag.x, y: primaryMag.y }}
                onMouseMove={primaryMag.onMouseMove}
                onMouseLeave={primaryMag.onMouseLeave}
                whileTap={{ scale: 0.96 }}
                className="btn-primary group"
              >
                Let&apos;s Talk
                <motion.span
                  className="inline-flex"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <RiArrowRightLine />
                </motion.span>
              </motion.a>
              <motion.a
                href="#projects"
                style={{ x: outlineMag.x, y: outlineMag.y }}
                onMouseMove={outlineMag.onMouseMove}
                onMouseLeave={outlineMag.onMouseLeave}
                whileTap={{ scale: 0.96 }}
                className="btn-outline"
              >
                View Projects
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeUp(0.5)}
              className="flex gap-5 justify-center lg:justify-start"
            >
              {[
                { href: 'https://github.com/IsuruKRP', icon: RiGithubLine, label: 'GitHub' },
                { href: 'https://www.linkedin.com/in/isuru-kulatunge', icon: RiLinkedinLine, label: 'LinkedIn' },
              ].map((s) => (
                <motion.a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-colors group"
                >
                  <s.icon className="text-lg group-hover:text-purple-400 transition-colors" />
                  {s.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Profile image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="flex-shrink-0 relative"
          >
            {/* Decorative spinning ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 -m-4 rounded-full opacity-25"
              style={{
                background: 'conic-gradient(from 0deg, #7c3aed, #06b6d4, #ec4899, #7c3aed)',
              }}
            />
            <div
              className="absolute inset-0 -m-2 rounded-full"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))' }}
            />

            {/* Photo container */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden"
              style={{
                border: '2px solid rgba(124,58,237,0.5)',
                boxShadow: '0 0 60px rgba(124,58,237,0.35), 0 0 120px rgba(6,182,212,0.15)',
              }}
            >
              <img
                src={profilepic}
                alt="Isuru Kulathunga"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Floating badge 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              style={{ x: badgeShiftX, y: badgeShiftY }}
              className="absolute -bottom-2 -left-4"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="glass rounded-xl px-3 py-2 text-xs font-semibold text-slate-300 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to work
              </motion.div>
            </motion.div>

            {/* Floating badge 2 */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              style={{ x: badgeShiftX, y: badgeShiftY }}
              className="absolute -top-2 -right-2"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="glass rounded-xl px-3 py-2 text-xs font-semibold text-slate-300"
              >
                🚀 2 yrs exp
              </motion.div>
            </motion.div>
          </motion.div>

        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mt-16 flex flex-col items-center gap-2 text-slate-600 text-xs"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ scaleY: [0.45, 1, 0.45], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              transformOrigin: 'top',
              background: 'linear-gradient(to bottom, #7c3aed, #06b6d4, transparent)',
            }}
            className="w-[2px] h-10 rounded-full"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
