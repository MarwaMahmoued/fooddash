'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Package, ShoppingBag, Clock, DollarSign } from 'lucide-react';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { StatsCard } from '@/components/admin/StatsCard';
import { OrderCard } from '@/components/order/OrderCard';
import { LoadingPage } from '@/components/ui/spinner';
import { useAuth } from '@/context/AuthContext';
import { getDashboardStats } from '@/services/orders';
import { formatPrice } from '@/lib/utils';
import type { DashboardStats } from '@/types';

function AdminDashboardContent() {
  const t = useTranslations('admin');
  const locale = useLocale();
  const { token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    getDashboardStats(token)
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('dashboard')}</h1>
      <div className="flex flex-col md:flex-row gap-8">
        <AdminSidebar />
        <div className="flex-1">
          {loading ? (
            <LoadingPage />
          ) : stats ? (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatsCard title={t('totalProducts')} value={stats.totalProducts} icon={Package} color="primary" />
                <StatsCard title={t('totalOrders')} value={stats.totalOrders} icon={ShoppingBag} color="secondary" />
                <StatsCard title={t('pendingOrders')} value={stats.pendingOrders} icon={Clock} color="warning" />
                <StatsCard title={t('revenue')} value={formatPrice(stats.totalRevenue, locale)} icon={DollarSign} color="success" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-4">{t('recentOrders')}</h2>
                {stats.recentOrders.length === 0 ? (
                  <p className="text-gray-500">{t('noOrders')}</p>
                ) : (
                  <div className="space-y-4">
                    {stats.recentOrders.map((order) => (
                      <OrderCard key={order.id} order={order} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
