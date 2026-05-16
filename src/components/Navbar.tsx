import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Réalisations', path: '/realisations' },
    { name: 'À propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="nav-pill sticky top-0 sm:relative z-50">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-white">
            Procleans & Services
          </span>
        </Link>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-[28px]">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-[12px] transition-opacity hover:opacity-100 ${
              isActive(link.path) ? 'opacity-100 font-bold' : 'opacity-70'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="hidden md:block">
        <Link 
          to="/devis" 
          className="bg-brand-primary text-white px-[22px] py-[12px] rounded-pill text-[12px] font-medium hover:bg-brand-primary-dark transition-all"
        >
          Demander un devis
        </Link>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-white p-1"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-[70px] left-0 right-0 bg-brand-secondary rounded-[24px] p-6 shadow-xl md:hidden flex flex-col gap-4 border border-white/10"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm py-2 px-4 rounded-xl ${
                  isActive(link.path) ? 'bg-white/10 text-white font-bold' : 'text-white/70'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/devis" 
              className="bg-brand-primary text-white p-4 rounded-xl text-center font-bold mt-2"
              onClick={() => setIsOpen(false)}
            >
              Demander un devis
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
