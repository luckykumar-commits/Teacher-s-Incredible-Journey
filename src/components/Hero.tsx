import React from 'react';
import { ArrowDown, CornerRightDown, Sparkles, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const images = [
    {
      url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/slider/cache/d8239a8ac00252c56f9cf309f5f70263/SOU_9850-scaled.jpg?bv_host=swapnopuron.org',
      caption: 'English Medium Classroom'
    },
    {
      url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2022/10/SOU_9932-scaled.jpg?bv_host=swapnopuron.org',
      caption: 'Happy, Hopeful Smiles'
    },
    {
      url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2024/03/SOU_0369-scaled.jpg?bv_host=swapnopuron.org',
      caption: 'Focused Path to Success'
    }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gray-950 text-white overflow-hidden pt-28 pb-20 hero-section select-text"
    >
      {/* Absolute Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-green/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/5 right-1/10 w-96 h-96 rounded-full bg-brand-yellow/10 blur-3xl pointer-events-none" />

      {/* Grid Pattern overlay for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LHS text pitch details */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-medium tracking-wide text-brand-yellow"
            >
              <Sparkles className="h-4 w-4 text-brand-yellow animate-pulse" />
              <span>A Empowering Journey from Kolkata to Hingalganj</span>
            </motion.div>

            {/* Main Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white leading-[1.1]"
            >
              One Dream. <br />
              One Teacher. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-green-400 to-emerald-500">
                Thousands of Futures.
              </span>
            </motion.h1>

            {/* Direct narrative text details */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.35 }}
              className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl font-sans"
            >
              The extraordinary journey of <strong className="text-white font-semibold">Satarupa Majumder</strong> and Swapnopuron Welfare Society. Bringing high-standard, quality English-medium education to the isolated, climate-vulnerable islands of the Sunderbans.
            </motion.p>

            {/* Bottom interaction action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              {/* Main explore card anchor */}
              <button
                onClick={() => handleScroll('intro')}
                className="w-full sm:w-auto px-8 py-3.8 rounded-full font-display font-semibold tracking-wider uppercase text-xs sm:text-sm bg-brand-green hover:bg-brand-green/90 text-white transition-all duration-305 hover:scale-102 hover:shadow-lg hover:shadow-brand-green/20 cursor-pointer flex items-center justify-center space-x-2.5"
              >
                <span>Read the Origin Story</span>
                <CornerRightDown className="h-4 w-4 animate-bounce" />
              </button>

              {/* Supporter button */}
              <button
                onClick={() => handleScroll('action')}
                className="w-full sm:w-auto px-8 py-3.8 rounded-full font-display font-semibold tracking-wider uppercase text-xs sm:text-sm bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-all duration-305 hover:scale-102 cursor-pointer flex items-center justify-center space-x-2"
              >
                <Heart className="h-4 w-4 text-brand-red fill-current" />
                <span>Support the SWS Mission</span>
              </button>
            </motion.div>
          </div>

          {/* RHS visual collage structure */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full max-w-lg mx-auto"
            >
              {/* Main/Central image representation */}
              <div className="absolute top-0 left-0 w-[78%] h-[72%] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                <img
                  src={images[0].url}
                  alt={images[0].caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-4 left-4 text-xs font-mono text-white/90 backdrop-blur-sm bg-black/30 px-2.5 py-1 rounded">
                  {images[0].caption}
                </span>
              </div>

              {/* Interlaced Overlap Image 2 and Smiles */}
              <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group z-20">
                <img
                  src={images[1].url}
                  alt={images[1].caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white/90 backdrop-blur-sm bg-black/30 px-2 py-0.8 rounded">
                  {images[1].caption}
                </span>
              </div>

              {/* Decorative Accent frame 3 */}
              <div className="absolute bottom-[5%] left-[5%] w-[33%] h-[33%] rounded-2xl overflow-hidden shadow-xl border border-white/10 group z-10 hidden sm:block">
                <img
                  src={images[2].url}
                  alt={images[2].caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* Decorative graphic flower accent floating */}
              <div className="absolute top-12 -right-6 p-3 bg-brand-yellow text-gray-950 font-bold rounded-2xl font-mono text-[10px] uppercase tracking-widest leading-none rotate-12 shadow-lg hidden sm:block">
                ★ SWS Sunderbans
              </div>
            </motion.div>
          </div>

        </div>

        {/* Floating Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer mt-12"
          onClick={() => handleScroll('intro')}
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Scroll To Begin</span>
          <div className="p-1.5 rounded-full border border-gray-850 text-brand-yellow hover:text-brand-green transition-colors duration-200 bg-gray-900/40">
            <ArrowDown className="h-4 w-4" />
          </div>
        </motion.div>
      </div>

      {/* Wave bottom frame border curves */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#fcfdfc] clip-curve" />
    </section>
  );
}
