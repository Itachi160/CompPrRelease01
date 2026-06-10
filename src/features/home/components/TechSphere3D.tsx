import { useRef, useEffect, useCallback, memo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface TechItem {
  name: string;
  logo: string;
  color: string;
  category: string;
  desc: string;
  useCase: string;
  strength: string;
}

export const TECH_ITEMS: TechItem[] = [
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', color: '#61DAFB', category: 'Frontend Platforms', desc: 'Our primary tool for high-end web designs. Offers seamless component modularity, virtual DOM speed, and expansive developer tools.', useCase: 'Immersive SPAs & Web UIs', strength: 'Component Modularity & Rapid Render' },
  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', color: '#007396', category: 'Backend Languages', desc: 'The bedrock of enterprise programming. Provides extreme type safety, threading execution, and legacy modernization.', useCase: 'Enterprise Backends & Microservices', strength: 'High Concurrency & Threading' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', color: '#3776AB', category: 'Data & AI Languages', desc: 'Used to write neural network graphs, compile deep learning logic, configure ETL pipelines, and automate tasks.', useCase: 'AI Modeling & Machine Learning', strength: 'Extensive Data Packages' },
  { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', color: '#339933', category: 'Backend Runtimes', desc: 'Powers real-time streaming tools, web socket servers, and low-latency microservices with its event-driven model.', useCase: 'Event-Driven APIs & Serverless', strength: 'Async I/O & V8 Speeds' },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', color: '#2496ED', category: 'Containerization', desc: 'Enforces the "run anywhere" paradigm. Packages applications, runtimes, and dependencies into lightweight containers.', useCase: 'App Isolation & Deployment', strength: 'Immutable Environment Images' },
  { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', color: '#326CE5', category: 'Cloud Orchestration', desc: 'Automates container deployment, scaling, and load-balancing as the core orchestrator of hyperscale cloud setups.', useCase: 'Container Scaling & Routing', strength: 'Self-Healing & Load Balancing' },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', color: '#FF9900', category: 'Cloud Providers', desc: 'Our primary cloud ecosystem, supplying serverless functions, data pipelines, and global network infrastructure.', useCase: 'Global Infrastructure & Big Data', strength: '99.999% Service Availability' },
  { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', color: '#0078D4', category: 'Cloud Providers', desc: 'Provides robust hybrid cloud options, tightly integrated Active Directory management, and reliable analytics nodes.', useCase: 'Hybrid Enterprise Cloud', strength: 'AD Integration & Compliance' },
  { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', color: '#DD0031', category: 'Frontend Platforms', desc: 'An opinionated framework preferred for large-scale corporate management platforms requiring unified structures.', useCase: 'Enterprise Dashboards', strength: 'Strict MVC Structure' },
  { name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg', color: '#6DB33F', category: 'Application Frameworks', desc: 'Enables developers to bootstrap cloud-ready API services quickly with built-in filters, telemetry, and security.', useCase: 'Secure API Frameworks', strength: 'Dependency Injection & Scale' },
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', color: '#4169E1', category: 'Databases', desc: 'A robust SQL database engine for transactional logs, financial datasets, and user state matrices with relational integrity.', useCase: 'Relational Transaction Systems', strength: 'ACID Compliance & JSON Querying' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', color: '#47A248', category: 'Databases', desc: 'Our database of choice for product catalogs, unstructured text, and user sessions requiring elastic JSON records.', useCase: 'Document Databases & Catalogs', strength: 'Dynamic Schemas & Sharding' },
  { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', color: '#DC382D', category: 'Caching & Queues', desc: 'Used as an ultra-fast temporary data cache and message broker to reduce database loads and accelerate response speeds.', useCase: 'In-Memory Cache & Pub/Sub', strength: 'Sub-Millisecond Latencies' },
  { name: 'C#', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg', color: '#239120', category: 'Backend Languages', desc: 'Powers enterprise .NET applications, game engines with Unity, and Windows-native desktop software with strong typing.', useCase: '.NET Enterprise & Unity Games', strength: 'CLR Performance & LINQ' },
  { name: 'C', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg', color: '#A8B9CC', category: 'Systems Languages', desc: 'The foundational language for operating systems, embedded firmware, and performance-critical drivers and compilers.', useCase: 'OS Kernels & Embedded Systems', strength: 'Direct Memory & Hardware Access' },
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', color: '#00599C', category: 'Systems Languages', desc: 'Powers high-performance applications including game engines, real-time trading systems, and physics simulations.', useCase: 'Game Engines & HFT Systems', strength: 'Zero-Cost Abstractions & Speed' },
  { name: 'Kafka', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg', color: '#231F20', category: 'Message Queues', desc: 'Connects distributed systems by streaming event logs and microservice signals without losing package sequence.', useCase: 'Real-Time Event Streams', strength: 'High Throughput Buffers' },
];

interface TechSphere3DProps {
  onSelect: (tech: TechItem | null) => void;
  selectedTech: TechItem | null;
}

function TechSphere3D({ onSelect, selectedTech }: TechSphere3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const autoAngle = useRef(0);
  const scrollAngle = useRef(0);
  const mouseOffset = useRef({ x: 0, y: 0 });
  const animId = useRef(0);
  const hovering = useRef(false);
  const RADIUS = 200;

  // Fibonacci sphere distribution
  const basePositions = useRef<{ x: number; y: number; z: number }[]>([]);

  useEffect(() => {
    const n = TECH_ITEMS.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    basePositions.current = TECH_ITEMS.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });
  }, []);

  const render = useCallback(() => {
    if (!hovering.current) {
      autoAngle.current += 0.003;
    } else {
      autoAngle.current += 0.0005;
    }

    const ay = autoAngle.current + scrollAngle.current;
    const ax = mouseOffset.current.y * 0.3;
    const cosY = Math.cos(ay), sinY = Math.sin(ay);
    const cosX = Math.cos(ax), sinX = Math.sin(ax);

    basePositions.current.forEach((p, i) => {
      const el = itemRefs.current[i];
      if (!el) return;

      // Rotate Y
      const rx = p.x * cosY - p.z * sinY;
      const rz = p.x * sinY + p.z * cosY;
      // Rotate X
      const ry = p.y * cosX - rz * sinX;
      const finalZ = p.y * sinX + rz * cosX;

      const x = rx * RADIUS;
      const y = ry * RADIUS;
      const z = finalZ * RADIUS;

      const norm = (z + RADIUS) / (RADIUS * 2);
      const sc = 0.55 + norm * 0.55;
      const op = Math.max(0.15, norm);

      el.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,0) scale(${sc})`;
      el.style.opacity = `${op}`;
      el.style.zIndex = `${Math.round(z + RADIUS)}`;
    });

    animId.current = requestAnimationFrame(render);
  }, []);

  useEffect(() => {
    render();

    // Scroll-bound rotation
    if (containerRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: (self) => {
          scrollAngle.current = self.progress * Math.PI * 5;
        },
      });
    }

    return () => {
      cancelAnimationFrame(animId.current);
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) st.kill();
      });
    };
  }, [render]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseOffset.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[480px] mx-auto cursor-pointer select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => { hovering.current = true; }}
      onMouseLeave={() => { hovering.current = false; mouseOffset.current = { x: 0, y: 0 }; }}
    >
      {/* Central glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-cyber-cyan/8 blur-[60px] pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-cyber-purple/10 blur-[40px] pointer-events-none" />

      {/* Orbit ring decorations */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-white/[0.04] pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border border-dashed border-white/[0.03] pointer-events-none" />

      {/* Tech items */}
      {TECH_ITEMS.map((tech, i) => {
        const isSelected = selectedTech?.name === tech.name;
        return (
          <button
            key={tech.name}
            ref={(el) => { itemRefs.current[i] = el; }}
            onClick={() => onSelect(isSelected ? null : tech)}
            className={`absolute left-1/2 top-1/2 w-[52px] h-[52px] rounded-xl flex items-center justify-center
              transition-[border-color,box-shadow,background] duration-300 border backdrop-blur-sm
              ${isSelected
                ? 'border-cyber-cyan bg-cyber-cyan/20 shadow-[0_0_25px_rgba(6,182,212,0.5)] ring-2 ring-cyber-cyan/30'
                : 'border-white/10 bg-space-darker/90 hover:border-cyber-cyan/50 hover:bg-white/[0.06] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]'
              }`}
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="w-7 h-7 object-contain pointer-events-none"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                const parent = (e.target as HTMLImageElement).parentElement;
                if (parent && !parent.querySelector('span')) {
                  const span = document.createElement('span');
                  span.className = 'text-[9px] font-bold text-white font-mono';
                  span.textContent = tech.name;
                  parent.appendChild(span);
                }
              }}
            />
            {/* Tooltip */}
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono font-bold text-gray-400 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none"
              style={{ opacity: isSelected ? 1 : undefined }}
            >
              {isSelected ? tech.name : ''}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default memo(TechSphere3D);
