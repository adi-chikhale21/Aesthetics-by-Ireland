import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const LOGO_URL = "https://scontent.fbom12-1.fna.fbcdn.net/v/t39.30808-6/496002062_1277462564381327_3706531097407885468_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=yFIKGCGNZS8Q7kNvwE37bqY&_nc_oc=AdpkOK87rAttKIJBgjUkWiJYlGfNC_B8ciuNP6EhjfRzF2CRdYGOcsAfrPRO3shnNqc&_nc_zt=23&_nc_ht=scontent.fbom12-1.fna&_nc_gid=4p-hKlVAWjgdDKySvRAZ1Q&_nc_ss=7a32e&oh=00_Afxj4LQBxk84W9JFyD2V3u7YXNhIA5iBoTxilLuu_gxWnw&oe=69CEDC34";

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Book Now', path: '/book', highlight: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
  }, [location]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-6 py-3 md:py-4",
        scrolled ? "bg-brand-cream/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src={LOGO_URL} 
            alt="Aesthetics by Ireland" 
            className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border border-sage-200"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-xl tracking-widest uppercase hidden sm:block">
            Aesthetics by Ireland
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm uppercase tracking-widest transition-colors hover:text-sage-500",
                location.pathname === link.path ? "text-sage-900 font-semibold" : "text-sage-600",
                link.highlight && "bg-sage-900 text-white px-6 py-2 rounded-full hover:bg-sage-800 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-sage-900 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-cream border-t border-sage-100 p-6 flex flex-col gap-6 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-lg uppercase tracking-widest text-center py-2",
                  location.pathname === link.path ? "text-sage-900 font-bold" : "text-sage-600",
                  link.highlight && "bg-sage-900 text-white py-4 rounded-xl"
                )}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
