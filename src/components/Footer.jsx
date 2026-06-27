import { FaGithub, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/10 glassmorphism z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple/10 via-background to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-orbitron font-bold text-glow mb-4">TECHFEST<span className="text-accent">3D</span></h2>
            <p className="text-gray-400 font-space mb-6 max-w-md">
              Asia's largest science and technology festival. Experience the future through our immersive digital universe.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:box-glow transition-all">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:box-glow transition-all">
                <FaGithub size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:box-glow transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:box-glow transition-all">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-orbitron font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 font-space text-gray-400">
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#events" className="hover:text-accent transition-colors">Events</a></li>
              <li><a href="#workshops" className="hover:text-accent transition-colors">Workshops</a></li>
              <li><a href="#competitions" className="hover:text-accent transition-colors">Competitions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-orbitron font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-gray-400 font-space text-sm mb-4">Subscribe for the latest updates.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-white/5 border border-white/10 px-4 py-2 font-space text-white focus:outline-none focus:border-accent flex-grow"
              />
              <button type="submit" className="bg-accent text-background px-4 py-2 font-bold font-space hover:box-glow transition-all">
                JOIN
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between font-space text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Techfest, IIT Bombay. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
