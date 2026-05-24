import { motion } from 'motion/react';
import { TEAM } from '../data';
import { Award, ShieldCheck, Heart, Star, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  setPath: (path: string) => void;
}

export default function About({ setPath }: AboutProps) {
  const achievements = [
    { title: 'Certified Stylists', desc: 'Siddharth Sen trained' },
    { title: 'Google Verified', desc: '5★ Rated Salon' },
    { title: 'Trusted Since', desc: 'Chunabhatti Landmark' },
    { title: '5000+ Clients', desc: 'Loyal Happy Patrons' }
  ];

  const interiorImages = [
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600'
  ];

  return (
    <div id="about-page" className="pt-24 bg-bg-dark">
      
      {/* 2.1 HERO BANNER */}
      <section 
        className="relative h-[300px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.75), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">Our Heritage</span>
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
            More Than a Salon — A Statement
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] font-sans text-fg-light/40 flex items-center justify-center gap-2">
            <span className="hover:text-gold cursor-pointer" onClick={() => setPath('/')}>Home</span> 
            <span>&gt;</span> 
            <span className="text-gold">About</span>
          </p>
        </div>
      </section>

      {/* 2.2 OUR STORY SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-video lg:aspect-[4/5] rounded-3xl overflow-hidden border border-gold/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
              alt="High-fashion stylist session" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent"></div>
          </motion.div>

          {/* Right story text Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-3">Our Inception</span>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-fg-light mb-6">Born in Bhopal. Built for Beauty.</h2>
            
            <div className="text-sm font-sans text-fg-light/75 leading-relaxed flex flex-col gap-5">
              <p>
                Established as the gold standard of professional hair, skin, and makeup care in Chunabhatti, Style Lounge Salon & Academy was founded with a singular, high-fashion vision: to bring Vogue-level design and international styling hygiene right to the heart of Bhopal.
              </p>
              <p>
                Founded by lead visionaries and senior certified directors, Style Lounge acts as both a premium salon and a prestigious teaching laboratory. We reject cookie-cutter haircuts in favor of tailored anatomical consultation, analyzing each client’s bone structures, skin temperatures, and lifestyles before applying a comb or a brush.
              </p>
              <p>
                From weddings at Arera Colony and Gulmohar to everyday transformations in Kolar and Chunabhatti, we welcome all genders, offering an unparalleled safe, luxurious sanctuary where you are not just a slot — you are our finest work of art.
              </p>
            </div>

            <div className="flex gap-8 mt-10 border-t border-gold/10 pt-8">
              <div>
                <span className="font-display text-4xl text-gold font-semibold">2019</span>
                <p className="text-[10px] tracking-widest uppercase font-fashion text-fg-light/40 mt-1">Founded in Bhopal</p>
              </div>
              <div className="w-[1px] bg-gold/10"></div>
              <div>
                <span className="font-display text-4xl text-gold font-semibold">5,000+</span>
                <p className="text-[10px] tracking-widest uppercase font-fashion text-fg-light/40 mt-1">Clients Styled</p>
              </div>
              <div className="w-[1px] bg-gold/10"></div>
              <div>
                <span className="font-display text-4xl text-gold font-semibold">100%</span>
                <p className="text-[10px] tracking-widest uppercase font-fashion text-fg-light/40 mt-1">Unisex Safety</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2.3 MISSION, VISION, & VALUES CARDS */}
      <section className="bg-surface py-24 px-6 border-y border-gold/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 - Mission */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-bg-dark border border-gold/15 p-10 rounded-2xl relative overflow-hidden group hover:border-gold transition-all duration-300"
            >
              <Award className="text-gold mb-6" size={28} />
              <h3 className="text-xl font-display text-fg-light font-medium mb-3 tracking-wide">Our Mission</h3>
              <p className="text-xs text-fg-light/40 uppercase font-fashion tracking-widest mb-4">World-Class Beauty</p>
              <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                To deliver world-class beauty and restoration services to every person, regardless of gender or budget, maintaining clinical grade sanitization and absolute sensory pleasure.
              </p>
            </motion.div>

            {/* Card 2 - Vision */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-bg-dark border border-gold/15 p-10 rounded-2xl relative overflow-hidden group hover:border-gold transition-all duration-300"
            >
              <ShieldCheck className="text-gold mb-6" size={28} />
              <h3 className="text-xl font-display text-fg-light font-medium mb-3 tracking-wide">Our Vision</h3>
              <p className="text-xs text-fg-light/40 uppercase font-fashion tracking-widest mb-4">Bhopal's Landmark</p>
              <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                To remain Bhopal's most trusted, luxurious, and aspirational beauty destination that bridges traditional Indian hospitality with Parisian hair fashion techniques.
              </p>
            </motion.div>

            {/* Card 3 - Values */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-bg-dark border border-gold/15 p-10 rounded-2xl relative overflow-hidden group hover:border-gold transition-all duration-300"
            >
              <Heart className="text-gold mb-6" size={28} />
              <h3 className="text-xl font-display text-fg-light font-medium mb-3 tracking-wide">Our Values</h3>
              <p className="text-xs text-fg-light/40 uppercase font-fashion tracking-widest mb-4">Precision, Care & Honor</p>
              <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                Quality. Hygiene. Confidence. Care. We treat styling not as a quick haircut transaction but as a respectful ritual that nourishes your confidence and daily self-respect.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2.4 TEAM SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Master Artisans</span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">The Artists Behind Your Look</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {TEAM.map((member, index) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Image Circle with design frame */}
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-gold/20 p-1 group-hover:border-gold transition-colors duration-500 mb-6">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <h4 className="text-xl font-display text-fg-light font-medium leading-tight">{member.name}</h4>
              <span className="text-xs text-gold uppercase tracking-widest font-fashion font-semibold mt-1 mb-2">
                {member.role}
              </span>
              
              <p className="text-[11px] font-sans text-fg-light/50 tracking-wider mb-2 uppercase">
                {member.experience}
              </p>
              <p className="text-xs font-sans text-fg-light/70 max-w-[240px] leading-relaxed">
                Spec: {member.specialization}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2.5 CERTIFICATIONS & ACHIEVEMENTS STRIP */}
      <section className="bg-[#14120F] border-y border-gold/15 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((ach, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-gold mb-2">
                <CheckCircle2 size={18} />
              </span>
              <span className="text-sm font-semibold tracking-widest uppercase font-fashion text-fg-light">
                {ach.title}
              </span>
              <span className="text-[10px] tracking-widest uppercase font-sans text-fg-light/45 mt-1">
                {ach.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2.6 SALON INTERIOR GALLERY ROW */}
      <section className="py-24 px-6 bg-bg-dark text-center">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Vibe & Aesthetics</span>
            <h2 className="text-2xl sm:text-4xl font-display font-medium text-fg-light mt-3">Take a Look Inside</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {interiorImages.map((img, index) => (
              <div 
                key={index}
                className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gold/10 group cursor-pointer"
              >
                <img 
                  src={img} 
                  alt={`Style Lounge Salon Interior Station ${index + 1}`} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gold/5 group-hover:bg-transparent transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
