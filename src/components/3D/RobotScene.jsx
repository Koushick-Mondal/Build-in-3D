import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

export default function RobotScene() {
  const groupRef = useRef();
  const headRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      // Floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
    }
    if (headRef.current) {
      // Head follows mouse
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, (state.pointer.x * Math.PI) / 4, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, (-state.pointer.y * Math.PI) / 4, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 5, 5]} intensity={2} color="#00F5FF" />
      <pointLight position={[-2, -5, -5]} intensity={2} color="#7C3AED" />

      {/* Abstract Robot Construct */}
      
      {/* Head */}
      <group ref={headRef} position={[0, 2, 0]}>
        <Box args={[1.5, 1.5, 1.5]}>
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} wireframe />
        </Box>
        {/* Glowing Eyes */}
        <Sphere args={[0.2, 16, 16]} position={[-0.4, 0.2, 0.8]}>
          <meshBasicMaterial color="#00F5FF" />
        </Sphere>
        <Sphere args={[0.2, 16, 16]} position={[0.4, 0.2, 0.8]}>
          <meshBasicMaterial color="#00F5FF" />
        </Sphere>
      </group>

      {/* Neck */}
      <Cylinder args={[0.3, 0.3, 0.8, 16]} position={[0, 0.8, 0]}>
        <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
      </Cylinder>

      {/* Torso */}
      <Box args={[2.5, 3, 1.5]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.3} />
      </Box>

      {/* Energy Core */}
      <Sphere args={[0.5, 32, 32]} position={[0, -1.5, 0.8]}>
        <meshBasicMaterial color="#FF2E63" />
      </Sphere>
      
      {/* Holographic Projection */}
      <Float speed={2} rotationIntensity={0} floatIntensity={1} position={[3, 1, 1]}>
        <Html transform sprite>
          <div className="w-64 h-48 bg-black/60 border border-accent/50 backdrop-blur-md p-4 box-glow flex flex-col justify-between">
            <h3 className="text-accent font-orbitron text-lg border-b border-accent/30 pb-2">SYSTEM STATUS</h3>
            <div className="font-space text-sm text-green-400">
              <p>&gt; AI CORE: ONLINE</p>
              <p>&gt; NEURAL NET: STABLE</p>
              <p>&gt; QUANTUM LINK: ACTIVE</p>
            </div>
            <div className="w-full bg-white/10 h-1">
              <div className="w-3/4 h-full bg-accent animate-pulse" />
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
}
