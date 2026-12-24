import { useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  type Variants,
} from 'framer-motion';
import { CONTACT } from '../constants';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import type { IconType } from 'react-icons';
import {
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
  RiSendPlaneLine,
  RiFileCopyLine,
  RiCheckLine,
} from 'react-icons/ri';

interface ContactItem {
  icon: IconType;
  label: string;
  value: string;
  href: string | null;
  copyable?: boolean;
}

interface SocialItem {
  icon: IconDefinition;
  href: string;
  color: string;
  label: string;
}

const contactItems: ContactItem[] = [
  {
    icon: RiMapPinLine,
    label: 'Location',
    value: CONTACT.address,
    href: null,
  },
  {
    icon: RiPhoneLine,
    label: 'Phone',
    value: CONTACT.phoneNo,
    href: 'tel:+94717780969',
  },
  {
    icon: RiMailLine,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    copyable: true,
  },
];

const socials: SocialItem[] = [
  { icon: faFacebook,  href: 'https://www.facebook.com/share/1Er1upNqGL/',                  color: '#1877f2', label: 'Facebook'  },
  { icon: faTwitter,   href: 'https://twitter.com/isurukulathung1',                          color: '#1da1f2', label: 'Twitter'   },
  { icon: faInstagram, href: 'https://www.instagram.com/isuru_k25?igsh=MW1yOXA3ZWpqdGxlcA==', color: '#e4405f', label: 'Instagram' },
  { icon: faLinkedin,  href: 'https://www.linkedin.com/in/isuru-kulatunge',                  color: '#0a66c2', label: 'LinkedIn'  },
  { icon: faGithub,    href: 'https://github.com/IsuruKRP',                                  color: '#f0f6fc', label: 'GitHub'    },
];

const leftContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const leftItemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(124, 58, 237, 0.16), transparent 70%)`;

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="section-wrap">
      {/* Section header */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="tag mb-4 inline-block">Let&apos;s Connect</span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <div className="section-divider" />
        <p className="text-slate-500 text-sm mt-5 max-w-md mx-auto">
          Whether you have a project, opportunity, or just want to say hi  my inbox is always open.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* ── Left: Info ── */}
        <motion.div
          variants={leftContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:w-2/5 flex flex-col gap-5"
        >
          {contactItems.map((item, i) => (
            <motion.div
              key={i}
              variants={leftItemVariants}
              whileHover={{ x: 6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="glass rounded-2xl p-5 flex items-start justify-between gap-3 glass-hover"
            >
              <div className="flex items-start gap-4 min-w-0">
                <motion.span
                  whileHover={{ scale: 1.12, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 16 }}
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: 'rgba(124,58,237,0.15)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.3)' }}
                >
                  <item.icon />
                </motion.span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-slate-300 text-sm hover:text-purple-400 transition-colors break-all">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-300 text-sm">{item.value}</p>
                  )}
                </div>
              </div>

              {item.copyable && (
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  title="Copy email"
                  aria-label="Copy email address"
                  className="flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-colors"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-1 text-emerald-400"
                      >
                        <RiCheckLine /> Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-1"
                      >
                        <RiFileCopyLine /> Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              )}
            </motion.div>
          ))}

          {/* Social links */}
          <motion.div variants={leftItemVariants} className="glass rounded-2xl p-5">
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-4">Find Me Online</p>
            <div className="flex gap-3 flex-wrap">
              {socials.map((s, idx) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.15, y: -4, rotate: -4 }}
                  whileTap={{ scale: 0.92 }}
                  title={s.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}40`,
                    color: s.color,
                  }}
                >
                  <FontAwesomeIcon icon={s.icon} className="text-base" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Right: Message card ── */}
        <motion.div
          onMouseMove={handleCardMouseMove}
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="group lg:w-3/5 relative overflow-hidden glass rounded-2xl p-7 sm:p-9 flex flex-col justify-center items-center text-center gap-6"
        >
          {/* Cursor spotlight */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: spotlight }}
          />

          <div className="relative z-10 flex flex-col items-center gap-6 w-full">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
              />
              <motion.div
                animate={
                  ctaHovered
                    ? { scale: 1.08, rotate: -6 }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
              >
                <motion.span
                  animate={
                    ctaHovered
                      ? { x: 4, y: -4, scale: 1.1 }
                      : { x: 0, y: 0, scale: 1 }
                  }
                  transition={{ type: 'spring', stiffness: 350, damping: 16 }}
                  className="inline-flex"
                >
                  <RiSendPlaneLine className="text-white" />
                </motion.span>
              </motion.div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-2">Ready to collaborate?</h3>
            </div>

            <motion.a
              href={`mailto:${CONTACT.email}`}
              onHoverStart={() => setCtaHovered(true)}
              onHoverEnd={() => setCtaHovered(false)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="btn-primary w-full justify-center max-w-xs"
            >
              <RiMailLine /> Send Me a Message
            </motion.a>
            <p className="text-slate-600 text-xs">
              Usually responds within 24 hours
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
