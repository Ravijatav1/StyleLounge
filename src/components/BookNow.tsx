import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Booking } from '../types';
import { 
  Calendar, Phone, MessageSquare, Clock, Check, 
  Trash2, Sparkles, FileText, AlertTriangle 
} from 'lucide-react';

export default function BookNow() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    timeSlot: '',
    specialNote: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);

  // Fetch pre-selected service if any, and load current bookings
  useEffect(() => {
    const selected = localStorage.getItem('selectedBookingService');
    if (selected) {
      try {
        const serviceObj = JSON.parse(selected);
        setFormData(prev => ({
          ...prev,
          service: serviceObj.name
        }));
        localStorage.removeItem('selectedBookingService');
      } catch (e) {
        console.error('Failed to parse pre-selected service', e);
      }
    }

    // Load active bookings
    const saved = JSON.parse(localStorage.getItem('styleLoungeBookings') || '[]');
    setActiveBookings(saved);
  }, []);

  const timeSlots = [
    '10:00 AM - 11:30 AM',
    '11:30 AM - 01:00 PM',
    '01:00 PM - 02:30 PM',
    '02:30 PM - 04:00 PM',
    '04:00 PM - 05:30 PM',
    '05:30 PM - 07:00 PM',
    '07:00 PM - 08:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const selectTimeSlot = (slot: string) => {
    setFormData({
      ...formData,
      timeSlot: slot
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.timeSlot) {
      alert('Please fill out all required fields & select a time slot.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      
      const newBooking: Booking = {
        id: 'book-' + Date.now(),
        name: formData.name,
        phone: formData.phone,
        serviceId: 'n/a',
        serviceName: formData.service,
        date: formData.date,
        timeSlot: formData.timeSlot,
        specialNote: formData.specialNote,
        createdAt: new Date().toISOString()
      };

      const updated = [newBooking, ...activeBookings];
      setActiveBookings(updated);
      localStorage.setItem('styleLoungeBookings', JSON.stringify(updated));
      setSubmitted(true);
    }, 1200);
  };

  const handleCancelBooking = (id: string) => {
    if (confirm('Are you sure you want to cancel this scheduled appointment slot?')) {
      const filtered = activeBookings.filter(b => b.id !== id);
      setActiveBookings(filtered);
      localStorage.setItem('styleLoungeBookings', JSON.stringify(filtered));
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      service: '',
      date: '',
      timeSlot: '',
      specialNote: ''
    });
    setSubmitted(false);
  };

  const getWhatsAppBookingText = () => {
    let text = "Hi Style Lounge Bhopal! I would like to book a luxury appointment slot.\n\n";
    if (formData.name) {
      text += `Name: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nPreferred Date: ${formData.date}\nTime: ${formData.timeSlot || 'Any slot'}\nNotes: ${formData.specialNote || 'None'}`;
    } else {
      text += "Please guide me with scheduling dates and services.";
    }
    return `https://wa.me/919660871660?text=${encodeURIComponent(text)}`;
  };

  return (
    <div id="booking-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* 7.1 HERO/HEADER */}
      <section 
        className="relative h-[250px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.8), rgba(13, 13, 13, 0.95)), url("https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-1 block">Live Scheduling Console</span>
          <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-2">
            Book Your Slot
          </h1>
          <p className="text-xs sm:text-sm font-sans text-fg-light/50 max-w-lg mx-auto leading-relaxed">
            Reserve your luxury experience directly. For immediate or urgent styling slots today, please call <a href="tel:9660871660" className="text-gold underline font-semibold font-mono">9660871660</a>.
          </p>
        </div>
      </section>

      {/* MAIN BOOKING CONTENT */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Section */}
          <div className="lg:col-span-8">
            <div className="bg-surface border border-gold/15 p-8 sm:p-12 rounded-2xl relative overflow-hidden">
              <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">Appointment Booking</span>
              <h2 className="font-display text-2xl mb-8">Schedule Premium Service</h2>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Your Full Name *</label>
                        <input 
                          type="text" 
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Lord Chesterfield"
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Contact Phone *</label>
                        <input 
                          type="tel" 
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 96608 71660"
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Service Dropdown */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Select Salon Service *</label>
                        <select 
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none cursor-pointer"
                        >
                          <option value="">-- Click to choose --</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.name}>{s.name} ({s.category})</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Date of Appointment *</label>
                        <input 
                          type="date" 
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Time slots custom grid selector */}
                    <div className="flex flex-col gap-3">
                      <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">
                        Choose Preferred Time Slot * <span className="text-gold font-medium">({formData.timeSlot || 'Please select below'})</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {timeSlots.map((slot) => {
                          const isSelected = formData.timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => selectTimeSlot(slot)}
                              className={`p-3 rounded-xl border font-sans text-xs transition-all duration-300 text-center cursor-pointer ${
                                isSelected 
                                  ? 'bg-gold text-bg-dark border-gold font-semibold shadow-md'
                                  : 'bg-bg-dark/80 text-fg-light/85 border-gold/10 hover:border-gold/45'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Special Notes */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Special Requirements / Instructions</label>
                      <textarea 
                        name="specialNote"
                        rows={3}
                        value={formData.specialNote}
                        onChange={handleInputChange}
                        placeholder="E.g., request Siddharth Sen specifically, specify dye specifications, wedding timings..."
                        className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none resize-none"
                      />
                    </div>

                    {/* Submit Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 border-t border-gold/5 pt-6">
                      <div className="flex items-center gap-2 text-gold-dark text-xs font-semibold font-sans">
                        <AlertTriangle size={14} />
                        <span>Please match local hours: 10AM - 8PM</span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                        <a
                          href={getWhatsAppBookingText()}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full sm:w-auto px-5 py-3 border border-gold/30 hover:border-gold text-gold font-sans text-xs uppercase tracking-widest font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageSquare size={14} />
                          <span>WhatsApp Express Booking</span>
                        </a>

                        <button
                          type="submit"
                          disabled={loading}
                          className="w-full sm:w-auto px-7 py-3 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all disabled:opacity-55 cursor-pointer"
                        >
                          <span>{loading ? 'Processing...' : 'Schedule Slot & Save'}</span>
                          <Check size={14} />
                        </button>
                      </div>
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
                    <div className="w-16 h-16 rounded-full bg-gold/15 border-2 border-gold text-gold flex items-center justify-center animate-pulse">
                      <Check size={32} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-display font-medium text-fg-light">Session successfully scheduled!</h3>
                      <p className="text-sm font-sans text-fg-light/65 mt-2 max-w-md mx-auto leading-relaxed">
                        Fantastic, <span className="text-gold font-medium">{formData.name}</span>! Your slot is logged locally. Your session code is <span className="text-white font-semibold">SL-{Math.floor(1000 + Math.random() * 9000)}</span>. Please check the active bookings index in this page's panel.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                      <a
                        href={getWhatsAppBookingText()}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-full flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
                      >
                        <MessageSquare size={14} />
                        <span>Confirm Slot on WhatsApp</span>
                      </a>

                      <button
                        onClick={handleReset}
                        className="px-6 py-3 bg-surface-light hover:bg-surface text-fg-light font-sans text-xs uppercase tracking-widest font-semibold rounded-full border border-gold/15 transition-all"
                      >
                        Book another slot
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column: Policies and Local Appt Index */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            
            {/* 7.2 BOOKING POLICY NOTE */}
            <div className="bg-surface border border-gold/10 p-8 rounded-2xl relative overflow-hidden">
              <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-4 block">Booking Policy</span>
              <div className="flex flex-col gap-4 text-xs sm:text-sm text-fg-light/75 font-sans leading-relaxed">
                <p>
                  ✦ We respect your time. Please plan to arrive at least <strong>5 minutes prior</strong> to your scheduled slot to discuss styling consult files.
                </p>
                <p>
                  ✦ In case of cancellations, we request you to notify us at least <strong>2 hours in advance</strong> so we can recycle the slot reservation for waitlisted patrons.
                </p>
                <p>
                  ✦ Late arrivals greater than 15 minutes may experience adjusted service length, or need to wait for the next open stylist window.
                </p>
              </div>
            </div>

            {/* Active Bookings Local Panel (Amazing UX Aspect) */}
            <div className="bg-surface border border-gold/15 p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-4 border-b border-gold/5 pb-3">
                <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">My Scheduled Slots</span>
                <span className="bg-gold text-bg-dark text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {activeBookings.length}
                </span>
              </div>

              {activeBookings.length === 0 ? (
                <p className="text-xs font-sans text-fg-light/40 italic leading-normal text-center py-6">
                  No active local bookings scheduled on this browser. Try completing the form to register custom slots!
                </p>
              ) : (
                <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto">
                  {activeBookings.map((book) => (
                    <div 
                      key={book.id} 
                      className="bg-bg-dark/85 border border-gold/5 rounded-xl p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-fashion tracking-wider text-gold font-semibold">
                          <span>{book.date}</span>
                          <span className="text-fg-light/40">{book.timeSlot.split(' - ')[0]}</span>
                        </div>
                        <h4 className="text-xs font-sans font-medium text-fg-light mt-1.5 leading-snug">
                          {book.serviceName}
                        </h4>
                        <p className="text-[10px] text-fg-light/50 font-sans uppercase mt-0.5">
                          Patient: {book.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gold/5">
                        <span className="text-[9px] text-emerald-500 font-mono tracking-widest uppercase">
                          ● CONFIRMED LOCAL
                        </span>
                        
                        <button
                          onClick={() => handleCancelBooking(book.id)}
                          className="text-[10px] text-rose hover:text-rose-dark transition-colors flex items-center gap-1 cursor-pointer"
                          aria-label="Cancel booking slot"
                        >
                          <Trash2 size={11} />
                          <span>Cancel</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
