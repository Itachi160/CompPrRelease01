import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Globe, CheckCircle } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import MagneticButton from '../components/MagneticButton';

interface OfficeInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  latLon: string;
}

const OFFICE_DETAILS: Record<string, OfficeInfo> = {
  'New York': {
    name: 'New York (HQ)',
    address: 'One World Trade Center, Suite 82, New York, NY 10007',
    phone: '+1 (212) 555-0199',
    email: 'ny.office@cloudsource.tech',
    latLon: '40.7128° N, 74.0060° W',
  },
  'London': {
    name: 'London Office',
    address: 'The Shard, Level 24, 32 London Bridge St, London SE1 9SG',
    phone: '+44 20 7946 0192',
    email: 'uk.office@cloudsource.tech',
    latLon: '51.5074° N, 0.1278° W',
  },
  'Tokyo': {
    name: 'Tokyo Office',
    address: 'Roppongi Hills Mori Tower, Level 38, Roppongi, Minato City, Tokyo 106-6108',
    phone: '+81 3 5555 0143',
    email: 'tokyo.office@cloudsource.tech',
    latLon: '35.6762° N, 139.6503° E',
  },
  'Singapore': {
    name: 'Singapore Office',
    address: 'Marina Bay Financial Centre, Tower 3, 12 Marina Blvd, Singapore 018982',
    phone: '+65 6555 0188',
    email: 'sg.office@cloudsource.tech',
    latLon: '1.3521° N, 103.8198° E',
  },
  'Sydney': {
    name: 'Sydney Office',
    address: 'International Towers Sydney, Tower 3, Barangaroo NSW 2000',
    phone: '+61 2 9555 0122',
    email: 'syd.office@cloudsource.tech',
    latLon: '33.8688° S, 151.2093° E',
  },
};

export default function Contact() {
  const { setCursorType } = useUIStore();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeOffice, setActiveOffice] = useState('New York');

  useEffect(() => {
    document.title = 'Get in Touch | CloudSource Technologies';
    window.scrollTo(0, 0);
  }, []);

  const activeDetails = OFFICE_DETAILS[activeOffice];
  const offices = ['New York', 'London', 'Tokyo', 'Singapore', 'Sydney'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, #03050d 0%, #070b19 40%, #03050d 100%)' }}>
      {/* Background glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-cyber-cyan/5 blur-[100px] pointer-events-none" />

      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-16 relative z-10">
        {/* Left Pane: Info & Office Selector */}
        <div className="w-full lg:w-[45%] flex flex-col gap-8">

          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-cyber-cyan font-bold flex items-center gap-1.5 mb-3">
              <Globe className="w-4 h-4 text-cyber-cyan" />
              Global Connections
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-none">
              Get in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-blue to-cyber-purple">
                Touch
              </span>
            </h1>
            <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
              Fill out the form below or contact one of our global offices directly.
            </p>
          </div>

          {/* Office details panel */}
          <div className="glass-card p-6 rounded-2xl border border-cyber-cyan/25 flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />

            <h4 className="text-base font-extrabold text-cyber-cyan flex items-center gap-2 relative z-10">
              <MapPin className="w-4 h-4" />
              {activeDetails.name}
            </h4>
            <p className="text-gray-300 text-xs leading-relaxed relative z-10">{activeDetails.address}</p>

            <div className="flex flex-col gap-2 pt-4 border-t border-white/5 text-xs text-gray-400 relative z-10">
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyber-purple" />
                {activeDetails.phone}
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyber-cyan" />
                {activeDetails.email}
              </span>
              <span className="text-[10px] font-mono text-gray-500 mt-1">
                Coordinates: {activeDetails.latLon}
              </span>
            </div>
          </div>

          {/* Office Node Selectors */}
          <div>
            <span className="text-[10px] uppercase font-mono text-gray-500 block mb-2">Select Office</span>
            <div className="flex flex-wrap gap-2">
              {offices.map((office) => (
                <button
                  key={office}
                  onClick={() => setActiveOffice(office)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    activeOffice === office
                      ? 'bg-cyber-purple/20 text-cyber-purple border-cyber-purple shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                      : 'bg-white/[0.04] text-gray-400 border-white/[0.06] hover:border-cyber-purple hover:text-cyber-purple'
                  }`}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  {office}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Pane: Form */}
        <div className="w-full lg:w-[50%] flex flex-col gap-8">

          <div className="glass-card p-8 rounded-3xl border border-white/[0.08] relative overflow-hidden">
            <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />

            {formSubmitted ? (
              <div className="p-6 rounded-2xl border border-cyber-cyan/30 bg-cyber-cyan/[0.04] text-center flex flex-col items-center gap-3 relative z-10">
                <CheckCircle className="w-8 h-8 text-cyber-cyan" />
                <h4 className="text-cyber-cyan font-bold text-base">Message Sent Successfully</h4>
                <p className="text-gray-300 text-xs mt-1 leading-relaxed">
                  Our engineering team will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
                <h3 className="text-xl font-black text-white">Send Message</h3>

                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="flex flex-col gap-2 w-full">
                    <label htmlFor="c-name" className="text-[10px] uppercase font-mono text-gray-500">Name</label>
                    <input
                      id="c-name"
                      required
                      type="text"
                      placeholder="Enter name"
                      className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.1)] transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label htmlFor="c-email" className="text-[10px] uppercase font-mono text-gray-500">Email</label>
                    <input
                      id="c-email"
                      required
                      type="email"
                      placeholder="Enter email"
                      className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.1)] transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="c-subject" className="text-[10px] uppercase font-mono text-gray-500">Subject</label>
                  <input
                    id="c-subject"
                    required
                    type="text"
                    placeholder="Project category"
                    className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.1)] transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="c-message" className="text-[10px] uppercase font-mono text-gray-500">Message</label>
                  <textarea
                    id="c-message"
                    required
                    rows={4}
                    placeholder="Describe your technical needs"
                    className="bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan/50 focus:shadow-[0_0_12px_rgba(6,182,212,0.1)] transition-all resize-none"
                  />
                </div>

                <MagneticButton strength={0.15} className="self-start mt-2">
                  <button
                    type="submit"
                    className="btn-cyber-primary px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5"
                    onMouseEnter={() => setCursorType('magnetic')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    Send Message
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
