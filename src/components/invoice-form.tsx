'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Trash2, Save, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Invoice, InvoiceItem, InvoiceStatus, Customer } from '@/lib/types';
import {
  createInvoice,
  updateInvoice,
  getNextInvoiceNumber,
  getInvoiceById,
  getCustomers,
  getCurrentUser,
} from '@/lib/storage';
import CustomerFormDialog from '@/components/customer-form-dialog';

interface InvoiceFormProps {
  invoiceId?: string;
}

export default function InvoiceForm({ invoiceId }: InvoiceFormProps) {
  const router = useRouter();
  const isEditing = !!invoiceId;

  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState<InvoiceStatus>('draft');
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [notes, setNotes] = useState('');
  const [terms, setTerms] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    loadCustomers();

    if (isEditing && invoiceId) {
      const invoice = getInvoiceById(invoiceId);
      if (invoice) {
        setInvoiceNumber(invoice.invoiceNumber);
        setCustomerId(invoice.customerId);
        setInvoiceDate(invoice.invoiceDate);
        setDueDate(invoice.dueDate);
        setStatus(invoice.status);
        setItems(invoice.items);
        setNotes(invoice.notes || '');
        setTerms(invoice.terms || '');
      }
    } else {
      const today = new Date().toISOString().split('T')[0];
      setInvoiceDate(today);
      setDueDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
      setInvoiceNumber(getNextInvoiceNumber());
    }
  }, [isEditing, invoiceId]);

  const loadCustomers = () => {
    const loadedCustomers = getCustomers();
    setCustomers(loadedCustomers);
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      taxRate: 0,
      total: 0,
    };
    setItems([...items, newItem]);
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: any) => {
    const newItems = [...items];
    const item = { ...newItems[index], [field]: value };

    if (field === 'quantity' || field === 'unitPrice' || field === 'taxRate' || field === 'discount') {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;
      const taxRate = Number(item.taxRate) || 0;
      const discount = Number(item.discount) || 0;
      
      const subtotal = quantity * unitPrice;
      const tax = subtotal * (taxRate / 100);
      item.total = subtotal + tax - discount;
    }

    newItems[index] = item;
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    const taxTotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice * (item.taxRate || 0) / 100), 0);
    const discountTotal = items.reduce((sum, item) => sum + (item.discount || 0), 0);
    const total = items.reduce((sum, item) => sum + item.total, 0);

    return { subtotal, taxTotal, discountTotal, total };
  };

  const handleSubmit = async (saveAsDraft = true) => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      alert('请先登录');
      router.push('/login');
      return;
    }

    const totals = calculateTotals();
    const invoiceData: Invoice = {
      id: invoiceId || Date.now().toString(),
      invoiceNumber,
      customerId,
      userId: currentUser.id,
      invoiceDate,
      dueDate,
      status: saveAsDraft ? 'draft' : status,
      items,
      ...totals,
      notes,
      terms,
      createdAt: isEditing ? getInvoiceById(invoiceId!)?.createdAt || new Date().toISOString() : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // 添加客户信息
    const customer = customers.find((c) => c.id === customerId);
    if (customer) {
      invoiceData.customer = customer;
    }

    if (isEditing) {
      updateInvoice(invoiceId!, invoiceData);
    } else {
      createInvoice(invoiceData);
    }

    router.push('/');
  };

  const formatCurrency = (amount: number) => {
    return `¥${amount.toFixed(2)}`;
  };

  const totals = calculateTotals();

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                返回
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">
              {isEditing ? '编辑发票' : '新建发票'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleSubmit(true)}>
              <Save className="mr-2 h-4 w-4" />
              保存草稿
            </Button>
            <Button onClick={() => handleSubmit(false)}>
              <Send className="mr-2 h-4 w-4" />
              发送发票
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 左侧：发票信息 */}
          <div className="space-y-6">
            {/* 基本信息 */}
            <Card>
              <CardHeader>
                <CardTitle>基本信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="invoiceNumber">发票号</Label>
                  <Input
                    id="invoiceNumber"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    placeholder="INV-001"
                  />
                </div>
                <div>
                  <Label htmlFor="customer">客户</Label>
                  <div className="flex gap-2">
                    <Select value={customerId} onValueChange={setCustomerId}>
                      <SelectTrigger id="customer">
                        <SelectValue placeholder="选择客户" />
                      </SelectTrigger>
                      <SelectContent>
                        {customers.map((customer) => (
                          <SelectItem key={customer.id} value={customer.id}>
                            {customer.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <CustomerFormDialog onSuccess={loadCustomers} />
                  </div>
                  {customers.length === 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      暂无客户，请先创建客户信息
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="invoiceDate">发票日期</Label>
                    <Input
                      id="invoiceDate"
                      type="date"
                      value={invoiceDate}
                      onChange={(e) => setInvoiceDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dueDate">到期日期</Label>
                    <Input
                      id="dueDate"
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="status">状态</Label>
                  <Select value={status} onValueChange={(value) => setStatus(value as InvoiceStatus)}>
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">草稿</SelectItem>
                      <SelectItem value="sent">已发送</SelectItem>
                      <SelectItem value="paid">已付款</SelectItem>
                      <SelectItem value="overdue">已逾期</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* 备注 */}
            <Card>
              <CardHeader>
                <CardTitle>备注与条款</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="notes">备注</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="添加发票备注..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="terms">付款条款</Label>
                  <Textarea
                    id="terms"
                    value={terms}
                    onChange={(e) => setTerms(e.target.value)}
                    placeholder="例如：请在30天内付款..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧：项目列表 */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>发票项目</CardTitle>
                  <Button size="sm" onClick={addItem}>
                    <Plus className="mr-2 h-4 w-4" />
                    添加项目
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {items.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>暂无项目，请添加发票项目</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <div key={item.id} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">项目 {index + 1}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(index)}
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div>
                          <Label>描述</Label>
                          <Input
                            value={item.description}
                            onChange={(e) => updateItem(index, 'description', e.target.value)}
                            placeholder="项目描述"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <Label>数量</Label>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value))}
                              min="1"
                            />
                          </div>
                          <div>
                            <Label>单价</Label>
                            <Input
                              type="number"
                              value={item.unitPrice}
                              onChange={(e) => updateItem(index, 'unitPrice', parseFloat(e.target.value))}
                              min="0"
                              step="0.01"
                            />
                          </div>
                          <div>
                            <Label>税率 (%)</Label>
                            <Input
                              type="number"
                              value={item.taxRate || 0}
                              onChange={(e) => updateItem(index, 'taxRate', parseFloat(e.target.value))}
                              min="0"
                              step="0.01"
                            />
                          </div>
                        </div>
                        <div>
                          <Label>折扣</Label>
                          <Input
                            type="number"
                            value={item.discount || 0}
                            onChange={(e) => updateItem(index, 'discount', parseFloat(e.target.value))}
                            min="0"
                            step="0.01"
                          />
                        </div>
                        <div className="text-right font-medium">
                          小计: {formatCurrency(item.total)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 总计 */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>小计</span>
                    <span>{formatCurrency(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>税额</span>
                    <span>{formatCurrency(totals.taxTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-red-600">
                    <span>折扣</span>
                    <span>-{formatCurrency(totals.discountTotal)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>总计</span>
                    <span>{formatCurrency(totals.total)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
