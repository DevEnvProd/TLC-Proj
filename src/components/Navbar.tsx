import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { SERVICES } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif tracking-widest text-rich-black">
          THE LUXE CONCIERGE
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-10">
          <div className="relative group">
            <button
              onMouseEnter={() => setServicesOpen(true)}
              className="flex items-center space-x-1 text-sm uppercase tracking-widest hover:text-gold transition-colors"
            >
              <span>Services</span>
              <ChevronDown size={14} />
            </button>
            
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseLeave={() => setServicesOpen(false)}
                  className="absolute top-full left-0 mt-4 w-64 bg-white shadow-xl border border-primary p-4 grid gap-4"
                >
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={service.path}
                      className="text-sm hover:text-gold transition-colors"
                    >
                      {service.title}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/membership" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
            Membership
          </Link>
          <Link to="/partners" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
            Partners
          </Link>
          <Link to="/about" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
            About
          </Link>
          <Link
            to="/contact"
            className="px-6 py-2 bg-charcoal text-white text-xs uppercase tracking-widest hover:bg-gold transition-all duration-300"
          >
            Inquire
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-rich-black" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-primary overflow-hidden"
          >
            <div className="px-6 py-10 flex flex-col space-y-6">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-widest text-gray-400">Services</p>
                {SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    to={service.path}
                    className="block text-lg font-serif hover:text-gold"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              <Link to="/membership" className="text-lg font-serif hover:text-gold">
                Membership
              </Link>
              <Link to="/partners" className="text-lg font-serif hover:text-gold">
                Partners
              </Link>
              <Link to="/about" className="text-lg font-serif hover:text-gold">
                About
              </Link>
              <Link
                to="/contact"
                className="w-full py-4 bg-charcoal text-white text-center uppercase tracking-widest hover:bg-gold transition-colors"
              >
                Inquire Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
