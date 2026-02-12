import { Invoice, Customer, User } from './types';

const STORAGE_KEYS = {
  INVOICES: 'invoice-system-invoices',
  CUSTOMERS: 'invoice-system-customers',
  USERS: 'invoice-system-users',
  CURRENT_USER: 'invoice-system-current-user',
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
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER)) {
    localStorage.setItem(STORAGE_KEYS.NEXT_INVOICE_NUMBER, '1001');
  }

  // 如果没有用户，创建默认管理员账户
  const users = getUsers();
  if (users.length === 0) {
    const defaultAdmin: User = {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123', // 默认密码，实际应用中应该加密
      role: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    createLocalUser(defaultAdmin);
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

// ============ 用户操作 ============

export const getUsers = (): User[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

const saveUsers = (users: User[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

const createLocalUser = (user: User): User => {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  return user;
};

export const getUserByUsername = (username: string): User | undefined => {
  const users = getUsers();
  return users.find((u) => u.username === username);
};

export const getUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find((u) => u.email === email);
};

export const createUser = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
  const existingUser = getUserByUsername(userData.username);
  if (existingUser) {
    throw new Error('用户名已存在');
  }

  const existingEmail = getUserByEmail(userData.email);
  if (existingEmail) {
    throw new Error('邮箱已被使用');
  }

  const user: User = {
    ...userData,
    id: `user-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return createLocalUser(user);
};

export const updateUser = (id: string, updates: Partial<Omit<User, 'id' | 'createdAt'>>): User | null => {
  const users = getUsers();
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return null;

  // 检查用户名是否重复
  if (updates.username && updates.username !== users[index].username) {
    const existingUser = getUserByUsername(updates.username);
    if (existingUser) {
      throw new Error('用户名已存在');
    }
  }

  // 检查邮箱是否重复
  if (updates.email && updates.email !== users[index].email) {
    const existingEmail = getUserByEmail(updates.email);
    if (existingEmail) {
      throw new Error('邮箱已被使用');
    }
  }

  const updatedUser = {
    ...users[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  users[index] = updatedUser;
  saveUsers(users);

  return updatedUser;
};

export const deleteUser = (id: string): boolean => {
  const users = getUsers();
  const filtered = users.filter((u) => u.id !== id);

  if (filtered.length === users.length) return false;

  saveUsers(filtered);

  // 如果删除的是当前登录用户，清除登录状态
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === id) {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  return true;
};

// ============ 认证操作 ============

export const login = (username: string, password: string): User => {
  const user = getUserByUsername(username);
  if (!user) {
    throw new Error('用户名不存在');
  }

  if (user.password !== password) {
    throw new Error('密码错误');
  }

  // 存储当前登录用户（不含密码）
  const safeUser = { ...user };
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));

  return safeUser;
};

export const register = (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
  return createUser(userData);
};

export const logout = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};

