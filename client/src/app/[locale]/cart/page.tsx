'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ShoppingBag } from 'lucide-react';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { CartSummary } from '@/components/cart/CartSummary';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const t = useTranslations('cart');
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('title')}</h1>
        <EmptyState
          icon={<ShoppingBag className="h-10 w-10" />}
          title={t('empty')}
          description={t('emptySubtitle')}
          actionLabel={t('browseMenu')}
          onAction={() => {}}
        />
        <div className="text-center -mt-8">
          <Link href="/menu">
            <Button>{t('browseMenu')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('title')}</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
          <Link href="/menu">
            <Button variant="outline" className="mt-4">{t('continueShopping')}</Button>
          </Link>
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}
