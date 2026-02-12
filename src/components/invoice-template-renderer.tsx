'use client';

import { Invoice } from '@/lib/types';
import { InvoiceTemplateType, TEMPLATE_COLORS } from '@/lib/templates';

interface InvoiceTemplateRendererProps {
  invoice: Invoice;
  template: InvoiceTemplateType;
}

export default function InvoiceTemplateRenderer({ invoice, template }: InvoiceTemplateRendererProps) {
  const colors = TEMPLATE_COLORS[template];
  const formatCurrency = (amount: number) => `¥${amount.toFixed(2)}`;
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('zh-CN');

  // 简约风格
  if (template === 'simple') {
    return (
      <div className="invoice-template p-8 bg-white" style={{ backgroundColor: colors.background }}>
        {/* 头部 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: colors.primary }}>发票</h1>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500">发票号</p>
              <p className="font-medium">{invoice.invoiceNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">发票日期</p>
              <p className="font-medium">{formatDate(invoice.invoiceDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">到期日期</p>
              <p className="font-medium">{formatDate(invoice.dueDate)}</p>
            </div>
          </div>
        </div>

        {/* 客户信息 */}
        <div className="mb-8 pb-6 border-b-2" style={{ borderColor: colors.border }}>
          <h2 className="font-semibold mb-3" style={{ color: colors.primary }}>客户信息</h2>
          <p className="font-medium text-lg">{invoice.customer?.name}</p>
          {invoice.customer?.email && <p className="text-gray-600">{invoice.customer.email}</p>}
          {invoice.customer?.phone && <p className="text-gray-600">{invoice.customer.phone}</p>}
          {invoice.customer?.address && <p className="text-gray-600">{invoice.customer.address}</p>}
        </div>

        {/* 发票项目 */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2" style={{ borderColor: colors.border }}>
                <th className="text-left py-3 font-semibold" style={{ color: colors.primary }}>描述</th>
                <th className="text-right py-3 font-semibold" style={{ color: colors.primary }}>数量</th>
                <th className="text-right py-3 font-semibold" style={{ color: colors.primary }}>单价</th>
                <th className="text-right py-3 font-semibold" style={{ color: colors.primary }}>小计</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="border-b" style={{ borderColor: colors.border }}>
                  <td className="py-3">{item.description}</td>
                  <td className="text-right py-3">{item.quantity}</td>
                  <td className="text-right py-3">{formatCurrency(item.unitPrice)}</td>
                  <td className="text-right py-3 font-medium">{formatCurrency(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 总计 */}
        <div className="flex justify-end">
          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">小计</span>
              <span>{formatCurrency(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">税额</span>
              <span>{formatCurrency(invoice.taxTotal)}</span>
            </div>
            {invoice.discountTotal > 0 && (
              <div className="flex justify-between mb-2 text-red-600">
                <span>折扣</span>
                <span>-{formatCurrency(invoice.discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t-2 font-bold text-lg" style={{ borderColor: colors.border }}>
              <span>总计</span>
              <span style={{ color: colors.primary }}>{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </div>

        {/* 备注 */}
        {invoice.notes && (
          <div className="mt-8 pt-6 border-t" style={{ borderColor: colors.border }}>
            <h3 className="font-semibold mb-2" style={{ color: colors.primary }}>备注</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
          </div>
        )}
      </div>
    );
  }

  // 现代风格
  if (template === 'modern') {
    return (
      <div className="invoice-template p-8 rounded-lg shadow-lg" style={{ backgroundColor: colors.background }}>
        {/* 渐变头部 */}
        <div className="mb-8 p-6 rounded-lg text-white" style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}>
          <h1 className="text-4xl font-bold mb-2">发票</h1>
          <p className="text-lg opacity-90">{invoice.invoiceNumber}</p>
        </div>

        {/* 信息卡片 */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="p-4 bg-white rounded-lg shadow">
            <p className="text-sm text-gray-500 mb-1">发票日期</p>
            <p className="font-semibold">{formatDate(invoice.invoiceDate)}</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow">
            <p className="text-sm text-gray-500 mb-1">到期日期</p>
            <p className="font-semibold">{formatDate(invoice.dueDate)}</p>
          </div>
        </div>

        {/* 客户卡片 */}
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="font-semibold mb-3 text-lg" style={{ color: colors.primary }}>客户信息</h2>
          <p className="font-medium text-xl">{invoice.customer?.name}</p>
          {invoice.customer?.email && <p className="text-gray-600 mt-1">{invoice.customer.email}</p>}
          {invoice.customer?.phone && <p className="text-gray-600">{invoice.customer.phone}</p>}
        </div>

        {/* 项目表格 */}
        <div className="mb-8 overflow-hidden rounded-lg shadow">
          <table className="w-full bg-white">
            <thead>
              <tr style={{ backgroundColor: colors.primary, color: 'white' }}>
                <th className="text-left py-4 px-6 font-semibold">描述</th>
                <th className="text-right py-4 px-6 font-semibold">数量</th>
                <th className="text-right py-4 px-6 font-semibold">单价</th>
                <th className="text-right py-4 px-6 font-semibold">小计</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="border-b" style={{ borderColor: colors.border }}>
                  <td className="py-4 px-6">{item.description}</td>
                  <td className="text-right py-4 px-6">{item.quantity}</td>
                  <td className="text-right py-4 px-6">{formatCurrency(item.unitPrice)}</td>
                  <td className="text-right py-4 px-6 font-medium">{formatCurrency(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 总计卡片 */}
        <div className="flex justify-end">
          <div className="w-72 p-6 bg-white rounded-lg shadow">
            <div className="flex justify-between mb-3">
              <span className="text-gray-600">小计</span>
              <span>{formatCurrency(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between mb-3">
              <span className="text-gray-600">税额</span>
              <span>{formatCurrency(invoice.taxTotal)}</span>
            </div>
            {invoice.discountTotal > 0 && (
              <div className="flex justify-between mb-3 text-red-600">
                <span>折扣</span>
                <span>-{formatCurrency(invoice.discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between pt-4 border-t-2 font-bold text-2xl" style={{ borderColor: colors.primary }}>
              <span>总计</span>
              <span style={{ color: colors.primary }}>{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </div>

        {/* 备注 */}
        {invoice.notes && (
          <div className="mt-8 p-6 bg-white rounded-lg shadow">
            <h3 className="font-semibold mb-2" style={{ color: colors.primary }}>备注</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
          </div>
        )}
      </div>
    );
  }

  // 经典风格（默认使用简约风格的变体）
  return (
    <div className="invoice-template p-8 bg-white" style={{ backgroundColor: colors.background }}>
      {/* 经典头部 */}
      <div className="text-center mb-8 pb-6 border-b-4" style={{ borderColor: colors.primary }}>
        <h1 className="text-4xl font-bold mb-2" style={{ color: colors.primary }}>发 票</h1>
        <p className="text-gray-600">{invoice.invoiceNumber}</p>
      </div>

      {/* 双栏布局 */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="font-semibold mb-3 text-lg border-b-2 pb-2" style={{ borderColor: colors.primary }}>客户信息</h2>
          <p className="font-medium text-lg">{invoice.customer?.name}</p>
          {invoice.customer?.email && <p className="text-gray-600 mt-1">{invoice.customer.email}</p>}
          {invoice.customer?.phone && <p className="text-gray-600">{invoice.customer.phone}</p>}
          {invoice.customer?.address && <p className="text-gray-600">{invoice.customer.address}</p>}
        </div>
        <div>
          <h2 className="font-semibold mb-3 text-lg border-b-2 pb-2" style={{ borderColor: colors.primary }}>发票信息</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">发票日期</span>
              <span className="font-medium">{formatDate(invoice.invoiceDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">到期日期</span>
              <span className="font-medium">{formatDate(invoice.dueDate)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 经典表格 */}
      <div className="mb-8">
        <table className="w-full border-2" style={{ borderColor: colors.border }}>
          <thead>
            <tr style={{ backgroundColor: colors.primary, color: 'white' }}>
              <th className="text-left py-4 px-4 font-semibold border-r" style={{ borderColor: colors.border }}>描述</th>
              <th className="text-right py-4 px-4 font-semibold border-r" style={{ borderColor: colors.border }}>数量</th>
              <th className="text-right py-4 px-4 font-semibold border-r" style={{ borderColor: colors.border }}>单价</th>
              <th className="text-right py-4 px-4 font-semibold">小计</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={item.id} className="border" style={{ borderColor: colors.border }}>
                <td className="py-3 px-4 border-r" style={{ borderColor: colors.border }}>{item.description}</td>
                <td className="text-right py-3 px-4 border-r" style={{ borderColor: colors.border }}>{item.quantity}</td>
                <td className="text-right py-3 px-4 border-r" style={{ borderColor: colors.border }}>{formatCurrency(item.unitPrice)}</td>
                <td className="text-right py-3 px-4 font-medium">{formatCurrency(item.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 总计 */}
      <div className="flex justify-end">
        <div className="w-72 p-6 border-2" style={{ borderColor: colors.border }}>
          <div className="flex justify-between mb-3">
            <span className="text-gray-600">小计</span>
            <span>{formatCurrency(invoice.subtotal)}</span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-gray-600">税额</span>
            <span>{formatCurrency(invoice.taxTotal)}</span>
          </div>
          {invoice.discountTotal > 0 && (
            <div className="flex justify-between mb-3 text-red-600">
              <span>折扣</span>
              <span>-{formatCurrency(invoice.discountTotal)}</span>
            </div>
          )}
          <div className="flex justify-between pt-4 border-t-2 font-bold text-xl" style={{ borderColor: colors.primary }}>
            <span>总计</span>
            <span style={{ color: colors.primary }}>{formatCurrency(invoice.total)}</span>
          </div>
        </div>
      </div>

      {/* 备注 */}
      {invoice.notes && (
        <div className="mt-8 p-4 border-2" style={{ borderColor: colors.border }}>
          <h3 className="font-semibold mb-2" style={{ color: colors.primary }}>备注</h3>
          <p className="text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
        </div>
      )}
    </div>
  );
}
