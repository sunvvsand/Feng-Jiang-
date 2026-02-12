'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Printer, Download, FileText, Mail, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import AuthProtected from '@/components/auth-protected';
import AppHeader from '@/components/app-header';
import { Invoice, InvoiceStatus } from '@/lib/types';
import { getInvoiceById, deleteInvoice, getCurrentUser, isAdmin } from '@/lib/storage';

export default function InvoiceDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [canAccess, setCanAccess] = useState(false);

  useEffect(() => {
    const loadedInvoice = getInvoiceById(params.id);
    setInvoice(loadedInvoice || null);

    const currentUser = getCurrentUser();
    // 管理员可以访问所有发票，普通用户只能访问自己的发票
    if (isAdmin()) {
      setCanAccess(true);
    } else if (currentUser && loadedInvoice && loadedInvoice.userId === currentUser.id) {
      setCanAccess(true);
    } else {
      setCanAccess(false);
    }

    setLoading(false);
  }, [params.id]);

  const handlePrint = () => {
    window.print();
  };

  const handleDelete = () => {
    deleteInvoice(params.id);
    router.push('/');
  };

  const getStatusBadge = (status: InvoiceStatus) => {
    const variants: Record<InvoiceStatus, string> = {
      draft: 'secondary',
      sent: 'default',
      paid: 'default',
      overdue: 'destructive',
    };

    const labels: Record<InvoiceStatus, string> = {
      draft: '草稿',
      sent: '已发送',
      paid: '已付款',
      overdue: '已逾期',
    };

    return (
      <Badge variant={variants[status] as any}>
        {labels[status]}
      </Badge>
    );
  };

  const formatCurrency = (amount: number) => {
    return `¥${amount.toFixed(2)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">加载中...</div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <AuthProtected>
        <div className="min-h-screen bg-background">
          <AppHeader />
          <div className="container mx-auto px-4 py-8 flex items-center justify-center">
            <div className="text-center">
              <FileText className="mx-auto h-12 w-12 mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">发票未找到</h2>
              <Link href="/">
                <Button>返回列表</Button>
              </Link>
            </div>
          </div>
        </div>
      </AuthProtected>
    );
  }

  if (!canAccess) {
    return (
      <AuthProtected>
        <div className="min-h-screen bg-background">
          <AppHeader />
          <div className="container mx-auto px-4 py-8 flex items-center justify-center">
            <div className="text-center">
              <FileText className="mx-auto h-12 w-12 mb-4 text-muted-foreground" />
              <h2 className="text-xl font-semibold mb-2">无权访问</h2>
              <p className="text-muted-foreground mb-4">您没有权限查看此发票</p>
              <Link href="/">
                <Button>返回列表</Button>
              </Link>
            </div>
          </div>
        </div>
      </AuthProtected>
    );
  }

  return (
    <AuthProtected>
      <div className="min-h-screen bg-background">
        {/* 顶部导航 - 打印时不显示 */}
        <div className="no-print border-b print:hidden">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  返回
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">发票详情</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              打印
            </Button>
            <Link href={`/invoices/${invoice.id}/edit`}>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                编辑
              </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  删除
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>确认删除</AlertDialogTitle>
                  <AlertDialogDescription>
                    确定要删除发票 {invoice.invoiceNumber} 吗？此操作无法撤销。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>取消</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                    删除
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* 发票内容 */}
      <main className="container mx-auto px-4 py-8">
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-8">
            {/* 发票头部 */}
            <div className="flex items-start justify-between mb-8 pb-6 border-b">
              <div>
                <h1 className="text-3xl font-bold mb-2">发票</h1>
                <p className="text-muted-foreground">发票号: {invoice.invoiceNumber}</p>
                <div className="mt-2">{getStatusBadge(invoice.status)}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground mb-1">发票日期</div>
                <div className="font-medium">{formatDate(invoice.invoiceDate)}</div>
                <div className="text-sm text-muted-foreground mb-1 mt-3">到期日期</div>
                <div className="font-medium">{formatDate(invoice.dueDate)}</div>
              </div>
            </div>

            {/* 客户信息 */}
            <div className="mb-8 pb-6 border-b">
              <h2 className="text-lg font-semibold mb-4">客户信息</h2>
              {invoice.customer ? (
                <div className="space-y-1">
                  <div className="font-medium text-lg">{invoice.customer.name}</div>
                  {invoice.customer.email && (
                    <div className="text-muted-foreground">{invoice.customer.email}</div>
                  )}
                  {invoice.customer.phone && (
                    <div className="text-muted-foreground">{invoice.customer.phone}</div>
                  )}
                  {invoice.customer.address && (
                    <div className="text-muted-foreground">
                      {invoice.customer.address}
                      {invoice.customer.city && `, ${invoice.customer.city}`}
                      {invoice.customer.state && `, ${invoice.customer.state}`}
                      {invoice.customer.zipCode && ` ${invoice.customer.zipCode}`}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-muted-foreground">未指定客户</div>
              )}
            </div>

            {/* 项目列表 */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-4">发票项目</h2>
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3">描述</th>
                    <th className="text-right py-3">数量</th>
                    <th className="text-right py-3">单价</th>
                    <th className="text-right py-3">税率</th>
                    <th className="text-right py-3">折扣</th>
                    <th className="text-right py-3">小计</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="py-3">{item.description}</td>
                      <td className="text-right py-3">{item.quantity}</td>
                      <td className="text-right py-3">{formatCurrency(item.unitPrice)}</td>
                      <td className="text-right py-3">{item.taxRate}%</td>
                      <td className="text-right py-3">
                        {item.discount ? formatCurrency(item.discount) : '-'}
                      </td>
                      <td className="text-right py-3 font-medium">
                        {formatCurrency(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 总计 */}
            <div className="flex justify-end mb-8 pb-6 border-b">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>小计</span>
                  <span>{formatCurrency(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>税额</span>
                  <span>{formatCurrency(invoice.taxTotal)}</span>
                </div>
                {invoice.discountTotal > 0 && (
                  <div className="flex justify-between text-sm text-red-600">
                    <span>折扣</span>
                    <span>-{formatCurrency(invoice.discountTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>总计</span>
                  <span>{formatCurrency(invoice.total)}</span>
                </div>
              </div>
            </div>

            {/* 备注和条款 */}
            {(invoice.notes || invoice.terms) && (
              <div className="pt-6 border-t">
                {invoice.notes && (
                  <div className="mb-4">
                    <h3 className="font-semibold mb-2">备注</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{invoice.notes}</p>
                  </div>
                )}
                {invoice.terms && (
                  <div>
                    <h3 className="font-semibold mb-2">付款条款</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{invoice.terms}</p>
                  </div>
                )}
              </div>
            )}

            {/* 元数据 - 打印时不显示 */}
            <div className="mt-8 pt-6 border-t text-sm text-muted-foreground no-print">
              <div>创建时间: {new Date(invoice.createdAt).toLocaleString('zh-CN')}</div>
              <div>更新时间: {new Date(invoice.updatedAt).toLocaleString('zh-CN')}</div>
            </div>
          </CardContent>
        </Card>
      </main>

      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white;
          }
        }
      `}</style>
      </div>
    </AuthProtected>
  );
}
