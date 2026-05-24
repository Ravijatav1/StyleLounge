import { Phone, MessageSquare, MapPin, Mail, Clock, Instagram, Facebook, Globe } from 'lucide-react';

interface FooterProps {
  setPath: (path: string) => void;
}

export default function Footer({ setPath }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (path: string) => {
    setPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getWhatsAppFloatingLink = () => {
    const text = encodeURIComponent("Hi Style Lounge! I am visiting your Luxury Editorial website and would like to coordinate a booking.");
    return `https://wa.me/919660871660?text=${text}`;
  };

  return (
    <footer id="main-footer" className="bg-[#090807] border-t border-gold/15 pt-20 pb-12 relative">
      
      {/* Decorative subtle ambient lights */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gold/[0.02] blur-[100px] pointer-events-none" />

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Block */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col cursor-pointer" onClick={() => handleNavClick('/')}>
            <span className="font-display text-2xl tracking-wide font-semibold text-fg-light">Style Lounge</span>
            <span className="text-[10px] tracking-[0.3em] font-fashion uppercase text-gold">Salon & Academy</span>
          </div>
          
          <p className="text-xs sm:text-sm font-sans text-fg-light/65 leading-relaxed">
            Bhopal's premium unisex salon & academy. Bringing elegant high-fashion cuts, organic skincare, and international beauty certifications to Chunabhatti.
          </p>

          <div className="flex items-center gap-3.5 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-fg-light/60 hover:text-gold transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-fg-light/60 hover:text-gold transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://google.com" target="_blank" rel="noreferrer" className="text-fg-light/60 hover:text-gold transition-colors">
              <Globe size={18} />
            </a>
          </div>
        </div>

        {/* Quick Pages Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-gold pb-1 border-b border-gold/10">
            Quick Navigation
          </h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans text-fg-light/75">
            <button onClick={() => handleNavClick('/')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Home Portfolio</button>
            <button onClick={() => handleNavClick('/about')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Our Story & Stylists</button>
            <button onClick={() => handleNavClick('/services')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Salon Service Menu</button>
            <button onClick={() => handleNavClick('/gallery')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Lookbook & Slideshow</button>
            <button onClick={() => handleNavClick('/academy')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Beauty Academy Programs</button>
            <button onClick={() => handleNavClick('/book')} className="text-left hover:text-gold transition-colors cursor-pointer w-fit font-medium text-gold">Book AppointmentSlot</button>
          </div>
        </div>

        {/* Services shortcut Grid */}
        <div className="flex flex-col gap-4">
          <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-gold pb-1 border-b border-gold/10">
            Expert Offerings
          </h4>
          <div className="flex flex-col gap-2.5 text-sm font-sans text-fg-light/75">
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'hair'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Haircuts & Balayages</button>
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'skin'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Organic Gold Facials</button>
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'makeup'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Royal Bridal Airbrush</button>
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'nails'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Nails Extensions Sculpting</button>
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'extensions'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Remy Natural Volume hair</button>
            <button onClick={() => { localStorage.setItem('selectedCategoryFilter', 'replacement'); handleNavClick('/services'); }} className="text-left hover:text-gold transition-colors cursor-pointer w-fit">Non-Surgical Hair Patches</button>
          </div>
        </div>

        {/* Address and contacts block */}
        <div className="flex flex-col gap-4">
          <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-gold pb-1 border-b border-gold/10">
            Address Coordinates
          </h4>
          <div className="flex flex-col gap-4 text-xs sm:text-sm font-sans text-fg-light/75">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
              <span className="leading-snug">
                Style Lounge Salon & Academy,<br />
                In front of Manoria Hospital,<br />
                Chunabhatti, Bhopal, MP - India
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <a href="tel:9660871660" className="hover:text-gold transition-colors font-semibold">
                +91 96608 71660
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={16} className="text-gold shrink-0 mt-0.5" />
              <span>
                Mon — Sun: 10:00 AM — 08:00 PM <br />
                (Daily Unisex Service)
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Under-footer lines */}
      <div className="max-w-7xl mx-auto px-6 border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-fg-light/40">
        <p>© {currentYear} Style Lounge Salon & Academy. All Rights Reserved.</p>
        
        <div className="flex items-center gap-6">
          <button onClick={() => handleNavClick('/privacy')} className="hover:text-gold cursor-pointer transition-colors">Privacy Information</button>
          <button onClick={() => handleNavClick('/terms')} className="hover:text-gold cursor-pointer transition-colors">Terms of Operations</button>
        </div>
      </div>

      {/* WHATSAPP FLOATING BUTTON (Pulses subtly, bottom right, always visible) */}
      <a
        id="whatsapp-floating-trigger"
        href={getWhatsAppFloatingLink()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none"
        aria-label="Direct Style Lounge WhatsApp concierge link"
      >
        {/* Pulsing glow surround effect */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:opacity-45"></div>
        <MessageSquare size={28} fill="currentColor" stroke="none" className="z-10 text-white relative" />
      </a>
      
    </footer>
  );
}
