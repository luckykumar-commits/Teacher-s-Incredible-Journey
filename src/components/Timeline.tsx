import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_DATA } from '../data';
import { Calendar, Award, CheckCircle2, TrendingUp, ShieldAlert, Sparkles, Filter, Compass, Users, Heart } from 'lucide-react';

export default function Timeline() {
  const [filter, setFilter] = useState<'all' | 'early' | 'growth' | 'today'>('all');

  const getTimelineVisual = (year: string, title: string) => {
    if (year === '2012') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/slider/cache/7add88573d5548c994c316afce303a7d/afa.png?bv_host=swapnopuron.org',
        label: 'Early SWS Playful Learning Outdoors'
      };
    }
    if (year === '2013') {
      return {
        type: 'infographic' as const,
        icon: 'Compass',
        category: 'WEEKEND PILGRIMAGE',
        title: 'Kolkata to Hingalganj',
        statValue: '3.5 Hrs',
        statDesc: 'Week after week crossing high-risk rivers to teach children',
        color: 'yellow'
      };
    }
    if (year === '2014') {
      return {
        type: 'infographic' as const,
        icon: 'Users',
        category: 'COMMUNITY ALLIANCE',
        title: 'Dismantling Suspicion',
        statValue: '100%',
        statDesc: 'Local collaboration successfully persuaded parent trust and recruited indigenous teachers',
        color: 'green'
      };
    }
    if (year === '2015') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/slider/cache/d6493b2391af6bd5a3fbcefb6784ac6b/hebf.png?bv_host=swapnopuron.org',
        label: 'The Initial Makeshift SWS Classroom'
      };
    }
    if (year === '2016') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2025/04/Screenshot-2025-04-25-102322.png?bv_host=swapnopuron.org',
        label: 'Official SWS Foundation Landmark'
      };
    }
    if (year === '2018') {
      return {
        type: 'infographic' as const,
        icon: 'Award',
        category: 'PERSONAL SACRIFICE',
        title: 'Provident Fund Investment',
        statValue: '100%',
        statDesc: 'Satarupa resigned from her career & invested her entire local PF savings to build 10 school rooms',
        color: 'yellow'
      };
    }
    if (year === '2019') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2024/05/Untitled-design-1-1024x576.jpg?bv_host=swapnopuron.org',
        label: 'Transition to Digitized Interactive Learning'
      };
    }
    if (year === '2020' && title.includes('Resilience')) {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2024/10/Setu-ppt-13th-sep.png?bv_host=swapnopuron.org',
        label: 'COVID-19 SWS Worksheets and Home-Delivery Kits'
      };
    }
    if (year === '2020' && title.includes('Amphan')) {
      return {
        type: 'infographic' as const,
        icon: 'Heart',
        category: 'REHABILITATION LEADERSHIP',
        title: 'Cyclone Amphan Action',
        statValue: '76,100',
        statDesc: 'Fresh hot meals cooked and served weekly across 6 community kitchens to displaced families',
        color: 'green'
      };
    }
    if (year === '2021') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2025/03/P308ygkORQOQkdxuFSjYHg.jpg?bv_host=swapnopuron.org',
        label: 'Expanding Secondary High School Pathway'
      };
    }
    if (year === '2022–2023') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2026/03/Livelihood3.webp?bv_host=swapnopuron.org',
        label: 'Mothers Vocational Livelihood Workshops'
      };
    }
    if (year === 'Today') {
      return {
        type: 'photo' as const,
        url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2026/06/Adolescent-Health-Awareness.webp?bv_host=swapnopuron.org',
        label: 'Empowered SWS Adolescent Girls Group'
      };
    }
    return {
      type: 'photo' as const,
      url: 'https://swapnopuron.org/wp-content/uploads/al_opt_content/IMAGE/swapnopuron.org/wp-content/uploads/2024/03/logo_KSWS.png.bv.webp?bv_host=swapnopuron.org',
      label: 'Swapnopuron Welfare Society'
    };
  };

  const renderInfographicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="h-5 w-5" />;
      case 'Users':
        return <Users className="h-5 w-5" />;
      case 'Award':
        return <Award className="h-5 w-5" />;
      case 'Heart':
        return <Heart className="h-5 w-5" />;
      default:
        return <TrendingUp className="h-5 w-5" />;
    }
  };

  const filteredData = TIMELINE_DATA.filter(
    (item) => filter === 'all' || item.period === filter
  );

  const getIcon = (year: string, index: number) => {
    if (year === 'Today') return <Sparkles className="h-5.5 w-5.5 text-brand-yellow" />;
    if (index === 0) return <Calendar className="h-5.5 w-5.5 text-brand-green" />;
    if (year === '2020') return <ShieldAlert className="h-5.5 w-5.5 text-brand-red animate-pulse" />;
    if (year === '2018') return <Award className="h-5.5 w-5.5 text-amber-500" />;
    return <CheckCircle2 className="h-5.5 w-5.5 text-emerald-500" />;
  };

  return (
    <section id="timeline" className="py-24 bg-gray-50 relative overflow-hidden">
      
      {/* Background patterns */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-brand-green/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-brand-yellow/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 select-text">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green bg-brand-green/10 px-4 py-1.5 rounded-full">
            History & Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight mt-4 mb-5">
            The Timeline of Turning <span className="text-brand-green">Dreams into Reality</span>
          </h2>
          <p className="text-gray-600 font-sans text-base">
            From Satarupa Majumder’s first visit as a lone weekend volunteer, explore the deep structural landmarks that built Swapnopuron into an enduring educational movement.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-4 mb-20 max-w-3xl mx-auto">
          <div className="flex items-center space-x-1.5 text-gray-400 mr-2 text-xs uppercase tracking-wider font-semibold">
            <Filter className="h-4 w-4" />
            <span>Filter Period:</span>
          </div>
          {[
            { id: 'all', label: 'All Journey' },
            { id: 'early', label: 'Early Foundations (2012-2015)' },
            { id: 'growth', label: 'Growth & Leap (2016-2019)' },
            { id: 'today', label: 'Resilience & Today (2020-Present)' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-250 cursor-pointer ${
                filter === btn.id
                  ? 'bg-brand-green text-white shadow shadow-brand-green/20'
                  : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Timeline main tree */}
        <div className="relative timeline-line select-text">
          <AnimatePresence mode="popLayout">
            <div className="space-y-12">
              {filteredData.map((item, idx) => {
                const isEven = idx % 2 === 0;
                const visual = getTimelineVisual(item.year, item.title);
                return (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                  >
                    
                    {/* timeline left block */}
                    <div className={`md:text-right ${isEven ? 'md:order-1' : 'md:order-2 md:col-start-2'}`}>
                      
                      {/* Timeline Central node point */}
                      <div className="absolute left-5 md:left-1/2 -translate-x-[11px] top-4 z-20 flex items-center justify-center">
                        <div className="w-[22px] h-[22px] rounded-full border-4 border-white bg-brand-green shadow flex items-center justify-center animate-pulse" />
                      </div>

                      {/* Timeline Card */}
                      <div
                        className={`ml-10 md:ml-0 md:mr-8 p-6 sm:p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl border border-gray-100 transition-all duration-350 ${
                          isEven ? 'text-left md:text-right' : 'text-left'
                        }`}
                      >
                        {/* Year Display Badge */}
                        <div className={`flex items-center space-x-2.5 mb-4 ${isEven ? 'justify-start md:justify-end' : 'justify-start'}`}>
                          <div className="px-3 py-1 bg-brand-green/8 text-brand-green font-display font-mono font-bold text-sm sm:text-base rounded-md">
                            {item.year}
                          </div>
                          <span className="text-[10px] sm:text-xs text-gray-400 font-mono tracking-widest uppercase">
                            SWS Landmark
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-display font-bold text-gray-900 tracking-tight leading-snug mb-3">
                          {item.title}
                        </h3>

                        {/* Body Text */}
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                          {item.description}
                        </p>

                        {/* Bullets mapping */}
                        {item.bullets && item.bullets.length > 0 && (
                          <div className={`my-4 flex ${isEven ? 'justify-start md:justify-end' : 'justify-start'}`}>
                            <ul className={`space-y-1.5 text-xs text-gray-500 font-medium ${isEven ? 'text-left md:text-right' : 'text-left'}`}>
                              {item.bullets.map((bullet, bidx) => (
                                <li key={bidx} className="flex items-center space-x-2">
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow flex-shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Highlight Milestones or Impacts */}
                        {item.milestone && (
                          <div className={`mt-4 p-3 rounded-lg bg-brand-yellow/5 border-l-4 border-brand-yellow text-xs font-semibold text-gray-800 ${
                            isEven ? 'text-left md:text-right md:border-l-0 md:border-r-4 md:border-brand-yellow' : 'text-left'
                          }`}>
                            🏆 Milestone: {item.milestone}
                          </div>
                        )}

                        {item.impact && (
                          <div className={`mt-4 p-3 rounded-lg bg-emerald-50 border-l-4 border-emerald-500 text-xs font-semibold text-emerald-800 ${
                            isEven ? 'text-left md:text-right md:border-l-0 md:border-r-4 md:border-emerald-500' : 'text-left'
                          }`}>
                            🌱 Impact: {item.impact}
                          </div>
                        )}

                      </div>

                    </div>

                    {/* Timeline right visual helper node representing real-world action or infographic */}
                    <div className={`hidden md:flex justify-center items-center ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                      {visual.type === 'photo' ? (
                        <div className="relative group w-full max-w-sm rounded-3xl overflow-hidden shadow-lg border border-gray-200 bg-white p-3.5 transition-all duration-300 hover:scale-102 hover:shadow-xl">
                          <div className="h-52 w-full rounded-2xl overflow-hidden bg-gray-150 relative">
                            <img
                              src={visual.url}
                              alt={visual.label}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-3 px-2 py-0.8 bg-black/60 backdrop-blur-sm rounded text-[9px] uppercase tracking-widest text-white font-mono font-bold">
                              {item.year === 'Today' ? 'Today' : `Year ${item.year}`}
                            </div>
                          </div>
                          <div className="pt-3 px-1 text-left">
                            <span className="text-[10px] uppercase font-mono tracking-wider text-brand-green font-semibold block mb-0.5">SWS Actual Field Photo</span>
                            <p className="text-xs font-semibold text-gray-800 line-clamp-1">{visual.label}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="relative group w-full max-w-sm rounded-3xl overflow-hidden shadow-lg border border-gray-150 bg-white p-6 transition-all duration-300 hover:scale-102 hover:shadow-xl text-left bg-gradient-to-br from-white to-gray-50/50">
                          <div className="flex items-center justify-between mb-4">
                            <span className={`text-[10px] uppercase font-mono font-extrabold tracking-widest px-2.5 py-1 rounded bg-${visual.color === 'green' ? 'brand-green/8 text-brand-green' : 'brand-yellow/12 text-amber-700 font-bold'}`}>
                              {visual.category}
                            </span>
                            <div className={`p-2.5 rounded-xl bg-gray-50 text-${visual.color === 'green' ? 'brand-green' : 'amber-500'} shadow-sm`}>
                              {renderInfographicIcon(visual.icon)}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <h4 className="text-base font-display font-bold text-gray-950 tracking-tight">
                              {visual.title}
                            </h4>
                            <div className="flex items-baseline space-x-1">
                              <span className={`text-4xl font-display font-extrabold text-${visual.color === 'green' ? 'brand-green' : 'brand-yellow'}`}>
                                {visual.statValue}
                              </span>
                            </div>
                            <p className="text-xs text-gray-650 leading-relaxed font-sans">
                              {visual.statDesc}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
