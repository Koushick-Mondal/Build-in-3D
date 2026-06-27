import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Events', href: '#events' },
  { name: 'Timeline', href: '#timeline' },
  { name: 'Tech Lab', href: '#techlab' },
  { name: 'Stats', href: '#stats' },
  { name: 'Speakers', href: '#speakers' },
  { name: 'Gallery', href: '#gallery' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'py-4 glassmorphism border-b' : 'py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#home" className="text-2xl font-orbitron font-bold text-white text-glow-purple flex items-center gap-2">
            <span className="text-accent">TF</span> 3D
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-space text-sm font-medium">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white hover:text-glow transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Register Button */}
          <div className="hidden md:block">
            <button className="relative px-6 py-2 bg-transparent border border-accent text-accent font-space text-sm uppercase tracking-wider hover:bg-accent hover:text-background transition-all duration-300 box-glow rounded-none overflow-hidden group">
              <span className="relative z-10 font-bold">Register</span>
              <div className="absolute inset-0 h-full w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full z-0" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-40 bg-background/90 flex flex-col items-center justify-center pt-20"
          >
            <div className="flex flex-col items-center gap-8 font-orbitron text-xl">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white hover:text-accent transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
              <button className="mt-4 px-8 py-3 bg-accent text-background font-bold text-lg box-glow">
                REGISTER NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
