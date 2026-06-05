import React from 'react';
import { motion } from 'motion/react';
import { STATS_DATA } from '../data';
import { Sparkles, Calendar, BookOpen, Heart, UsersRound, Soup } from 'lucide-react';

export default function Stats() {
  const getCategoryIcon = (label: string) => {
    if (label.includes('Children')) return <UsersRound className="h-5 w-5 text-brand-green" />;
    if (label.includes('Centres')) return <BookOpen className="h-5 w-5 text-brand-green" />;
    if (label.includes('Teachers') || label.includes('Educators')) return <Sparkles className="h-5 w-5 text-brand-yellow" />;
    if (label.includes('Meals')) return <Soup className="h-5 w-5 text-brand-red" />;
    if (label.includes('Ration')) return <Heart className="h-5 w-5 text-brand-red" />;
    return <Calendar className="h-5 w-5 text-brand-green" />;
  };

  const getBorderColor = (category: string) => {
    if (category === 'relief') return 'hover:border-brand-red/20';
    if (category === 'community') return 'hover:border-brand-yellow/20';
    return 'hover:border-brand-green/20';
  };

  return (
    <section id="impact" className="py-24 bg-white relative overflow-hidden">
      {/* Structural visual background panel */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gray-50/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 select-text">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-green bg-brand-green/10 px-4 py-1.5 rounded-full">
            Measuring Our Purpose
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 tracking-tight mt-4 mb-5">
            The Footprint of <span className="text-brand-green">Sustained Impact</span>
          </h2>
          <p className="text-gray-600 font-sans text-base">
            Every statistic represents a child safe from early labour, a family supported through extreme weather, and a future path constructed in Hingalganj.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 select-text">
          {STATS_DATA.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`p-8 rounded-2xl bg-white shadow-xl hover:shadow-2xl border border-gray-100 transition-all duration-350 flex flex-col justify-between ${getBorderColor(
                item.category
              )}`}
            >
              <div>
                {/* Icon header holder */}
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center">
                    {getCategoryIcon(item.label)}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-mono text-gray-400 font-semibold">
                    {item.category === 'relief' ? 'Emergency Relief' : 'Academic Focus'}
                  </span>
                </div>

                {/* Stat Big value */}
                <div className="text-4xl sm:text-5xl font-display font-bold text-gray-950 tracking-tight mb-2">
                  {item.value}
                </div>

                {/* Label */}
                <h3 className="text-lg font-display font-bold text-gray-900 mb-1">
                  {item.label}
                </h3>
              </div>

              {/* Sublabel content */}
              <div className="border-t border-gray-50 pt-4 mt-6">
                <p className="text-xs sm:text-sm font-sans text-gray-500 leading-normal">
                  {item.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
