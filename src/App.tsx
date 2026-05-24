import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

// Modular Page imports
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Academy from './components/Academy';
import Contact from './components/Contact';
import BookNow from './components/BookNow';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import Footer from './components/Footer';

export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showMobileSticky, setShowMobileSticky] = useState(false);
  
  // Custom cursor position trackers
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Sync state with url hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      // Convert e.g. "#/about" or "#about" to "/about"
      let cleanPath = hash.replace('#', '') || '/';
      if (cleanPath !== '/' && !cleanPath.startsWith('/')) {
        cleanPath = '/' + cleanPath;
      }
      
      const validPaths = ['/', '/about', '/services', '/gallery', '/academy', '/contact', '/book', '/privacy', '/terms'];
      if (validPaths.includes(cleanPath)) {
        setCurrentPath(cleanPath);
      } else {
        setCurrentPath('/');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run once on startup

    // Check if device is desktop for the cursor dot
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('resize', checkDesktop);
    };
  }, []);

  // Watch Scroll parameters: Progress bar + Mobile sticky banner
  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll Progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((window.scrollY / docHeight) * 100);
      }

      // 2. Mobile Bottom sticky CTA threshold
      if (window.scrollY > 350) {
        setShowMobileSticky(true);
      } else {
        setShowMobileSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track cursor coordinates for desktop hover dot
  useEffect(() => {
    if (!isDesktop) return;

    const updateCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const isClickable = 
        el.tagName === 'BUTTON' || 
        el.tagName === 'A' || 
        el.closest('button') || 
        el.closest('a') || 
        el.classList.contains('cursor-pointer') || 
        el.getAttribute('onClick');
      setIsHoveringClickable(!!isClickable);
    };

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isDesktop]);

  const setPath = (newPath: string) => {
    // Hash router friendly
    window.location.hash = newPath === '/' ? '' : newPath;
    setCurrentPath(newPath);
  };

  const renderActivePage = () => {
    switch (currentPath) {
      case '/':
        return <Home setPath={setPath} />;
      case '/about':
        return <About setPath={setPath} />;
      case '/services':
        return <Services setPath={setPath} />;
      case '/gallery':
        return <Gallery setPath={setPath} />;
      case '/academy':
        return <Academy />;
      case '/contact':
        return <Contact />;
      case '/book':
        return <BookNow />;
      case '/privacy':
        return <Privacy setPath={setPath} />;
      case '/terms':
        return <Terms setPath={setPath} />;
      default:
        return <Home setPath={setPath} />;
    }
  };

  return (
    <div className="relative text-fg-light bg-bg-dark font-sans selection:bg-gold selection:text-bg-dark min-h-screen flex flex-col justify-between grain-overlay">
      
      {/* 1. Scroll Progress Bar (Gilded bar) */}
      <div 
        id="scroll-bar-indicator"
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-gold via-rose to-gold z-60 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 2. Custom desktop cursor following gold dot */}
      {isDesktop && (
        <div 
          id="custom-luxury-cursor"
          className={`cursor-dot ${isHoveringClickable ? 'cursor-dot-hover' : ''}`}
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`
          }}
        />
      )}

      {/* Sticky top-level luxury Navbar */}
      <Navbar currentPath={currentPath} setPath={setPath} />

      {/* Main viewport animated wrapper */}
      <main className="grow w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            id="page-content-holder"
            className="w-full"
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Beautiful Gilded footer */}
      <Footer setPath={setPath} />

      {/* MOBILE BOTTOM STICKY ACTION BAR */}
      <AnimatePresence>
        {showMobileSticky && (
          <motion.div
            id="mobile-action-sticky-panel"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-[#0d0d0d]/95 border-t border-gold/15 shadow-[0_-5px_25px_rgba(0,0,0,0.85)] max-w-full backdrop-blur-md flex items-center justify-around py-3.5 px-6 lg:hidden"
          >
            <a 
              href="tel:9660871660"
              className="flex flex-col items-center gap-1.5 text-center text-fg-light/80 hover:text-gold transition-colors shrink-0 font-medium"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0">
                <Phone size={18} />
              </div>
              <span className="text-[10px] uppercase font-fashion tracking-widest leading-none">Call Salon</span>
            </a>

            <a 
              href="https://wa.me/919660871660?text=Hi!+I+want+to+confirm+a+service+appointment+at+Style+Lounge."
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-1.5 text-center text-[#25D366] hover:text-[#20ba5a] transition-colors shrink-0 font-medium"
            >
              <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center border border-[#25D366]/20 shrink-0">
                <MessageSquare size={18} fill="currentColor" stroke="none" />
              </div>
              <span className="text-[10px] uppercase font-fashion tracking-widest leading-none">WhatsApp</span>
            </a>

            <button 
              onClick={() => {
                setPath('/book');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex flex-col items-center gap-1.5 text-center text-gold hover:text-gold-hover transition-colors shrink-0 font-medium cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/25 shrink-0">
                <Calendar size={18} />
              </div>
              <span className="text-[10px] uppercase font-fashion tracking-widest leading-none">Book Slot</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
