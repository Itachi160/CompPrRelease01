import { useState, useEffect } from 'react';
import { Cpu, Cloud, Code2 } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import MagneticButton from '../components/MagneticButton';
import { Link } from 'react-router-dom';

export default function Services() {
  const { setCursorType } = useUIStore();

  useEffect(() => {
    document.title = 'Services & Solutions | CloudSource Technologies';
    window.scrollTo(0, 0);
  }, []);

  // Cost Estimator state
  const [scope, setScope] = useState<'software' | 'cloud' | 'ai'>('software');
  const [scale, setScale] = useState<'sme' | 'enterprise' | 'hyperscale'>('enterprise');
  const [security, setSecurity] = useState<'standard' | 'high'>('high');
  const [estimatedCost, setEstimatedCost] = useState({ min: 50000, max: 85000 });

  // Update cost calculation dynamically
  useEffect(() => {
    let min = 20000;
    let max = 35000;

    // Scope factors
    if (scope === 'software') {
      min += 20000;
      max += 40000;
    } else if (scope === 'cloud') {
      min += 35000;
      max += 60000;
    } else if (scope === 'ai') {
      min += 50000;
      max += 90000;
    }

    // Scale multipliers
    if (scale === 'sme') {
      min *= 1.0;
      max *= 1.1;
    } else if (scale === 'enterprise') {
      min *= 1.8;
      max *= 2.0;
    } else if (scale === 'hyperscale') {
      min *= 2.8;
      max *= 3.2;
    }

    // Security factor
    if (security === 'high') {
      min += 15000;
      max += 30000;
    }

    setEstimatedCost({
      min: Math.round(min),
      max: Math.round(max),
    });
  }, [scope, scale, security]);

  const capabilities = [
    {
      icon: Code2,
      title: 'Custom Software Systems',
      techs: ['Java', 'Spring Boot', 'TypeScript', 'Node.js', 'Go'],
      details: 'Creating modular service interfaces, high-concurrency backends, and custom integrations configured under strict SOLID rules.'
    },
    {
      icon: Cloud,
      title: 'Hyperscale Cloud Deployments',
      techs: ['AWS', 'Azure', 'Kubernetes', 'Docker', 'Terraform'],
      details: 'Designing failover cluster topologies, hybrid networks, IAM authorization parameters, and automatic telemetry dashboards.'
    },
    {
      icon: Cpu,
      title: 'AI & Data Orchestrations',
      techs: ['Python', 'PyTorch', 'Kafka', 'Redis', 'PostgreSQL'],
      details: 'Compiling real-time data buffers, deploying LLMs inside application flows, training analysis charts, and structuring ETL queues.'
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-16 relative z-10" style={{ background: 'linear-gradient(180deg, #03050d 0%, #070b19 40%, #03050d 100%)' }}>
      
      {/* Title */}
      <div className="flex flex-col gap-4">
        <span className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-bold">Services & Architecture</span>
        <h1 className="text-4xl md:text-6xl font-black text-white leading-none">
          Enterprise Stacks <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple">
            Built For Growth
          </span>
        </h1>
      </div>

      {/* Capabilities details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {capabilities.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.title}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
              className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col gap-5 justify-between transition-colors duration-300 hover:border-cyber-cyan/30"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-cyber-cyan mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-white text-xl font-bold mb-3">{cap.title}</h3>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4">{cap.details}</p>
              </div>

              {/* Technologies row */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {cap.techs.map((t) => (
                  <span key={t} className="text-[9px] font-mono font-bold text-gray-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* cost estimator */}
      <div className="glass-card p-8 md:p-12 rounded-3xl border border-cyber-cyan/25 max-w-4xl mx-auto w-full relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />

        <div className="text-center mb-8 relative z-10">
          <span className="text-[10px] font-mono font-bold text-cyber-cyan uppercase tracking-widest bg-cyber-cyan/15 border border-cyber-cyan/30 px-3 py-1 rounded-full">
            Terminal Calculator
          </span>
          <h2 className="text-2xl font-black text-white mt-4">Project Architecture Cost Estimator</h2>
          <p className="text-gray-400 text-xs mt-1 leading-relaxed">
            Select your scope specifications to estimate the software deployment range.
          </p>
        </div>

        {/* Estimator Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 items-center">
          <div className="flex flex-col gap-6">
            
            {/* Scope select */}
            <div>
              <span className="text-[10px] uppercase font-mono text-gray-500 block mb-2">Project Scope</span>
              <div className="grid grid-cols-3 gap-2">
                {(['software', 'cloud', 'ai'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setScope(s)}
                    className={`py-2 rounded-lg text-xs font-bold capitalize transition-all border ${
                      scope === s
                        ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                        : 'bg-white/5 border-white/5 text-gray-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Scale select */}
            <div>
              <span className="text-[10px] uppercase font-mono text-gray-500 block mb-2">Corporate Scale</span>
              <div className="grid grid-cols-3 gap-2">
                {(['sme', 'enterprise', 'hyperscale'] as const).map((sc) => (
                  <button
                    key={sc}
                    onClick={() => setScale(sc)}
                    className={`py-2 rounded-lg text-xs font-bold capitalize transition-all border ${
                      scale === sc
                        ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                        : 'bg-white/5 border-white/5 text-gray-400'
                    }`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
            </div>

            {/* Security Compliance */}
            <div>
              <span className="text-[10px] uppercase font-mono text-gray-500 block mb-2">Compliance Requirements</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSecurity('standard')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all border ${
                    security === 'standard'
                      ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                      : 'bg-white/5 border-white/5 text-gray-400'
                  }`}
                >
                  Standard Security
                </button>
                <button
                  onClick={() => setSecurity('high')}
                  className={`py-2 rounded-lg text-xs font-bold transition-all border ${
                    security === 'high'
                      ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                      : 'bg-white/5 border-white/5 text-gray-400'
                  }`}
                >
                  SOC 2 / HIPAA Core
                </button>
              </div>
            </div>
          </div>

          {/* Pricing display */}
          <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-center items-center text-center shadow-lg bg-space-darkest/70 h-full min-h-[200px]">
            <span className="text-[10px] font-mono text-cyber-cyan uppercase tracking-widest">
              Estimated Architecture Cost
            </span>
            <div className="text-3xl md:text-4xl font-extrabold text-white mt-4 font-sans tracking-tight">
              ${estimatedCost.min.toLocaleString()} — ${estimatedCost.max.toLocaleString()}
            </div>
            <p className="text-gray-500 text-[10px] mt-2 max-w-[220px] leading-relaxed">
              *Approximate development rates. Final scopes depend on design iterations.
            </p>
            <MagneticButton strength={0.15} className="mt-6">
              <Link
                to="/contact"
                className="btn-cyber-primary px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase text-white flex items-center gap-1.5"
                onMouseEnter={() => setCursorType('magnetic')}
                onMouseLeave={() => setCursorType('default')}
              >
                Discuss Scopes
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
