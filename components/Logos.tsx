import React from 'react';
import { Youtube, MonitorPlay, Zap, Clapperboard, Film } from 'lucide-react';

export const Logos: React.FC = () => {
  return (
    <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-lg text-gray-500 dark:text-gray-400 font-medium mb-12">Trusted by freelance editors worldwide</p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-16 grayscale opacity-60 dark:invert">
          
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <Youtube size={32} className="fill-current" />
            <span>YouTube</span>
          </div>

          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <span className="uppercase tracking-widest text-xl font-black">NETFLIX</span>
          </div>

          <div className="flex items-center gap-2 font-medium text-xl tracking-tight">
            <span>linustechtips</span>
          </div>

          <div className="flex items-center gap-2 font-serif text-xl italic font-bold">
            <Zap size={24} className="fill-current" />
            <span>Ali Abdaal</span>
          </div>

          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
             <div className="flex -space-x-1">
                <Film size={20} />
                <Film size={20} />
             </div>
            <span>Motion<br/><span className="text-sm uppercase tracking-wide">Array</span></span>
          </div>

        </div>
      </div>
    </section>
  );
};