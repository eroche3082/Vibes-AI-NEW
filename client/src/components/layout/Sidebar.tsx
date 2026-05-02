import { useState } from 'react';
import { Link } from 'wouter';
import { LoginButton } from '@/components/auth/LoginButton';
import { useAuthContext } from '@/components/auth/AuthProvider';

interface SidebarProps {
  tabs: {
    path: string;
    label: string;
    icon: string;
  }[];
  currentPath: string;
}

const Sidebar = ({ tabs, currentPath }: SidebarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const { user, isAuthenticated } = useAuthContext();
  
  return (
    <aside className={`w-full md:w-64 bg-background md:h-full flex flex-col z-10 md:fixed ${isMobileMenuOpen ? 'h-screen' : 'h-auto'}`}>
      <div className="p-4 flex justify-between items-center border-b border-gray-800">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="font-space font-bold text-white">V</span>
          </div>
          <h1 className="ml-2 font-space font-bold text-lg text-white">Vibra AI</h1>
        </div>
        <button 
          className="md:hidden text-gray-400 hover:text-white"
          onClick={toggleMobileMenu}
        >
          <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`}></i>
        </button>
      </div>

      <nav className={`flex-1 py-4 overflow-y-auto ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <ul className="space-y-1 px-2">
          {tabs.map((tab) => (
            <li key={tab.path}>
              <Link href={tab.path}>
                <div className={`sidebar-menu-item flex items-center px-4 py-2.5 text-sm font-medium rounded-lg ${currentPath === tab.path ? 'active' : 'text-gray-300 hover:text-white'} cursor-pointer`}>
                  <i className={`${tab.icon} mr-3 text-lg`}></i>
                  <span>{tab.label}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`p-4 border-t border-gray-800 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <div className="glass-card rounded-xl p-3">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-primary/20 overflow-hidden flex items-center justify-center">
              {isAuthenticated && user?.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || "Profile"} className="w-full h-full object-cover" />
              ) : (
                <i className="ri-user-line text-xl text-primary"></i>
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">
                {isAuthenticated ? (user?.displayName || "User") : "Guest User"}
              </p>
              <p className="text-xs text-muted-foreground">Festival Enthusiast</p>
            </div>
          </div>
          <div className="mt-3">
            <LoginButton />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
