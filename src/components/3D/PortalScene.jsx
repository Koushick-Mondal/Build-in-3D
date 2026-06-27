import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function PortalScene() {
  const portalRef = useRef();
  const innerRingRef = useRef();

  useFrame((state) => {
    if (portalRef.current) {
      portalRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group position={[0, 0, -5]}>
      {/* Outer Portal Ring */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <Torus ref={portalRef} args={[4, 0.2, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#00F5FF" emissive="#00F5FF" emissiveIntensity={2} wireframe />
        </Torus>
      </Float>

      {/* Inner Portal Ring */}
      <Float speed={2} rotationIntensity={0.8} floatIntensity={2}>
        <Torus ref={innerRingRef} args={[3.5, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#7C3AED" emissive="#7C3AED" emissiveIntensity={3} />
        </Torus>
      </Float>

      {/* Portal Energy Core */}
      <mesh position={[0, 0, -1]}>
        <circleGeometry args={[3.4, 64]} />
        <meshBasicMaterial color="#000" transparent opacity={0.8} />
      </mesh>

      {/* Energy Particles emerging from portal */}
      <Sparkles count={500} scale={8} size={4} speed={2} opacity={0.6} color="#FF2E63" position={[0, 0, 2]} />
      <Sparkles count={300} scale={5} size={2} speed={1.5} opacity={1} color="#00F5FF" position={[0, 0, 1]} />

      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 5]} intensity={5} color="#00F5FF" distance={20} />
    </group>
  );
}
