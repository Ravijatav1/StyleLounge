import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ACADEMY_COURSES, TEAM } from '../data';
import { 
  GraduationCap, Users, BookOpen, FileCheck, Check, 
  Send, School, Calendar, ArrowRight, Star, Sparkles, MessageSquare 
} from 'lucide-react';

export default function Academy() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseInterest: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const admissionUSP = [
    {
      icon: GraduationCap,
      title: 'Certified Courses',
      desc: 'Syllabus aligned with premier international hairdressing & cosmetics standards.'
    },
    {
      icon: Users,
      title: 'Expert Trainers',
      desc: 'Learn directly from active master artists Siddharth Sen & Aishwarya Roy.'
    },
    {
      icon: BookOpen,
      title: 'Hands-on Practical Training',
      desc: '80% practical sessions with real client labs on live models.'
    },
    {
      icon: FileCheck,
      title: 'Certificate Provided',
      desc: 'Prestige diplomas recognized across India & globally for salon staff positions.'
    }
  ];

  // Map to select only trainers from TEAM data
  const trainers = TEAM.slice(0, 2); // Siddharth Sen & Aishwarya Roy are lead trainers

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.courseInterest) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Save query locally to simulate server logs
      const enquiries = JSON.parse(localStorage.getItem('academyEnquiries') || '[]');
      enquiries.push({
        ...formData,
        id: 'enq-' + Date.now(),
        dateSubmitted: new Date().toISOString()
      });
      localStorage.setItem('academyEnquiries', JSON.stringify(enquiries));
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      courseInterest: '',
      message: ''
    });
    setSubmitted(false);
  };

  const getWhatsAppEnquiryLink = () => {
    const text = encodeURIComponent(
      `Hi Style Lounge Academy! I would like to enquire about the "${formData.courseInterest || 'Complete Beauty Elite Diploma'}" course.\n\nMy Details:\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'N/A'}\nMessage: ${formData.message || 'I am looking for batch details.'}`
    );
    return `https://wa.me/919660871660?text=${text}`;
  };

  return (
    <div id="academy-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* 5.1 HERO BANNER */}
      <section 
        className="relative h-[300px] flex items-center justify-center p-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(13, 13, 13, 0.75), rgba(13, 13, 13, 0.9)), url("https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200")`
        }}
      >
        <div className="text-center z-10 max-w-4xl">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase mb-2 block">The Academy of Style Lounge</span>
          <h1 className="text-2xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
            Launch Your Beauty Career
          </h1>
          <p className="text-sm font-fashion text-fg-light/60 tracking-wider">
            Professional training by industry experts at Style Lounge Academy, Chunabhatti, Bhopal (in front of Manoria Hospital)
          </p>
        </div>
      </section>

      {/* 5.2 WHY JOIN OUR ACADEMY */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {admissionUSP.map((usp, idx) => {
            const Icon = usp.icon;
            return (
              <div 
                key={idx}
                className="bg-surface border border-gold/10 rounded-2xl p-8 hover:border-gold/30 transition-all duration-300 shadow-md"
              >
                <div className="w-10 h-10 rounded-full bg-gold/5 border border-gold/20 text-gold flex items-center justify-center mb-6">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-display font-medium text-fg-light mb-2">{usp.title}</h3>
                <p className="text-xs sm:text-sm text-fg-light/70 font-sans leading-relaxed">{usp.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5.3 COURSES OFFERED */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Professional Syllabi</span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">Elite Courses Offered</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {ACADEMY_COURSES.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-surface border border-gold/15 p-8 sm:p-10 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-gold/45 transition-colors duration-300 hover:shadow-lg"
            >
              {/* Subtle accent badge */}
              {index === 4 && (
                <div className="absolute top-0 right-0 bg-gold text-bg-dark text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-bl-xl flex items-center gap-1">
                  <Sparkles size={10} />
                  <span>Flagship</span>
                </div>
              )}

              <div>
                <span className="text-[10px] uppercase font-fashion tracking-[0.2em] text-gold mb-2 block">{course.duration}</span>
                <h3 className="text-xl sm:text-2xl font-display font-medium text-fg-light leading-snug mb-3">
                  {course.name}
                </h3>
                
                <p className="text-sm font-sans text-fg-light/70 leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* Eligibility Pill */}
                <div className="inline-block bg-bg-dark/55 border border-gold/10 rounded px-3 py-1 text-[11px] text-gold/90 font-sans tracking-wide mb-6">
                  <span className="font-semibold uppercase font-fashion">Eligibility: </span>{course.eligibility}
                </div>

                {/* Curriculum bullet steps */}
                <div className="border-t border-gold/5 pt-6">
                  <span className="text-xs uppercase font-fashion tracking-widest text-fg-light/40 block mb-4">Curriculum highlights:</span>
                  <div className="flex flex-col gap-3">
                    {course.curriculum.map((bullet, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-fg-light/75 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex border-t border-gold/5 mt-8 pt-6 items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-fashion text-fg-light/30 tracking-widest block">Standard Fee</span>
                  <span className="text-lg font-sans font-bold text-gold">{course.price || 'By Consultation'}</span>
                </div>

                <a
                  href="#admission-form-anchor"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, courseInterest: course.name }));
                  }}
                  className="px-5 py-2.5 bg-gold hover:bg-gold-hover text-bg-dark text-xs uppercase tracking-widest font-semibold rounded-full border border-gold hover:border-gold-hover transition-colors flex items-center gap-1"
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5.5 TRAINER PROFILE CARDS */}
      <section className="py-24 bg-surface border-y border-gold/10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-fashion text-xs tracking-[0.35em] uppercase">Industry Luminaries</span>
            <h2 className="text-3xl sm:text-5xl font-display font-medium text-fg-light mt-3">Learn From the Experts</h2>
            <div className="w-24 h-[1px] bg-gold mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {trainers.map((m) => (
              <div 
                key={m.id}
                className="bg-bg-dark border border-gold/10 p-8 rounded-2xl flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden border border-gold/30 shrink-0">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-fg-light font-medium">{m.name}</h3>
                  <span className="text-xs text-gold uppercase tracking-widest font-fashion font-semibold mt-0.5 block">{m.role}</span>
                  <span className="text-[10px] tracking-widest font-sans text-fg-light/45 mt-1 block uppercase">{m.experience}</span>
                  <p className="text-xs sm:text-sm text-fg-light/70 font-sans mt-3 leading-relaxed">
                    Lead trainer overseeing detailed laboratory hands-on cuts, design placement, chemistry formulate guides, and professional styling certification exams.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.4 ADMISSION ENQUIRY FORM */}
      <section id="admission-form-anchor" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="bg-surface border border-gold/15 p-8 sm:p-12 rounded-3xl relative overflow-hidden">
          
          <div className="text-center mb-12">
            <School className="text-gold mx-auto mb-4" size={32} />
            <h2 className="text-2xl sm:text-4xl font-display font-medium text-fg-light">Academy Admission Entry</h2>
            <p className="text-xs sm:text-sm text-fg-light/60 font-sans mt-2">
              Interested in launching your career with us? Fill out this fast form and our academic registrar will contact you inside 24 hours.
            </p>
          </div>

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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 9123456789"
                      className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane.doe@example.com"
                      className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none"
                    />
                  </div>

                  {/* Course dropdown */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Course Interested In *</label>
                    <select 
                      name="courseInterest"
                      required
                      value={formData.courseInterest}
                      onChange={handleInputChange}
                      className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none cursor-pointer"
                    >
                      <option value="">-- Choose a Program --</option>
                      {ACADEMY_COURSES.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase font-fashion tracking-widest text-fg-light/50">Your Cover Message</label>
                  <textarea 
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself and what you aspire to accomplish..."
                    className="w-full bg-bg-dark border border-gold/15 focus:border-gold text-fg-light font-sans text-sm rounded-xl px-4 py-3 outline-none resize-none"
                  />
                </div>

                <div className="text-right mt-4 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <span className="text-[10px] text-fg-light/40 font-sans">* Required parameters</span>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-7 py-3 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors disabled:opacity-55 cursor-pointer"
                  >
                    <span>{loading ? 'Submitting...' : 'Submit Admission Query'}</span>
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
                className="text-center py-8 flex flex-col items-center gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-gold/15 border-2 border-gold text-gold flex items-center justify-center animate-bounce">
                  <Check size={32} />
                </div>
                
                <div>
                  <h3 className="text-2xl font-display font-medium text-fg-light">Query Sent Successfully!</h3>
                  <p className="text-sm font-sans text-fg-light/60 mt-2 max-w-md mx-auto">
                    Thank you, <span className="text-gold font-medium">{formData.name}</span>! Your entry is logged. Our admissions officer will contact you inside 24 hours at <span className="text-white font-medium">{formData.phone}</span>.
                  </p>
                </div>

                {/* Custom Action Trigger for WhatsApp direct */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4">
                  <a
                    href={getWhatsAppEnquiryLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-gold hover:bg-gold-hover text-bg-dark font-sans text-xs uppercase tracking-widest font-semibold rounded-full flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
                  >
                    <MessageSquare size={14} />
                    <span>Follow-up on WhatsApp</span>
                  </a>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-surface hover:bg-surface-light text-fg-light font-sans text-xs uppercase tracking-widest font-semibold rounded-full border border-gold/20"
                  >
                    Send another query
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
}
