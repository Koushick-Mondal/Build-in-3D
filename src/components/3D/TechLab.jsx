import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text3D, Center, Html } from '@react-three/drei';
import * as THREE from 'three';

const technologies = [
  { text: 'AI', position: [-4, 2, 0], color: '#00F5FF' },
  { text: 'ML', position: [3, 3, -2], color: '#7C3AED' },
  { text: 'QUANTUM', position: [0, -2, 2], color: '#FF2E63' },
  { text: 'IoT', position: [-3, -3, -1], color: '#10B981' },
  { text: 'AR/VR', position: [4, -1, 1], color: '#F59E0B' },
  { text: 'WEB3', position: [0, 4, 0], color: '#2563EB' },
];

function TechNode({ text, position, color }) {
  const groupRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      
      const targetScale = hovered ? 1.2 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={4} position={position}>
      <group 
        ref={groupRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial 
            color={color} 
            wireframe 
            emissive={color} 
            emissiveIntensity={hovered ? 2 : 0.5} 
          />
        </mesh>
        <Html center className="pointer-events-none">
          <div className={`font-orbitron font-bold text-xl transition-all duration-300 ${hovered ? 'text-white scale-125' : 'text-white/70'}`} style={{ textShadow: `0 0 10px ${color}` }}>
            {text}
          </div>
        </Html>
      </group>
    </Float>
  );
}

export default function TechLab() {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffffff" />
      
      {/* Background Grid */}
      <gridHelper args={[20, 20, '#ffffff', '#ffffff']} position={[0, -5, 0]} material-opacity={0.1} material-transparent />

      {technologies.map((tech, i) => (
        <TechNode key={i} {...tech} />
      ))}
    </group>
  );
}
