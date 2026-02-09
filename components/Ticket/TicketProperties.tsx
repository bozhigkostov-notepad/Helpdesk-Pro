
import React from 'react';
import { Ticket, TicketStatus, TicketPriority, User, Group } from '../../types';
import { MOCK_USERS, MOCK_GROUPS, STATUS_COLORS, PRIORITY_COLORS } from '../../constants';

interface TicketPropertiesProps {
  ticket: Ticket;
  onUpdate: (updates: Partial<Ticket>) => void;
}

export const TicketProperties: React.FC<TicketPropertiesProps> = ({ ticket, onUpdate }) => {
  const agents = MOCK_USERS.filter(u => u.role !== 'CUSTOMER');

  return (
    <div className="w-full h-full bg-white border-l flex flex-col p-4 gap-6 overflow-y-auto">
      <div>
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Status</label>
        <select 
          value={ticket.status}
          onChange={(e) => onUpdate({ status: e.target.value as TicketStatus })}
          className={`w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none ${STATUS_COLORS[ticket.status]}`}
        >
          {Object.values(TicketStatus).map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Priority</label>
        <select 
          value={ticket.priority}
          onChange={(e) => onUpdate({ priority: e.target.value as TicketPriority })}
          className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          {Object.values(TicketPriority).map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Assignee</label>
        <select 
          value={ticket.assigneeId || ''}
          onChange={(e) => onUpdate({ assigneeId: e.target.value })}
          className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">Unassigned</option>
          {agents.map(a => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Group</label>
        <select 
          value={ticket.groupId || ''}
          onChange={(e) => onUpdate({ groupId: e.target.value })}
          className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
        >
          <option value="">None</option>
          {MOCK_GROUPS.map(g => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Tags</label>
        <div className="flex flex-wrap gap-1 mb-2">
          {ticket.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded border flex items-center gap-1">
              {tag}
              <button 
                onClick={() => onUpdate({ tags: ticket.tags.filter(t => t !== tag) })}
                className="hover:text-red-500"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <input 
          type="text"
          placeholder="Add tag..."
          className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              const val = (e.target as HTMLInputElement).value.trim();
              if (val && !ticket.tags.includes(val)) {
                onUpdate({ tags: [...ticket.tags, val] });
                (e.target as HTMLInputElement).value = '';
              }
            }
          }}
        />
      </div>

      <div className="mt-auto pt-6 border-t text-[11px] text-gray-400">
        <p>Created: {new Date(ticket.createdAt).toLocaleString()}</p>
        <p>Updated: {new Date(ticket.updatedAt).toLocaleString()}</p>
        <p>Ticket ID: {ticket.id}</p>
      </div>
    </div>
  );
};
