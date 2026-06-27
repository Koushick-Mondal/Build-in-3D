import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

const milestones = [
  { year: '1998', title: 'Inception', color: '#00F5FF', z: -10 },
  { year: '2005', title: 'Growth', color: '#7C3AED', z: -30 },
  { year: '2015', title: 'Global Expansion', color: '#FF2E63', z: -50 },
  { year: '2024', title: 'Innovation', color: '#2563EB', z: -70 },
  { year: '2026', title: 'Future', color: '#10B981', z: -90 },
];

export default function Timeline() {
  const tunnelRef = useRef();

  useFrame((state) => {
    if (tunnelRef.current) {
      // Rotate the entire tunnel slowly
      tunnelRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={tunnelRef}>
      <ambientLight intensity={0.5} />
      
      {/* Tunnel Rings */}
      {Array.from({ length: 40 }).map((_, i) => (
        <Torus 
          key={i} 
          args={[8, 0.05, 16, 64]} 
          position={[0, 0, -i * 3]} 
          rotation={[0, 0, (i * Math.PI) / 4]}
        >
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#00F5FF" : "#7C3AED"} 
            transparent 
            opacity={0.3} 
            emissive={i % 2 === 0 ? "#00F5FF" : "#7C3AED"}
            emissiveIntensity={0.5}
          />
        </Torus>
      ))}

      {/* Holographic Checkpoints */}
      {milestones.map((milestone, i) => (
        <group key={i} position={[0, 0, milestone.z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[2, 2, 0.5, 32]} />
            <meshStandardMaterial 
              color={milestone.color} 
              transparent 
              opacity={0.8}
              wireframe 
              emissive={milestone.color}
              emissiveIntensity={1}
            />
          </mesh>
          <Html position={[3, 2, 0]} center transform sprite>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-orbitron font-bold text-white text-glow-purple">{milestone.year}</span>
              <span className="text-xl font-space text-accent">{milestone.title}</span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}
