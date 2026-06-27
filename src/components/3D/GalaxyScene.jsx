import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Sphere, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function GalaxyScene() {
  const earthRef = useRef();
  
  // Using a procedural material or basic material for Earth since we don't have textures
  useFrame((state) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group position={[0, -2, -5]}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={2} />
      
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 3, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[-5, 0, -5]} intensity={1} color="#00F5FF" />

      {/* Earth / Digital Planet */}
      <Sphere ref={earthRef} args={[4, 64, 64]} position={[0, -2, 0]}>
        <meshStandardMaterial 
          color="#000000" 
          roughness={0.5} 
          metalness={0.8}
          wireframe={false}
        />
      </Sphere>
      
      {/* Digital Grid/Atmosphere over Earth */}
      <Sphere args={[4.05, 64, 64]} position={[0, -2, 0]}>
        <meshStandardMaterial 
          color="#00F5FF" 
          wireframe 
          transparent 
          opacity={0.1}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Orbiting Satellite/Data streams */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <ringGeometry args={[5, 5.02, 64]} />
        <meshBasicMaterial color="#7C3AED" side={THREE.DoubleSide} transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <ringGeometry args={[6, 6.01, 64]} />
        <meshBasicMaterial color="#FF2E63" side={THREE.DoubleSide} transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>

      <Sparkles count={500} scale={12} size={1} speed={0.4} color="#00F5FF" />
    </group>
  );
}
