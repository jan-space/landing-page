import React, { useState } from 'react';
import { Menu, X, Scissors, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-50 dark:border-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="bg-black dark:bg-white text-white dark:text-black p-1.5 rounded-lg transition-colors">
            <Scissors size={20} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors">CutFlow</span>
            <span className="text-lg font-normal text-gray-500 dark:text-gray-400 transition-colors">CRM</span>
          </div>
        </div>
        
        <nav className="hidden md:flex gap-10 text-sm font-medium">
          <button className="hover:text-black dark:hover:text-white text-gray-600 dark:text-gray-400 transition-colors cursor-pointer">Features</button>
          <button className="hover:text-black dark:hover:text-white text-gray-600 dark:text-gray-400 transition-colors cursor-pointer">Pricing</button>
          <button className="hover:text-black dark:hover:text-white text-gray-600 dark:text-gray-400 transition-colors cursor-pointer">Testimonials</button>
          <button className="hover:text-black dark:hover:text-white text-gray-600 dark:text-gray-400 transition-colors cursor-pointer">FAQ</button>
        </nav>
        
        <div className="hidden md:flex gap-4 items-center">
             <button 
                onClick={toggleTheme}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle Dark Mode"
             >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <button className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                Start Free
             </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
            <button 
                onClick={toggleTheme}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
             >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
            <button className="text-gray-600 dark:text-gray-300" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 p-6 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5">
          <button className="text-left text-gray-600 dark:text-gray-300 font-medium py-2" onClick={() => setIsOpen(false)}>Features</button>
          <button className="text-left text-gray-600 dark:text-gray-300 font-medium py-2" onClick={() => setIsOpen(false)}>Pricing</button>
          <button className="text-left text-gray-600 dark:text-gray-300 font-medium py-2" onClick={() => setIsOpen(false)}>Testimonials</button>
          <hr className="border-gray-100 dark:border-gray-800"/>
          <button className="bg-black dark:bg-white text-white dark:text-black px-4 py-3 rounded-lg text-sm font-medium w-full mt-2">
            Start Free
          </button>
        </div>
      )}
    </header>
  );
};