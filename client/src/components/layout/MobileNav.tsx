import { Link } from 'wouter';

interface MobileNavProps {
  tabs: {
    path: string;
    label: string;
    icon: string;
  }[];
  currentPath: string;
}

const MobileNav = ({ tabs, currentPath }: MobileNavProps) => {
  // Only show first 5 items in the mobile navigation
  const navItems = tabs.slice(0, 5);
  
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-background border-t border-gray-800 z-10">
      <div className="flex justify-around py-3">
        {navItems.map((tab) => (
          <Link key={tab.path} href={tab.path}>
            <div className={`flex flex-col items-center cursor-pointer ${currentPath === tab.path ? 'text-primary' : 'text-gray-400'}`}>
              <i className={`${tab.icon} text-xl`}></i>
              <span className="text-xs mt-1">{tab.label.split(' ')[0]}</span>
            </div>
          </Link>
        ))}
        <button className="flex flex-col items-center text-gray-400">
          <i className="ri-ai-generate text-xl"></i>
          <span className="text-xs mt-1">VIBRA</span>
        </button>
      </div>
    </div>
  );
};

export default MobileNav;
