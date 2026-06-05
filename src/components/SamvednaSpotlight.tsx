import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ArrowUpRight, GraduationCap, Award, Maximize2, X } from 'lucide-react';

interface GalleryItem {
  id: number;
  url: string;
  title: string;
  description: string;
  category: 'classroom' | 'success' | 'empowerment';
}

export default function SamvednaSpotlight() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'classroom' | 'success' | 'empowerment'>('all');

  const galleryItems: GalleryItem[] = [
    {
      id: 2,
      url: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2023/03/bedia-4-1679666349.jpg',
      title: 'Providing a Better Environment',
      description: 'The stigma that follows isolates the children from other communities, preventing them from their fundamental right of education. In order to provide a better environment, the team convinced parents to send their children to nearby schools in Bhopal.',
      category: 'classroom',
    },
    {
      id: 3,
      url: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2023/03/bedia-5-1679666373.jpg',
      title: 'In Pursuit of Higher Education',
      description: '“We enrolled them in schools. We handheld them from preschool level, and helped them get higher education and find jobs. We identified strengths of these children and accordingly helped them shape their future,” he says.',
      category: 'classroom',
    },
    {
      id: 4,
      url: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2023/03/bedia-6-1679666521.jpg',
      title: 'Breaking Normalisation with Stakeholders',
      description: '“We try to engage with each stakeholder of the community so that they realise the importance of education... Most of the adults here never left the village to explore other opportunities. Exploitation is normalised to them. We are trying to break that normalisation.”',
      category: 'empowerment',
    },
    {
      id: 5,
      url: 'https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2023/03/bedia-7-1679666565.jpg',
      title: 'Aspiring to Become a Lawyer',
      description: '“I want to become a lawyer so that I can help my community and bring a change,” says Kanchan, currently pursuing a bachelor’s degree in law from Bhopal University. So far, over 5,000 children from the Bedia community have been able to carve a different future.',
      category: 'success',
    },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeTab === 'all' || item.category === activeTab
  );

  return (
    <section id="samvedna" className="py-24 bg-white relative overflow-hidden select-text">
      
      {/* Decorative ambient blobs */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-brand-yellow/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/12 w-96 h-96 rounded-full bg-brand-green/5 blur-3xl pointer-events-none" />

      {/* Grid dividing section cover */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-yellow via-brand-green to-emerald-600 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-widest font-bold text-brand-green bg-brand-green/10 px-4 py-1.5 rounded-full inline-block mb-3">
              National Inspiration Spotlight
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-950 tracking-tight leading-tight">
              The Samvedna Crusade: <span className="text-brand-green">Breaking Exploitation Cycles</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right pb-1">
            <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed">
              Highlighting sister movements across India that share our vision: using the power of empathetic education to dismantle generational vulnerabilities.
            </p>
          </div>
        </div>

        {/* Narrative Banner detailing IPS Veerendra Mishra’s Work */}
        <div className="mb-14 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-150 shadow-md flex flex-col lg:flex-row gap-8 items-center">
          <div className="lg:w-2/3 space-y-4">
            <div className="flex items-center space-x-2 text-brand-yellow">
              <Award className="h-5 w-5 text-brand-yellow flex-shrink-0 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-widest font-bold">Samvedna Initiative since 2005</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-gray-950 tracking-tight">
              IPS Officer Educates 1000s in MP, Helps Them Escape Intergenerational Sex Work
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
              IPS officer Veerendra Mishra has worked exclusively with the Bedia community for years to help the newer generations escape the cycle of intergenerational sex work. He shares how his efforts have moulded engineers, IAS officers, and lawyers through education.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-brand-green font-mono">
              <div className="flex items-center space-x-1.5 bg-brand-green/5 px-3 py-1.5 rounded-lg border border-brand-green/10">
                <ShieldCheck className="h-4 w-4" />
                <span>Over 5,000 children carved a different future</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-brand-green/5 px-3 py-1.5 rounded-lg border border-brand-green/10">
                <GraduationCap className="h-4 w-4" />
                <span>Covers 60 villages across 6 districts</span>
              </div>
            </div>
          </div>
          <div className="lg:w-1/3 w-full self-stretch min-h-[180px] rounded-2xl overflow-hidden relative shadow-inner group">
            <img
              src="https://img-cdn.publive.online/fit-in/1200x675/english-betterindia/media/media_files/uploads/2023/03/bedia-1-1679666270.jpg"
              alt="IPS Officer Veerendra Mishra alongside Bedia community children"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent flex items-end p-4.5">
              <span className="text-[10px] text-white font-mono uppercase tracking-wider backdrop-blur-sm bg-black/30 px-3 py-1 rounded">
                Featured Cover Hero Photo
              </span>
            </div>
          </div>
        </div>

        {/* Categories toggles tabs */}
        <div className="flex flex-wrap items-center justify-start gap-2 mb-10 border-b border-gray-100 pb-5">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mr-4">
            Filter Spotlight Media:
          </span>
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'classroom', label: 'Classroom & Schooling' },
            { id: 'empowerment', label: 'Empowerment & Stakeholders' },
            { id: 'success', label: 'Graduates & Impact' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4.5 py-1.8 rounded-xl text-xs font-semibold tracking-wider transition-all duration-250 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-green text-white shadow'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-150'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Media Grid Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6.5 select-text">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-150 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Image box */}
              <div className="h-56 relative overflow-hidden bg-gray-200">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors duration-300" />
                
                {/* Expand Overlay button */}
                <button
                  onClick={() => setSelectedItem(item)}
                  className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-black/65 text-white hover:bg-brand-green transition-colors duration-150 scale-90 group-hover:scale-100 opacity-0 group-hover:opacity-100"
                  aria-label="Enlarge image details"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Badge Category */}
                <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 text-[9px] uppercase tracking-widest font-mono select-none font-bold text-white bg-black/60 rounded">
                  {item.category}
                </span>
              </div>

              {/* Text description */}
              <div className="p-5.5 space-y-2.5">
                <h4 className="text-base font-display font-semibold text-gray-950 tracking-tight leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-gray-400 border-t border-gray-100">
                  <span>Source: The Better India</span>
                  <a
                    href="https://thebetterindia.com/313530/ips-officer-helps-bedia-community-youth-escape-intergenerational-sex-work-with-education/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-green hover:underline flex items-center space-x-0.5"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Lightbox Popup */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/90 backdrop-blur-md"
            >
              {/* Close backdrop trigger */}
              <div className="absolute inset-0" onClick={() => setSelectedItem(null)} />

              {/* Content Panel card */}
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full border border-white/10 shadow-2xl relative z-10 grid grid-cols-1 md:grid-cols-12"
              >
                {/* LHS Large image container */}
                <div className="md:col-span-7 bg-gray-950 relative min-h-[300px] flex items-center justify-center">
                  <img
                    src={selectedItem.url}
                    alt={selectedItem.title}
                    className="max-h-[500px] w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* RHS detailed story breakdown */}
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Header info */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-brand-green block font-bold">
                          Veerendra Mishra / Samvedna
                        </span>
                        <h3 className="text-lg sm:text-xl font-display font-bold text-gray-950 tracking-tight mt-1">
                          {selectedItem.title}
                        </h3>
                      </div>
                      
                      {/* Close button inside panel */}
                      <button
                        onClick={() => setSelectedItem(null)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition"
                        aria-label="Close modal dialog"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans mb-4">
                      {selectedItem.description}
                    </p>

                    <blockquote className="text-xs italic text-gray-500 border-l-2 border-brand-yellow/50 pl-3 leading-relaxed">
                      “Our idea is to create opportunities. When you create opportunity, you generate hope, and when you generate hope, then everyone starts pushing their boundaries.”
                    </blockquote>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-[10px] text-gray-400 font-mono">
                    <span className="capitalize">Category: {selectedItem.category}</span>
                    <span>Verified Better India Asset</span>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
