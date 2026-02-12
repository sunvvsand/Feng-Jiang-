import { Invoice, Customer } from './types';

const STORAGE_KEYS = {
  INVOICES: 'invoice-system-invoices',
  CUSTOMERS: 'invoice-system-customers',
  NEXT_INVOICE_NUMBER: 'invoice-system-next-number',
};

// 初始化存储
export const initializeStorage = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CUSTOMERS)) {
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER)) {
    localStorage.setItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER, '1001');
  }
};

// 发票操作
export const getInvoices = (): Invoice[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.INVOICES);
  return data ? JSON.parse(data) : [];
};

export const saveInvoices = (invoices: Invoice[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
};

export const getInvoiceById = (id: string): Invoice | undefined => {
  const invoices = getInvoices();
  return invoices.find((inv) => inv.id === id);
};

export const createInvoice = (invoice: Invoice): Invoice => {
  const invoices = getInvoices();
  invoices.push(invoice);
  saveInvoices(invoices);
  
  // 更新下一个发票号码
  const nextNumber = parseInt(invoice.invoiceNumber) + 1;
  localStorage.setItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER, nextNumber.toString());
  
  return invoice;
};

export const updateInvoice = (id: string, updates: Partial<Invoice>): Invoice | null => {
  const invoices = getInvoices();
  const index = invoices.findIndex((inv) => inv.id === id);
  
  if (index === -1) return null;
  
  const updatedInvoice = {
    ...invoices[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  invoices[index] = updatedInvoice;
  saveInvoices(invoices);
  
  return updatedInvoice;
};

export const deleteInvoice = (id: string): boolean => {
  const invoices = getInvoices();
  const filtered = invoices.filter((inv) => inv.id !== id);
  
  if (filtered.length === invoices.length) return false;
  
  saveInvoices(filtered);
  return true;
};

export const getNextInvoiceNumber = (): string => {
  if (typeof window === 'undefined') return '1001';
  const nextNumber = localStorage.getItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER) || '1001';
  return nextNumber;
};

// 客户操作
export const getCustomers = (): Customer[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
  return data ? JSON.parse(data) : [];
};

export const saveCustomers = (customers: Customer[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(customers));
};

export const createCustomer = (customer: Customer): Customer => {
  const customers = getCustomers();
  customers.push(customer);
  saveCustomers(customers);
  return customer;
};

export const updateCustomer = (id: string, updates: Partial<Customer>): Customer | null => {
  const customers = getCustomers();
  const index = customers.findIndex((cust) => cust.id === id);
  
  if (index === -1) return null;
  
  const updatedCustomer = {
    ...customers[index],
    ...updates,
  };
  
  customers[index] = updatedCustomer;
  saveCustomers(customers);
  
  return updatedCustomer;
};

export const deleteCustomer = (id: string): boolean => {
  const customers = getCustomers();
  const filtered = customers.filter((cust) => cust.id !== id);
  
  if (filtered.length === customers.length) return false;
  
  saveCustomers(filtered);
  return true;
};
