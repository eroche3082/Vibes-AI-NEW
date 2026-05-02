import React from 'react';
import { Link } from 'wouter';
import { SidebarItem } from '@/data/sidebarData';

interface EnhancedMobileNavProps {
  tabs: SidebarItem[];
  currentPath: string;
}

const EnhancedMobileNav = ({ tabs, currentPath }: EnhancedMobileNavProps) => {
  // Filter tabs to display only main-level tabs without submenu items
  const mainTabs = tabs.filter(tab => !tab.subtabs || tab.subtabs.length === 0).slice(0, 5);
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-40">
      <nav className="flex justify-around">
        {mainTabs.map((tab, index) => (
          <Link key={index} href={tab.path}>
            <div className={`flex flex-col items-center justify-center py-2 px-3 cursor-pointer ${
              currentPath === tab.path ? 'text-primary' : 'text-muted-foreground'
            }`}>
              <i className={`${tab.icon} text-xl`}></i>
              <span className="text-xs mt-1">{tab.label.split(' ')[0]}</span>
            </div>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default EnhancedMobileNav;