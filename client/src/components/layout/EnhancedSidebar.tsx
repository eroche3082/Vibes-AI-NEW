import React, { useState } from 'react';
import { Link } from 'wouter';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { SidebarItem } from '@/data/sidebarData';

interface EnhancedSidebarProps {
  tabs: SidebarItem[];
  currentPath: string;
}

const EnhancedSidebar = ({ tabs, currentPath }: EnhancedSidebarProps) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  
  const toggleSubMenu = (label: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };
  
  return (
    <div className="hidden md:block fixed w-64 h-full bg-background border-r">
      <div className="flex items-center justify-center h-16 border-b">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
          Vibra AI Platform
        </h1>
      </div>
      
      <div className="overflow-y-auto h-[calc(100%-4rem)]">
        <ul className="py-4">
          {tabs.map((tab, index) => (
            <li key={index} className="mb-1">
              {tab.subtabs && tab.subtabs.length > 0 ? (
                <div className="flex flex-col">
                  <div 
                    className={`flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-muted/50 ${
                      currentPath === tab.path ? 'bg-muted/80 font-medium' : ''
                    }`}
                    onClick={() => toggleSubMenu(tab.label)}
                  >
                    <div className="flex items-center">
                      <i className={`${tab.icon} mr-3 text-lg`}></i>
                      <span>{tab.label}</span>
                    </div>
                    {expandedItems[tab.label] ? 
                      <ChevronDown className="h-4 w-4" /> : 
                      <ChevronRight className="h-4 w-4" />
                    }
                  </div>
                  
                  {expandedItems[tab.label] && (
                    <ul className="pl-8 py-1">
                      {tab.subtabs.map((subtab, subIndex) => (
                        <li key={subIndex} className="mb-1">
                          <Link href={subtab.path}>
                            <div className={`flex items-center px-4 py-2 text-sm hover:bg-muted/30 rounded cursor-pointer ${
                              currentPath === subtab.path ? 'bg-muted/60 font-medium' : ''
                            }`}>
                              <i className={`${subtab.icon} mr-3 text-lg`}></i>
                              <span>{subtab.label}</span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link href={tab.path}>
                  <div className={`flex items-center px-4 py-2 hover:bg-muted/50 cursor-pointer ${
                    currentPath === tab.path ? 'bg-muted/80 font-medium' : ''
                  }`}>
                    <i className={`${tab.icon} mr-3 text-lg`}></i>
                    <span>{tab.label}</span>
                  </div>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default EnhancedSidebar;