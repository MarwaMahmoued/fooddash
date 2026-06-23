'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

interface MealCardProps {
  product: Product;
  compact?: boolean;
}

export function MealCard({ product, compact = false }: MealCardProps) {
  const t = useTranslations('menu');
  const tCat = useTranslations('categories');
  const locale = useLocale();
  const { addItem } = useCart();

  const name = locale === 'ar' ? product.nameAr : product.name;
  const description = locale === 'ar' ? product.descriptionAr : product.description;
  const category = locale === 'ar' ? product.categoryAr : product.category;

  const handleAdd = () => {
    addItem(product);
    toast.success(t('addedToCart'));
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className={`relative overflow-hidden ${compact ? 'h-40' : 'h-48'}`}>
        <Image
          src={product.image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 300px"
        />
        <Badge className="absolute top-3 start-3" variant="secondary">
          {tCat(product.category as 'Pizza')}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{name}</h3>
        {!compact && (
          <p className="mt-1 text-sm text-gray-500 line-clamp-2">{description}</p>
        )}
        <p className="mt-2 text-lg font-bold text-primary">
          {formatPrice(product.price, locale)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAdd} className="w-full gap-2" size="sm">
          <Plus className="h-4 w-4" />
          {t('addToCart')}
        </Button>
      </CardFooter>
    </Card>
  );
}
