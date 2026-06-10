import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import ThreeCanvas from '../components/three/ThreeCanvas';

export default function GlobalLayout() {
  const location = useLocation();

  // Reset scroll on page transition
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen text-white">
      {/* 3D Particle Background - purely decorative */}
      <ThreeCanvas />

      {/* DOM Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Outlet />
        </main>

        <Footer />
      </div>

      {/* Custom Cursor */}
      <CustomCursor />
    </div>
  );
}
