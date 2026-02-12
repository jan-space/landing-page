import React from 'react';
import { Clock, CheckCircle2, MoreVertical, FileVideo, MessageSquare } from 'lucide-react';

export const ProjectListMock: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col w-full max-w-4xl mx-auto h-[400px] transition-colors duration-200">
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/50">
        <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-200">Active Projects</h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">3 in progress</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30 dark:bg-gray-950/30">
        
        {/* Project Item */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group hover:border-black/10 dark:hover:border-white/10 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center text-red-500 dark:text-red-400">
                    <FileVideo size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Tech Review: iPhone 16</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Client: Linus Tech Tips • Due in 2 days</p>
                </div>
            </div>
            <div className="flex items-center gap-6">
                 <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1 rounded-full">
                    <Clock size={12} />
                    <span>In Review</span>
                </div>
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 border-2 border-white dark:border-gray-800"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-500 border-2 border-white dark:border-gray-800"></div>
                </div>
                <button className="text-gray-400 hover:text-black dark:hover:text-white"><MoreVertical size={16} /></button>
            </div>
        </div>

        {/* Project Item */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group hover:border-black/10 dark:hover:border-white/10 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-500 dark:text-blue-400">
                    <FileVideo size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Vlog #402 - Tokyo Trip</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Client: Ali Abdaal • Due in 5 days</p>
                </div>
            </div>
             <div className="flex items-center gap-6">
                 <div className="flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2.5 py-1 rounded-full">
                    <Clock size={12} />
                    <span>Editing</span>
                </div>
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 border-2 border-white dark:border-gray-800"></div>
                </div>
                <button className="text-gray-400 hover:text-black dark:hover:text-white"><MoreVertical size={16} /></button>
            </div>
        </div>

         {/* Project Item */}
         <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm flex items-center justify-between group hover:border-black/10 dark:hover:border-white/10 transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center text-green-500 dark:text-green-400">
                    <CheckCircle2 size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Corporate Intro 2025</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Client: Motion Array • Delivered yesterday</p>
                </div>
            </div>
             <div className="flex items-center gap-6">
                 <div className="flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full">
                    <CheckCircle2 size={12} />
                    <span>Completed</span>
                </div>
                <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 border-2 border-white dark:border-gray-800"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-500 border-2 border-white dark:border-gray-800"></div>
                    <div className="w-6 h-6 rounded-full bg-gray-400 dark:bg-gray-400 border-2 border-white dark:border-gray-800"></div>
                </div>
                <button className="text-gray-400 hover:text-black dark:hover:text-white"><MoreVertical size={16} /></button>
            </div>
        </div>

        {/* Comment Section Mock */}
        <div className="mt-4 px-2">
            <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={12} className="text-gray-400" />
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Recent Comments</span>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-xs text-gray-600 dark:text-gray-300 italic">
                "Can we change the font in the intro to Helvetica? Otherwise looks great!" - <span className="font-semibold not-italic text-gray-800 dark:text-white">Ali</span>
            </div>
        </div>

      </div>
    </div>
  );
};