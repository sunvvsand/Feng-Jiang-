// 用户角色
export type UserRole = 'admin' | 'user';

// 用户
export interface User {
  id: string;
  username: string;
  email: string;
  password: string; // 实际应用中应该加密存储
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

// 发票状态
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';

// 客户信息
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

// 发票项目
export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
  discount?: number;
  total: number;
}

// 发票
export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  userId: string; // 关联的用户 ID
  customer?: Customer;
  invoiceDate: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  total: number;
  notes?: string;
  terms?: string;
  createdAt: string;
  updatedAt: string;
}

// 发票统计数据
export interface InvoiceStats {
  totalInvoices: number;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
}
