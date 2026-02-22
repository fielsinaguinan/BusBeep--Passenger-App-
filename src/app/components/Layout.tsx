import { useState } from 'react';
import { Home, Newspaper, User } from 'lucide-react';
import { Outlet, useLocation, useNavigate } from 'react-router';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  const handleTabClick = (tab: string, path: string) => {
    setActiveTab(tab);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">
        

        
        {/* Main Content Area with Scroll */}
        <div className="flex-1 overflow-y-auto pb-20">
          <Outlet />
        </div>
        
        {/* Bottom Navigation Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="flex justify-around items-center h-16 px-6">
            <button
              onClick={() => handleTabClick('home', '/')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                location.pathname === '/' ? 'text-[#008000]' : 'text-gray-400'
              }`}
              aria-label="Home"
            >
              <Home className="h-6 w-6" />
              <span className="text-xs font-medium">Home</span>
            </button>
            
            <button
              onClick={() => handleTabClick('news', '/news')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                location.pathname === '/news' ? 'text-[#008000]' : 'text-gray-400'
              }`}
              aria-label="News & Updates"
            >
              <Newspaper className="h-6 w-6" />
              <span className="text-xs font-medium">Updates</span>
            </button>
            
            <button
              onClick={() => handleTabClick('profile', '/profile')}
              className={`flex flex-col items-center gap-1 transition-colors ${
                location.pathname === '/profile' ? 'text-[#008000]' : 'text-gray-400'
              }`}
              aria-label="Profile"
            >
              <User className="h-6 w-6" />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}