import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Database, Cpu, ShieldCheck, Globe } from 'lucide-react';
import { useUIStore } from '../../../store/uiStore';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  desc: string;
  icon: typeof Database;
  tech: string[];
  gradient: string;
  image: string;
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useUIStore();

  const projects: ProjectItem[] = [
    {
      id: 1,
      title: 'Hyperscale Cloud Platform',
      category: 'Cloud Architecture',
      desc: 'Orchestrating multi-region hybrid Kubernetes clusters on AWS and Azure, processing 150M+ requests per day with 99.999% uptime.',
      icon: Globe,
      tech: ['AWS', 'Kubernetes', 'Docker', 'Terraform'],
      gradient: 'from-blue-600/30 to-cyan-500/10',
      image: '/img-cloud.png',
    },
    {
      id: 2,
      title: 'Enterprise AI Logistics',
      category: 'AI & Data Engineering',
      desc: 'Developing an intelligent route optimization engine leveraging custom neural networks, decreasing delivery lead times by 22%.',
      icon: Cpu,
      tech: ['Python', 'PyTorch', 'Kafka', 'Redis'],
      gradient: 'from-purple-600/30 to-pink-500/10',
      image: '/img-ai.png',
    },
    {
      id: 3,
      title: 'Zero-Trust Security Shield',
      category: 'Cybersecurity',
      desc: 'Implementing an identity management access gateway with hardware key triggers, securing proprietary financial ledgers.',
      icon: ShieldCheck,
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      gradient: 'from-green-600/30 to-emerald-500/10',
      image: '/img-security.png',
    },
    {
      id: 4,
      title: 'Omni-Channel FinTech Core',
      category: 'Software Engineering',
      desc: 'Designing microservices transaction engines with event-driven data streaming, reducing settlement latencies under 15ms.',
      icon: Database,
      tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
      gradient: 'from-pink-600/30 to-rose-500/10',
      image: '/img-fintech.png',
    },
  ];

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // Wait for layout
    const timer = setTimeout(() => {
      const totalWidth = track.scrollWidth;
      const viewWidth = container.offsetWidth;

      if (totalWidth <= viewWidth) return;

      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: -(totalWidth - viewWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${totalWidth - viewWidth}`,
            invalidateOnRefresh: true,
          },
        });
      }, container);

      return () => ctx.revert();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative overflow-hidden" style={{ background: '#03050d' }}>
      {/* Top edge glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent" />

      <div className="h-screen flex items-center">
        <div ref={trackRef} className="flex items-center gap-8 pl-12 pr-24 will-change-transform">

          {/* Title card */}
          <div className="w-[380px] md:w-[440px] shrink-0 flex flex-col justify-center gap-5 pr-8">
            <h2 className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-semibold">
              Project Showcase
            </h2>
            <h3 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Cinematic <br />Case Studies
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Explore how we design and deploy high-performance applications, server topologies, and complex databases for global enterprises.
            </p>
            <div className="flex gap-2 items-center font-mono text-xs text-cyber-cyan/70 mt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
              Scroll to explore →
            </div>
          </div>

          {/* Project Cards */}
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setCursorType('view')}
                onMouseLeave={() => setCursorType('default')}
                className="w-[360px] md:w-[440px] h-[520px] shrink-0 glass-card rounded-3xl border border-white/[0.06] relative overflow-hidden flex flex-col group transition-all duration-500 hover:border-cyber-cyan/30"
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                {/* Image area */}
                <div className="h-[200px] relative overflow-hidden rounded-t-3xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-space-darkest via-space-darkest/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] uppercase font-mono text-cyber-cyan tracking-widest bg-space-darkest/80 backdrop-blur-sm border border-cyber-cyan/20 px-2.5 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between flex-grow p-6 relative z-10">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-lg md:text-xl font-black text-white group-hover:text-cyber-cyan transition-colors leading-tight">
                        {project.title}
                      </h4>
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center text-gray-400 border border-white/[0.06] group-hover:border-cyber-cyan/30 group-hover:text-cyber-cyan transition-all shrink-0 ml-3">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed mt-3">
                      {project.desc}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[9px] font-mono font-bold text-gray-400 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-cyber-cyan opacity-70 group-hover:opacity-100 transition-opacity">
                      View Case Study
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom edge glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent" />
    </section>
  );
}
