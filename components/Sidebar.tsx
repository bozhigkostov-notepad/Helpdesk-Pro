
import React from 'react';
import { User, UserRole, ViewFilter } from '../types';

interface SidebarProps {
  currentView: ViewFilter;
  setView: (view: ViewFilter) => void;
  currentUser: User;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onContextMenu: (e: React.MouseEvent) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  setView, 
  currentUser, 
  isDarkMode, 
  onToggleDarkMode,
  onContextMenu
}) => {
  const views = [
    { id: 'MY_TICKETS', label: 'My Tickets', icon: '👤' },
    { id: 'UNASSIGNED', label: 'Unassigned', icon: '📥' },
    { id: 'ALL', label: 'All Tickets', icon: '📋' },
    { id: 'SOLVED', label: 'Recently Solved', icon: '✅' },
  ];

  return (
    <div 
      className="w-64 bg-[#03363D] h-full text-white flex flex-col shrink-0 relative transition-colors"
      onContextMenu={onContextMenu}
    >
      <div className="p-4 mb-4 border-b border-[#044C56] flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center font-bold text-lg shadow-inner">H</div>
          <span className="font-bold tracking-tight text-lg">Helpdesk Pro</span>
        </div>
        <button 
          onClick={onToggleDarkMode}
          className="p-1.5 rounded-lg bg-[#044C56] hover:bg-[#0A3F47] transition-colors text-lg"
          title="Toggle Dark Mode"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 px-2 overflow-y-auto">
        <button
          onClick={() => setView('DASHBOARD')}
          className={`w-full text-left px-4 py-2.5 rounded text-sm font-medium flex items-center gap-3 transition-all ${
            currentView === 'DASHBOARD' ? 'bg-[#154B54] text-white shadow-sm' : 'text-[#A0B8BC] hover:bg-[#0A3F47] hover:text-white'
          }`}
        >
          <span className="text-lg">📊</span>
          Global Dashboard
        </button>

        <div className="text-[10px] font-bold text-[#6D8C91] uppercase tracking-widest px-4 py-2 mt-6">Views</div>
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setView(view.id as ViewFilter)}
            className={`w-full text-left px-4 py-2.5 rounded text-sm font-medium flex items-center gap-3 transition-all ${
              currentView === view.id ? 'bg-[#154B54] text-white shadow-sm' : 'text-[#A0B8BC] hover:bg-[#0A3F47] hover:text-white'
            }`}
          >
            <span className="text-lg opacity-70">{view.icon}</span>
            {view.label}
          </button>
        ))}

        {currentUser.role === UserRole.ADMIN && (
          <>
            <div className="text-[10px] font-bold text-[#6D8C91] uppercase tracking-widest px-4 py-2 mt-6">Management</div>
            <button className="w-full text-left px-4 py-2.5 rounded text-sm font-medium text-[#A0B8BC] hover:bg-[#0A3F47] hover:text-white flex items-center gap-3">
              <span>👥</span> Agents
            </button>
            <button className="w-full text-left px-4 py-2.5 rounded text-sm font-medium text-[#A0B8BC] hover:bg-[#0A3F47] hover:text-white flex items-center gap-3">
              <span>⚙️</span> Settings
            </button>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-[#044C56] mt-auto">
        <div 
          className={`flex items-center gap-3 group cursor-pointer p-2 rounded-xl transition-all ${currentView === 'AGENT_PROFILE' ? 'bg-[#154B54]' : 'hover:bg-[#0A3F47]'}`}
          onClick={() => setView('AGENT_PROFILE')}
        >
          <img src={currentUser.avatar} className="w-9 h-9 rounded-full border-2 border-white/20 transition-transform group-hover:scale-105" alt="Profile" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentUser.name}</p>
            <p className="text-[10px] text-[#A0B8BC] uppercase tracking-wide truncate">View Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
};
