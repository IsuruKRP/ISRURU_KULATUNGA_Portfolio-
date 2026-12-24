import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  type Variants,
} from 'framer-motion';
import { RiMenu3Line, RiCloseLine, RiCodeSSlashLine } from 'react-icons/ri';

interface NavLink {
  label: string;
  href: string;
}

const links: NavLink[] = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Education',  href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#technologies' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Research',   href: '#research' },
  { label: 'Contact',    href: '#contact' },
];

const drawerListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.045, delayChildren: 0.08 },
  },
};

const drawerItemVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  // Highlight active link based on scroll position
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { threshold: 0.4 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass shadow-lg shadow-black/30' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 no-underline"
          >
            <motion.span
              whileHover={{ rotate: 12, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
              className="flex items-center justify-center w-8 h-8 rounded-lg"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)' }}
            >
              <RiCodeSSlashLine className="text-white text-base" />
            </motion.span>
            <span className="font-bold text-white text-base tracking-tight">
              Isuru<span className="gradient-text">.</span>
            </span>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link"
                style={{ color: active === l.href ? '#f1f5f9' : undefined }}
                onClick={() => setActive(l.href)}
              >
                {l.label}
                {active === l.href && (
                  <motion.span
                    layoutId="underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute bottom-[-4px] left-0 h-[2px] w-full rounded-full"
                    style={{ background: 'linear-gradient(90deg,#7c3aed,#06b6d4)' }}
                  />
                )}
              </a>
            ))}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="btn-primary text-xs py-2 px-4"
            >
              Hire Me
            </motion.a>
          </nav>

          {/* Mobile burger */}
          <motion.button
            type="button"
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-white p-1"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  <RiCloseLine size={26} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  <RiMenu3Line size={26} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{
            scaleX,
            transformOrigin: 'left',
            background: 'linear-gradient(90deg, #7c3aed, #06b6d4, #ec4899)',
          }}
          className="h-[2px] w-full"
        />
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed inset-y-0 right-0 z-40 w-64 glass flex flex-col pt-20 px-6 gap-2 shadow-2xl md:hidden"
          >
            <motion.div
              variants={drawerListVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3"
            >
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  variants={drawerItemVariants}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setActive(l.href);
                    setOpen(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-colors ${
                    active === l.href
                      ? 'text-white bg-purple-600/20 border border-purple-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                variants={drawerItemVariants}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 justify-center text-xs"
              >
                Hire Me
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
