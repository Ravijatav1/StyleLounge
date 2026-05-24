import { motion } from 'motion/react';
import { FileText, Award, Scale } from 'lucide-react';

interface TermsProps {
  setPath: (path: string) => void;
}

export default function Terms({ setPath }: TermsProps) {
  return (
    <div id="terms-page" className="pt-24 bg-bg-dark min-h-screen">
      
      {/* Title block */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center border-b border-gold/10">
        <Scale className="text-gold mx-auto mb-4" size={32} />
        <h1 className="text-3xl sm:text-5xl font-display font-medium text-fg-light tracking-wide mb-4">
          Terms of Service
        </h1>
        <p className="text-xs uppercase tracking-[0.2em] font-sans text-fg-light/40 flex items-center justify-center gap-2">
          <span className="hover:text-gold cursor-pointer" onClick={() => setPath('/')}>Home</span> 
          <span>&gt;</span> 
          <span className="text-gold">Terms</span>
        </p>
      </section>

      {/* Terms content */}
      <section className="py-16 px-6 max-w-3xl mx-auto font-sans text-sm text-fg-light/80 leading-relaxed flex flex-col gap-8">
        
        <div>
          <h2 className="font-display text-xl text-gold mb-3">1. Appointment Scheduling</h2>
          <p>
            Style Lounge Salon & Academy permits reservation scheduling client requests client-side. We request that cancellations be made at least <strong>2 hours prior</strong> to the scheduled slot. No-show reservations without notifications might impact future prioritizations.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">2. Academy Enrollments & Fees</h2>
          <p>
            Course registration requires a booking deposit. Installment plans are configured upon admission. Refund policies on curriculum certifications require written cancellation files submitted within 48 hours of original tuition transfer.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">3. Professional Liability</h2>
          <p>
            We use premium original dermatologically tested and certified organic colors and styling products. If you possess known acute allergies or clinical scalp hypersensitivities, you must alert your stylist before active chemical processes begin.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-gold mb-3">4. Geographic Jurisdiction</h2>
          <p>
            This agreement, operations, and transactions are governed under laws applicable in Madhya Pradesh, India, with administrative dispute resolutions focused exclusively inside Bhopal tribunals or courts.
          </p>
        </div>

        <div className="border-t border-gold/15 pt-8 text-center text-xs text-fg-light/40 flex flex-col items-center gap-2">
          <FileText size={16} className="text-gold" />
          <span>Last revised: May 2026 · Style Lounge Bhopal</span>
        </div>

      </section>

    </div>
  );
}
