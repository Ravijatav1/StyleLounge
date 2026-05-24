import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { 
  Scissors, Sparkles, Smile, Hand, Layers, Crown, 
  HelpCircle, Check, Phone, MessageSquare, ArrowRight 
} from 'lucide-react';

interface ServicesProps {
  setPath: (path: string) => void;
}

export default function Services({ setPath }: ServicesProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  useEffect(() => {
    // Check if redirect filter exists from Home's "Learn More"
    const redirectCat = localStorage.getItem('selectedCategoryFilter');
    if (redirectCat) {
      setSelectedFilter(redirectCat);
      localStorage.removeItem('selectedCategoryFilter');
    }
  }, []);

  const filterTabs = [
    { label: 'All Services', key: 'all' },
    { label: 'Hair Studio', key: 'hair' },
    { label: 'Skin Care', key: 'skin' },
    { label: 'Makeup Artistry', key: 'makeup' },
    { label: 'Nails Lounge', key: 'nails' },
    { label: 'Hair Extensions', key: 'extensions' },
    { label: 'Hair Replacement', key: 'replacement' }
  ];

  const categoryIcons: Record<string, any> = {
    hair: Scissors,
    skin: Sparkles,
    makeup: Smile,
    nails: Hand,
    extensions: Layers,
    replacement: Crown,
  };

  const filteredServices = selectedFilter === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedFilter);

  const handleBookingRedirect = (service: Service) => {
    localStorage.setItem('selectedBookingService', JSON.stringify({
      id: service.id,
      name: service.name
    }));
    setPath('/book');
    window.scrollTo({ top: 0 });
  };

  return (
    <div id="services-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* 3.1 HERO BANNER */}
      <section 
        className="relative h-[300px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.75), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">Menu & Experiences</span>
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
            Explore Our Services
          </h1>
          <p className="text-sm font-fashion text-fg-light/60 tracking-wider">
            Premium beauty treatments tailored specifically for your anatomy and confidence
          </p>
        </div>
      </section>

      {/* 3.2 SERVICES FILTER BAR */}
      <section className="py-12 bg-surface/40 border-b border-gold/10 px-6 sticky top-[68px] z-20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-3">
          {filterTabs.map((tab) => {
            const isActive = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedFilter(tab.key)}
                className={`px-5 py-2.5 rounded-full font-fashion text-xs uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'bg-gold text-bg-dark border-gold font-semibold shadow-[0_4px_15px_rgba(201,168,76,0.2)]'
                    : 'bg-bg-dark/65 text-fg-light/85 border-gold/15 hover:border-gold/50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3.3 SERVICE CARDS GRID */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const IconComp = categoryIcons[service.category] || HelpCircle;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-surface border border-gold/10 rounded-2xl p-8 flex flex-col justify-between hover:border-gold/40 transition-all duration-300 group shadow-lg"
                >
                  <div>
                    {/* Header: Icon + Category tag */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-bg-dark transition-all duration-300">
                        <IconComp size={18} />
                      </div>
                      <span className="text-[10px] uppercase font-fashion tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full">
                        {service.category}
                      </span>
                    </div>

                    {/* Body */}
                    <h3 className="text-xl font-display font-medium text-fg-light group-hover:text-gold transition-colors mb-3 leading-snug">
                      {service.name}
                    </h3>
                    
                    <p className="text-sm font-sans text-fg-light/70 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Specific benefits list */}
                    {service.benefits && (
                      <div className="flex flex-col gap-2.5 mb-8">
                        {service.benefits.map((b, i) => (
                          <div key={i} className="flex gap-2 items-center text-xs text-fg-light/50 font-sans">
                            <Check size={12} className="text-gold" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer CTA */}
                  <div className="flex items-center justify-between mt-auto border-t border-gold/5 pt-6">
                    <div>
                      <span className="text-[10px] tracking-widest uppercase font-fashion text-fg-light/40 block">Estimated Price</span>
                      <span className="text-sm font-sans text-gold font-semibold">{service.price || 'By Consultation'}</span>
                    </div>

                    <button
                      onClick={() => handleBookingRedirect(service)}
                      className="px-5 py-2 bg-transparent hover:bg-gold text-gold hover:text-bg-dark border border-gold/30 hover:border-gold rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 active:scale-95"
                    >
                      Book Now
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* 3.4 SPECIALTY SERVICES HIGHLIGHT BANNER */}
      <section className="py-20 px-6 bg-gradient-to-r from-surface-light via-surface to-surface-light border-y border-gold/15 relative overflow-hidden text-center mb-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.1),transparent_70%)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-4 block">✦ Center of Hair Restoration ✦</span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-fg-light mb-6">
            Hair Extension & Hair Replacement Specialists
          </h2>
          <p className="text-sm font-sans text-fg-light/75 max-w-2xl mx-auto leading-relaxed mb-10">
            Style Lounge Salon is Bhopal's leading expert in clinical precision non-surgical patches and hair volume extensions. We restore hair density and design bespoke integrations with 100% natural Remy human hair.
          </p>
          <div>
            <button
              onClick={() => {
                localStorage.setItem('selectedBookingService', JSON.stringify({
                  id: 'consultation',
                  name: 'Specialist Hair Extension / Replacement Consultation'
                }));
                setPath('/book');
                window.scrollTo({ top: 0 });
              }}
              className="px-7 py-3 bg-gold hover:bg-gold-hover text-bg-dark text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-all duration-300 shadow-[0_5px_15px_rgba(201,168,76,0.25)] transform hover:-translate-y-0.5"
            >
              Book Consultation Now
            </button>
          </div>
        </div>
      </section>

      {/* 3.5 PRICING NOTE */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center border-t border-gold/10">
        <h4 className="font-display text-xl text-fg-light mb-4">A Gentle Note on Pricing</h4>
        <p className="text-sm font-sans text-fg-light/65 leading-relaxed mb-8">
          Please note that prices are starting parameters. Actual service cost depends on hair length, specific formulations chosen, and structural complexity. We invite you to contact us below for an exact customized quote or direct support on WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:9660871660"
            className="w-full sm:w-auto px-6 py-3 bg-surface hover:bg-surface-light text-fg-light border border-gold/15 hover:border-gold rounded-full flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-widest transition-colors"
          >
            <Phone size={14} className="text-gold" />
            <span>Call: 9660871660</span>
          </a>

          <a
            href="https://wa.me/919660871660?text=Hi%2C+I+would+like+to+discuss+service+pricing+at+Style+Lounge"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 py-3 bg-transparent hover:bg-gold/5 text-gold border border-gold/30 hover:border-gold rounded-full flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-widest transition-all"
          >
            <MessageSquare size={14} className="text-gold" />
            <span>WhatsApp Support</span>
          </a>
        </div>
      </section>

    </div>
  );
}
