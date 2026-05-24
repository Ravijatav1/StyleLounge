import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPath: string;
  setPath: (path: string) => void;
}

export default function Navbar({ currentPath, setPath }: NavbarProps) {
  const [navBackground, setNavBackground] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setNavBackground(true);
      } else {
        setNavBackground(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Academy', path: '/academy' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    setPath(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="main-navigation"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          navBackground
            ? 'bg-bg-dark/95 backdrop-blur-md py-3 border-b border-gold/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Brand Side */}
          <div
            id="brand-logo"
            className="flex flex-col cursor-pointer group"
            onClick={() => handleNavClick('/')}
          >
            <span className="font-display text-2xl md:text-3xl tracking-wide font-semibold text-fg-light group-hover:text-gold transition-colors duration-300">
              Style Lounge
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.3em] font-fashion font-light uppercase text-gold">
              Salon & Academy
            </span>
            <div className="w-0 group-hover:w-full h-[1px] bg-gold transition-all duration-300 transform mt-0.5"></div>
          </div>

          {/* Desktop Navigation Links */}
          <div id="desktop-links" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase()}`}
                  onClick={() => handleNavClick(link.path)}
                  className={`relative font-fashion text-sm uppercase tracking-widest transition-all duration-300 pb-1 cursor-pointer ${
                    isActive ? 'text-gold' : 'text-fg-light/80 hover:text-gold'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Call-to-actions / Booking */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              id="header-phone-cta"
              href="tel:9660871660"
              className="font-sans text-xs tracking-wider text-fg-light/70 hover:text-gold flex items-center gap-1.5 transition-colors"
            >
              <Phone size={14} className="text-gold" />
              <span>9660871660</span>
            </a>
            
            <button
              id="header-book-cta"
              onClick={() => handleNavClick('/book')}
              className="bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold px-6 py-2.5 rounded-full border border-gold hover:border-gold-hover transition-all duration-300 hover:-translate-y-0.5"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Right Icons */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              id="mobile-phone-shortcut"
              onClick={() => window.open('tel:9660871660')}
              className="text-fg-light hover:text-gold transition-colors p-1"
              aria-label="Call salon shortcut"
            >
              <Phone size={20} />
            </button>
            <button
              id="mobile-book-shortcut"
              onClick={() => handleNavClick('/book')}
              className="text-gold hover:text-gold-hover transition-colors p-1"
              aria-label="Book page shortcut"
            >
              <Calendar size={20} />
            </button>
            <button
              id="mobile-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-fg-light hover:text-gold transition-colors p-1 m-[-4px]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Desktop Under-logo Thin Gold Rule (When transparent) */}
        {!navBackground && (
          <div className="max-w-7xl mx-auto px-6 mt-3">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/25 to-transparent"></div>
          </div>
        )}
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-bg-dark/98 backdrop-blur-xl flex flex-col justify-between pt-24 pb-12 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-6 text-center mt-6">
              {navLinks.map((link, idx) => {
                const isActive = currentPath === link.path;
                return (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleNavClick(link.path)}
                    className={`font-display text-3xl tracking-wide uppercase font-medium border-b border-gold/5 pb-3 ${
                      isActive ? 'text-gold' : 'text-fg-light/85'
                    }`}
                  >
                    {link.name}
                  </motion.button>
                );
              })}
              
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => handleNavClick('/book')}
                className="bg-gold hover:bg-gold-hover text-bg-dark font-sans text-sm uppercase tracking-widest font-semibold py-4 rounded-xl border border-gold hover:border-gold-hover transition-all duration-300 mt-4 active:scale-95"
              >
                Book Appointment
              </motion.button>
            </div>

            {/* Mobile Footer Area inside overlay */}
            <div className="flex flex-col items-center gap-3 text-center border-t border-gold/10 pt-6">
              <span className="text-xs font-fashion tracking-widest uppercase text-gold">Chunabhatti, Bhopal</span>
              <a href="tel:9660871660" className="text-sm font-sans text-fg-light/80 hover:text-gold transition-colors font-medium">
                Call Now: 9660871660
              </a>
              <span className="text-[10px] text-fg-light/40">Mon–Sun: 10:00 AM – 8:00 PM</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
