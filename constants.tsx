
import { TicketStatus, TicketPriority, UserRole, User, Group, Ticket } from './types';

export const MOCK_GROUPS: Group[] = [
  { id: 'g1', name: 'Support', description: 'General customer support' },
  { id: 'g2', name: 'Tech', description: 'Technical engineering issues' },
  { id: 'g3', name: 'Billing', description: 'Account and payment queries' },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Admin', email: 'admin@helpdesk.pro', role: UserRole.ADMIN, avatar: 'https://picsum.photos/seed/admin/40/40' },
  { id: 'u2', name: 'Sarah Agent', email: 'sarah@helpdesk.pro', role: UserRole.AGENT, avatar: 'https://picsum.photos/seed/agent1/40/40', groupId: 'g1' },
  { id: 'u3', name: 'Mike Tech', email: 'mike@helpdesk.pro', role: UserRole.AGENT, avatar: 'https://picsum.photos/seed/agent2/40/40', groupId: 'g2' },
  { id: 'u4', name: 'John Customer', email: 'john@gmail.com', role: UserRole.CUSTOMER, avatar: 'https://picsum.photos/seed/cust1/40/40' },
  { id: 'u5', name: 'Jane Doe', email: 'jane@outlook.com', role: UserRole.CUSTOMER, avatar: 'https://picsum.photos/seed/cust2/40/40' },
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'T-1001',
    subject: 'Cannot login to my dashboard',
    description: 'I keep getting a 403 error when trying to access the analytics tab.',
    status: TicketStatus.OPEN,
    priority: TicketPriority.URGENT,
    requesterId: 'u4',
    assigneeId: 'u2',
    groupId: 'g1',
    tags: ['login', 'bug'],
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    slaDeadline: new Date(Date.now() + 3600000 * 4).toISOString(),
  },
  {
    id: 'T-1002',
    subject: 'Billing inquiry: Invoice #2023-44',
    description: 'I was double charged for my monthly subscription.',
    status: TicketStatus.PENDING,
    priority: TicketPriority.HIGH,
    requesterId: 'u5',
    assigneeId: 'u1',
    groupId: 'g3',
    tags: ['billing'],
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'T-1003',
    subject: 'Feature request: Dark mode',
    description: 'It would be great if the customer portal had a dark mode option.',
    status: TicketStatus.NEW,
    priority: TicketPriority.LOW,
    requesterId: 'u4',
    tags: ['feature', 'ui'],
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
  {
    id: 'T-1004',
    subject: 'API integration documentation missing',
    description: 'Where can I find the docs for the new webhook system?',
    status: TicketStatus.SOLVED,
    priority: TicketPriority.NORMAL,
    requesterId: 'u5',
    assigneeId: 'u3',
    groupId: 'g2',
    tags: ['api', 'docs'],
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
  },
];

export const STATUS_COLORS: Record<TicketStatus, string> = {
  [TicketStatus.NEW]: 'bg-gray-100 text-gray-800 border-gray-300',
  [TicketStatus.OPEN]: 'bg-red-50 text-red-700 border-red-200',
  [TicketStatus.PENDING]: 'bg-blue-50 text-blue-700 border-blue-200',
  [TicketStatus.ON_HOLD]: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  [TicketStatus.SOLVED]: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  [TicketStatus.CLOSED]: 'bg-black text-white border-black',
};

export const PRIORITY_COLORS: Record<TicketPriority, string> = {
  [TicketPriority.LOW]: 'text-gray-500',
  [TicketPriority.NORMAL]: 'text-blue-500',
  [TicketPriority.HIGH]: 'text-orange-500',
  [TicketPriority.URGENT]: 'text-red-600 font-bold',
};
