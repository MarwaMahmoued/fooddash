'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

const statusVariant: Record<OrderStatus, 'warning' | 'default' | 'secondary' | 'success'> = {
  Pending: 'warning',
  Preparing: 'default',
  'On The Way': 'secondary',
  Delivered: 'success',
};

const statusLabelKey: Record<OrderStatus, string> = {
  Pending: 'statusPending',
  Preparing: 'statusPreparing',
  'On The Way': 'statusOnTheWay',
  Delivered: 'statusDelivered',
};

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const t = useTranslations('orders');
  const locale = useLocale();

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-semibold text-gray-900">
                {t('orderId')} #{order.id.slice(-6).toUpperCase()}
              </span>
              <Badge variant={statusVariant[order.status]}>
                {t(statusLabelKey[order.status] as 'statusPending')}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">
              {new Date(order.createdAt).toLocaleDateString(locale === 'ar' ? 'ar-AE' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
            <p className="text-lg font-bold text-primary mt-1">
              {formatPrice(order.total, locale)}
            </p>
          </div>
          <Link href={`/orders/${order.id}`}>
            <Button variant="outline">{t('trackOrder')}</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
