import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Text, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

const domains = [
  { name: 'AI', color: '#00F5FF', position: [-4, 2, -2], size: 0.8 },
  { name: 'Robotics', color: '#7C3AED', position: [4, 1.5, -4], size: 1.2 },
  { name: 'Hackathons', color: '#FF2E63', position: [-2, -3, 0], size: 1.0 },
  { name: 'Space', color: '#2563EB', position: [3, -2, -2], size: 0.9 },
  { name: 'Cybersecurity', color: '#10B981', position: [0, 3, -5], size: 0.7 },
  { name: 'Coding', color: '#F59E0B', position: [-5, -1, -6], size: 1.1 },
];

function Planet({ name, color, position, size }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      // Smooth scale on hover
      const targetScale = hovered ? 1.3 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2} position={position}>
      <group 
        onPointerOver={() => setHover(true)} 
        onPointerOut={() => setHover(false)}
        onClick={() => console.log(`Navigating to ${name}`)}
      >
        <Sphere ref={meshRef} args={[size, 64, 64]}>
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={hovered ? 0.8 : 0.2} 
            wireframe={hovered} 
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
        
        {/* Ring for aesthetic */}
        {hovered && (
          <mesh rotation={[Math.PI / 2.5, 0, 0]}>
            <ringGeometry args={[size * 1.5, size * 1.6, 64]} />
            <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.6} />
          </mesh>
        )}

        <Html position={[0, size + 0.5, 0]} center style={{ pointerEvents: 'none', transition: 'all 0.3s' }} className={hovered ? 'opacity-100' : 'opacity-0'}>
          <div className="px-4 py-2 bg-black/50 backdrop-blur-md border border-white/20 rounded text-white font-space tracking-wider whitespace-nowrap box-glow">
            {name}
          </div>
        </Html>
      </group>
    </Float>
  );
}

export default function PlanetSystem() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffffff" />
      
      {/* Central Sun/Core */}
      <Sphere args={[1.5, 64, 64]}>
        <meshBasicMaterial color="#ffffff" />
      </Sphere>
      <pointLight intensity={5} color="#FF2E63" distance={20} />

      {/* Orbiting Planets */}
      <group ref={groupRef}>
        {domains.map((domain, i) => (
          <Planet key={i} {...domain} />
        ))}
      </group>
    </group>
  );
}
