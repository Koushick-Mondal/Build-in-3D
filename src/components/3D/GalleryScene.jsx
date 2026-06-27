import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const images = [
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60',
];

function GalleryImage({ url, ...props }) {
  const texture = useTexture(url);
  return (
    <mesh {...props}>
      <planeGeometry args={[3, 2]} />
      <meshBasicMaterial map={texture} transparent opacity={0.9} />
    </mesh>
  );
}

export default function GalleryScene() {
  const groupRef = useRef();
  const radius = 5;

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      
      // Interactive rotation based on mouse
      groupRef.current.rotation.y += state.pointer.x * 0.5;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -state.pointer.y * 2, 0.1);
    }
  });

  return (
    <group position={[0, -1, -5]}>
      <ambientLight intensity={0.5} />
      
      <group ref={groupRef}>
        {images.map((url, i) => {
          const angle = (i / images.length) * Math.PI * 2;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          return (
            <group key={i} position={[x, 0, z]} rotation={[0, angle, 0]}>
              <mesh position={[0, 0, -0.1]}>
                <planeGeometry args={[3.2, 2.2]} />
                <meshBasicMaterial color="#00F5FF" transparent opacity={0.3} wireframe />
              </mesh>
              <GalleryImage url={url} />
            </group>
          );
        })}
      </group>
    </group>
  );
}
