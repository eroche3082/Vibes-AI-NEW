import React from 'react';
import Phase2Verification from '@/components/vertex/Phase2Verification';
import EnhancedSidebar from '@/components/layout/EnhancedSidebar';
import EnhancedMobileNav from '@/components/layout/EnhancedMobileNav';
import { SIDEBAR_DATA } from '@/data/sidebarData';
import { useLocation } from 'wouter';

const Phase2VerificationPage = () => {
  const [location] = useLocation();
  
  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden">
      <EnhancedSidebar tabs={SIDEBAR_DATA} currentPath={location} />
      
      <main className="flex-1 md:ml-64 overflow-y-auto">
        <Phase2Verification />
        <EnhancedMobileNav tabs={SIDEBAR_DATA} currentPath={location} />
      </main>
    </div>
  );
};

export default Phase2VerificationPage;