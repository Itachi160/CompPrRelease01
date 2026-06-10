import { Canvas } from '@react-three/fiber';
import Particles from './Particles';

export default function ThreeCanvas() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        {/* Subtle ambient light */}
        <ambientLight intensity={0.3} />

        {/* Persistent Particle Dust - background only */}
        <Particles />
      </Canvas>
    </div>
  );
}
