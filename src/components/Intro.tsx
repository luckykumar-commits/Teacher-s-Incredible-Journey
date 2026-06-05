import React from 'react';
import { motion } from 'motion/react';
import { Quote, GraduationCap, MapPin, Feather } from 'lucide-react';

export default function Intro() {
  return (
    <section id="intro" className="py-24 bg-[#fcfdfc] relative overflow-hidden">
      {/* Decorative background ring */}
      <div className="absolute top-1/2 -right-64 w-128 h-128 rounded-full border border-gray-100 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Side (LHS on Desktop) */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl bg-white p-6 sm:p-8 shadow-xl border border-gray-100"
            >
              {/* Corner Accent Graphic */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                <Quote className="h-6 w-6" />
              </div>

              {/* Satarupa Portrait/Origin Concept Illustration */}
              <div className="w-full h-80 rounded-2xl bg-gray-100 overflow-hidden border border-gray-150 relative mb-6 group">
                <img
                  src="https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2024/03/SOU_0972-scaled.jpg?bv_host=swapnopuron.org"
                  alt="Swapnopuron Welfare Society Classroom Sunderbans"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlapped Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-gray-900/90 text-white rounded-xl p-3.5 text-xs flex items-center space-x-2 backdrop-blur-sm shadow border border-white/10">
                  <MapPin className="h-4 w-4 text-brand-yellow flex-shrink-0" />
                  <span className="font-mono text-[10px] tracking-wide">Hingalganj, Sundarbans (3.5 Hours from Kolkata)</span>
                </div>
              </div>

              {/* Founder Profile Details */}
              <div className="border-t border-gray-100 pt-6">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-green block mb-1">
                  The Founder's Spark
                </span>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-2">
                  Satarupa Majumder
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "I witnessed children growing up with countless dreams but zero schools capable of offering them English-medium foundation. Delivering that machine made me realize: there is no empowerment without education."
                </p>
              </div>

            </motion.div>
          </div>

          {/* Text-Story Side (RHS on Desktop) */}
          <div className="lg:col-span-7 order-1 lg:order-2 select-text">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 text-brand-green font-display font-medium tracking-wide mb-3">
                <Feather className="h-4.5 w-4.5" />
                <span>The Origin Story</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight mb-6">
                A Journey Born From a <span className="text-brand-green">Single Act of Kindness</span>
              </h2>

              <div className="space-y-6 text-gray-700 font-sans text-base leading-relaxed">
                <div>
                  <h4 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-1.5">Who Satarupa Is</h4>
                  <p>
                    Satarupa Majumder was a committed full-time school teacher in Kolkata with deep family responsibilities. Secure in her career, she held a strong desire to support the state's most marginalized women and families.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-1.5">The Turning Point: Hingalganj 2012</h4>
                  <p>
                    Her life changed completely during a weekend trip in 2012. Satarupa travelled to Hingalganj—a highly remote, disaster-prone island cluster in the Sundarbans—to oversee the delivery of a single sewing machine donated to a striving local homemaker.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-1.5">The Inspiration and The Focus</h4>
                  <p>
                    What she witnessed in Hingalganj deeply shook her: children of daily wage earners, fishing workers, and agricultural migrants growing up without any access to quality English-medium education. Without education, girls were trapped in systemic early marriages, and boys was shoved into grueling child labour circuits, losing their childhood progress entirely.
                  </p>
                  <p className="mt-3">
                    She realized that temporary welfare aid like food kits or sewing tools could only do so much. To pull the families of the Sundarbans out of cycles of poverty, <strong className="text-brand-green font-semibold">education had to become the central, absolute focus</strong>. Bring quality, high-standard English-medium schooling to Hingalganj became her life’s overarching mission.
                  </p>
                </div>
              </div>

              {/* Stats/Action hook for storytelling */}
              <div className="mt-8 p-4.5 rounded-xl bg-gradient-to-r from-brand-green/5 to-brand-yellow/5 border border-brand-green/10 flex items-center space-x-4">
                <div className="p-2.5 rounded-lg bg-brand-green text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-gray-400 block">The Core Belief</span>
                  <span className="text-sm font-medium text-gray-800">Every single child in the Sundarbans deserves equal access to quality, opportunity, and hope.</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
