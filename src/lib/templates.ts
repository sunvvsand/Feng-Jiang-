// 发票模板类型
export type InvoiceTemplateType = 'simple' | 'modern' | 'classic' | 'professional' | 'minimal';

// 发票模板配置
export interface InvoiceTemplate {
  id: string;
  name: string;
  type: InvoiceTemplateType;
  description: string;
  thumbnail?: string;
  features: string[];
}

// 发票打印设置
export interface InvoicePrintSettings {
  template: InvoiceTemplateType;
  showLogo: boolean;
  showBarcode: boolean;
  showPaymentInfo: boolean;
  showBankDetails: boolean;
  paperSize: 'a4' | 'letter';
  fontSize: 'small' | 'medium' | 'large';
  showFooter: boolean;
}

// 预设模板配置
export const INVOICE_TEMPLATES: Record<InvoiceTemplateType, InvoiceTemplate> = {
  simple: {
    id: 'simple',
    name: '简约风格',
    type: 'simple',
    description: '简洁清晰的设计，适合日常业务',
    features: ['简洁布局', '清晰字体', '重点突出'],
  },
  modern: {
    id: 'modern',
    name: '现代风格',
    type: 'modern',
    description: '现代感设计，色彩丰富，适合创意行业',
    features: ['现代配色', '卡片布局', '图标设计'],
  },
  classic: {
    id: 'classic',
    name: '经典风格',
    type: 'classic',
    description: '传统专业设计，适合正式场合',
    features: ['传统布局', '专业字体', '表格样式'],
  },
  professional: {
    id: 'professional',
    name: '专业风格',
    type: 'professional',
    description: '企业级设计，适合大型企业',
    features: ['企业配色', '详细布局', '专业外观'],
  },
  minimal: {
    id: 'minimal',
    name: '极简风格',
    type: 'minimal',
    description: '极简设计，信息清晰，适合快速阅读',
    features: ['极简设计', '信息优先', '黑白配色'],
  },
};

// 默认打印设置
export const DEFAULT_PRINT_SETTINGS: InvoicePrintSettings = {
  template: 'simple',
  showLogo: true,
  showBarcode: false,
  showPaymentInfo: true,
  showBankDetails: true,
  paperSize: 'a4',
  fontSize: 'medium',
  showFooter: true,
};

// 模板颜色配置
export const TEMPLATE_COLORS = {
  simple: {
    primary: '#2563eb',
    secondary: '#64748b',
    background: '#ffffff',
    border: '#e2e8f0',
  },
  modern: {
    primary: '#8b5cf6',
    secondary: '#6366f1',
    background: '#f8fafc',
    border: '#e2e8f0',
  },
  classic: {
    primary: '#1e3a8a',
    secondary: '#374151',
    background: '#ffffff',
    border: '#d1d5db',
  },
  professional: {
    primary: '#0f766e',
    secondary: '#0d9488',
    background: '#ffffff',
    border: '#cbd5e1',
  },
  minimal: {
    primary: '#000000',
    secondary: '#666666',
    background: '#ffffff',
    border: '#e5e5e5',
  },
};
