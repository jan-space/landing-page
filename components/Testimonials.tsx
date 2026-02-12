import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-200 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Loved by editors</h3>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Join thousands of creators who organize their work with CutFlow.</p>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
          
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative transition-colors">
             <div className="flex text-yellow-400 mb-4">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
             </div>
            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-6">"This replaced my messy spreadsheets. I finally know exactly how much money is coming in next month."</p>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <img src="https://picsum.photos/100/100?random=1" alt="Avatar" className="w-full h-full rounded-full object-cover" />
                </div>
                <div>
                    <div className="font-bold text-sm text-gray-900 dark:text-white">Sarah Jenkins</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Freelance Editor</div>
                </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative transition-colors">
             <div className="flex text-yellow-400 mb-4">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
             </div>
            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-6">"Now I track all clients in one place. The project pipeline view saved me from missing a deadline last week."</p>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full">
                     <img src="https://picsum.photos/100/100?random=2" alt="Avatar" className="w-full h-full rounded-full object-cover" />
                </div>
                <div>
                    <div className="font-bold text-sm text-gray-900 dark:text-white">Mike Chen</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">YouTube Strategist</div>
                </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative transition-colors">
             <div className="flex text-yellow-400 mb-4">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
             </div>
            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed mb-6">"Helped me organize projects and payments. The automated invoices alone are worth the subscription."</p>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full">
                     <img src="https://picsum.photos/100/100?random=3" alt="Avatar" className="w-full h-full rounded-full object-cover" />
                </div>
                <div>
                    <div className="font-bold text-sm text-gray-900 dark:text-white">Jessica Lee</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Agency Owner</div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};