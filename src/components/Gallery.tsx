import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS, BEFORE_AFTER_PAIRS } from '../data';
import { 
  X, ChevronLeft, ChevronRight, Eye, Phone, MessageSquare, ArrowRight 
} from 'lucide-react';

interface GalleryProps {
  setPath: (path: string) => void;
}

export default function Gallery({ setPath }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { label: 'All Portfolio', key: 'all' },
    { label: 'Hair Cuts & Color', key: 'hair' },
    { label: 'Bridal Makeup', key: 'makeup' },
    { label: 'Botox & Skincare', key: 'skin' },
    { label: 'Couture Nails', key: 'nails' },
    { label: 'Remy Extensions', key: 'extensions' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div id="gallery-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* 4.1 HERO BANNER */}
      <section 
        className="relative h-[300px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.75), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">The Canvas of Style Lounge</span>
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
            Our Work Speaks
          </h1>
          <p className="text-sm font-fashion text-fg-light/60 tracking-wider">
            Curated high-fashion lookbook & transformations designed in our Bhopal salons
          </p>
        </div>
      </section>

      {/* 4.3 BEFORE & AFTER IMAGE COMPARISON SLIDER */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-gold/10">
        <div className="text-center mb-16">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Interactive Transformations</span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">Before & After Slider</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
          <p className="text-sm text-fg-light/50 font-sans mt-4 max-w-md mx-auto">
            Drag the middle gold handle left and right on each block to inspect the meticulous transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BEFORE_AFTER_PAIRS.map((pair) => (
            <div key={pair.id} className="flex flex-col">
              <BeforeAfterSlider 
                beforeImage={pair.beforeImage} 
                afterImage={pair.afterImage} 
                title={pair.title} 
                category={pair.category} 
              />
              <div className="mt-4">
                <span className="text-gold uppercase tracking-widest font-fashion text-xs font-semibold">{pair.category}</span>
                <h4 className="font-display text-lg text-fg-light leading-snug mt-1">{pair.title}</h4>
                <p className="text-[11px] text-fg-light/40 font-sans uppercase mt-0.5">Style Lounge Salon, Chunabhatti, Bhopal</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4.1 FILTER CATEGORIES BAR */}
      <section className="py-12 bg-surface/40 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="mb-8 text-center">
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase block">Explore Portfolio</span>
            <h2 className="text-2xl sm:text-4xl font-display font-medium text-fg-light mt-2">Glamour Portfolios</h2>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3">
            {categories.map((tab) => {
              const isActive = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-5 py-2.5 rounded-full font-fashion text-xs uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-gold text-bg-dark border-gold font-semibold shadow-[0_4px_15px_rgba(201,168,76,0.15)]'
                      : 'bg-bg-dark text-fg-light/85 border-gold/15 hover:border-gold/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4.2 MASONRY / LIGHTBOX GALLERY */}
      <section className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(index)}
                className="relative aspect-square overflow-hidden rounded-xl border border-gold/10 group cursor-pointer"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay visual triggers */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/20 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-6 select-none">
                  {/* Circular EYE icon indicator */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gold/80 flex items-center justify-center text-bg-dark">
                    <Eye size={16} />
                  </div>

                  <span className="text-[10px] uppercase font-fashion tracking-widest text-gold mb-1">
                    {item.category} · Style Lounge
                  </span>
                  
                  <h4 className="text-lg font-display text-fg-light leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-fg-light/60 font-sans mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 4.4 CTA BAR */}
      <section className="py-20 px-6 bg-surface border-y border-gold/15 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-4 block">Claim Your Look</span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-fg-light mb-6">
            Book Your Transformation Today
          </h2>
          <p className="text-sm font-sans text-fg-light/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Ready to experience the signature Style Lounge touch? Schedule a slot with lead specialist Siddharth Sen or head artist Aishwarya Roy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setPath('/book');
                window.scrollTo({ top: 0 });
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-all duration-300 shadow-[0_4px_15px_rgba(201,168,76,0.2)]"
            >
              Book Slot
            </button>
            
            <a
              href="https://wa.me/919660871660?text=Hi%2C+I+saw+your+before+after+gallery+and+would+like+to+schedule+a+transformation"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 bg-transparent hover:bg-gold/5 text-gold border border-gold/20 hover:border-gold rounded-full flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-widest transition-all"
            >
              <MessageSquare size={14} />
              <span>WhatsApp Transformation Slot</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-bg-dark/95 backdrop-blur-xl flex flex-col justify-between p-6 select-none"
          >
            {/* Header controls */}
            <div className="flex justify-end p-2">
              <button 
                onClick={closeLightbox}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 text-fg-light flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={22} />
              </button>
            </div>

            {/* Central Slide aspect */}
            <div className="flex items-center justify-between w-full max-w-5xl mx-auto h-full px-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-gold/15 bg-bg-dark/50 hover:bg-gold hover:text-bg-dark transition-colors shrink-0 flex items-center justify-center text-fg-light cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="relative max-h-[70vh] max-w-[80vw] mx-6 rounded-xl overflow-hidden border border-gold/10">
                <img 
                  src={filteredItems[lightboxIndex].imageUrl} 
                  alt={filteredItems[lightboxIndex].title} 
                  className="max-h-[70vh] object-contain"
                />
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-gold/15 bg-bg-dark/50 hover:bg-gold hover:text-bg-dark transition-colors shrink-0 flex items-center justify-center text-fg-light cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom Captions */}
            <div className="text-center p-6 border-t border-gold/5 bg-bg-dark/50 backdrop-blur-sm">
              <span className="text-gold font-fashion text-xs tracking-[0.2em] uppercase">
                {filteredItems[lightboxIndex].category} · Style Lounge, Bhopal
              </span>
              <h3 className="text-xl font-display text-fg-light mt-1.5 leading-snug">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-fg-light/40 font-sans mt-0.5">
                {filteredItems[lightboxIndex].subtitle}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// BEFORE AFTER COMPARISON DRAGGABLE COMPONENT
interface SliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
  category: string;
}

function BeforeAfterSlider({ beforeImage, afterImage, title }: SliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left click is held
      handleDrag(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleDrag(e.touches[0].clientX);
    }
  };

  const handleContainerClick = (e: React.MouseEvent) => {
    handleDrag(e.clientX);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleContainerClick}
      className="relative aspect-video rounded-xl border border-gold/15 overflow-hidden cursor-ew-resize select-none before-after-container"
    >
      {/* After image - Background state */}
      <img 
        src={afterImage} 
        alt={`After: ${title}`} 
        className="absolute inset-0 w-full h-full object-cover"
        draggable="false"
      />
      <span className="absolute bottom-4 right-4 bg-gold/90 text-bg-dark text-[10px] uppercase font-semibold font-fashion px-2.5 py-1 rounded shadow-md z-10">
        AFTER
      </span>

      {/* Before image - Overlayed clipping container */}
      <div 
        className="absolute inset-y-0 left-0 overflow-hidden" 
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={beforeImage} 
          alt={`Before: ${title}`} 
          className="absolute inset-y-0 left-0 w-full h-full object-cover"
          style={{ width: containerRef.current?.getBoundingClientRect().width || '100vw', maxWidth: 'none' }}
          draggable="false"
        />
        <span className="absolute bottom-4 left-4 bg-bg-dark/90 text-fg-light text-[10px] uppercase font-semibold font-fashion px-2.5 py-1 rounded border border-gold/10 z-10">
          BEFORE
        </span>
      </div>

      {/* Sliding separator rule */}
      <div 
        className="absolute inset-y-0 w-0.5 bg-gold flex items-center justify-center" 
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Middle gold knob */}
        <div className="absolute w-8 h-8 rounded-full bg-gold border border-bg-dark text-bg-dark flex flex-col items-center justify-center shadow-lg pointer-events-none text-[8px] font-bold font-mono">
          <span>↔</span>
        </div>
      </div>
    </div>
  );
}
