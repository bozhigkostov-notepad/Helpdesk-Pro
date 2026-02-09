
import React from 'react';
import { Ticket, TicketStatus, TicketPriority, UserRole } from '../types';
import { MOCK_USERS } from '../constants';

interface AnalyticsViewProps {
  tickets: Ticket[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tickets }) => {
  const agents = MOCK_USERS.filter(u => u.role !== UserRole.CUSTOMER);
  
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === TicketStatus.OPEN || t.status === TicketStatus.NEW).length,
    solved: tickets.filter(t => t.status === TicketStatus.SOLVED || t.status === TicketStatus.CLOSED).length,
    urgent: tickets.filter(t => t.priority === TicketPriority.URGENT).length,
  };

  return (
    <div className="flex-1 p-8 bg-gray-50 dark:bg-slate-900 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">Performance Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Tickets', value: stats.total, icon: '📋', color: 'text-gray-600 dark:text-gray-400' },
            { label: 'Unsolved', value: stats.open, icon: '🔴', color: 'text-red-600 dark:text-red-400' },
            { label: 'Urgent', value: stats.urgent, icon: '🔥', color: 'text-orange-600 dark:text-orange-400' },
            { label: 'Resolved', value: stats.solved, icon: '✅', color: 'text-emerald-600 dark:text-emerald-400' },
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{item.value}</div>
              <div className={`text-xs font-bold uppercase tracking-wider mt-1 ${item.color}`}>{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border dark:border-slate-700">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Distribution by Priority</h3>
            <div className="space-y-4">
              {Object.values(TicketPriority).map(p => {
                const count = tickets.filter(t => t.priority === p).length;
                const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
                return (
                  <div key={p}>
                    <div className="flex justify-between text-xs font-medium mb-1 dark:text-slate-300">
                      <span>{p}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${p === 'URGENT' ? 'bg-red-500' : p === 'HIGH' ? 'bg-orange-400' : 'bg-indigo-400'}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border dark:border-slate-700">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Distribution by Status</h3>
            <div className="flex items-end justify-around h-48 pt-4">
              {Object.values(TicketStatus).map(s => {
                const count = tickets.filter(t => t.status === s).length;
                const height = stats.total > 0 ? (count / Math.max(...Object.values(TicketStatus).map(st => tickets.filter(t => t.status === st).length), 1)) * 100 : 0;
                return (
                  <div key={s} className="flex flex-col items-center flex-1">
                    <div className="text-[10px] font-bold text-gray-400 mb-2">{count}</div>
                    <div 
                      className="w-8 bg-indigo-500 dark:bg-indigo-400 rounded-t-sm transition-all duration-1000"
                      style={{ height: `${height}%` }}
                    ></div>
                    <div className="text-[9px] font-bold uppercase mt-2 text-gray-500 dark:text-slate-500 rotate-45 origin-left">{s}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border dark:border-slate-700">
           <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Agent Performance Metrics</h3>
           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-[11px] uppercase font-bold text-gray-400 border-b dark:border-slate-700">
                    <th className="pb-3 px-2">Agent</th>
                    <th className="pb-3 px-2">Resolved</th>
                    <th className="pb-3 px-2">Pending</th>
                    <th className="pb-3 px-2">CSAT</th>
                    <th className="pb-3 px-2">Avg Resp</th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-slate-700">
                  {agents.map(agent => {
                    const agentTickets = tickets.filter(t => t.assigneeId === agent.id);
                    const solved = agentTickets.filter(t => t.status === TicketStatus.SOLVED || t.status === TicketStatus.CLOSED).length;
                    const pending = agentTickets.filter(t => t.status === TicketStatus.PENDING || t.status === TicketStatus.OPEN).length;
                    return (
                      <tr key={agent.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-2">
                            <img src={agent.avatar} className="w-6 h-6 rounded-full" />
                            <span className="font-semibold text-gray-700 dark:text-slate-200">{agent.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-2 font-medium text-emerald-600 dark:text-emerald-400">{solved}</td>
                        <td className="py-4 px-2 font-medium text-blue-600 dark:text-blue-400">{pending}</td>
                        <td className="py-4 px-2 font-medium">98%</td>
                        <td className="py-4 px-2 text-gray-500 dark:text-slate-400">14m</td>
                      </tr>
                    );
                  })}
                </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
};
