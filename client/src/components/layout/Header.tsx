import { useState } from 'react';

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <header className="sticky top-0 z-10 bg-app-dark/80 backdrop-blur-md border-b border-gray-800 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="font-space font-bold text-lg md:text-xl text-white">{title}</h2>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative md:w-64">
            <input 
              type="text" 
              placeholder="Search festivals, artists..." 
              className="bg-app-dark-light w-full pl-10 pr-4 py-2 rounded-lg text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-magenta/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <i className="ri-search-line absolute left-3 top-2.5 text-gray-400"></i>
          </div>
          
          <button className="p-2 rounded-lg bg-app-dark-light hover:bg-app-dark-lighter text-gray-300">
            <i className="ri-notification-3-line text-lg"></i>
          </button>
          
          <button className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-magenta to-violet-deep px-4 py-2 rounded-lg text-white text-sm font-medium">
            <i className="ri-ai-generate text-lg"></i>
            <span>Ask Vibra</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
