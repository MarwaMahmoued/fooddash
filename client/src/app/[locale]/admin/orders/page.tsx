'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { LoadingPage } from '@/components/ui/spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { getOrders, updateOrderStatus } from '@/services/orders';
import { formatPrice } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';
import { ORDER_STATUSES } from '@/types';

const statusVariant: Record<OrderStatus, 'warning' | 'default' | 'secondary' | 'success'> = {
  Pending: 'warning',
  Preparing: 'default',
  'On The Way': 'secondary',
  Delivered: 'success',
};

function AdminOrdersContent() {
  const t = useTranslations('admin');
  const tOrders = useTranslations('orders');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    if (!token) return;
    getOrders(token)
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    if (!token) return;
    try {
      await updateOrderStatus(token, orderId, status);
      toast.success(t('statusUpdated'));
      fetchOrders();
    } catch {
      toast.error(tCommon('error'));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('orders')}</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <AdminSidebar />
        <div className="flex-1">
          {loading ? (
            <LoadingPage />
          ) : orders.length === 0 ? (
            <EmptyState title={t('noOrders')} />
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold">
                            #{order.id.slice(-6).toUpperCase()}
                          </span>
                          <Badge variant={statusVariant[order.status]}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">
                          {t('customer')}: {order.customerInfo.name} — {order.customerInfo.phone}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleString(locale === 'ar' ? 'ar-AE' : 'en-US')}
                        </p>
                        <p className="text-lg font-bold text-primary mt-1">
                          {formatPrice(order.total, locale)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {tOrders(`status${status.replace(/\s/g, '')}` as 'statusPending')}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminOrdersContent />
    </ProtectedRoute>
  );
}
