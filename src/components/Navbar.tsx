import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, CloudLightning } from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { setCursorType } = useUIStore();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleMouseEnter = () => setCursorType('hover');
  const handleMouseLeave = () => setCursorType('default');

  return (
    <header className="fixed top-0 left-0 w-full z-[100] border-b border-white/5 bg-space-darkest/45 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-white font-black text-xl tracking-wider uppercase group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-cyan flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform">
            <CloudLightning className="w-5 h-5 text-white" />
          </div>
          <span className="font-sans text-glow-cyan bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-cyber-cyan">
            CloudSource
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 ${
                  isActive ? 'text-cyber-cyan text-glow-cyan font-bold' : 'text-gray-400 hover:text-white'
                }`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyber-cyan shadow-[0_0_8px_#06b6d4] rounded-full" />
                )}
              </Link>
            );
          })}

          {/* Magnetic "Start Your Project" CTA button */}
          <MagneticButton strength={0.25}>
            <Link
              to="/contact"
              className="btn-cyber-primary px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase text-white shadow-lg"
              onMouseEnter={() => setCursorType('magnetic')}
              onMouseLeave={handleMouseLeave}
            >
              Start Project
            </Link>
          </MagneticButton>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white hover:text-cyber-cyan transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-space-darkest/95 backdrop-blur-xl border-b border-white/10 py-8 px-6 flex flex-col gap-6 animate-fade-in">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-bold tracking-wide uppercase ${
                  isActive ? 'text-cyber-cyan' : 'text-gray-300'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="btn-cyber-primary py-3 rounded-full text-center text-sm font-bold tracking-wider uppercase text-white shadow-lg mt-2"
          >
            Start Project
          </Link>
        </div>
      )}
    </header>
  );
}
