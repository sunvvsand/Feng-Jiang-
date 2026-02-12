import { InvoicePrintSettings, InvoiceTemplateType, DEFAULT_PRINT_SETTINGS } from './templates';

const STORAGE_KEYS = {
  PRINT_SETTINGS: 'invoice-system-print-settings',
  USER_TEMPLATE: 'invoice-system-user-template',
};

// 获取打印设置
export const getPrintSettings = (): InvoicePrintSettings => {
  if (typeof window === 'undefined') return DEFAULT_PRINT_SETTINGS;
  
  const data = localStorage.getItem(STORAGE_KEYS.PRINT_SETTINGS);
  if (!data) return DEFAULT_PRINT_SETTINGS;
  
  try {
    return { ...DEFAULT_PRINT_SETTINGS, ...JSON.parse(data) };
  } catch {
    return DEFAULT_PRINT_SETTINGS;
  }
};

// 保存打印设置
export const savePrintSettings = (settings: Partial<InvoicePrintSettings>): void => {
  if (typeof window === 'undefined') return;
  
  const currentSettings = getPrintSettings();
  const newSettings = { ...currentSettings, ...settings };
  localStorage.setItem(STORAGE_KEYS.PRINT_SETTINGS, JSON.stringify(newSettings));
};

// 获取用户默认模板
export const getUserDefaultTemplate = (): InvoiceTemplateType => {
  if (typeof window === 'undefined') return 'simple';
  
  const data = localStorage.getItem(STORAGE_KEYS.USER_TEMPLATE);
  return (data as InvoiceTemplateType) || 'simple';
};

// 设置用户默认模板
export const setUserDefaultTemplate = (template: InvoiceTemplateType): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.USER_TEMPLATE, template);
};

// 重置打印设置
export const resetPrintSettings = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.PRINT_SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.USER_TEMPLATE);
};
