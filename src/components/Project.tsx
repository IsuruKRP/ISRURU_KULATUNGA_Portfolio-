import { useEffect, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { RiGithubLine, RiExternalLinkLine, RiArrowRightLine, RiCloseLine } from 'react-icons/ri';
import GMSS from '../assets/GMSS.webp';
import Music from '../assets/Music.webp';
import ODA from '../assets/ODA.webp';
import FYP from '../assets/projects/Research project.png';

interface ProjectItem {
  id: number;
  name: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  tags: string[];
  github: string;
  live?: string | null;
  color: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const projects: ProjectItem[] = [
  {
    id: 0,
    name: 'AI-Driven Gamified Platform for Multimodal ADHD Diagnosis and Attention Enhancement  ',
    shortDesc: 'Final Year Research Project | SLIIT | 2025–2026.',
    longDesc:
      'Developed a web-based AI platform for early ADHD pre-screening in Sri Lankan children using four behavioural analysis modules: pose-based motion detection, webcam-based eye tracking, Sinhala speech analysis, and Sinhala handwriting dynamics. The system uses gamified tasks, standard webcams, microphones, and stylus-enabled devices to provide a low-cost, non-invasive, multilingual screening solution for schools, clinics, and home  environments..',
    image: FYP,
    tags: ['React.js', 'python', 'Mediapipe', 'FastAPI/Flask', ' OpenCV', 'NLP', 'Machine Learning', 'Random Forest', ' REST APIs'],
    github: 'https://github.com/SageevanPRajah/ADHD_Detection_Demo.git',
    color: '#eab308',
  },
  {
    id: 1,
    name: 'Online Advertising Agency',
    shortDesc: 'A platform for individuals and businesses to advertise products and services.',
    longDesc:
      'A full-featured online advertising platform enabling users to create, manage, and promote listings across categories. Built with a focus on clean UI and fast performance.',
    image: ODA,
    tags: ['C++', 'MySQL', 'HTML/CSS'],
    github: 'https://github.com/IT22128140/Online_Advertising_Agency_cpp.git',
    live: null,
    color: '#7c3aed',
  },
  {
    id: 2,
    name: 'Online Music Store',
    shortDesc: 'Search, cart, pay, and download music — all in one web app.',
    longDesc:
      'A complete e-commerce music platform where users can browse a catalogue, add tracks to cart, complete payments, and download purchased music instantly.',
    image: Music,
    tags: ['Java', 'MySQL', 'HTML', 'CSS'],
    github: 'https://github.com/IsuruKRP/Hertz_music_store.git',
    live: null,
    color: '#06b6d4',
  },
  {
    id: 3,
    name: 'Garment Management System',
    shortDesc: 'ERP for garment production with an online store and employee portal.',
    longDesc:
      'A comprehensive garment production management system featuring an online storefront for customers and a full back-office for employees to handle orders, inventory, and production tracking.',
    image: GMSS,
    tags: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    github: 'https://github.com/IT22128140/SF-Frontend.git',
    color: '#ec4899',
  },
];

const ProjectCard = ({ project, index, onSelect }: ProjectCardProps) => {
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), { stiffness: 220, damping: 20 });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, ${project.color}22, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    spotX.set(px);
    spotY.set(py);
    rawX.set(px / rect.width - 0.5);
    rawY.set(py / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      layoutId={`project-card-${project.id}`}
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      viewport={{ once: true }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        borderColor: `${project.color}25`,
      }}
      onMouseMove={handleMouseMove}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={handleMouseLeave}
      onClick={() => onSelect(project)}
      className="group relative overflow-hidden rounded-2xl glass cursor-pointer transition-shadow hover:shadow-2xl"
    >
      {/* Cursor spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 z-10 flex items-center justify-center gap-3"
              style={{ background: `${project.color}cc` }}
            >
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full border border-white/30 hover:bg-white/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <RiGithubLine className="text-base" /> Code
              </motion.a>
              {project.live && (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22, delay: 0.05 }}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 bg-white text-gray-900 text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-100 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <RiExternalLinkLine className="text-base" /> Live
                </motion.a>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Color accent bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-5">
        <h3 className="font-bold text-white text-base mb-2 leading-snug">{project.name}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.shortDesc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((t) => (
            <motion.span
              key={t}
              whileHover={{ scale: 1.08, y: -1 }}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
              style={{
                background: `${project.color}15`,
                color: project.color,
                border: `1px solid ${project.color}35`,
              }}
            >
              {t}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-xs font-medium transition-transform group-hover:translate-x-0.5"
            style={{ color: project.color }}
          >
            View on GitHub <RiArrowRightLine />
          </a>
          <span className="text-[11px] text-slate-500 group-hover:text-slate-300 transition-colors">
            Click for details
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Project = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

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
        <span className="tag mb-4 inline-block">What I&apos;ve Built</span>
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="section-divider" />
        <p className="text-slate-500 text-sm mt-5 max-w-md mx-auto">
          A selection of projects that reflect my skills across the full stack.
          Hover or click any card to explore.
        </p>
      </motion.div>

      {/* Project grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onSelect={setSelectedProject} />
        ))}
      </div>

      {/* Shared-element Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl glass shadow-2xl"
              style={{ borderColor: `${selectedProject.color}55` }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors border border-white/15"
              >
                <RiCloseLine size={20} />
              </button>

              <div className="relative h-60 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-[3px]"
                  style={{ background: `linear-gradient(90deg, ${selectedProject.color}, transparent)` }}
                />
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-bold text-white text-xl mb-2 leading-snug">
                  {selectedProject.name}
                </h3>
                <p className="text-xs font-medium mb-4" style={{ color: selectedProject.color }}>
                  {selectedProject.shortDesc}
                </p>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {selectedProject.longDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wide"
                      style={{
                        background: `${selectedProject.color}18`,
                        color: selectedProject.color,
                        border: `1px solid ${selectedProject.color}40`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <motion.a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    <RiGithubLine className="text-base" /> View Source Code
                  </motion.a>
                  {selectedProject.live && (
                    <motion.a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="btn-outline text-xs py-2.5 px-5"
                    >
                      <RiExternalLinkLine className="text-base" /> Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GitHub CTA */}
      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <motion.a
          href="https://github.com/IsuruKRP"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className="btn-outline"
        >
          <RiGithubLine className="text-lg" /> More on GitHub
        </motion.a>
      </motion.div>
    </div>
  );
};

export default Project;
