import React from 'react';
import { DashboardMock } from './DashboardMock';
import { Scissors } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-5 max-w-xl">
            <div className="flex items-center gap-2 mb-6">
                <span className="text-gray-400 dark:text-gray-500 font-medium text-lg tracking-tight flex items-center gap-1">
                   Create your <div className="bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-300 rounded-full p-0.5"><Scissors size={12}/></div>
                </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-medium tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              CRM built for video editors who want to grow.
            </h1>
            
            <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed mb-8 max-w-md">
              Track clients, manage projects, follow payments, and close more deals — all in one simple workspace.
            </p>

            <div className="flex flex-row gap-4">
              <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-black dark:hover:bg-gray-100 transition-all shadow-lg shadow-gray-200/50 dark:shadow-none">
                Start Free
              </button>
              <button className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative w-full">
             {/* General Background Ambience */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-purple-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-full blur-3xl opacity-60 -z-20 transition-colors duration-500"></div>
             
             <div className="relative transform lg:scale-[1.1] lg:translate-x-6 origin-center">
                {/* Premium SaaS Hero Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] rounded-full bg-[radial-gradient(circle_at_center,_#4F7CFF_0%,_#7C5CFF_40%,_transparent_70%)] blur-[120px] opacity-40 -z-10 dark:opacity-40 pointer-events-none"></div>
                <DashboardMock />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};