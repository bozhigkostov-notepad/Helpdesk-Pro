
import React from 'react';
import { User, Ticket, TicketStatus, AgentStats } from '../types';
import { Badge } from './common/Badge';

interface AgentProfileProps {
  user: User;
  tickets: Ticket[];
}

export const AgentProfile: React.FC<AgentProfileProps> = ({ user, tickets }) => {
  const myTickets = tickets.filter(t => t.assigneeId === user.id);
  const solved = myTickets.filter(t => t.status === TicketStatus.SOLVED || t.status === TicketStatus.CLOSED).length;
  const open = myTickets.filter(t => t.status === TicketStatus.OPEN || t.status === TicketStatus.NEW).length;

  const stats: AgentStats = {
    resolvedCount: solved,
    openCount: open,
    avgResponseTimeMin: 42,
    satisfactionScore: 98
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border dark:border-slate-700 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img src={user.avatar} className="w-32 h-32 rounded-full ring-4 ring-indigo-500/20" alt={user.name} />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{user.name}</h1>
              <p className="text-gray-500 dark:text-slate-400 mb-4">{user.email} • {user.role}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <Badge colorClass="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">Active Agent</Badge>
                <Badge colorClass="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">Level 4 Support</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
               <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl text-center">
                 <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{stats.satisfactionScore}%</div>
                 <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">CSAT Score</div>
               </div>
               <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl text-center">
                 <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.avgResponseTimeMin}m</div>
                 <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Avg Response</div>
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700 shadow-sm">
             <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Workload Distribution</div>
             <div className="h-40 flex items-end gap-2 px-2">
                {[12, 18, 45, 22, 10, 32, 28].map((v, i) => (
                  <div key={i} className="flex-1 bg-indigo-500/10 dark:bg-indigo-400/10 rounded-t-sm relative group">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-indigo-500 dark:bg-indigo-400 rounded-t-sm transition-all duration-500" 
                      style={{ height: `${v}%` }}
                    ></div>
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10">{v} tickets</div>
                  </div>
                ))}
             </div>
             <div className="flex justify-between mt-2 text-[10px] text-gray-400 uppercase font-bold">
               <span>Mon</span>
               <span>Sun</span>
             </div>
           </div>

           <div className="md:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700 shadow-sm">
             <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">My Open Tickets ({open})</div>
             <div className="space-y-3">
               {myTickets.filter(t => t.status !== TicketStatus.CLOSED).slice(0, 4).map(t => (
                 <div key={t.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg border dark:border-slate-700 transition-colors">
                    <div className={`w-2 h-2 rounded-full ${t.priority === 'URGENT' ? 'bg-red-500' : 'bg-indigo-500'}`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate dark:text-slate-200">{t.subject}</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">{t.id} • {t.status}</div>
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-700 text-xs font-bold">View</button>
                 </div>
               ))}
               {open === 0 && <div className="text-center py-8 text-gray-400 italic text-sm">No active tickets. Take a break!</div>}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
