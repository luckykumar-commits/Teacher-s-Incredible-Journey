import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Send, CheckCircle2, DollarSign, Mail, Phone, MapPin, Sparkles, AlertCircle } from 'lucide-react';

export default function CTA() {
  const [supportAmount, setSupportAmount] = useState<number>(30); // Default $30 monthly
  const [customAmount, setCustomAmount] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    role: 'supporter',
    message: '',
  });

  const getImpactMessage = (amount: number) => {
    if (amount <= 15) {
      return 'Covers essential notebooks, standard pencil boxes, and nutritious fruit breakfasts for 1 child.';
    }
    if (amount <= 30) {
      return 'Provides full learning book sets, 2 official school uniforms, proper sports kits, and continuous school books for 1 child.';
    }
    if (amount <= 60) {
      return 'Guarantees complete tuition support, continuous mid-day hot meals, full stationery folders, and specialized computer-lab access for 2 children.';
    }
    return `Provides extensive village educational circulars, continuous classroom solar lighting, high-quality reference textbooks, and professional teachers training resources.`;
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed > 0) {
      setSupportAmount(parsed);
    }
  };

  const selectPredefined = (amount: number) => {
    setSupportAmount(amount);
    setCustomAmount('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm({ ...contactForm, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setSubmitted(true);
      // Reset form
      setContactForm({ name: '', email: '', role: 'supporter', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="action" className="py-24 bg-white relative overflow-hidden select-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout grid splitting calculator and contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LHS Support / Gift calculator */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-brand-green bg-brand-green/10 px-4 py-1.5 rounded-full inline-block mb-3">
                Join SWS Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-950 tracking-tight mb-5">
                Invest in Sunderbans <span className="text-brand-green">Children Futures</span>
              </h2>
              <p className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed mb-8">
                Your direct resources enable SWS to recruit teachers, rebuild classrooms after monsoons, and replace early marriage pressure with digital educational pathways.
              </p>

              {/* Sponsor Child Box Calculator */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-md">
                <span className="text-xs font-mono uppercase tracking-widest text-[#FEC529] font-bold block mb-4">
                  Sponsorship Impact Calculator
                </span>

                {/* Pricing Toggles */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[15, 30, 60].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => selectPredefined(amt)}
                      className={`py-3 rounded-2xl font-mono font-bold text-sm select-none transition-all duration-200 cursor-pointer ${
                        supportAmount === amt && !customAmount
                          ? 'bg-brand-green text-white shadow'
                          : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-150'
                      }`}
                    >
                      ${amt} / mo
                    </button>
                  ))}
                </div>

                {/* Custom input box */}
                <div className="relative mb-6">
                  <div className="absolute inset-y-0 left-0 pl-4.5 flex items-center pointer-events-none text-gray-400 font-bold">
                    <DollarSign className="h-4.5 w-4.5" />
                  </div>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={handleCustomChange}
                    placeholder="Enter Custom Contribution Amount"
                    aria-label="Custom support amount"
                    className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white border border-gray-150 text-gray-800 text-sm focus:outline-none focus:border-brand-green font-medium font-mono"
                  />
                </div>

                {/* Impact Statement card */}
                <div className="p-4 p-5.2 rounded-2xl bg-white border border-brand-green/10 flex items-start space-x-3.5 shadow-sm">
                  <div className="p-2 sm:p-3 rounded-xl bg-brand-green/8 text-brand-green flex-shrink-0">
                    <Heart className="h-5.5 w-5.5 fill-current animate-pulse text-brand-green" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-green font-bold block mb-1">
                      Direct Change Brought:
                    </span>
                    <p className="text-xs sm:text-sm font-sans font-medium text-gray-700 leading-relaxed">
                      {getImpactMessage(supportAmount)}
                    </p>
                  </div>
                </div>

                {/* Supportive direct statement */}
                <div className="mt-6 flex items-center space-x-2 text-xs text-gray-400 font-mono">
                  <AlertCircle className="h-4 w-4 text-brand-red flex-shrink-0" />
                  <span>SWS guarantees 100% of child support reaches remote centers directly.</span>
                </div>
              </div>
            </div>

            {/* office info links */}
            <div className="mt-8 pt-8 border-t border-gray-100 space-y-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 select-text">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <MapPin className="h-4.5 w-4.5 text-brand-green flex-shrink-0" />
                <span>Hingalganj Head School, North 24 Parganas, WB, India</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Mail className="h-4.5 w-4.5 text-brand-green flex-shrink-0" />
                <span>support@swapnopuron welfare.org</span>
              </div>
            </div>
          </div>

          {/* RHS Contact form & general connect */}
          <div className="lg:col-span-6 bg-gray-50/50 p-6 sm:p-10 rounded-3xl border border-gray-100 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="text-xl font-display font-bold text-gray-950 tracking-tight mb-2">
                  Reach Out to our Team
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mb-6">
                  Are you interested in partnering, volunteering, or inquiring about child protection details? Leave your info below.
                </p>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name-input" className="text-xs font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                  Full Name
                </label>
                <input
                  id="name-input"
                  type="text"
                  name="name"
                  required
                  value={contactForm.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  className="w-full bg-white border border-gray-150 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-brand-green font-medium"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email-input" className="text-xs font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                  Email Address
                </label>
                <input
                  id="email-input"
                  type="email"
                  name="email"
                  required
                  value={contactForm.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-gray-150 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-brand-green font-medium"
                />
              </div>

              {/* Role select */}
              <div className="space-y-1.5">
                <label htmlFor="role-select" className="text-xs font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                  I wish to ...
                </label>
                <select
                  id="role-select"
                  name="role"
                  value={contactForm.role}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-gray-150 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-brand-green font-medium"
                >
                  <option value="supporter">Sponsor children academically</option>
                  <option value="partner">Propose corporate partnerships</option>
                  <option value="volunteer">Apply as educational volunteer</option>
                  <option value="other">Submit regular feedback/inquires</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message-area" className="text-xs font-mono uppercase tracking-wider text-gray-400 font-semibold block">
                  Your Message
                </label>
                <textarea
                  id="message-area"
                  name="message"
                  required
                  rows={4}
                  value={contactForm.message}
                  onChange={handleInputChange}
                  placeholder="How can you support our Sunderbans children?"
                  className="w-full bg-white border border-gray-150 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-brand-green font-medium resize-none"
                />
              </div>

              {/* Success Notification message */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center space-x-3 text-emerald-800"
                  >
                    <CheckCircle2 className="h-5.5 w-5.5 text-emerald-500 flex-shrink-0" />
                    <div>
                      <span className="text-xs font-bold block">Thank you for supporting SWS!</span>
                      <span className="text-[11px] opacity-90 block">We have received your message. Our team will contact you soon.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl font-display font-semibold tracking-wider uppercase text-xs sm:text-sm bg-brand-green hover:bg-brand-green/95 text-white transition-all duration-200 cursor-pointer shadow flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
