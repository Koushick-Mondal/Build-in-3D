import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Float, Sparkles, Ring, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroScene() {
  const groupRef = useRef();
  
  // Custom particle sphere
  const particlesCount = 2000;
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particlesCount);
      const theta = Math.sqrt(particlesCount * Math.PI) * phi;
      
      const r = 3 + (Math.random() * 0.5); // Radius with some fuzziness
      positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [particlesCount]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      
      // Mouse interaction
      groupRef.current.rotation.y += (state.pointer.x * 0.5 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-state.pointer.y * 0.5 - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={200} scale={15} size={2} speed={0.4} color="#00F5FF" />
      
      {/* Holographic Particle Sphere */}
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={particlesPosition}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#00F5FF"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Glowing inner core */}
      <mesh>
        <sphereGeometry args={[2.8, 64, 64]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.1} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Floating Elements around */}
      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <Ring args={[4, 4.05, 64]} rotation={[Math.PI / 2.5, 0, 0]}>
          <meshBasicMaterial color="#FF2E63" side={THREE.DoubleSide} transparent opacity={0.5} blending={THREE.AdditiveBlending} />
        </Ring>
      </Float>
      
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={3}>
        <Ring args={[5, 5.02, 64]} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
          <meshBasicMaterial color="#00F5FF" side={THREE.DoubleSide} transparent opacity={0.4} blending={THREE.AdditiveBlending} />
        </Ring>
      </Float>

      {/* Floating Cubes */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={3} floatIntensity={3} position={[
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        ]}>
          <Icosahedron args={[0.2, 0]}>
            <meshStandardMaterial color={Math.random() > 0.5 ? "#00F5FF" : "#7C3AED"} wireframe />
          </Icosahedron>
        </Float>
      ))}

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#00F5FF" />
      <pointLight position={[-10, -10, -10]} intensity={2} color="#FF2E63" />
    </group>
  );
}
