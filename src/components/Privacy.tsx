import { motion } from 'motion/react';
import { ShieldAlert, Lock, CheckCircle2 } from 'lucide-react';

interface PrivacyProps {
  setPath: (path: string) => void;
}

export default function Privacy({ setPath }: PrivacyProps) {
  return (
    <div id="privacy-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* Title block */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center border-b border-gold/10">
        <ShieldAlert className="text-gold mx-auto mb-4" size={32} />
        <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs uppercase tracking-[0.2em] font-sans text-fg-light/40 flex items-center justify-center gap-2">
          <span className="hover:text-gold cursor-pointer" onClick={() => setPath('/')}>Home</span> 
          <span>&gt;</span> 
          <span className="text-gold">Privacy</span>
        </p>
      </section>

      {/* Policy content */}
      <section className="py-16 px-6 max-w-3xl mx-auto font-sans text-sm text-fg-light/80 leading-relaxed flex flex-col gap-8">
        
        <div>
          <h2 className="font-display text-xl text-gold mb-3">1. Information We Collect</h2>
          <p className="mb-3">
            At Style Lounge Salon & Academy, we collect basic details to help manage bookings, confirm appointments, and coordinate academy courses:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Your personal indicators (Name, phone number, email address).</li>
            <li>Your physical parameters (preferred hair styling lengths, dye tones requested).</li>
            <li>Your transactional selections (service categories, booking dates, academy courses chosen).</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">2. How We Guard Your Information</h2>
          <p>
            Your trust is our gold. Style Lounge never shares, rents, or licenses your database folders, contact directories, or transaction files to third-party marketing services. We maintain high-end local secure encryptions, and any payment transactions are processed through certified gateways.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">3. Cohesion With Indian Digital Rules</h2>
          <p>
            We align our processes in accordance with the Information Technology Act of India and general data protection measures to ensure that your files remain strictly secure and under your personal control.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">4. Cookies and Local Encounters</h2>
          <p>
            We use client-side local storage and mini cookies simply to retain your active booking slots and filter preferences within your current browser. No heavy remote trackers or malicious background agents are used.
          </p>
        </div>

        <div className="border-t border-gold/15 pt-8 text-center text-xs text-fg-light/40 flex flex-col items-center gap-2">
          <Lock size={16} className="text-gold" />
          <span>Last revised: May 2026 · Style Lounge Bhopal</span>
        </div>

      </section>

    </div>
  );
}
