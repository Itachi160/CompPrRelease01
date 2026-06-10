import { useEffect } from 'react';
import HeroSection from '../features/home/components/HeroSection';
import AboutSection from '../features/home/components/AboutSection';
import ServicesSection from '../features/home/components/ServicesSection';
import EcosystemSection from '../features/home/components/EcosystemSection';
import ProjectsSection from '../features/home/components/ProjectsSection';
import ProcessSection from '../features/home/components/ProcessSection';
import WhySection from '../features/home/components/WhySection';
import TestimonialsSection from '../features/home/components/TestimonialsSection';
import CareersSection from '../features/home/components/CareersSection';
import ContactSection from '../features/home/components/ContactSection';

export default function Home() {
  useEffect(() => {
    document.title = 'CloudSource Technologies | Engineering the Future Through Cloud Innovation';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Discover CloudSource Technologies, a world-class software engineering, cloud, AI, and digital transformation company building hyperscale enterprise solutions.'
    );
  }, []);

  return (
    <div className="relative z-10 w-full">
      {/* 1. Hero */}
      <HeroSection />

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* 2. About */}
      <div style={{ background: '#03050d' }} className="relative">
        <AboutSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      {/* 3. Services */}
      <div style={{ background: '#050913' }} className="relative">
        <ServicesSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-purple/10 to-transparent" />

      {/* 4. Technology Ecosystem */}
      <div style={{ background: '#03050d' }} className="relative">
        <EcosystemSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      {/* 5. Projects - Horizontal Scroll (has its own background) */}
      <ProjectsSection />

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-purple/10 to-transparent" />

      {/* 6. Process */}
      <div style={{ background: '#050913' }} className="relative">
        <ProcessSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* 7. Why Choose Us */}
      <div style={{ background: '#03050d' }} className="relative">
        <WhySection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      {/* 8. Testimonials */}
      <div style={{ background: '#050913' }} className="relative">
        <TestimonialsSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-purple/10 to-transparent" />

      {/* 9. Careers */}
      <div style={{ background: '#03050d' }} className="relative">
        <CareersSection />
      </div>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent" />

      {/* 10. Contact */}
      <div style={{ background: '#050913' }} className="relative">
        <ContactSection />
      </div>
    </div>
  );
}
