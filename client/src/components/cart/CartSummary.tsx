'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

interface CartSummaryProps {
  showCheckout?: boolean;
}

export function CartSummary({ showCheckout = true }: CartSummaryProps) {
  const t = useTranslations('cart');
  const locale = useLocale();
  const { subtotal, deliveryFee, total, items } = useCart();

  if (items.length === 0) return null;

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('subtotal')}</span>
          <span>{formatPrice(subtotal, locale)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('delivery')}</span>
          <span className="text-secondary font-medium">{formatPrice(deliveryFee, locale)}</span>
        </div>
        <div className="border-t border-gray-100 pt-3 flex justify-between font-semibold text-lg">
          <span>{t('total')}</span>
          <span className="text-primary">{formatPrice(total, locale)}</span>
        </div>
        {showCheckout && (
          <Link href="/checkout" className="block">
            <Button className="w-full" size="lg">{t('checkout')}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
