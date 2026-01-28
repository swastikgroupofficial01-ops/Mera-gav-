import React from 'react';
import { UserRole, ViewState } from '../types';
import { Icons } from './ui/Icons';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  userRole?: UserRole;
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  unreadCount?: number;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  onChangeView, 
  userRole, 
  title,
  showBack,
  onBack,
  unreadCount = 0
}) => {
  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-slate-200">
      {/* Header */}
      <header className="bg-village-green text-white p-4 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-3">
          {showBack && onBack ? (
             <button onClick={onBack} className="p-1 hover:bg-village-darkGreen rounded-full">
               <Icons.X size={24} />
             </button>
          ) : (
            <div className="bg-white text-village-green p-1.5 rounded-full">
               <Icons.Home size={20} />
            </div>
          )}
          <h1 className="text-xl font-bold tracking-wide truncate max-w-[200px]">{title}</h1>
        </div>
        <button onClick={() => onChangeView('PROFILE')} className="p-1">
          <Icons.User className="text-white/90 hover:text-white" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 relative">
        {children}
      </main>

      {/* Bottom Navigation */}
      {!showBack && (
        <nav className="absolute bottom-0 w-full bg-white border-t border-slate-200 py-2 px-4 flex justify-between items-center z-20 pb-safe">
          <NavButton 
            active={currentView === 'DASHBOARD'} 
            onClick={() => onChangeView('DASHBOARD')} 
            icon={<Icons.Megaphone size={24} />} 
            label="सूचनाएं" 
          />
          <NavButton 
            active={currentView === 'GROUPS'} 
            onClick={() => onChangeView('GROUPS')} 
            icon={<Icons.Users size={24} />} 
            label="समूह" 
          />
          
          {userRole === UserRole.ADMIN && (
            <NavButton 
              active={currentView === 'ADMIN'} 
              onClick={() => onChangeView('ADMIN')} 
              icon={<Icons.Settings size={24} />} 
              label="व्यवस्थापक"
              alert={unreadCount > 0}
            />
          )}
        </nav>
      )}
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label, alert }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, alert?: boolean }) => (
  <button 
    onClick={onClick} 
    className={`flex flex-col items-center justify-center w-16 gap-1 ${active ? 'text-village-green' : 'text-slate-400'}`}
  >
    <div className="relative">
      {icon}
      {alert && <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>}
    </div>
    <span className="text-xs font-medium">{label}</span>
  </button>
);

export default Layout;