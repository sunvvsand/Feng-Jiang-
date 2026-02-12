'use client';

import { useState } from 'react';
import { Printer, X, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import InvoiceTemplateRenderer from '@/components/invoice-template-renderer';
import TemplateSelector from '@/components/template-selector';
import { Invoice } from '@/lib/types';
import { InvoiceTemplateType, InvoicePrintSettings } from '@/lib/templates';
import {
  getPrintSettings,
  savePrintSettings,
  getUserDefaultTemplate,
  setUserDefaultTemplate,
} from '@/lib/template-storage';

interface InvoicePrintDialogProps {
  invoice: Invoice;
  trigger?: React.ReactNode;
  onPrint?: () => void;
}

export default function InvoicePrintDialog({ invoice, trigger, onPrint }: InvoicePrintDialogProps) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<InvoicePrintSettings>(getPrintSettings());
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);

  const handleTemplateChange = (template: InvoiceTemplateType) => {
    const newSettings = { ...settings, template };
    setSettings(newSettings);
    savePrintSettings({ template });
    setUserDefaultTemplate(template);
  };

  const handlePrint = () => {
    window.print();
    onPrint?.();
  };

  const handleSettingChange = (key: keyof InvoicePrintSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    savePrintSettings({ [key]: value });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            打印发票
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Printer className="h-5 w-5" />
            发票打印预览
          </DialogTitle>
          <DialogDescription>预览并打印您的发票，或自定义打印设置</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* 左侧：设置面板 */}
          <div className="lg:col-span-1 space-y-4">
            {/* 模板选择 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="font-semibold">发票模板</Label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              {showTemplateSelector ? (
                <div className="border rounded-lg p-3 max-h-64 overflow-y-auto">
                  <TemplateSelector
                    selectedTemplate={settings.template}
                    onTemplateChange={handleTemplateChange}
                  />
                </div>
              ) : (
                <Select value={settings.template} onValueChange={handleTemplateChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="simple">简约风格</SelectItem>
                    <SelectItem value="modern">现代风格</SelectItem>
                    <SelectItem value="classic">经典风格</SelectItem>
                    <SelectItem value="professional">专业风格</SelectItem>
                    <SelectItem value="minimal">极简风格</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* 打印设置 */}
            <div className="space-y-3">
              <Label className="font-semibold">打印设置</Label>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="showLogo" className="text-sm">显示 Logo</Label>
                <Switch
                  id="showLogo"
                  checked={settings.showLogo}
                  onCheckedChange={(checked) => handleSettingChange('showLogo', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="showBarcode" className="text-sm">显示条形码</Label>
                <Switch
                  id="showBarcode"
                  checked={settings.showBarcode}
                  onCheckedChange={(checked) => handleSettingChange('showBarcode', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="showPaymentInfo" className="text-sm">显示支付信息</Label>
                <Switch
                  id="showPaymentInfo"
                  checked={settings.showPaymentInfo}
                  onCheckedChange={(checked) => handleSettingChange('showPaymentInfo', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="showBankDetails" className="text-sm">显示银行信息</Label>
                <Switch
                  id="showBankDetails"
                  checked={settings.showBankDetails}
                  onCheckedChange={(checked) => handleSettingChange('showBankDetails', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="showFooter" className="text-sm">显示页脚</Label>
                <Switch
                  id="showFooter"
                  checked={settings.showFooter}
                  onCheckedChange={(checked) => handleSettingChange('showFooter', checked)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paperSize" className="text-sm">纸张大小</Label>
                <Select
                  value={settings.paperSize}
                  onValueChange={(value) => handleSettingChange('paperSize', value)}
                >
                  <SelectTrigger id="paperSize">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a4">A4</SelectItem>
                    <SelectItem value="letter">Letter</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fontSize" className="text-sm">字体大小</Label>
                <Select
                  value={settings.fontSize}
                  onValueChange={(value) => handleSettingChange('fontSize', value)}
                >
                  <SelectTrigger id="fontSize">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">小</SelectItem>
                    <SelectItem value="medium">中</SelectItem>
                    <SelectItem value="large">大</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="pt-4 space-y-2">
              <Button onClick={handlePrint} className="w-full">
                <Printer className="mr-2 h-4 w-4" />
                打印发票
              </Button>
            </div>
          </div>

          {/* 右侧：预览区域 */}
          <div className="lg:col-span-3 bg-gray-50 rounded-lg p-8 overflow-auto">
            <div className="max-w-3xl mx-auto bg-white shadow-lg">
              <InvoiceTemplateRenderer
                invoice={invoice}
                template={settings.template}
              />
              
              {/* 条形码（如果启用） */}
              {settings.showBarcode && (
                <div className="mt-8 pt-6 border-t text-center">
                  <div className="inline-block px-4 py-2 bg-gray-100 rounded">
                    <p className="text-xs text-gray-600 mb-1">发票号</p>
                    <p className="font-mono text-lg">{invoice.invoiceNumber}</p>
                  </div>
                </div>
              )}

              {/* 支付信息（如果启用） */}
              {settings.showPaymentInfo && (
                <div className="mt-8 pt-6 border-t">
                  <h3 className="font-semibold mb-3">支付信息</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">支付方式</p>
                      <p className="font-medium">银行转账 / 支付宝 / 微信支付</p>
                    </div>
                    <div>
                      <p className="text-gray-600">付款期限</p>
                      <p className="font-medium">{formatDate(invoice.dueDate)} 前付款</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 银行信息（如果启用） */}
              {settings.showBankDetails && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold mb-3">银行信息</h3>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-gray-600">银行名称:</span> 中国工商银行</p>
                    <p><span className="text-gray-600">账户名称:</span> 您的公司名称</p>
                    <p><span className="text-gray-600">银行账号:</span> 6222 0000 0000 0000 000</p>
                  </div>
                </div>
              )}

              {/* 页脚（如果启用） */}
              {settings.showFooter && (
                <div className="mt-8 pt-6 border-t text-center text-sm text-gray-600">
                  <p>感谢您的业务！如有疑问，请联系我们。</p>
                  <p className="mt-2">此发票由发票管理系统自动生成</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// 辅助函数
function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('zh-CN');
}
