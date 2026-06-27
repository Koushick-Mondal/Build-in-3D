import { useState, useEffect, useRef, Suspense } from 'react';
import { ReactLenis } from 'lenis/react';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { ErrorBoundary } from './components/ErrorBoundary';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import Stats from './components/Stats';
import Speakers from './components/Speakers';

// 3D Scenes
import HeroScene from './components/3D/HeroScene';
import PortalScene from './components/3D/PortalScene';
import PlanetSystem from './components/3D/PlanetSystem';
import Timeline from './components/3D/Timeline';
import RobotScene from './components/3D/RobotScene';
import TechLab from './components/3D/TechLab';
import GalleryScene from './components/3D/GalleryScene';
import GalaxyScene from './components/3D/GalaxyScene';

function App() {
  const [loading, setLoading] = useState(true);
  const containerRef = useRef();

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <>
      <Cursor />
      
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
          <ScrollProgress />
          <Navbar />
          
          <main ref={containerRef} className="relative bg-background overflow-hidden selection:bg-accent selection:text-background">
            {/* Global Canvas for Drei Views */}
            <Canvas
              className="pointer-events-none fixed inset-0 z-0"
              style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}
              eventSource={containerRef}
            >
              <View.Port />
            </Canvas>

            {/* SECTION 1: HERO */}
            <section id="home" className="relative h-screen w-full flex items-center justify-center">
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><HeroScene /></Suspense></ErrorBoundary>
              </View>
              
              <div className="relative z-10 text-center pointer-events-none flex flex-col items-center mt-20">
                <h1 className="text-7xl md:text-9xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 text-glow tracking-tighter mb-4 mix-blend-screen">
                  TECHFEST
                </h1>
                <p className="text-xl md:text-3xl font-space text-accent mb-8 font-light tracking-widest uppercase shadow-black drop-shadow-lg">
                  Where Innovation Meets Imagination
                </p>
                <div className="flex gap-6 pointer-events-auto mt-4">
                  <button className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/20 text-white font-space uppercase tracking-widest hover:bg-white/10 hover:border-accent hover:text-accent hover:box-glow transition-all duration-300">
                    Explore Universe
                  </button>
                  <button className="px-8 py-3 bg-accent text-background border border-accent font-space font-bold uppercase tracking-widest hover:bg-transparent hover:text-accent hover:box-glow transition-all duration-300">
                    Register
                  </button>
                </div>
              </div>
            </section>

            {/* SECTION 2: PORTAL */}
            <section id="portal" className="relative h-screen w-full flex items-center justify-center border-t border-white/5 bg-background">
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><PortalScene /></Suspense></ErrorBoundary>
              </View>
              <div className="relative z-10 text-center pointer-events-none">
                <h2 className="text-5xl md:text-7xl font-orbitron text-transparent bg-clip-text bg-gradient-to-b from-purple to-purple/50 text-glow-purple mb-4">
                  THE DIGITAL GATEWAY
                </h2>
                <p className="text-gray-400 font-space tracking-widest uppercase">Enter the next dimension of technology</p>
              </div>
            </section>

            {/* SECTION 3: EVENT UNIVERSE */}
            <section id="events" className="relative h-screen w-full flex flex-col items-center justify-center border-t border-white/5 bg-gradient-to-b from-background to-[#050B14]">
              <div className="relative z-10 text-center mt-20 mb-10 pointer-events-none">
                <h2 className="text-5xl font-orbitron text-white text-glow mb-2">EVENT UNIVERSE</h2>
                <p className="text-accent font-space tracking-widest">Explore Domains</p>
              </div>
              <View className="relative z-0 h-[70vh] w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><PlanetSystem /></Suspense></ErrorBoundary>
              </View>
            </section>

            {/* SECTION 4: TIMELINE */}
            <section id="timeline" className="relative h-screen w-full flex items-center justify-center border-t border-white/5 bg-[#050B14]">
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><Timeline /></Suspense></ErrorBoundary>
              </View>
              <div className="absolute top-20 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
                <h2 className="text-5xl font-orbitron text-white text-glow mb-2">EVOLUTION</h2>
              </div>
            </section>

            {/* SECTION 5: 3D ROBOT */}
            <section id="robot" className="relative h-screen w-full flex items-center justify-between px-6 md:px-24 border-t border-white/5 bg-gradient-to-b from-[#050B14] to-background">
              <div className="relative z-10 w-full md:w-1/2 pointer-events-none">
                <h2 className="text-5xl font-orbitron text-accent text-glow mb-6">SENTIENT<br/>SYSTEMS</h2>
                <p className="text-gray-400 font-space text-lg leading-relaxed mb-8 max-w-md">
                  Interact with our advanced AI constructs. Witness the convergence of machine learning, neural networks, and robotics in real-time.
                </p>
                <button className="pointer-events-auto px-6 py-2 border border-accent text-accent font-space hover:bg-accent hover:text-background transition-all box-glow">
                  INITIALIZE PROTOCOL
                </button>
              </div>
              <View className="relative z-0 h-full w-full md:w-1/2 pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><RobotScene /></Suspense></ErrorBoundary>
              </View>
            </section>

            {/* SECTION 6: TECH LAB */}
            <section id="techlab" className="relative h-screen w-full flex flex-col items-center justify-center border-t border-white/5 bg-background">
              <div className="absolute top-20 z-10 text-center pointer-events-none">
                <h2 className="text-5xl font-orbitron text-white text-glow mb-2">TECH LAB</h2>
                <p className="text-gray-400 font-space tracking-widest uppercase">Interact with nodes</p>
              </div>
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><TechLab /></Suspense></ErrorBoundary>
              </View>
            </section>

            {/* SECTION 7: STATS */}
            <section id="stats" className="relative border-t border-white/5 bg-background overflow-hidden">
               <Stats />
            </section>

            {/* SECTION 8: SPEAKERS */}
            <section className="relative border-t border-white/5 bg-[#02050A]">
              <Speakers />
            </section>

            {/* SECTION 9: GALLERY */}
            <section id="gallery" className="relative h-screen w-full flex flex-col items-center justify-center border-t border-white/5 bg-background">
              <div className="absolute top-20 z-10 text-center pointer-events-none">
                <h2 className="text-5xl font-orbitron text-white text-glow-pink mb-2">MEMORIES</h2>
                <p className="text-pink font-space tracking-widest uppercase">Drag to rotate</p>
              </div>
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><GalleryScene /></Suspense></ErrorBoundary>
              </View>
            </section>

            {/* SECTION 10: CTA */}
            <section id="cta" className="relative h-screen w-full flex flex-col items-center justify-center border-t border-white/5 bg-black">
              <View className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
                <ErrorBoundary><Suspense fallback={null}><GalaxyScene /></Suspense></ErrorBoundary>
              </View>
              <div className="relative z-10 text-center pointer-events-none bg-black/30 p-12 backdrop-blur-sm rounded-3xl border border-white/10">
                <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
                  Join Asia's Largest<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple text-glow">Technology Festival</span>
                </h2>
                <button className="pointer-events-auto px-10 py-4 bg-accent text-background font-orbitron font-bold text-xl uppercase tracking-widest hover:box-glow transition-all duration-300 transform hover:scale-105">
                  REGISTER NOW
                </button>
              </div>
            </section>
            
          </main>
          
          <Footer />
        </ReactLenis>
      )}
    </>
  );
}

export default App;
