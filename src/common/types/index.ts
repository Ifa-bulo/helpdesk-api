export enum UserRole { CUSTOMER = 'customer', AGENT = 'agent', ADMIN = 'admin' }
export enum TicketStatus { OPEN = 'open', IN_PROGRESS = 'in_progress', WAITING = 'waiting', RESOLVED = 'resolved', CLOSED = 'closed' }
export enum TicketPriority { LOW = 'low', MEDIUM = 'medium', HIGH = 'high', URGENT = 'urgent' }
export enum TicketCategory { ACCOUNT = 'account', BILLING = 'billing', TECHNICAL = 'technical', GENERAL = 'general' }

export interface User {
  id: string; name: string; email: string; passwordHash: string;
  role: UserRole; createdAt: Date;
}
export interface SafeUser {
  id: string; name: string; email: string; role: UserRole; createdAt: Date;
}
export interface Ticket {
  id: string; title: string; description: string; category: TicketCategory;
  priority: TicketPriority; status: TicketStatus; customerId: string;
  assignedAgentId?: string; createdAt: Date; updatedAt: Date;
}
export interface TicketMessage {
  id: string; ticketId: string; senderId: string; content: string; createdAt: Date;
}
export interface TicketAttachment {
  id: string; ticketId: string; uploaderId: string; originalName: string;
  mimeType: string; size: number; processed: boolean; createdAt: Date;
}
export interface UserNotification {
  id: string; userId: string; title: string; body: string; read: boolean; createdAt: Date;
}
export const toSafeUser = (user: User): SafeUser => ({
  id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt,
});
