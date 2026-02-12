import React from 'react';
import { ProjectListMock } from './ProjectListMock';
import { Check } from 'lucide-react';

export const ProductPreview: React.FC = () => {
  return (
    <section className="py-24 overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <div className="order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full blur-3xl opacity-70 transition-colors"></div>
            <ProjectListMock />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            See your entire business at a glance
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mt-6 text-lg">
            Track leads, projects, and payments in one clean dashboard built for editors. No more switching between email, spreadsheets, and to-do lists.
          </p>

          <ul className="mt-8 space-y-4">
            {[
                "Visual project timeline view",
                "Automated payment reminders",
                "Client portal for asset sharing",
                "Revision tracking history"
            ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                        <Check size={14} />
                    </div>
                    {item}
                </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};