import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  Scissors, Sparkles, Smile, Crown, Hand, Layers, Check, 
  MapPin, Star, ChevronLeft, ChevronRight, ArrowRight, Clock, Phone, Map 
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, GALLERY_ITEMS } from '../data';

interface HomeProps {
  setPath: (path: string) => void;
}

export default function Home({ setPath }: HomeProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const featuredServices = [
    {
      title: 'Bridal Makeup',
      headline: 'Your most beautiful day, crafted by us',
      description: 'Step into forever with pristine confidence. Our Royal Indian Bridal designs are personalized to match your lehenga, lighting temperature, and persona, ensuring 24-hour photogenic elegance.',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=1000',
      action: 'bridal makeup'
    },
    {
      title: 'Hair Extensions & Replacement',
      headline: 'Confidence, restored',
      description: 'Say goodbye to thinning crowns or flat hairstyles. Our non-surgical hair replacement patches and 100% human hair extensions offer highly natural density and styling flexibility that matches your hair-swirl perfectly.',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1000',
      action: 'hair extensions'
    },
    {
      title: 'Skin & Nails',
      headline: 'Head to toe, you deserve the best',
      description: 'Indulge in botanical skincare facials that restore cellular glow paired with structured acrylic extensions that turn your nails into mini canvases of high-fashion hand-painted art.',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1000',
      action: 'nails'
    }
  ];

  const categoryIcons: Record<string, any> = {
    hair: Scissors,
    skin: Sparkles,
    makeup: Smile,
    nails: Hand,
    extensions: Layers,
    replacement: Crown,
  };

  const serviceCategories = [
    { cat: 'hair', title: 'Hair Solutions', desc: 'Precision haircuts, luxury balayage coloring, organic keratin and protein reconstructions that elevate native strength.' },
    { cat: 'skin', title: 'Aesthetic Skin', desc: 'Advanced hydrating peptide facials, micro-mist deep cleanups, and de-tan rituals curated for glowing skin health.' },
    { cat: 'makeup', title: 'Master Makeup', desc: 'Prestigious airbrush bridal makeovers, party styling, and editorial couture looks crafted for your unforgettable days.' },
    { cat: 'nails', title: 'Couture Nails', desc: 'Luxury pedicures, durable sculpted acrylic extensions, and exquisite chrome or hand-painted foil nail art.' },
    { cat: 'extensions', title: 'Premium Extensions', desc: '100% natural Remy human hair extensions that add instantaneous high-volume, bounce, and gorgeous customizable length.' },
    { cat: 'replacement', title: 'Hair Replacement', desc: 'Advanced non-surgical, painless hair patches and custom toppers meticulously blended to restore native head confidence.' }
  ];

  const handleServiceTabRedirect = (category: string) => {
    localStorage.setItem('selectedCategoryFilter', category);
    setPath('/services');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative w-full overflow-x-hidden">
      
      {/* 1.2 HERO SECTION */}
      <section 
        id="hero-viewport" 
        className="relative h-screen flex items-center justify-center p-6 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.5), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920")`
        }}
      >
        {/* Soft Golden Bokeh particles background simulation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden/ opacity-40">
          <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-gold/5 blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[30%] right-[15%] w-96 h-96 rounded-full bg-rose/5 blur-[150px] animate-pulse" style={{ animationDuration: '6s' }}></div>
        </div>

        <div className="relative text-center max-w-4xl z-10 px-4 mt-12 flex flex-col items-center">
          
          {/* Eyebrow Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 border border-gold/40 px-5 py-2 rounded-full bg-gold/5 backdrop-blur-md mb-6"
          >
            <span className="text-gold text-xs font-semibold tracking-[0.25em] p-0.5 uppercase">
              ✦ Bhopal's Premium Unisex Salon
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-medium text-fg-light mb-6 tracking-tight leading-[1.05]"
          >
            Where Beauty <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-rose to-gold font-serif italic text-4xl sm:text-6xl md:text-8xl">
              Meets Artistry
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-sm sm:text-lg tracking-[0.16em] font-fashion text-fg-light/80 uppercase max-w-2xl mb-8"
          >
            Hair · Skin · Makeup · Nails · Extensions · Replacement
          </motion.p>

          {/* Location Pill */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-1.5 bg-surface/80 border border-gold/15 py-1.5 px-4 rounded-full text-xs text-gold/90 font-sans tracking-wide mb-10"
          >
            <MapPin size={12} />
            <span>Chunabhatti, Bhopal (In front of Manoria Hospital)</span>
          </motion.div>

          {/* Two CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-btn-book"
              onClick={() => {
                setPath('/book');
                window.scrollTo({ top: 0 });
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Book Appointment
            </button>
            <button
              id="hero-btn-explore"
              onClick={() => {
                setPath('/services');
                window.scrollTo({ top: 0 });
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-transparent hover:bg-gold/5 text-fg-light font-sans text-xs uppercase tracking-widest font-semibold rounded-full border border-gold/30 hover:border-gold transition-all duration-300"
            >
              Explore Services
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none">
          <span className="text-[10px] tracking-[0.3em] font-light text-gold uppercase opacity-70">Scroll</span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-gold via-gold/40 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-fg-light animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* 1.3 TRUST BAR / SOCIAL PROOF STRIP */}
      <section id="trust-bar" className="bg-surface border-y border-gold/15 py-5 overflow-hidden w-full relative">
        <div id="marquee-scroller" className="flex whitespace-nowrap gap-12 w-full animate-[marquee_25s_linear_infinite]">
          {/* Marquee Elements */}
          {[1, 2].map((loop) => (
            <div key={loop} className="flex shrink-0 items-center justify-around gap-12 text-sm uppercase tracking-[0.2em] font-fashion text-gold/90 font-medium">
              <span className="flex items-center gap-2">
                <span className="flex text-gold">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</span>
                Google Rated Luxury Salon
              </span>
              <span className="text-fg-light/20">✦</span>
              <span>5000+ Happy Clients Served</span>
              <span className="text-fg-light/20">✦</span>
              <span>10+ Expert Trained Stylists</span>
              <span className="text-fg-light/20">✦</span>
              <span className="text-rose">Premium Unisex Care</span>
              <span className="text-fg-light/20">✦</span>
              <span>Hair Extension Specialists</span>
              <span className="text-fg-light/20">✦</span>
              <span>Certified Beauty Industry Academy</span>
              <span className="text-fg-light/20">✦</span>
            </div>
          ))}
        </div>
        
        {/* CSS for custom marquee scroll */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* 1.4 SERVICES HIGHLIGHT */}
      <section id="services-highlight" className="py-24 px-6 bg-bg-dark relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Tailored Excellence</span>
            <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">What We Do Best</h2>
            <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((item, index) => {
              const IconComp = categoryIcons[item.cat] || Scissors;
              return (
                <motion.div
                  key={item.cat}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="bg-surface hover:bg-surface-light border border-gold/10 p-8 rounded-2xl transition-all duration-300 relative group overflow-hidden"
                >
                  {/* Subtle background icon */}
                  <div className="absolute -right-6 -bottom-6 text-gold/5 group-hover:text-gold/10 transition-colors duration-300">
                    <IconComp size={100} />
                  </div>

                  {/* Icon Area */}
                  <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5 mb-6 group-hover:bg-gold group-hover:text-bg-dark transition-all duration-300">
                    <IconComp size={20} />
                  </div>

                  <h3 className="text-xl font-display font-medium text-fg-light mb-3 tracking-wide">{item.title}</h3>
                  <p className="text-sm font-sans text-fg-light/70 leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <button
                    onClick={() => handleServiceTabRedirect(item.cat)}
                    className="group/btn text-gold text-xs font-semibold tracking-widest uppercase flex items-center gap-1.5 transition-colors duration-300 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1.5 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1.5 "WHY CHOOSE US" SECTION */}
      <section id="why-choose-us" className="py-24 bg-surface border-y border-gold/10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Image aspect */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold/15 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-60 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Salon Interior Stations" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 z-20 flex flex-col">
                <span className="font-display text-2xl text-fg-light leading-none mb-1">State of the Art Ambiance</span>
                <span className="text-xs text-gold font-fashion tracking-widest uppercase">Chunabhatti, Bhopal</span>
              </div>
            </motion.div>

            {/* Right USP side */}
            <div className="flex flex-col justify-center">
              <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-3">Our Standards</span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mb-6">
                Crafted for You. Delivered with Passion.
              </h2>
              <p className="text-sm sm:text-base font-sans leading-relaxed text-fg-light/70 mb-10 max-w-lg">
                At Style Lounge, we look at beauty as a personal signature. Since our establishment in Bhopal, we have crafted custom experiences for all genders that restore hair health, rejuvenate skin layers, and celebrate unique aesthetics.
              </p>

              <div className="flex flex-col gap-5 mb-10">
                {[
                  { title: 'Unisex Salon — Everyone Welcome', detail: 'Tailored, dedicated services for both men and women designed by experts in our respective zones.' },
                  { title: 'Expert Certified Stylists', detail: 'Our salon experts hold international certifications and active styling roles for high-fashion projects.' },
                  { title: 'Premium Products Only', detail: 'We use premium, original, and clinical formulas certified to maintain total skin and scalp biocompatibility.' },
                  { title: 'Hygienic, Modern Environment', detail: 'Your trust is gold. Total sanitization after every slot, disposable tools, and spotless luxury bays.' }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5 text-gold">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <div>
                      <h4 className="text-base font-medium text-fg-light font-sans">{item.title}</h4>
                      <p className="text-xs text-fg-light/50 font-sans mt-0.5">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div>
                <button
                  onClick={() => {
                    setPath('/about');
                    window.scrollTo({ top: 0 });
                  }}
                  className="px-6 py-3 bg-gold hover:bg-gold-hover text-bg-dark text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-all duration-300"
                >
                  Meet Our Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.6 FEATURED SERVICES — FULL WIDTH VISUAL BLOCKS */}
      <section id="featured-visuals" className="bg-bg-dark border-b border-gold/10">
        {featuredServices.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={service.title} 
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} w-full min-h-[500px]`}
            >
              {/* Image side */}
              <div className="w-full lg:w-1/2 relative min-h-[350px] lg:min-h-auto">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-bg-dark/40" />
              </div>

              {/* Text side */}
              <div className="w-full lg:w-1/2 bg-surface p-12 lg:p-24 flex flex-col justify-center border-l lg:border-l-0 border-y lg:border-y-0 border-gold/10 h-full">
                <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2">Exquisite Signature</span>
                <span className="text-xs font-sans tracking-widest text-fg-light/40 uppercase mb-4">{service.title}</span>
                <h3 className="text-2xl sm:text-4xl font-display font-medium text-fg-light mb-6 tracking-wide">
                  "{service.headline}"
                </h3>
                <p className="text-sm font-sans text-fg-light/70 leading-relaxed mb-8 max-w-md">
                  {service.description}
                </p>
                <div>
                  <button
                    onClick={() => {
                      if (service.action === 'bridal makeup') {
                        handleServiceTabRedirect('makeup');
                      } else if (service.action === 'hair extensions') {
                        handleServiceTabRedirect('extensions');
                      } else {
                        handleServiceTabRedirect('nails');
                      }
                    }}
                    className="group/arr text-gold text-xs font-semibold tracking-widest uppercase flex items-center gap-1.5 transition-colors duration-300 pointer-events-auto"
                  >
                    <span>Request Details</span>
                    <ArrowRight size={14} className="group-hover/arr:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 1.7 TESTIMONIALS CAROUSEL */}
      <section id="testimonials" className="py-24 px-6 bg-surface/45 relative">
        <div className="max-w-4xl mx-auto text-center">
          
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Love from Clients</span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3 mb-16">What Our Clients Say</h2>

          <div className="relative min-h-[250px] flex items-center justify-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* Gold Stars */}
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" />
                  ))}
                </div>

                {/* Main Quote */}
                <p className="text-lg sm:text-2xl font-serif italic text-fg-light/95 leading-relaxed max-w-3xl mb-8">
                  "{TESTIMONIALS[activeTestimonial].quote}"
                </p>

                {/* Author Credentials */}
                <div className="flex flex-col items-center">
                  <span className="font-sans font-semibold text-fg-light text-base tracking-wide">
                    {TESTIMONIALS[activeTestimonial].name}
                  </span>
                  <p className="text-xs text-gold/80 font-fashion tracking-widest uppercase mt-1">
                    {TESTIMONIALS[activeTestimonial].location} · <span className="text-text/70">{TESTIMONIALS[activeTestimonial].serviceTaken}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav Dot Indicators */}
          <div className="flex justify-center items-center gap-3 mt-12">
            <button
              onClick={() => setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
              className="w-10 h-10 rounded-full border border-gold/15 flex items-center justify-center text-fg-light/60 hover:text-gold hover:border-gold transition-colors"
              aria-label="Previous quote"
            >
              <ChevronLeft size={16} />
            </button>
            
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeTestimonial ? 'w-6 bg-gold' : 'w-1.5 bg-gold/20'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full border border-gold/15 flex items-center justify-center text-fg-light/60 hover:text-gold hover:border-gold transition-colors"
              aria-label="Next quote"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 1.8 GALLERY TEASER */}
      <section id="gallery-teaser" className="py-24 px-6 bg-bg-dark border-t border-gold/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Visual Portfolios</span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">Our Work Speaks</h2>
            </div>
            <div>
              <button
                onClick={() => {
                  setPath('/gallery');
                  window.scrollTo({ top: 0 });
                }}
                className="group/full text-gold text-sm tracking-widest uppercase flex items-center gap-1.5 transition-colors duration-300 cursor-pointer"
              >
                <span>View Full Gallery</span>
                <ArrowRight size={16} className="group-hover/full:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.slice(0, 6).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative aspect-square overflow-hidden rounded-xl border border-gold/10 group cursor-pointer"
                onClick={() => {
                  setPath('/gallery');
                  window.scrollTo({ top: 0 });
                }}
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Floating Tag */}
                <span className="absolute top-4 left-4 bg-bg-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-widest text-gold font-fashion uppercase border border-gold/10 z-10">
                  {item.category}
                </span>

                {/* Elegant overlay detail on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-xs text-gold font-fashion tracking-widest uppercase mb-1">{item.subtitle}</span>
                  <h4 className="text-lg font-display text-fg-light leading-snug">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.9 ACADEMY CTA BANNER */}
      <section id="academy-cta" className="py-24 px-6 bg-gradient-to-b from-surface to-bg-dark border-y border-gold/10 relative overflow-hidden">
        {/* Abstract border lines */}
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-gold/15 to-transparent"></div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-3 block">Academy of Beauty Sciences</span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mb-6 tracking-wide">
            Dream of a Career in Beauty?
          </h2>
          <p className="text-sm sm:text-base font-sans text-fg-light/70 leading-relaxed max-w-2xl mx-auto mb-10">
            Join Style Lounge Academy in Chunabhatti, Bhopal. We offer highly recognized certified professional courses in Hair Styling, Bridal Makeup, Skincare Cosmetology, and Nail Extensions with hands-on client labs.
          </p>
          <div>
            <button
              onClick={() => {
                setPath('/academy');
                window.scrollTo({ top: 0 });
              }}
              className="px-8 py-3.5 bg-gold hover:bg-gold-hover text-bg-dark text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-all duration-300 shadow-[0_4px_20px_rgba(201,168,76,0.15)] transform hover:-translate-y-0.5"
            >
              Explore Academy Programs
            </button>
          </div>
        </div>
      </section>

      {/* 1.10 FIND US / MAP STRIP */}
      <section id="contact-strip" className="grid grid-cols-1 lg:grid-cols-2 w-full border-b border-gold/10">
        {/* Map side */}
        <div className="w-full h-[400px] lg:h-auto min-h-[350px] relative bg-neutral-900">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.1264855581566!2d77.41463877607739!3d23.202157779049405!2m3!1f0!2f0!3f0!3m2!1i1242!2i768!4f13.1!3m3!1m2!1s0x397c4334360e2069%3A0xe67db511c9ff5d66!2sStyle%20Lounge%20Salon!5e0!3m2!1sen!2sin!4v1716500000000!5m2!1sen!2sin" 
            className="absolute inset-0 w-full h-full border-0 grayscale invert opacity-75"
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Style Lounge Chunabhatti Bhopal Location Map"
          />
        </div>

        {/* Info side */}
        <div className="bg-surface p-12 lg:p-20 flex flex-col justify-center">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2">Salon Residency</span>
          <h2 className="text-3xl font-display font-medium text-fg-light mb-8">Location & Timings</h2>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <MapPin size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-fg-light font-semibold font-fashion mb-1">Our Address</h4>
                <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                  Style Lounge Salon & Academy,<br />
                  In front of Manoria Hospital, Chunabhatti,<br />
                  Bhopal, Madhya Pradesh - 462016
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-fg-light font-semibold font-fashion mb-1">Salon Hours</h4>
                <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                  Monday — Sunday: 10:00 AM — 08:00 PM (open every day)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <h4 className="text-sm tracking-widest uppercase text-fg-light font-semibold font-fashion mb-1">Direct Contacts</h4>
                <p className="text-sm font-sans text-fg-light/70 flex flex-col gap-1">
                  <a href="tel:9660871660" className="hover:text-gold transition-colors font-medium">Phone: +91 9660871660</a>
                  <a href="https://wa.me/919660871660" target="_blank" rel="noreferrer" className="text-gold font-medium hover:underline">WhatsApp Booking Support</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
