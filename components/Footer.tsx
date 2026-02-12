import React from 'react';
import { Scissors } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <>
      {/* FINAL CTA */}
      <section className="py-24 bg-black dark:bg-black text-white text-center px-6 border-t border-gray-900 dark:border-gray-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight">
                Run your editing business like a pro.
            </h3>
            <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
                Join thousands of editors who are scaling their business with CutFlow.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors text-lg">
                Start Free Now
                </button>
                 <button className="border border-gray-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-900 transition-colors text-lg">
                Book a Demo
                </button>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <div className="bg-black dark:bg-white text-white dark:text-black p-1 rounded transition-colors">
                    <Scissors size={14} />
                </div>
                <span className="font-bold text-lg tracking-tight text-gray-900 dark:text-white">CutFlow</span>
            </div>
          <div className="text-gray-500 dark:text-gray-400 text-sm">
            © 2026 CutFlow CRM. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
             <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </>
  );
};