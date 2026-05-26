import { api } from '@/lib/api';

export interface PolicyProduct {
  _id: string;
  code: string;
  title: string;
  description: string;
  premium: number;
  termMonths: number;
  minSumInsured: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserPolicy {
  _id: string;
  userId: string;
  policyProductId: PolicyProduct;
  startDate: string;
  endDate: string;
  premiumPaid: number;
  status: 'ACTIVE' | 'CANCELLED' | 'EXPIRED';
  assignedAgentId?: string;
  nominee?: { name: string; relation: string };
  createdAt: string;
  updatedAt: string;
}

export interface PurchasePolicyRequest {
  startDate?: string;
  termMonths?: number;
  nominee?: { name: string; relation: string };
}

export const policyService = {
  getPolicyProducts: () => api<PolicyProduct[]>('/policies'),
  getPolicyProductById: (id: string) => api<PolicyProduct>(`/policies/${id}`),
  createPolicyProduct: (data: Partial<PolicyProduct>) =>
    api<PolicyProduct>('/policies', { method: 'POST', body: JSON.stringify(data) }),
  deletePolicyProduct: (id: string) =>
    api<{ message: string }>(`/policies/${id}`, { method: 'DELETE' }),
  purchasePolicy: (id: string, data: PurchasePolicyRequest) =>
    api<UserPolicy>(`/policies/${id}/purchase`, { method: 'POST', body: JSON.stringify(data) }),
  getUserPolicies: () => api<UserPolicy[]>('/policies/user/me'),
  cancelPolicy: (id: string) =>
    api<UserPolicy>(`/policies/user/${id}/cancel`, { method: 'PUT', body: '{}' }),
};

export interface Claim {
  _id: string;
  userId: string;
  userPolicyId: string;
  incidentDate: string;
  description: string;
  amountClaimed: number;
  claimNumber?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAID';
  decisionNotes?: string;
  decidedByAgentId?: string;
  createdAt: string;
  updatedAt: string;
}

export const claimService = {
  submitClaim: (data: { policyId: string; incidentDate: string; description: string; amount: number }) =>
    api<Claim>('/claims', { method: 'POST', body: JSON.stringify(data) }),
  getClaims: () => api<Claim[]>('/claims'),
  getClaimById: (id: string) => api<Claim>(`/claims/${id}`),
  updateClaimStatus: (id: string, data: { status: Claim['status']; notes?: string }) =>
    api<Claim>(`/claims/${id}/status`, { method: 'PUT', body: JSON.stringify(data) }),
};

export interface Payment {
  _id: string;
  userId: string;
  userPolicyId?: string;
  amount: number;
  method: string;
  reference: string;
  createdAt: string;
  updatedAt: string;
}

export const paymentService = {
  recordPayment: (data: { policyId?: string; amount: number; method: string; reference: string }) =>
    api<Payment>('/payments', { method: 'POST', body: JSON.stringify(data) }),
  getUserPayments: () => api<Payment[]>('/payments/user'),
};

export interface AdminSummary {
  users: number;
  policiesSold: number;
  claimsPending: number;
  totalPayments: number;
}

export interface AuditLog {
  _id: string;
  action: string;
  userId: string;
  userName?: string | null;
  details: unknown;
  timestamp: string;
}

export interface Agent {
  _id: string;
  name: string;
  email: string;
  role: string;
  assignedUsers?: string[];
}

export interface BasicUser {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export const adminService = {
  getSummary: () => api<AdminSummary>('/admin/summary'),
  getAuditLogs: () => api<AuditLog[]>('/admin/audit'),
  getUsers: (query?: string) =>
    api<BasicUser[]>(`/admin/users${query ? `?q=${encodeURIComponent(query)}` : ''}`),
  getAgents: () => api<Agent[]>('/admin/agents'),
  createAgent: (data: { name: string; email: string; password: string; role?: string }) =>
    api<Agent>('/admin/agents', { method: 'POST', body: JSON.stringify(data) }),
  assignAgent: (agentId: string, userId: string) =>
    api<{ message: string }>(`/admin/agents/${agentId}/assign`, {
      method: 'PUT',
      body: JSON.stringify({ userId }),
    }),
};

export function getStatusBadgeClass(status: string): string {
  switch (status) {
    case 'ACTIVE':
    case 'APPROVED':
    case 'PAID':
      return 'badge badge-success';
    case 'CANCELLED':
    case 'REJECTED':
      return 'badge badge-error';
    case 'EXPIRED':
      return 'badge badge-info';
    case 'PENDING':
      return 'badge badge-warning';
    default:
      return 'badge badge-info';
  }
}
