import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const speakers = [
  { name: 'Dr. Sarah Chen', role: 'Quantum Physicist', topic: 'The Next Leap', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60' },
  { name: 'Alex Mercer', role: 'Lead AI Architect', topic: 'AGI Horizon', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60' },
  { name: 'Elena Rostova', role: 'Space Tech Engineer', topic: 'Mars 2030', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60' },
];

function SpeakerCard({ speaker }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const springConfig = { damping: 20, stiffness: 200 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  function handleMouseMove(e) {
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
    
    // Spotlight
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-sm aspect-[3/4] rounded-2xl glassmorphism overflow-hidden cursor-pointer group"
    >
      {/* Dynamic Spotlight */}
      <motion.div
        className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(circle 200px at ${x}px ${y}px, rgba(255,255,255,0.4), transparent 80%)`
          ),
        }}
      />
      
      {/* Content */}
      <div className="absolute inset-2 rounded-xl overflow-hidden bg-black/50" style={{ transform: "translateZ(30px)" }}>
        <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 p-6 w-full" style={{ transform: "translateZ(50px)" }}>
          <p className="text-accent font-space text-sm tracking-widest uppercase mb-1">{speaker.topic}</p>
          <h3 className="text-2xl font-orbitron font-bold text-white mb-1 group-hover:text-glow-purple transition-all duration-300">{speaker.name}</h3>
          <p className="text-gray-300 font-space text-sm">{speaker.role}</p>
        </div>
      </div>
      
      {/* Hologram Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,245,255,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50 z-20" />
    </motion.div>
  );
}

export default function Speakers() {
  return (
    <div className="container mx-auto px-6 py-24 relative z-10" id="speakers">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-orbitron font-bold text-white mb-4 text-glow">VISIONARIES</h2>
        <p className="text-gray-400 font-space max-w-2xl mx-auto">Hear from the minds shaping the future of humanity and technology.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
        {speakers.map((speaker, i) => (
          <SpeakerCard key={i} speaker={speaker} />
        ))}
      </div>
    </div>
  );
}
