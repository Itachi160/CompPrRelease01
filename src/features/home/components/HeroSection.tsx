import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal } from 'lucide-react';
import { gsap } from 'gsap';
import MagneticButton from '../../../components/MagneticButton';
import { useUIStore } from '../../../store/uiStore';
import HeroVisual from './HeroVisual';

// Floating tech icons for the hero background
const HERO_TECHS = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', x: '8%', y: '18%', size: 40, depth: 0.8, delay: 0 },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', x: '88%', y: '22%', size: 36, depth: 0.5, delay: 1 },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', x: '15%', y: '70%', size: 34, depth: 0.6, delay: 2 },
  { name: 'K8s', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', x: '82%', y: '65%', size: 38, depth: 0.7, delay: 0.5 },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', x: '5%', y: '45%', size: 42, depth: 0.4, delay: 1.5 },
  { name: 'Node', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', x: '92%', y: '45%', size: 34, depth: 0.6, delay: 3 },
  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', x: '25%', y: '85%', size: 32, depth: 0.3, delay: 2.5 },
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', x: '75%', y: '82%', size: 30, depth: 0.5, delay: 1.8 },
];

// Stats counter data
const STATS = [
  { label: 'Enterprise Pilots', value: 2, suffix: '' },
  { label: 'SLA Core Uptime', value: 99.9, suffix: '%', decimals: 1 },
  { label: 'Active Interns', value: 15, suffix: '+' },
  { label: 'Training Stacks', value: 5, suffix: '' },
];

export default function HeroSection() {
  const { setCursorType } = useUIStore();
  const heroRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const floatingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [counters, setCounters] = useState(STATS.map(() => 0));

  // Mouse parallax for floating tech icons
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      mousePos.current = {
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      };

      floatingRefs.current.forEach((el, i) => {
        if (!el) return;
        const tech = HERO_TECHS[i];
        const moveX = mousePos.current.x * 30 * tech.depth;
        const moveY = mousePos.current.y * 30 * tech.depth;
        gsap.to(el, {
          x: moveX,
          y: moveY,
          duration: 1.2,
          ease: 'power2.out',
        });
      });
    };

    const hero = heroRef.current;
    if (hero) hero.addEventListener('mousemove', handleMouse);
    return () => { if (hero) hero.removeEventListener('mousemove', handleMouse); };
  }, []);

  // Stats counter animation
  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 2000;
      const fps = 60;
      const totalFrames = (duration / 1000) * fps;
      let frame = 0;

      const interval = setInterval(() => {
        frame++;
        const progress = Math.min(frame / totalFrames, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic

        setCounters(STATS.map((stat) => {
          const val = stat.value * eased;
          return stat.decimals ? parseFloat(val.toFixed(stat.decimals)) : Math.round(val);
        }));

        if (progress >= 1) clearInterval(interval);
      }, 1000 / fps);

      return () => clearInterval(interval);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, damping: 20, stiffness: 100 } },
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: 'linear-gradient(180deg, #03050d 0%, #070b19 50%, #03050d 100%)' }}
    >
      {/* Aurora blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-gradient-to-br from-cyber-blue/8 to-cyber-cyan/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-cyber-purple/6 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/5 w-[200px] h-[200px] rounded-full bg-cyber-pink/4 blur-[80px] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 cyber-grid opacity-[0.025] pointer-events-none" />

      {/* Floating tech icons with parallax */}
      {HERO_TECHS.map((tech, i) => (
        <div
          key={tech.name}
          ref={(el) => { floatingRefs.current[i] = el; }}
          className="absolute pointer-events-none hidden md:block"
          style={{ left: tech.x, top: tech.y }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.15 + tech.depth * 0.25, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 + tech.delay * 0.2 }}
            className="relative"
          >
            <div
              className="rounded-xl border border-white/[0.06] bg-space-darker/40 backdrop-blur-sm p-2 flex items-center justify-center"
              style={{ width: tech.size + 16, height: tech.size + 16 }}
            >
              <img src={tech.logo} alt={tech.name} className="object-contain" style={{ width: tech.size, height: tech.size }} loading="lazy" />
            </div>
            <motion.div
              className="absolute inset-0 rounded-xl border border-cyber-cyan/10"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3 + tech.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      ))}

      {/* Main Content */}
      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center gap-12 z-10 mt-16">
        {/* Left: Text */}
        <motion.div
          className="flex-1 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/[0.04] text-cyber-cyan text-[11px] font-bold uppercase tracking-widest"
          >
            <Terminal className="w-3.5 h-3.5 animate-pulse" />
            Enterprise Cloud & Intelligence
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08]"
          >
            Engineering the Future{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-cyan to-cyber-purple">
              Through Cloud Innovation
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed"
          >
            Transforming complex legacy structures into scalable software architecture, AI engines, and automated cloud platforms designed for enterprise execution.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <MagneticButton strength={0.2}>
              <Link
                to="/contact"
                className="btn-cyber-primary px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                onMouseEnter={() => setCursorType('magnetic')}
                onMouseLeave={() => setCursorType('default')}
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Link
                to="/services"
                className="btn-cyber-secondary px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white"
                onMouseEnter={() => setCursorType('magnetic')}
                onMouseLeave={() => setCursorType('default')}
              >
                Explore Services
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right: Interactive 3D Quantum Engine */}
        <motion.div
          className="flex-1 w-full flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Stats Counter Bar */}
      <motion.div
        className="w-full max-w-5xl mx-auto mt-20 z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <div className="glass-card rounded-2xl border border-white/[0.06] p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-black text-white">
                {stat.decimals ? counters[i].toFixed(stat.decimals) : counters[i]}
                <span className="text-cyber-cyan">{stat.suffix}</span>
              </div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10">
        <span className="text-[10px] tracking-widest uppercase text-gray-500 font-mono">Scroll</span>
        <div className="w-5 h-9 border border-white/15 rounded-full flex justify-center p-1.5">
          <motion.div
            className="w-1 h-1 bg-cyber-cyan rounded-full"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </section>
  );
}

