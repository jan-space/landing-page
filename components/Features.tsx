import React from 'react';
import { Target, FolderKanban, Wallet, Users } from 'lucide-react';
import { DashboardMock } from './DashboardMock';

const features = [
  {
    icon: <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    title: "Lead Tracking",
    desc: "Track every potential client from first message to deal closed.",
    bgColor: "bg-blue-50 dark:bg-blue-900/20"
  },
  {
    icon: <FolderKanban className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    title: "Project Management",
    desc: "Know what's in progress, in revision, or delivered.",
    bgColor: "bg-purple-50 dark:bg-purple-900/20"
  },
  {
    icon: <Wallet className="w-5 h-5 text-green-600 dark:text-green-400" />,
    title: "Payment Overview",
    desc: "See who paid, who hasn't, and your monthly income.",
    bgColor: "bg-green-50 dark:bg-green-900/20"
  },
  {
    icon: <Users className="w-5 h-5 text-orange-600 dark:text-orange-400" />,
    title: "Client CRM",
    desc: "Store all client details in one place.",
    bgColor: "bg-orange-50 dark:bg-orange-900/20"
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
                    Everything you need to run your editing business
                </h2>
                <p className="text-lg text-gray-500 dark:text-gray-400 mb-12">
                    Powerful yet simple tools made for video creators.
                </p>

                <div className="space-y-6">
                    {features.map((f, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-default group border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                            <div className={`flex-shrink-0 w-12 h-12 ${f.bgColor} rounded-xl flex items-center justify-center transition-colors`}>
                                {f.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{f.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                                    {f.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative">
                 <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl transform rotate-3 scale-105 transition-colors"></div>
                 <div className="relative shadow-2xl rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors">
                     <DashboardMock />
                 </div>
            </div>

        </div>
      </div>
    </section>
  );
};