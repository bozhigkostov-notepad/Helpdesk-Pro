
export enum UserRole {
  ADMIN = 'ADMIN',
  AGENT = 'AGENT',
  CUSTOMER = 'CUSTOMER'
}

export enum TicketStatus {
  NEW = 'NEW',
  OPEN = 'OPEN',
  PENDING = 'PENDING',
  ON_HOLD = 'ON_HOLD',
  SOLVED = 'SOLVED',
  CLOSED = 'CLOSED'
}

export enum TicketPriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  groupId?: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
}

export interface Message {
  id: string;
  ticketId: string;
  authorId: string;
  body: string;
  isInternal: boolean;
  createdAt: string;
  attachments?: string[];
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  requesterId: string;
  assigneeId?: string;
  groupId?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  slaDeadline?: string;
}

export interface AgentStats {
  resolvedCount: number;
  openCount: number;
  avgResponseTimeMin: number;
  satisfactionScore: number;
}

export type ViewFilter = 'DASHBOARD' | 'ALL' | 'MY_TICKETS' | 'UNASSIGNED' | 'SOLVED' | 'PENDING' | 'SEARCH' | 'AGENT_PROFILE';

export interface ContextMenuState {
  x: number;
  y: number;
  type: 'SIDEBAR' | 'TICKET' | 'MESSAGE' | 'GENERAL';
  data?: any;
}
