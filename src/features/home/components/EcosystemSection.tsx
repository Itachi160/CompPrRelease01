import { useState } from 'react';
import { Compass, Network, Cpu, Globe, MapPin, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../../../components/ScrollReveal';
import TechSphere3D from './TechSphere3D';
import type { TechItem } from './TechSphere3D';
import Globe3D from './Globe3D';
import type { Office } from './Globe3D';

export default function EcosystemSection() {
  const [activeTab, setActiveTab] = useState<'tech' | 'globe'>('tech');
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [selectedOffice, setSelectedOffice] = useState<Office | null>(null);

  const handleTabChange = (tab: 'tech' | 'globe') => {
    setActiveTab(tab);
    // Reset selections on tab change to prevent confusing details card
    setSelectedTech(null);
    setSelectedOffice(null);
  };

  return (
    <section id="ecosystem" className="relative py-28 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-cyber-cyan/5 blur-[150px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" className="text-center mb-6">
          <h2 className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-semibold mb-3">
            Operational Ecosystem
          </h2>
          <h3 className="text-3xl md:text-5xl font-black">
            Unified Cloud Stack &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">Global Grid</span>
          </h3>
          <p className="text-gray-400 text-sm mt-4 max-w-xl mx-auto">
            Switch between the technology stack and global operational nodes. Both systems are scroll-bound and fully interactive.
          </p>
        </ScrollReveal>

        {/* Premium Tab Switcher */}
        <ScrollReveal direction="up" delay={0.1} className="flex justify-center mb-12">
          <div className="flex border border-white/10 bg-space-darker/60 backdrop-blur-md p-1.5 rounded-full relative z-20 shadow-2xl">
            <button
              onClick={() => handleTabChange('tech')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300
                ${activeTab === 'tech'
                  ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/35 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                  : 'text-gray-400 hover:text-white border border-transparent'
                }`}
            >
              <Cpu className="w-4 h-4" />
              Technology Stack
            </button>
            <button
              onClick={() => handleTabChange('globe')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300
                ${activeTab === 'globe'
                  ? 'bg-cyber-purple/15 text-cyber-purple border border-cyber-purple/35 shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                  : 'text-gray-400 hover:text-white border border-transparent'
                }`}
            >
              <Globe className="w-4 h-4" />
              Global Presence
            </button>
          </div>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Left: 3D Sphere or 3D Globe Visual */}
          <div className="w-full lg:w-1/2 flex justify-center items-center relative min-h-[460px]">
            <AnimatePresence mode="wait">
              {activeTab === 'tech' ? (
                <motion.div
                  key="tech-sphere"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  <TechSphere3D onSelect={setSelectedTech} selectedTech={selectedTech} />
                </motion.div>
              ) : (
                <motion.div
                  key="globe-3d"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  <Globe3D onSelect={setSelectedOffice} selectedOffice={selectedOffice} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Details Panel */}
          <div className="w-full lg:w-1/2 relative z-10">
            <div className="glass-card p-8 rounded-2xl border border-white/[0.08] min-h-[380px] flex flex-col justify-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 cyber-grid opacity-[0.04] pointer-events-none" />

              <AnimatePresence mode="wait">
                {activeTab === 'tech' ? (
                  selectedTech ? (
                    <motion.div
                      key={selectedTech.name}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-5 relative z-10"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                          <img
                            src={selectedTech.logo}
                            alt={selectedTech.name}
                            className="w-9 h-9 object-contain"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-cyber-cyan px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/25">
                            {selectedTech.category}
                          </span>
                          <h4 className="text-2xl md:text-3xl font-black text-white mt-2">
                            {selectedTech.name}
                          </h4>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm leading-relaxed">{selectedTech.desc}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/5">
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500 block">Primary Application</span>
                          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5 text-cyber-cyan" />
                            {selectedTech.useCase}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500 block">Architectural Advantage</span>
                          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1.5">
                            <Network className="w-3.5 h-3.5 text-cyber-purple" />
                            {selectedTech.strength}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default-tech"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center flex flex-col items-center gap-4 relative z-10"
                    >
                      <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-cyber-cyan bg-white/[0.03] shadow-inner">
                        <Cpu className="w-7 h-7" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-200">Select a Technology</h4>
                      <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                        Click on any logo in the 3D rotating sphere to explore its role in our enterprise cloud architecture stack.
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center mt-2">
                        {['17 Stack Components', 'Fibonacci Sphere', 'Interactive Hub'].map((tag) => (
                          <span key={tag} className="text-[9px] font-mono text-gray-500 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )
                ) : (
                  selectedOffice ? (
                    <motion.div
                      key={selectedOffice.name}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-5 relative z-10"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                          <MapPin className="w-8 h-8 text-cyber-purple" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-cyber-purple px-2 py-0.5 rounded bg-cyber-purple/10 border border-cyber-purple/25">
                            {selectedOffice.role}
                          </span>
                          <h4 className="text-2xl md:text-3xl font-black text-white mt-2">
                            {selectedOffice.name} Office
                          </h4>
                        </div>
                      </div>

                      <p className="text-gray-300 text-sm leading-relaxed">{selectedOffice.description}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/5">
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500 block">SLA Execution</span>
                          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyber-purple" />
                            99.999% Service Level
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-mono text-gray-500 block">Operations Center</span>
                          <span className="text-xs font-bold text-white mt-1 flex items-center gap-1.5">
                            <Network className="w-3.5 h-3.5 text-cyber-cyan" />
                            Active Sync Cluster
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default-globe"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center flex flex-col items-center gap-4 relative z-10"
                    >
                      <div className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center text-cyber-purple bg-white/[0.03] shadow-inner">
                        <Globe className="w-7 h-7" />
                      </div>
                      <h4 className="text-lg font-bold text-gray-200">Explore Our Presence</h4>
                      <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                        Interact with the 3D holographic globe. Click on any city node marker to explore our local engineering presence and operations.
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center mt-2">
                        {['5 Global Hubs', 'Holographic Grid', 'Scroll-Bound Spin'].map((tag) => (
                          <span key={tag} className="text-[9px] font-mono text-gray-500 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

