import React, { useState, useEffect } from 'react';
import { Menu, X, Heading, GraduationCap, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active link tracker
      const sections = ['hero', 'intro', 'timeline', 'samvedna', 'impact', 'action'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const navLinks = [
    { label: 'Origin Story', target: 'intro' },
    { label: 'Timeline', target: 'timeline' },
    { label: 'National Crusade', target: 'samvedna' },
    { label: 'Our Impact', target: 'impact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 text-gray-800 border-b border-gray-100'
          : 'bg-gradient-to-b from-black/60 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-1.5 rounded-lg bg-brand-green text-brand-yellow group-hover:scale-105 transition-transform duration-200">
              <GraduationCap className="h-6 sm:h-7 w-6 sm:w-7" />
            </div>
            <div>
              <span className="font-display font-bold tracking-tight text-base sm:text-lg block leading-none">
                Swapnopuron
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-medium opacity-80 block mt-0.5">
                Welfare Society
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className={`font-sans text-sm font-medium transition-all duration-250 relative py-1 hover:opacity-100 cursor-pointer ${
                  activeSection === link.target
                    ? scrolled
                      ? 'text-brand-green font-semibold'
                      : 'text-brand-yellow font-semibold'
                    : 'opacity-85 hover:text-brand-green'
                }`}
              >
                {link.label}
                {/* Active link bar indicator */}
                {activeSection === link.target && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                      scrolled ? 'bg-brand-green' : 'bg-brand-yellow'
                    }`}
                  />
                )}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('action')}
              className="flex items-center space-x-1.5 px-4.5 py-2.2 rounded-full font-semibold text-xs tracking-wider uppercase bg-brand-green hover:bg-brand-green/90 text-white shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <Heart className="h-3.5 w-3.5 fill-brand-yellow text-brand-yellow" />
              <span>Support Us</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <button
              onClick={() => scrollToSection('action')}
              className="flex items-center space-x-1 px-3.2 py-1.8 rounded-full font-semibold text-[10px] tracking-wider uppercase bg-brand-green text-white cursor-pointer"
            >
              <Heart className="h-3 w-3 fill-brand-yellow text-brand-yellow" />
              <span>Donate</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-1 rounded-md transition-colors cursor-pointer ${
                scrolled ? 'text-gray-800 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-gray-100 py-3 shadow-inner"
          >
            <div className="px-4 pt-1 pb-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => scrollToSection(link.target)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activeSection === link.target
                      ? 'bg-brand-green/10 text-brand-green font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-brand-green'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('action')}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-semibold text-xs tracking-wider uppercase bg-brand-green text-white cursor-pointer shadow-inner"
                >
                  <Heart className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
                  <span>Support The Mission</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
