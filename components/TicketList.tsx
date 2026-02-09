
import React from 'react';
import { Ticket, TicketStatus, TicketPriority } from '../types';
import { Badge } from './common/Badge';
import { STATUS_COLORS, PRIORITY_COLORS, MOCK_USERS } from '../constants';

interface TicketListProps {
  tickets: Ticket[];
  selectedTicketId?: string;
  onSelect: (id: string) => void;
  viewTitle: string;
  onAddTicket: () => void;
  onContextMenu: (e: React.MouseEvent, ticket: Ticket) => void;
}

export const TicketList: React.FC<TicketListProps> = ({ tickets, selectedTicketId, onSelect, viewTitle, onAddTicket, onContextMenu }) => {
  const getRequester = (id: string) => MOCK_USERS.find(u => u.id === id)?.name || 'Unknown';

  const isOverdue = (deadline?: string) => {
    if (!deadline) return false;
    return new Date(deadline).getTime() < Date.now();
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-800 overflow-hidden h-full">
      <div className="px-6 py-4 border-b dark:border-slate-700 flex items-center justify-between bg-white dark:bg-slate-800 shrink-0">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white capitalize">{viewTitle.toLowerCase().replace('_', ' ')} ({tickets.length})</h2>
        <div className="flex gap-2">
           <button className="px-3 py-1.5 border border-gray-200 dark:border-slate-700 rounded text-xs font-semibold text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">Filters</button>
           <button 
             onClick={onAddTicket}
             className="px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
           >
             + New Ticket
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left border-collapse table-fixed">
          <thead className="sticky top-0 bg-white dark:bg-slate-800 border-b dark:border-slate-700 z-10">
            <tr className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
              <th className="px-6 py-3 w-28">Status</th>
              <th className="px-6 py-3">Subject</th>
              <th className="px-6 py-3 w-32">Requester</th>
              <th className="px-6 py-3 w-24">Priority</th>
              <th className="px-6 py-3 w-28 text-right">SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center text-gray-400">
                  <div className="text-5xl mb-4">✨</div>
                  <p className="font-medium text-gray-500">Inbox Zero!</p>
                  <p className="text-sm">No tickets matching this view.</p>
                </td>
              </tr>
            ) : (
              tickets.map((t) => (
                <tr 
                  key={t.id} 
                  onClick={() => onSelect(t.id)}
                  onContextMenu={(e) => onContextMenu(e, t)}
                  className={`group cursor-pointer hover:bg-gray-50/80 dark:hover:bg-slate-700/50 transition-all ${selectedTicketId === t.id ? 'ticket-row-active' : ''}`}
                >
                  <td className="px-6 py-4">
                    <Badge colorClass={STATUS_COLORS[t.status]} variant="outline" className="w-full flex justify-center text-[9px] font-bold uppercase tracking-wider">
                      {t.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">
                      {t.subject}
                    </div>
                    <div className="flex gap-1 mt-1">
                      {t.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[9px] text-gray-400 dark:text-slate-500 bg-gray-50 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-gray-100 dark:border-slate-700">#{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-gray-600 dark:text-slate-400 truncate">{getRequester(t.requesterId)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase ${PRIORITY_COLORS[t.priority]}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {t.slaDeadline ? (
                      <span className={`text-[10px] font-bold ${isOverdue(t.slaDeadline) ? 'text-red-600' : 'text-emerald-600'}`}>
                        {isOverdue(t.slaDeadline) ? 'Overdue' : '2h left'}
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-300 dark:text-slate-600">-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
