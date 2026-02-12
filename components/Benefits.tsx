import React from 'react';
import { TrendingUp, FolderOpen, DollarSign } from 'lucide-react';

export const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-black dark:bg-black text-white transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 text-center">
          
          <div className="flex flex-col items-center">
             <div className="mb-6 p-4 rounded-full bg-white/10 text-blue-400">
                <TrendingUp size={32} />
             </div>
            <h4 className="text-2xl font-bold">Close more deals</h4>
            <p className="text-gray-400 mt-4 leading-relaxed">
                Never lose track of a lead again. Automated follow-ups ensure you stay top of mind with potential clients.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="mb-6 p-4 rounded-full bg-white/10 text-purple-400">
                <FolderOpen size={32} />
             </div>
            <h4 className="text-2xl font-bold">Stay organized</h4>
            <p className="text-gray-400 mt-4 leading-relaxed">
                Manage multiple projects and clients easily without the mental overload. Keep assets and feedback in one place.
            </p>
          </div>

          <div className="flex flex-col items-center">
             <div className="mb-6 p-4 rounded-full bg-white/10 text-green-400">
                <DollarSign size={32} />
             </div>
            <h4 className="text-2xl font-bold">Get paid faster</h4>
            <p className="text-gray-400 mt-4 leading-relaxed">
                Track pending and completed payments. Send professional invoices that get paid on time, every time.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};