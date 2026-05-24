import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Phone, MessageSquare, Clock, Mail, 
  Send, Check, Instagram, Facebook, Globe 
} from 'lucide-react';
import { SERVICES } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    datePref: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      
      // Store locally
      const contacts = JSON.parse(localStorage.getItem('contactRequests') || '[]');
      contacts.push({
        ...formData,
        id: 'contact-' + Date.now(),
        dateSubmitted: new Date().toISOString()
      });
      localStorage.setItem('contactRequests', JSON.stringify(contacts));
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      datePref: '',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <div id="contact-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* 6.1 HERO BANNER */}
      <section 
        className="relative h-[300px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.75), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">Connect with our team</span>
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
            Get in Touch
          </h1>
          <p className="text-sm font-fashion text-fg-light/60 tracking-wider">
            We'd love to hear from you — bookings, queries, or custom luxury styling advice.
          </p>
        </div>
      </section>

      {/* 6.2 TWO-COLUMN LAYOUT */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-3">Salon Residency</span>
            <h2 className="text-3xl font-display font-medium text-fg-light mb-8">Let's Design Your Session</h2>
            <p className="text-sm font-sans text-fg-light/70 leading-relaxed max-w-md mb-12">
              Have specific questions regarding pre-wedding makeovers, natural extensions matches, or scalp care regimens? Style Lounge invites you to swing by our salon bay or reach us via telephone or WhatsApp. Our concierge is at your service.
            </p>

            <div className="flex flex-col gap-8">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shrink-0 mt-1">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-fg-light mb-1">Salon Address</h4>
                  <p className="text-sm font-sans text-fg-light/70 leading-relaxed">
                    Style Lounge Salon & Academy,<br />
                    In front of Manoria Hospital, Chunabhatti,<br />
                    Bhopal, Madhya Pradesh - 462016
                  </p>
                </div>
              </div>

              {/* Contacts */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shrink-0 mt-1">
                  <Phone size={16} />
                </div>
                <div>
                  <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-fg-light mb-1">Direct Calling</h4>
                  <a href="tel:9660871660" className="text-sm font-sans text-fg-light/75 hover:text-gold transition-colors font-medium">
                    +91 9660871660
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shrink-0 mt-1">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-fg-light mb-1">WhatsApp Chat Support</h4>
                  <a 
                    href="https://wa.me/919660871660" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-sm font-sans text-gold hover:underline font-medium"
                  >
                    +91 9660871660 (Open support chat)
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shrink-0 mt-1">
                  <Mail size={16} />
                </div>
                <div>
                  <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-fg-light mb-1">Email Coordinator</h4>
                  <a 
                    href="mailto:stylelounge_bhopal@gmail.com" 
                    className="text-sm font-sans text-fg-light/75 hover:text-gold transition-colors"
                  >
                    stylelounge_bhopal@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/15 flex items-center justify-center text-gold shrink-0 mt-1">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-fashion uppercase tracking-widest text-xs font-semibold text-fg-light mb-1">Operating Hours</h4>
                  <p className="text-sm font-sans text-fg-light/70">
                    Monday — Sunday: 10:00 AM — 08:00 PM <br />
                    (Closed on major national holidays only)
                  </p>
                </div>
              </div>
            </div>

            {/* 6.4 SOCIAL MEDIA LINKS */}
            <div className="mt-12 pt-8 border-t border-gold/10">
              <span className="text-[10px] tracking-widest text-fg-light/45 font-sans uppercase block mb-4">Follow the Editorial</span>
              <div className="flex items-center gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-12 h-12 rounded-xl border border-gold/15 flex items-center justify-center text-fg-light/80 hover:text-gold hover:border-gold hover:scale-105 transition-all"
                  aria-label="Instagram handle"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-12 h-12 rounded-xl border border-gold/15 flex items-center justify-center text-fg-light/80 hover:text-gold hover:border-gold hover:scale-105 transition-all"
                  aria-label="Facebook page"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://google.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-12 h-12 rounded-xl border border-gold/15 flex items-center justify-center text-fg-light/80 hover:text-gold hover:border-gold hover:scale-105 transition-all"
                  aria-label="Google Business review page"
                >
                  <Globe size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-gold/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
              <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">Quick Inquiry</span>
              <h3 className="font-display text-2xl mb-8">Send Us a Message</h3>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                  >
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Full Name *</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Elizabeth Bennett"
                        className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone Number */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Phone Number *</label>
                        <input 
                          type="tel" 
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 91234 56789"
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Email Address</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="elizabeth@yahoo.com"
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Service Interests */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Service Desired</label>
                        <select 
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none cursor-pointer"
                        >
                          <option value="">-- Choose Option --</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.name}>{s.name} ({s.category})</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Date Preference</label>
                        <input 
                          type="date" 
                          name="datePref"
                          value={formData.datePref}
                          onChange={handleInputChange}
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Message Area */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Your Description / Message</label>
                      <textarea 
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Describe length requirements, hair colors, or bridal dates..."
                        className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none resize-none"
                      />
                    </div>

                    <div className="text-right mt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto px-7 py-3 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-55 cursor-pointer"
                      >
                        <span>{loading ? 'Sending...' : 'Send Message'}</span>
                        <Send size={14} />
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 flex flex-col items-center gap-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/15 border-2 border-gold text-gold flex items-center justify-center">
                      <Check size={28} />
                    </div>

                    <div>
                      <h4 className="text-2xl font-display text-fg-light">Thank You!</h4>
                      <p className="text-sm font-sans text-fg-light/65 mt-2 leading-relaxed max-w-sm mx-auto">
                        Inquiry received, <span className="text-gold font-medium">{formData.name}</span>! We have successfully stored your request. Our booking coordinator will contact you shortly to schedule your preferred date.
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 bg-surface-light hover:bg-surface text-fg-light hover:text-gold border border-gold/10 font-sans text-xs uppercase tracking-widest font-semibold rounded-full mt-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* 6.3 GOOGLE MAPS EMBED */}
      <section className="w-full h-[450px] relative bg-neutral-900 leading-none">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.1264855581566!2d77.41463877607739!3d23.202157779049405!2m3!1f0!2f0!3f0!3m2!1i1242!2i768!4f13.1!3m3!1m2!1s0x397c4334360e2069%3A0xe67db511c9ff5d66!2sStyle%20Lounge%20Salon!5e0!3m2!1sen!2sin!4v1716500000000!5m2!1sen!2sin" 
          className="absolute inset-0 w-full h-full border-0 grayscale invert opacity-75"
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Style Lounge Chunabhatti Bhopal Location Map"
        />
      </section>

    </div>
  );
}
