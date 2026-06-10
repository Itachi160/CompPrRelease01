import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, Compass, Layers, Palette, Terminal, ShieldAlert, Rocket, LifeBuoy } from 'lucide-react';
import { useUIStore } from '../../../store/uiStore';
import ScrollReveal from '../../../components/ScrollReveal';

interface ProcessStep {
  number: number;
  title: string;
  icon: typeof Search;
  desc: string;
  color: string;
}

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useUIStore();

  const steps: ProcessStep[] = [
    { number: 1, title: 'Discovery & Audit', icon: Search, desc: 'We audit your legacy systems, document bottlenecks, and clarify engineering constraints.', color: 'text-blue-500' },
    { number: 2, title: 'Strategic Planning', icon: Compass, desc: 'Defining technical milestones, budgeting, scheduling, and staging server environments.', color: 'text-cyan-500' },
    { number: 3, title: 'Architecture Design', icon: Layers, desc: 'Specifying system topologies, database models, caching layers, and load-balancer settings.', color: 'text-purple-500' },
    { number: 4, title: 'High-Fidelity UI/UX', icon: Palette, desc: 'Drafting high-end user interfaces, navigation maps, design systems, and responsive layouts.', color: 'text-pink-500' },
    { number: 5, title: 'Core Development', icon: Terminal, desc: 'Writing clean, typed, modular code backed by automated testing suites and CI integrations.', color: 'text-indigo-500' },
    { number: 6, title: 'Testing & Hardening', icon: ShieldAlert, desc: 'Running unit tests, penetration auditing, load stress tests, and usability quality checks.', color: 'text-emerald-500' },
    { number: 7, title: 'Orchestrated Deployment', icon: Rocket, desc: 'Pushing containers to Kubernetes clusters or serverless nodes under zero-downtime rules.', color: 'text-yellow-500' },
    { number: 8, title: 'Operations & support', icon: LifeBuoy, desc: 'Monitoring metrics (latencies, logs, CPU loads) and providing 24/7 incident responses.', color: 'text-orange-500' }
  ];

  // Track scroll progress of this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  // Transform scroll progress to height percentage of the progress line
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={containerRef} id="process" className="relative py-24 px-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <ScrollReveal direction="up" className="text-center mb-20">
        <h2 className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-semibold mb-3">
          Roadmap to Delivery
        </h2>
        <h3 className="text-3xl md:text-5xl font-black">
          Development Process
        </h3>
      </ScrollReveal>

      {/* Roadmap List Container */}
      <div className="relative">
        
        {/* Background Track Line */}
        <div className="absolute left-[39px] top-6 bottom-6 w-1 bg-white/10 rounded-full pointer-events-none" />

        {/* Glowing Progress Line */}
        <motion.div
          className="absolute left-[39px] top-6 w-1 bg-gradient-to-b from-cyber-cyan via-cyber-blue to-cyber-purple rounded-full pointer-events-none shadow-[0_0_12px_#06b6d4]"
          style={{ height, originY: 0 }}
        />

        {/* Steps */}
        <div className="flex flex-col gap-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="flex gap-8 relative items-start group"
              >
                {/* Left side node structure */}
                <div
                  className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center border border-white/10 group-hover:border-cyber-cyan/40 transition-all duration-300 relative z-10 shrink-0"
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {/* Glowing core when inside step */}
                  <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-cyber-blue to-cyber-cyan opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
                  <span className="text-xl font-black text-cyber-cyan group-hover:text-glow-cyan">
                    {step.number}
                  </span>
                </div>

                {/* Right side content */}
                <div className="pt-2">
                  <h4 className="text-lg font-black text-white group-hover:text-cyber-cyan transition-colors flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${step.color}`} />
                    {step.title}
                  </h4>
                  <p className="text-gray-400 text-xs md:text-sm mt-2 leading-relaxed max-w-2xl">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
