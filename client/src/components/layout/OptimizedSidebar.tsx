import { useState } from 'react';
import { Link } from 'wouter';
import { LoginButton } from '@/components/auth/LoginButton';
import { useAuthContext } from '@/components/auth/AuthProvider';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronRight, AlertCircle } from 'lucide-react';
import { SubTab, SidebarTab } from '@/data/optimizedTabs';

type OptimizedSidebarProps = {
  tabs: SidebarTab[];
  currentPath: string;
};

const OptimizedSidebar = ({ tabs, currentPath }: OptimizedSidebarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    'MAIN EXPERIENCE', 
    'AI INTELLIGENCE', 
    'USER INTERACTIONS'
  ]);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupName) 
        ? prev.filter(name => name !== groupName)
        : [...prev, groupName]
    );
  };
  
  const { user, isAuthenticated } = useAuthContext();
  
  return (
    <aside className={`w-full md:w-64 bg-background md:h-full flex flex-col z-10 md:fixed ${isMobileMenuOpen ? 'h-screen' : 'h-auto'}`}>
      <div className="p-4 flex justify-between items-center border-b border-gray-800">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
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
            <li key={tab.label}>
              {tab.children ? (
                <Collapsible 
                  open={expandedGroups.includes(tab.label)} 
                  onOpenChange={() => toggleGroup(tab.label)}
                  className="w-full"
                >
                  <CollapsibleTrigger className="w-full">
                    <div className="sidebar-group-item flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg text-gray-300 hover:text-white cursor-pointer">
                      <div className="flex items-center">
                        <i className={`${tab.icon} mr-3 text-lg`}></i>
                        <span>{tab.label}</span>
                        {tab.isBeta && (
                          <Badge variant="outline" className="ml-2 bg-amber-500/20 text-amber-500 border-amber-500/50">BETA</Badge>
                        )}
                      </div>
                      {expandedGroups.includes(tab.label) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <ul className="ml-6 mt-1 space-y-1 border-l border-gray-800 pl-2">
                      {tab.children.map((subTab) => (
                        <li key={subTab.path + subTab.label}>
                          {subTab.comingSoon ? (
                            <div className="sidebar-menu-item flex items-center justify-between px-4 py-2 text-sm rounded-lg text-gray-500 cursor-not-allowed">
                              <div className="flex items-center">
                                <i className={`${subTab.icon} mr-3 text-lg`}></i>
                                <span>{subTab.label}</span>
                              </div>
                              <Badge variant="outline" className="ml-2 bg-blue-500/10 text-blue-400 border-blue-500/30 text-xs">
                                Soon
                              </Badge>
                            </div>
                          ) : (
                            <Link href={subTab.path}>
                              <div className={`sidebar-menu-item flex items-center justify-between px-4 py-2 text-sm rounded-lg ${
                                currentPath === subTab.path 
                                  ? 'active bg-primary/10 text-primary' 
                                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                                } cursor-pointer ${
                                  subTab.priority === 'high' ? 'border-l-2 border-primary' : ''
                                }`}
                              >
                                <div className="flex items-center">
                                  <i className={`${subTab.icon} mr-3 text-lg`}></i>
                                  <span>{subTab.label}</span>
                                </div>
                                <div className="flex items-center">
                                  {subTab.isBeta && (
                                    <Badge variant="outline" className="ml-2 bg-amber-500/20 text-amber-500 border-amber-500/50 text-[10px] px-1.5 py-0">BETA</Badge>
                                  )}
                                  {subTab.priority === 'high' && (
                                    <span className="ml-1 w-2 h-2 rounded-full bg-green-500"></span>
                                  )}
                                </div>
                              </div>
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              ) : tab.path ? (
                <Link href={tab.path}>
                  <div className={`sidebar-menu-item flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg ${
                    currentPath === tab.path 
                      ? 'active bg-primary/10 text-primary' 
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                    } cursor-pointer`}
                  >
                    <div className="flex items-center">
                      <i className={`${tab.icon} mr-3 text-lg`}></i>
                      <span>{tab.label}</span>
                    </div>
                    {tab.isBeta && (
                      <Badge variant="outline" className="ml-2 bg-amber-500/20 text-amber-500 border-amber-500/50">BETA</Badge>
                    )}
                  </div>
                </Link>
              ) : (
                <div className="sidebar-menu-item flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg text-gray-500 cursor-not-allowed">
                  <div className="flex items-center">
                    <i className={`${tab.icon} mr-3 text-lg`}></i>
                    <span>{tab.label}</span>
                  </div>
                  <Badge variant="outline" className="ml-2 bg-blue-500/10 text-blue-400 border-blue-500/30 text-xs">
                    Soon
                  </Badge>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className={`p-4 border-t border-gray-800 ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <div className="glass-card rounded-xl p-3">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-md bg-primary/20 overflow-hidden flex items-center justify-center">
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

export default OptimizedSidebar;