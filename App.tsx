
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { User, Ticket, Message, ViewFilter, TicketStatus, UserRole, TicketPriority, ContextMenuState } from './types';
import { MOCK_TICKETS, MOCK_USERS } from './constants';
import { Sidebar } from './components/Sidebar';
import { TicketList } from './components/TicketList';
import { ConversationThread } from './components/Ticket/ConversationThread';
import { TicketProperties } from './components/Ticket/TicketProperties';
import { CreateTicketModal } from './components/CreateTicketModal';
import { AnalyticsView } from './components/AnalyticsView';
import { AgentProfile } from './components/AgentProfile';
import { ContextMenu } from './components/ContextMenu';

const App: React.FC = () => {
  // State
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentView, setCurrentView] = useState<ViewFilter>('MY_TICKETS');
  const [selectedTicketId, setSelectedTicketId] = useState<string | undefined>();
  const [currentUser] = useState<User>(MOCK_USERS[1]); // Sarah Agent
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);

  // Sync Dark Mode to DOM
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Derived State
  const filteredTickets = useMemo(() => {
    let result = [...tickets];
    
    if (currentView === 'MY_TICKETS') {
      result = result.filter(t => t.assigneeId === currentUser.id && t.status !== TicketStatus.CLOSED);
    } else if (currentView === 'UNASSIGNED') {
      result = result.filter(t => !t.assigneeId);
    } else if (currentView === 'SOLVED') {
      result = result.filter(t => t.status === TicketStatus.SOLVED || t.status === TicketStatus.CLOSED);
    } else if (currentView === 'PENDING') {
      result = result.filter(t => t.status === TicketStatus.PENDING || t.status === TicketStatus.ON_HOLD);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.subject.toLowerCase().includes(q) || 
        t.id.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    return result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [tickets, currentView, currentUser.id, searchQuery]);

  const selectedTicket = useMemo(() => 
    tickets.find(t => t.id === selectedTicketId),
  [tickets, selectedTicketId]);

  // Handlers
  const handleSelectTicket = (id: string) => {
    setSelectedTicketId(id);
  };

  const handleUpdateTicket = useCallback((updates: Partial<Ticket>, ticketId?: string) => {
    const id = ticketId || selectedTicketId;
    if (!id) return;
    setTickets(prev => prev.map(t => 
      t.id === id 
        ? { ...t, ...updates, updatedAt: new Date().toISOString() } 
        : t
    ));
  }, [selectedTicketId]);

  const handleCreateTicket = (data: Partial<Ticket>) => {
    const newTicket: Ticket = {
      id: `T-${1000 + tickets.length + 1}`,
      subject: data.subject || 'No Subject',
      description: data.description || '',
      status: data.status || TicketStatus.NEW,
      priority: data.priority || TicketPriority.NORMAL,
      requesterId: data.requesterId || currentUser.id,
      groupId: data.groupId,
      tags: data.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTickets(prev => [newTicket, ...prev]);
    setSelectedTicketId(newTicket.id);
  };

  const handleAddMessage = (body: string, isInternal: boolean) => {
    if (!selectedTicketId) return;
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      ticketId: selectedTicketId,
      authorId: currentUser.id,
      body,
      isInternal,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, newMessage]);
    
    if (!isInternal && selectedTicket?.status === TicketStatus.NEW) {
       handleUpdateTicket({ status: TicketStatus.OPEN });
    }
  };

  // Right Click Logic
  const handleRightClick = (e: React.MouseEvent, type: ContextMenuState['type'], data?: any) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, type, data });
  };

  const getContextMenuActions = () => {
    if (!contextMenu) return [];
    
    switch (contextMenu.type) {
      case 'TICKET':
        const ticket = contextMenu.data as Ticket;
        return [
          { label: 'Assign to Me', icon: '👤', onClick: () => handleUpdateTicket({ assigneeId: currentUser.id }, ticket.id) },
          { label: 'Resolve Quick', icon: '✅', onClick: () => handleUpdateTicket({ status: TicketStatus.SOLVED }, ticket.id) },
          { label: 'Set Urgent', icon: '🔥', onClick: () => handleUpdateTicket({ priority: TicketPriority.URGENT }, ticket.id) },
          { label: 'Delete Ticket', icon: '🗑️', danger: true, onClick: () => setTickets(ts => ts.filter(t => t.id !== ticket.id)) },
        ];
      case 'SIDEBAR':
        return [
          { label: 'Refresh Views', icon: '🔄', onClick: () => {} },
          { label: 'Create New View', icon: '📁', onClick: () => {} },
          { label: 'Hide Sidebar', icon: '⬅️', onClick: () => {} },
        ];
      default:
        return [
          { label: 'New Ticket', icon: '➕', onClick: () => setIsCreateModalOpen(true) },
          { label: 'Search...', icon: '🔍', onClick: () => document.getElementById('search-input')?.focus() },
        ];
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;

      const currentIndex = filteredTickets.findIndex(t => t.id === selectedTicketId);
      if (e.key === 'j') {
        const next = filteredTickets[currentIndex + 1];
        if (next) setSelectedTicketId(next.id);
      } else if (e.key === 'k') {
        const prev = filteredTickets[currentIndex - 1];
        if (prev) setSelectedTicketId(prev.id);
      } else if (e.key === '/') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredTickets, selectedTicketId]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 transition-colors">
      <Sidebar 
        currentView={currentView} 
        setView={(v) => { setCurrentView(v); setSelectedTicketId(undefined); }} 
        currentUser={currentUser}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onContextMenu={(e) => handleRightClick(e, 'SIDEBAR')}
      />

      <main className="flex-1 flex flex-col min-w-0" onContextMenu={(e) => handleRightClick(e, 'GENERAL')}>
        <header className="h-14 border-b dark:border-slate-700 flex items-center px-6 justify-between bg-white dark:bg-slate-800 shrink-0 z-30 transition-colors">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
             <div className="relative w-full">
               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
               <input 
                 id="search-input"
                 type="text" 
                 placeholder="Search tickets or tags... (/)"
                 className="w-full bg-gray-100 dark:bg-slate-700 border-none rounded-lg py-1.5 pl-9 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-slate-200"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-xs text-gray-400 dark:text-slate-500 font-medium hidden sm:block">Sarah Agent (Level 4)</div>
             <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-100 dark:border-indigo-900/50 uppercase">
               {currentUser.name[0]}
             </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden relative">
          {currentView === 'DASHBOARD' ? (
            <AnalyticsView tickets={tickets} />
          ) : currentView === 'AGENT_PROFILE' ? (
            <AgentProfile user={currentUser} tickets={tickets} />
          ) : (
            <>
              <div className={`transition-all duration-300 flex flex-col min-w-0 ${selectedTicketId ? 'w-1/3 border-r dark:border-slate-700' : 'w-full'}`}>
                <TicketList 
                  tickets={filteredTickets} 
                  selectedTicketId={selectedTicketId}
                  onSelect={handleSelectTicket}
                  viewTitle={currentView}
                  onAddTicket={() => setIsCreateModalOpen(true)}
                  onContextMenu={(e, t) => handleRightClick(e, 'TICKET', t)}
                />
              </div>

              {selectedTicket && (
                <div className="flex-1 flex overflow-hidden animate-in slide-in-from-right-4 duration-300">
                  <div className="flex-1 flex flex-col min-w-0">
                    <ConversationThread 
                      ticket={selectedTicket}
                      messages={messages.filter(m => m.ticketId === selectedTicket.id)}
                      currentUser={currentUser}
                      onAddMessage={handleAddMessage}
                    />
                  </div>
                  <div className="w-80 shrink-0">
                    <TicketProperties 
                      ticket={selectedTicket} 
                      onUpdate={handleUpdateTicket} 
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Global Shortcut Tooltip - Bottom Center */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
           <div className="bg-slate-800/90 dark:bg-slate-700/90 text-slate-100 px-4 py-2 rounded-full shadow-2xl backdrop-blur-md flex gap-4 text-xs font-medium border border-slate-600/50 animate-in slide-in-from-bottom-8 duration-500">
              <span className="flex items-center gap-1.5"><kbd className="bg-slate-600 px-1.5 py-0.5 rounded border border-slate-500 text-[10px]">J</kbd> Next</span>
              <span className="flex items-center gap-1.5"><kbd className="bg-slate-600 px-1.5 py-0.5 rounded border border-slate-500 text-[10px]">K</kbd> Prev</span>
              <span className="flex items-center gap-1.5"><kbd className="bg-slate-600 px-1.5 py-0.5 rounded border border-slate-500 text-[10px]">/</kbd> Search</span>
              <div className="w-[1px] h-4 bg-slate-600 mx-1"></div>
              <span className="text-slate-400">Right-click for quick actions</span>
           </div>
        </div>
      </main>

      {contextMenu && (
        <ContextMenu 
          state={contextMenu} 
          onClose={() => setContextMenu(null)} 
          actions={getContextMenuActions()}
        />
      )}

      <CreateTicketModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSubmit={handleCreateTicket}
        requesterId={currentUser.id}
      />
    </div>
  );
};

export default App;
