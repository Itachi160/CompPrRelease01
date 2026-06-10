import React, { useState, useEffect } from 'react';
import { MapPin, DollarSign, Send, CheckCircle } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import MagneticButton from '../components/MagneticButton';

export default function Careers() {
  const { setCursorType } = useUIStore();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [targetRole, setTargetRole] = useState('Senior Software Engineer (Java / AWS)');

  useEffect(() => {
    document.title = 'Careers & Opportunities | CloudSource Technologies';
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    { title: 'Remote-First Schedules', desc: 'Work from home or access our localized hubs in NY, London, Tokyo, Singapore, and Sydney.' },
    { title: 'Developer Equipment Budget', desc: 'Receive a modern laptop setup and ergonomic furniture credits every 24 months.' },
    { title: 'Training & Books Credit', desc: '$2,000 yearly allowance to cover certifications, courses, and technical journals.' }
  ];

  const jobs = [
    { title: 'Senior Software Engineer (Java / AWS)', loc: 'New York (Hybrid)', sal: '$140k - $180k' },
    { title: 'Cloud Infrastructure Architect', loc: 'Singapore (On-site)', sal: '$150k - $190k' },
    { title: 'Deep Learning Intern (NLP)', loc: 'London (Remote)', sal: 'Paid Internship' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
      
      {/* Title */}
      <div className="flex flex-col gap-4">
        <span className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-bold">Careers Portal</span>
        <h1 className="text-4xl md:text-6xl font-black text-white leading-none">
          Code the Future <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">
            With Us
          </span>
        </h1>
      </div>

      {/* Workplace Perks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
            className="glass-card p-6 rounded-2xl border border-white/5"
          >
            <h3 className="text-white text-base font-extrabold mb-2 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-cyber-cyan" />
              {benefit.title}
            </h3>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{benefit.desc}</p>
          </div>
        ))}
      </div>

      {/* Split Job openings & Application Form */}
      <div className="flex flex-col lg:flex-row gap-12 items-start justify-between">
        
        {/* Openings list */}
        <div className="w-full lg:w-[45%] flex flex-col gap-6">
          <h2 className="text-2xl font-black text-white">Active Openings</h2>
          <div className="flex flex-col gap-4">
            {jobs.map((job, idx) => (
              <div
                key={idx}
                onClick={() => setTargetRole(job.title)}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                className={`glass-card p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  targetRole === job.title ? 'border-cyber-cyan bg-cyber-cyan/5 shadow-[0_0_10px_rgba(6,182,212,0.1)]' : 'border-white/5 hover:border-white/20'
                }`}
              >
                <h3 className="text-white font-extrabold text-sm md:text-base">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-[10px] font-mono text-gray-500 uppercase mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyber-purple" />
                    {job.loc}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-cyber-cyan" />
                    {job.sal}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application intake form */}
        <div className="w-full lg:w-[50%] glass-card p-8 rounded-3xl border border-cyber-cyan/20 relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />

          <h3 className="text-xl font-black text-white mb-6">Apply for Role</h3>

          {formSubmitted ? (
            <div className="glass-card-glow p-6 rounded-2xl border border-cyber-cyan text-center">
              <h4 className="text-cyber-cyan font-bold text-base">Application Transmission Logged</h4>
              <p className="text-gray-300 text-xs mt-2 leading-relaxed">
                Your portfolio, credentials, and resume have been indexed in our secure databases. Our HR filters will dispatch feedback shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              {/* Row 1 */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-mono text-gray-500">Selected target position</label>
                <input
                  type="text"
                  readOnly
                  value={targetRole}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-cyber-cyan font-bold focus:outline-none"
                />
              </div>

              {/* Row 2 */}
              <div className="flex flex-col sm:flex-row gap-5">
                <div className="flex flex-col gap-2 w-full">
                  <label htmlFor="app-name" className="text-[10px] uppercase font-mono text-gray-500">Full Name</label>
                  <input
                    id="app-name"
                    required
                    type="text"
                    placeholder="Enter name"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label htmlFor="app-email" className="text-[10px] uppercase font-mono text-gray-500">Email Address</label>
                  <input
                    id="app-email"
                    required
                    type="email"
                    placeholder="Enter email"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-col gap-2">
                <label htmlFor="app-portfolio" className="text-[10px] uppercase font-mono text-gray-500">Portfolio Link / GitHub URL</label>
                <input
                  id="app-portfolio"
                  required
                  type="url"
                  placeholder="https://github.com/..."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all"
                />
              </div>

              {/* Resume upload */}
              <div className="flex flex-col gap-2">
                <label htmlFor="app-resume" className="text-[10px] uppercase font-mono text-gray-500">Resume / CV File (Simulation)</label>
                <div className="border border-dashed border-white/10 rounded-xl p-4 text-center cursor-pointer hover:border-cyber-cyan/50 transition-colors bg-white/5 relative">
                  <input
                    id="app-resume"
                    required
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <span className="text-xs text-gray-500 block">Click or drag PDF resume here to upload</span>
                </div>
              </div>

              <MagneticButton strength={0.15} className="self-start mt-2">
                <button
                  type="submit"
                  className="btn-cyber-primary px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5"
                  onMouseEnter={() => setCursorType('magnetic')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  Submit Application
                  <Send className="w-3.5 h-3.5" />
                </button>
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
