import React from 'react';
import { Check } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white dark:bg-gray-900 transition-colors duration-200 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Simple, transparent pricing</h3>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Start for free, upgrade as you scale your editing business.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-10 max-w-5xl mx-auto">
          
          <div className="border border-gray-200 dark:border-gray-800 p-8 rounded-2xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors bg-white dark:bg-gray-900">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">Free</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">For new freelancers</p>
            <p className="text-4xl font-extrabold mt-6 text-gray-900 dark:text-white">$0</p>
            <p className="text-gray-400 text-sm font-medium">forever</p>
            
            <button className="mt-8 w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Start Free
            </button>
            
            <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>Manage up to 3 clients</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>Basic project tracking</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>1 GB Storage</span>
                </div>
            </div>
          </div>

          <div className="border border-black dark:border-gray-700 bg-gray-900 dark:bg-gray-800 text-white p-8 rounded-2xl shadow-2xl relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Most Popular</div>
            <h4 className="text-xl font-bold">Pro</h4>
            <p className="text-gray-400 text-sm mt-1">For growing editors</p>
            <p className="text-4xl font-extrabold mt-6">$9</p>
            <p className="text-gray-400 text-sm font-medium">/month</p>

            <button className="mt-8 w-full bg-white text-black font-semibold px-4 py-3 rounded-xl hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>

            <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-green-400" />
                    <span>Unlimited clients</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-green-400" />
                    <span>Advanced pipeline view</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-green-400" />
                    <span>50 GB Storage</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Check size={16} className="text-green-400" />
                    <span>Client Portal</span>
                </div>
            </div>
          </div>

          <div className="border border-gray-200 dark:border-gray-800 p-8 rounded-2xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors bg-white dark:bg-gray-900">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white">Studio</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">For small agencies</p>
            <p className="text-4xl font-extrabold mt-6 text-gray-900 dark:text-white">$19</p>
            <p className="text-gray-400 text-sm font-medium">/month</p>
            
            <button className="mt-8 w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                Upgrade
            </button>
             <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>Everything in Pro</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>Team members (up to 3)</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>1 TB Storage</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={16} className="text-gray-400 dark:text-gray-500" />
                    <span>White-label invoices</span>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};