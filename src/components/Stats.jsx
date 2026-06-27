import { useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const statsData = [
  { label: 'Events', value: 300, suffix: '+' },
  { label: 'Visitors', value: 180, suffix: 'K+' },
  { label: 'Colleges', value: 2500, suffix: '+' },
  { label: 'Universities', value: 500, suffix: '+' },
];

function StatCounter({ label, value, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const duration = 2000;
      const incrementTime = (duration / end) * 5; // Faster update

      const timer = setInterval(() => {
        start += Math.ceil(end / 50);
        if (start > end) start = end;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    } else {
      setCount(0); // Reset when out of view
    }
  }, [value, inView]);

  return (
    <div className="flex flex-col items-center justify-center p-8 relative group">
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-xl" />
      <div className="text-5xl md:text-7xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-t from-accent to-white text-glow mb-2 relative z-10">
        {count}{suffix}
      </div>
      <div className="text-lg font-space text-purple tracking-widest uppercase relative z-10">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <div ref={ref} className="relative w-full py-24 z-10">
      {/* Decorative Beams */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent to-transparent opacity-30" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple to-transparent opacity-30" />
      
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statsData.map((stat, i) => (
          <StatCounter key={i} {...stat} inView={isInView} />
        ))}
      </div>
    </div>
  );
}
